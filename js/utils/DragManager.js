export class DragManager {
    constructor(container) {
        this.container = container;
        this.draggedWidget = null;
    }

    initialize(widgets, onOrderChange) {
        this.onOrderChange = onOrderChange;
        this.widgets = widgets;
        
        const widgetElements = this.container.querySelectorAll('.widget');
        
        widgetElements.forEach(widget => {
            widget.addEventListener('dragstart', (e) => this.handleDragStart(e));
            widget.addEventListener('dragend', (e) => this.handleDragEnd(e));
            widget.addEventListener('dragover', (e) => this.handleDragOver(e));
            widget.addEventListener('dragleave', (e) => this.handleDragLeave(e));
            widget.addEventListener('drop', (e) => this.handleDrop(e));
        });
    }

    handleDragStart(e) {
        this.draggedWidget = e.target;
        setTimeout(() => {
            this.draggedWidget.classList.add('dragging');
        }, 0);
        e.dataTransfer.effectAllowed = 'move';
    }

    handleDragEnd() {
        this.draggedWidget.classList.remove('dragging');
        this.draggedWidget = null;
        this.container.querySelectorAll('.widget').forEach(w => {
            w.classList.remove('drag-over');
        });
    }

    handleDragOver(e) {
        e.preventDefault();
        if (this.draggedWidget && e.target !== this.draggedWidget) {
            e.target.classList.add('drag-over');
        }
    }

    handleDragLeave(e) {
        e.target.classList.remove('drag-over');
    }

    handleDrop(e) {
        e.preventDefault();
        if (this.draggedWidget && e.target !== this.draggedWidget) {
            const widgetsArray = Array.from(this.container.children);
            const draggedIndex = widgetsArray.indexOf(this.draggedWidget);
            const targetIndex = widgetsArray.indexOf(e.target);

            if (draggedIndex < targetIndex) {
                e.target.after(this.draggedWidget);
            } else {
                e.target.before(this.draggedWidget);
            }

            if (this.onOrderChange) {
                this.onOrderChange();
            }
        }
        e.target.classList.remove('drag-over');
    }
}