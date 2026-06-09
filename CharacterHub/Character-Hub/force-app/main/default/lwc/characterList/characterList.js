import {
    LightningElement,
    api
} from 'lwc';

export default class CharacterList extends LightningElement {

    @api characters;

    handleDetails(event) {

        const detailEvent =
        new CustomEvent(
            'details',
            {
                detail: event.detail
            }
        );

        console.log('event passed from card - to list of cards--' , event.detail);

        this.dispatchEvent(detailEvent);
    }
}