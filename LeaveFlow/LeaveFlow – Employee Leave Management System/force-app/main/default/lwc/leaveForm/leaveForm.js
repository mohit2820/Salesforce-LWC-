import { LightningElement , api } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class LeaveForm extends LightningElement {

    @api recordId;

    get buttonLabel(){
        return this.recordId ? 'Update Leave' : 'Apply Leave';
    }

    renderedCallback(){

    console.log(
        'LeaveForm recordId => ',
        this.recordId
    );
}

    handleCancel() {

    this.resetForm();

    const cancelEvent =
        new CustomEvent('cancel');

    this.dispatchEvent(cancelEvent);

}

    handleSuccess(){

        const event = new ShowToastEvent({
            title : 'Success',
            message : 'Leave Request Submitted Successfully',
            variant: 'success'
        });

        this.dispatchEvent(event);
        this.resetForm();
        const refreshEvent = new CustomEvent('refresh');
        this.dispatchEvent(refreshEvent);
    }

    handleError(event){
        console.log('Error => ' , event);
    }

    resetForm(){

        const inputFields = this.template.querySelectorAll('lightning-input-field');

        if(inputFields){

            inputFields.forEach(
                fields => {
                    fields.reset();
                }
            );
        }

    }

}