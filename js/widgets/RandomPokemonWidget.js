import { Widget } from '../core/Widget.js';
import { getTypeColor } from '../utils/Constants.js';

export class RandomPokemonWidget extends Widget {
    constructor(id, apiService, app) {
        super(id, apiService, app);
        this.currentPokemon = null;
    }

    getTitle() {
        return 'Случайный покемон';
    }

    getContentTemplate() {
        return `
            <div class="pokemon-card">
                <div class="loading">Загрузка случайного покемона...</div>
            </div>
            <button class="action-button" id="${this.id}-btn">Новый случайный покемон</button>
        `;
    }

    async initialize() {
        this.bindEvents();
        await this.loadRandomPokemon();
    }

    bindEvents() {
        const button = this.element.querySelector(`#${this.id}-btn`);
        if (button) {
            button.addEventListener('click', () => this.loadRandomPokemon());
        }
    }

    async loadRandomPokemon() {
        this.showLoading();
        this.currentPokemon = await this.apiService.getRandomPokemon();
        
        if (this.currentPokemon) {
            this.displayPokemon(this.currentPokemon);
            this.app.setCurrentPokemon(this.currentPokemon);
            this.app.addToHistory(this.currentPokemon);
        } else {
            this.showError('Ошибка загрузки покемона');
        }
    }

    displayPokemon(pokemon) {
        const html = `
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
        this.updateContent(html + `<button class="action-button" id="${this.id}-btn">Новый случайный покемон</button>`);
        this.bindEvents();
    }

    formatName(name) {
        return name.charAt(0).toUpperCase() + name.slice(1);
    }

    onEvent(event, data) {
        if (event === 'pokemonChanged') {
            // Этот виджет сам управляет своим покемоном
        }
    }
}