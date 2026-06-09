import { LightningElement, api} from 'lwc';

export default class CharacterCard extends LightningElement {

     @api character;

     handleDetails(event){

        const detailEvent = new CustomEvent('details' , {
            detail : event.target.dataset.id
        });

        console.log('id on button click--' , event.target.dataset.id);

        this.dispatchEvent(detailEvent);
     }
}