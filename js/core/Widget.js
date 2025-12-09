export class Widget {
    constructor(id, apiService, app) {
        this.id = id;
        this.apiService = apiService;
        this.app = app;
        this.element = null;
        this.isInitialized = false;
    }

    async render() {
        this.element = document.createElement('div');
        this.element.className = 'widget';
        this.element.setAttribute('draggable', 'true');
        this.element.setAttribute('data-widget-id', this.id);
        
        this.element.innerHTML = this.getTemplate();
        
        await this.initialize();
        this.isInitialized = true;
        
        return this.element;
    }

    getTemplate() {
        return `
            <div class="widget-header">
                <h2>${this.getTitle()}</h2>
                <span class="drag-handle">⋮⋮</span>
            </div>
            <div class="widget-content">
                ${this.getContentTemplate()}
            </div>
        `;
    }

    getTitle() {
        return 'Виджет';
    }

    getContentTemplate() {
        return '<div class="loading">Загрузка...</div>';
    }

    async initialize() {
        // Базовая инициализация, переопределяется в дочерних классах
    }

    onEvent(event, data) {
        // Обработчик событий, переопределяется в дочерних классах
    }

    updateContent(html) {
        const contentElement = this.element.querySelector('.widget-content');
        if (contentElement) {
            contentElement.innerHTML = html;
        }
    }

    showLoading() {
        this.updateContent('<div class="loading">Загрузка...</div>');
    }

    showError(message) {
        this.updateContent(`<div class="error-message">${message}</div>`);
    }

    destroy() {
        // Очистка ресурсов, переопределяется при необходимости
        this.element = null;
    }
}