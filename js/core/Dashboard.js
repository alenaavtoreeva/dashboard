import { DragManager } from '../utils/DragManager.js';
import { StorageManager } from '../utils/StorageManager.js';

export class Dashboard {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.widgets = new Map();
        this.dragManager = new DragManager(this.container);
        this.storageManager = new StorageManager();
        this.app = null;
    }

    async initialize(widgets) {
        this.widgets.clear();
        
        // Загружаем порядок виджетов
        const savedOrder = this.storageManager.getWidgetOrder();
        
        // Создаем DOM элементы виджетов в сохраненном порядке
        const orderedWidgets = this.orderWidgets(widgets, savedOrder);
        
        for (const widget of orderedWidgets) {
            await this.addWidget(widget);
        }

        // Инициализируем drag and drop
        this.dragManager.initialize(this.widgets, () => {
            this.saveWidgetOrder();
        });
    }

    orderWidgets(widgets, savedOrder) {
        if (!savedOrder || savedOrder.length === 0) {
            return widgets;
        }

        const widgetMap = new Map(widgets.map(w => [w.id, w]));
        const ordered = [];

        // Добавляем виджеты в сохраненном порядке
        for (const widgetId of savedOrder) {
            const widget = widgetMap.get(widgetId);
            if (widget) {
                ordered.push(widget);
                widgetMap.delete(widgetId);
            }
        }

        // Добавляем оставшиеся виджеты
        ordered.push(...widgetMap.values());
        
        return ordered;
    }

    async addWidget(widget) {
        const widgetElement = await widget.render();
        this.container.appendChild(widgetElement);
        this.widgets.set(widget.id, widget);
    }

    notifyWidgets(event, data) {
        for (const widget of this.widgets.values()) {
            if (typeof widget.onEvent === 'function') {
                widget.onEvent(event, data);
            }
        }
    }

    saveWidgetOrder() {
        const order = Array.from(this.widgets.keys());
        this.storageManager.saveWidgetOrder(order);
    }

    getWidget(id) {
        return this.widgets.get(id);
    }

    removeWidget(id) {
        const widget = this.widgets.get(id);
        if (widget) {
            widget.destroy();
            this.widgets.delete(id);
        }
    }
}