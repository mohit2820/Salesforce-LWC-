import { LightningElement } from 'lwc';

export default class AnimeDex
extends LightningElement {

    searchTerm = '';

    characters = [];

    selectedCharacter;

    showModal = false;

    isLoading = false;

    errorMessage = '';

    searchTimeout;

    // SEARCH EVENT FROM CHILD

    handleSearch(event) {
        this.searchTerm =
        event.detail;
        console.log('input--' ,event.detail);

        clearTimeout(this.searchTimeout);
        this.searchTimeout = setTimeout(
            () => {
                this.searchCharacter();
            },1000);
    
    }

    // API CALL

    async searchCharacter() {
        this.errorMessage = '';
        if(!this.searchTerm.trim()) {
            this.characters = [];
            this.errorMessage =
            'Please enter a character name';
            return;
        }
        this.isLoading = true;
        const url =
        `https://api.jikan.moe/v4/characters?q=${encodeURIComponent(this.searchTerm)}`;
        try {
            const response =
            await fetch(url);
            console.log('response--' , response);
            const data =
            await response.json();
            if(!response.ok){
                throw new Error(`HTTP ERROR : ${response.status}`);
            }
            this.characters =
            data.data;
            if(data.data.length === 0) {
                this.errorMessage =
                'No characters found';
            }
        } catch(error) {

            console.error(error);

            this.errorMessage =
            'Unable to load character details';

        } finally {

            this.isLoading = false;
        }
    }

    // DETAILS EVENT

    async handleDetails(event) {
        const characterId =
        event.detail;
        const url =
        `https://api.jikan.moe/v4/characters/${characterId}/full`;
        try {
            const response =
            await fetch(url);
            const data =
            await response.json();
            this.selectedCharacter =
            data.data;
            this.showModal = true;
        } catch(error) {
            console.error(error);
        }
    }

    closeModal() {
        this.showModal = false;
        this.selectedCharacter = null;
    }
}