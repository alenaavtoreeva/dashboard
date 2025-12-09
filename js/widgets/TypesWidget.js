import { Widget } from '../core/Widget.js';

export class TypesWidget extends Widget {
    constructor(id, apiService, app) {
        super(id, apiService, app);
        this.types = [];
    }

    getTitle() {
        return 'Покемоны по типам';
    }

    getContentTemplate() {
        return `
            <div class="type-selector">
                <select id="${this.id}-select">
                    <option value="">Выберите тип</option>
                </select>
            </div>
            <div class="types-container">
                <div class="loading">Выберите тип для просмотра покемонов</div>
            </div>
        `;
    }

    async initialize() {
        await this.loadTypes();
        this.bindEvents();
    }

    async loadTypes() {
        this.types = await this.apiService.getPokemonTypes();
        this.populateTypeSelector();
    }

    populateTypeSelector() {
        const select = this.element.querySelector(`#${this.id}-select`);
        if (select && this.types.length > 0) {
            select.innerHTML = '<option value="">Выберите тип</option>' +
                this.types.map(type => `
                    <option value="${type.name}">${this.formatName(type.name)}</option>
                `).join('');
        }
    }

    bindEvents() {
        const select = this.element.querySelector(`#${this.id}-select`);
        if (select) {
            select.addEventListener('change', (e) => {
                this.loadPokemonsByType(e.target.value);
            });
        }
    }

    async loadPokemonsByType(type) {
        const container = this.element.querySelector('.types-container');
        if (!type) {
            container.innerHTML = '<div class="loading">Выберите тип для просмотра покемонов</div>';
            return;
        }

        container.innerHTML = '<div class="loading">Загрузка покемонов...</div>';
        
        const pokemons = await this.apiService.getPokemonsByType(type);
        if (pokemons.length === 0) {
            container.innerHTML = '<div class="error-message">Ошибка загрузки покемонов</div>';
            return;
        }

        const pokemonDetails = await this.apiService.getMultiplePokemonDetails(pokemons);
        this.displayPokemons(pokemonDetails, container);
    }

    displayPokemons(pokemons, container) {
        container.innerHTML = `
            <div class="types-pokemon-grid">
                ${pokemons.map(pokemon => `
                    <div class="type-pokemon" data-id="${pokemon.id}">
                        <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
                        <span>${this.formatName(pokemon.name)}</span>
                    </div>
                `).join('')}
            </div>
        `;

        this.bindPokemonEvents();
    }

    bindPokemonEvents() {
        const pokemonElements = this.element.querySelectorAll('.type-pokemon');
        pokemonElements.forEach(element => {
            element.addEventListener('click', async () => {
                const pokemonId = element.getAttribute('data-id');
                const pokemon = await this.apiService.getPokemonByNameOrId(pokemonId);
                if (pokemon) {
                    this.app.setCurrentPokemon(pokemon);
                    this.app.addToHistory(pokemon);
                }
            });
        });
    }

    formatName(name) {
        return name.charAt(0).toUpperCase() + name.slice(1);
    }
}