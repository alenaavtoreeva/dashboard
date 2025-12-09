import { Widget } from '../core/Widget.js';

export class AbilitiesWidget extends Widget {
    constructor(id, apiService, app) {
        super(id, apiService, app);
    }

    getTitle() {
        return 'Случайная способность';
    }

    getContentTemplate() {
        return `
            <div class="ability-container">
                <div class="loading">Загрузка способности...</div>
            </div>
            <button class="action-button" id="${this.id}-btn">Новая случайная способность</button>
        `;
    }

    async initialize() {
        this.bindEvents();
        await this.loadRandomAbility();
    }

    bindEvents() {
        const button = this.element.querySelector(`#${this.id}-btn`);
        if (button) {
            button.addEventListener('click', () => this.loadRandomAbility());
        }
    }

    async loadRandomAbility() {
        this.showLoading();
        const ability = await this.apiService.getRandomAbility();
        
        if (ability) {
            await this.displayAbility(ability);
        } else {
            this.showError('Ошибка загрузки способности');
        }
    }

    async displayAbility(ability) {
        const pokemonWithAbility = ability.pokemon.slice(0, 6);
        const pokemonDetails = await this.apiService.getMultiplePokemonDetails(pokemonWithAbility);

        const html = `
            <div class="ability-card">
                <div class="ability-name">${this.formatAbilityName(ability.name)}</div>
                <div class="ability-effect">
                    ${ability.effect_entries.find(entry => entry.language.name === 'en')?.effect || 'Описание недоступно'}
                </div>
                <div>
                    <p><strong>Покемоны с этой способностью:</strong></p>
                    <div class="ability-pokemon-list">
                        ${pokemonDetails.map(pokemon => `
                            <div class="ability-pokemon" data-id="${pokemon.id}">
                                <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
                                <span>${this.formatName(pokemon.name)}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        
        this.updateContent(html + `<button class="action-button" id="${this.id}-btn">Новая случайная способность</button>`);
        this.bindAbilityEvents();
        this.bindEvents();
    }

    bindAbilityEvents() {
        const pokemonElements = this.element.querySelectorAll('.ability-pokemon');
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

    formatAbilityName(name) {
        return name.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    }

    formatName(name) {
        return name.charAt(0).toUpperCase() + name.slice(1);
    }
}