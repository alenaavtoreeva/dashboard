import { Widget } from '../core/Widget.js';

export class StatsWidget extends Widget {
    constructor(id, apiService, app) {
        super(id, apiService, app);
    }

    getTitle() {
        return 'Статистика покемона';
    }

    getContentTemplate() {
        return '<div class="loading">Выберите покемона для просмотра статистики</div>';
    }

    onEvent(event, data) {
        if (event === 'pokemonChanged') {
            this.displayStats(data);
        }
    }

    displayStats(pokemon) {
        if (!pokemon) return;

        const html = `
            <h3>Базовые характеристики</h3>
            <div class="stats-container">
                ${pokemon.stats.map(stat => `
                    <div class="stat-bar">
                        <div class="stat-name">${stat.stat.name}</div>
                        <div class="stat-value">${stat.base_stat}</div>
                        <div class="stat-bar-inner">
                            <div class="stat-bar-fill" style="width: ${Math.min(stat.base_stat, 150) / 150 * 100}%"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        this.updateContent(html);
    }
}