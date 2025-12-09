import { Dashboard } from './core/Dashboard.js';
import { ApiService } from './core/ApiService.js';
import { RandomPokemonWidget } from './widgets/RandomPokemonWidget.js';
import { SearchPokemonWidget } from './widgets/SearchPokemonWidget.js';
import { StatsWidget } from './widgets/StatsWidget.js';
import { HistoryWidget } from './widgets/HistoryWidget.js';
import { AbilitiesWidget } from './widgets/AbilitiesWidget.js';
import { TypesWidget } from './widgets/TypesWidget.js';

class PokemonDashboardApp {
    constructor() {
        this.apiService = new ApiService();
        this.dashboard = new Dashboard('widgets-grid');
        this.currentPokemon = null;
        this.init();
    }

    async init() {
        // Создаем виджеты
        const widgets = [
            new RandomPokemonWidget('random-pokemon', this.apiService, this),
            new SearchPokemonWidget('search-pokemon', this.apiService, this),
            new StatsWidget('stats', this.apiService, this),
            new HistoryWidget('history', this.apiService, this),
            new AbilitiesWidget('abilities', this.apiService, this),
            new TypesWidget('types', this.apiService, this)
        ];

        // Инициализируем дашборд
        await this.dashboard.initialize(widgets);
        
        // Загружаем начальные данные
        await this.loadInitialData();
    }

    async loadInitialData() {
        // Загружаем случайного покемона
        const randomPokemon = await this.apiService.getRandomPokemon();
        if (randomPokemon) {
            this.setCurrentPokemon(randomPokemon);
        }
    }

    setCurrentPokemon(pokemon) {
        this.currentPokemon = pokemon;
        // Оповещаем все виджеты об изменении текущего покемона
        this.dashboard.notifyWidgets('pokemonChanged', pokemon);
    }

    getCurrentPokemon() {
        return this.currentPokemon;
    }

    addToHistory(pokemon) {
        this.dashboard.notifyWidgets('addToHistory', pokemon);
    }
}

// Запускаем приложение
new PokemonDashboardApp();