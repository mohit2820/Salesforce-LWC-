import {
    LightningElement,
    api
} from 'lwc';

export default class CharacterModal
extends LightningElement {

    @api character;

    closeModal() {

        const closeEvent =
        new CustomEvent('close');

        this.dispatchEvent(closeEvent);
    }
}