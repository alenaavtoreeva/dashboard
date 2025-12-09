export class StorageManager {
    constructor() {
        this.WIDGET_ORDER_KEY = 'widgetOrder';
        this.POKEMON_HISTORY_KEY = 'pokemonHistory';
    }

    // Widget Order Management
    saveWidgetOrder(order) {
        localStorage.setItem(this.WIDGET_ORDER_KEY, JSON.stringify(order));
    }

    getWidgetOrder() {
        const order = localStorage.getItem(this.WIDGET_ORDER_KEY);
        return order ? JSON.parse(order) : [];
    }

    // History Management
    saveHistory(history) {
        localStorage.setItem(this.POKEMON_HISTORY_KEY, JSON.stringify(history));
    }

    getHistory() {
        const history = localStorage.getItem(this.POKEMON_HISTORY_KEY);
        return history ? JSON.parse(history) : [];
    }

    // Clear specific data
    clearWidgetOrder() {
        localStorage.removeItem(this.WIDGET_ORDER_KEY);
    }

    clearHistory() {
        localStorage.removeItem(this.POKEMON_HISTORY_KEY);
    }

    // Clear all app data
    clearAll() {
        this.clearWidgetOrder();
        this.clearHistory();
    }
}