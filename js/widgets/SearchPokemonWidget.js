import { Widget } from '../core/Widget.js';
import { getTypeColor } from '../utils/Constants.js';

export class SearchPokemonWidget extends Widget {
    constructor(id, apiService, app) {
        super(id, apiService, app);
    }

    getTitle() {
        return 'Поиск покемона';
    }

    getContentTemplate() {
        return `
            <div class="search-container">
                <input type="text" id="${this.id}-input" placeholder="Введите имя или ID покемона">
                <button id="${this.id}-btn">Найти</button>
            </div>
            <div id="${this.id}-result">
                <div class="loading">Введите имя или ID покемона для поиска</div>
            </div>
        `;
    }

    async initialize() {
        this.bindEvents();
    }

    bindEvents() {
        const input = this.element.querySelector(`#${this.id}-input`);
        const button = this.element.querySelector(`#${this.id}-btn`);
        const result = this.element.querySelector(`#${this.id}-result`);

        if (button) {
            button.addEventListener('click', () => this.searchPokemon());
        }

        if (input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.searchPokemon();
                }
            });
        }
    }

    async searchPokemon() {
        const input = this.element.querySelector(`#${this.id}-input`);
        const result = this.element.querySelector(`#${this.id}-result`);
        
        const query = input.value.trim();
        if (!query) return;

        result.innerHTML = '<div class="loading">Поиск...</div>';
        
        const pokemon = await this.apiService.getPokemonByNameOrId(query);
        
        if (pokemon) {
            this.displayPokemon(pokemon, result);
            this.app.setCurrentPokemon(pokemon);
            this.app.addToHistory(pokemon);
        } else {
            result.innerHTML = '<div class="error-message">Покемон не найден</div>';
        }
    }

    displayPokemon(pokemon, container) {
        container.innerHTML = `
            <div class="pokemon-card">
                <div class="pokemon-image">
                    <img src="${pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}" alt="${pokemon.name}">
                </div>
                <div class="pokemon-name">${this.formatName(pokemon.name)}</div>
                <div class="pokemon-types">
                    ${pokemon.types.map(type => `
                        <div class="type-badge" style="background-color: ${getTypeColor(type.type.name)}">
                            ${type.type.name}
                        </div>
                    `).join('')}
                </div>
                <div>
                    <p><strong>ID:</strong> #${pokemon.id.toString().padStart(3, '0')}</p>
                    <p><strong>Вес:</strong> ${pokemon.weight / 10} кг</p>
                    <p><strong>Рост:</strong> ${pokemon.height / 10} м</p>
                    <p><strong>Способности:</strong> ${pokemon.abilities.map(ability => ability.ability.name).join(', ')}</p>
                </div>
            </div>
        `;
    }

    formatName(name) {
        return name.charAt(0).toUpperCase() + name.slice(1);
    }
}