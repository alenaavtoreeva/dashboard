import { Widget } from '../core/Widget.js';
import { StorageManager } from '../utils/StorageManager.js';

export class HistoryWidget extends Widget {
    constructor(id, apiService, app) {
        super(id, apiService, app);
        this.storageManager = new StorageManager();
        this.history = [];
    }

    getTitle() {
        return 'История просмотров';
    }

    async initialize() {
        this.loadHistory();
        this.displayHistory();
    }

    getContentTemplate() {
        return '<ul class="history-list"></ul>';
    }

    loadHistory() {
        this.history = this.storageManager.getHistory();
    }

    saveHistory() {
        this.storageManager.saveHistory(this.history);
    }

    displayHistory() {
        const listElement = this.element.querySelector('.history-list');
        
        if (this.history.length === 0) {
            listElement.innerHTML = '<li class="loading">Просмотренные покемоны появятся здесь</li>';
            return;
        }

        listElement.innerHTML = this.history.map(pokemon => `
            <li class="history-item" data-id="${pokemon.id}">
                <img src="${pokemon.image}" alt="${pokemon.name}">
                <span>${this.formatName(pokemon.name)}</span>
            </li>
        `).join('');

        this.bindHistoryEvents();
    }

    bindHistoryEvents() {
        const items = this.element.querySelectorAll('.history-item');
        items.forEach(item => {
            item.addEventListener('click', async () => {
                const pokemonId = item.getAttribute('data-id');
                const pokemon = await this.apiService.getPokemonByNameOrId(pokemonId);
                if (pokemon) {
                    this.app.setCurrentPokemon(pokemon);
                }
            });
        });
    }

    onEvent(event, data) {
        if (event === 'addToHistory') {
            this.addToHistory(data);
        }
    }

    addToHistory(pokemon) {
        const existingIndex = this.history.findIndex(item => item.id === pokemon.id);
        
        if (existingIndex !== -1) {
            this.history.splice(existingIndex, 1);
        }
        
        this.history.unshift({
            id: pokemon.id,
            name: pokemon.name,
            image: pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default
        });
        
        if (this.history.length > 5) {
            this.history = this.history.slice(0, 5);
        }
        
        this.saveHistory();
        this.displayHistory();
    }

    formatName(name) {
        return name.charAt(0).toUpperCase() + name.slice(1);
    }
}