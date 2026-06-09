import { LightningElement, wire, api } from 'lwc';

import getLeaves from '@salesforce/apex/LeaveRequestController.getLeaves';

import { refreshApex } from '@salesforce/apex';
import { deleteRecord } from 'lightning/uiRecordApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

const COLUMNS = [

    {
        label: 'Employee',
        fieldName: 'Employee__c',
        type: 'text'
    },

    {
        label: 'Start Date',
        fieldName: 'Start_Date__c',
        type: 'text'
    },

    {
        label: 'End Date',
        fieldName: 'End_Date__c',
        type: 'text'
    },

    {
        label: 'Leave Type',
        fieldName: 'Leave_Type__c',
        type: 'text'
    },

    {
        label: 'Status',
        fieldName: 'Status__c',
        type: 'text'
    },

    {
        label: 'Total Days',
        fieldName: 'Total_Days__c',
        type: 'number'
    },

    {
    type: 'action',
    typeAttributes: {
        rowActions: [
            {
                label : 'Edit',
                name : 'edit'
            },
            {
                label: 'Delete',
                name: 'delete'
            }
        ]
    }
}

];

export default class LeaveList extends LightningElement {

    columns = COLUMNS;
    leaves;

    wiredResult;

    @wire(getLeaves)
    wiredLeaves(result) {

        this.wiredResult = result;

        const { data, error } = result;

        if (data) {

            this.leaves = data;

            console.log('Leave Records => ', data);

        } else if (error) {

            console.error('Error => ', error);

        }

    }

    @api
    refreshData() {
        refreshApex(this.wiredResult);
    }

    handleRowAction(event){

        const actionName = event.detail.action.name;
        const row = event.detail.row;
        if(actionName=='delete'){
            this.deleteLeave(row.Id);
        }
        else if(actionName=='edit'){
            const editEvent = new CustomEvent('edit',{
                detail : row.Id
            });
            this.dispatchEvent(editEvent);
        }
    }

    deleteLeave(recordId){

        deleteRecord(recordId)
        .then(() => {
            this.dispatchEvent(
                new ShowToastEvent({

                    title: 'Success',
                    message: 'Leave Request Deleted',
                    variant: 'success'
                })
            );
            return refreshApex(this.wiredResult);
        })
        .catch((error)=> {
            console.log(error);
        });
    }

}