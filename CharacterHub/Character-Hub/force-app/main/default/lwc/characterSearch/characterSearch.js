import { LightningElement } from 'lwc';

export default class CharacterSearch extends LightningElement {

    searchTerm = '';

    handleChange(event){
        this.searchTerm = event.target.value;
    }

    handleSearch(){

        const searchEvent = new CustomEvent('search' , {
            detail : this.searchTerm
        });

        this.dispatchEvent(searchEvent);
    }
}