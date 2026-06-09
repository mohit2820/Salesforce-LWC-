import { LightningElement } from 'lwc';

export default class LeaveFlowApp extends LightningElement {
    
    selectedRecordId;

    handleRefresh(){
        const leaveListComponent  = this.template.querySelector('c-leave-list');
        if(leaveListComponent){
            leaveListComponent.refreshData();
        }
        this.selectedRecordId = null;
    }

    handleEdit(event){
        this.selectedRecordId = event.detail;
        console.log('Selected Record Id => ',
            this.selectedRecordId);
    }

    handleCancel() {

    this.selectedRecordId = null;

}
}