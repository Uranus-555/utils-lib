/**
 * Implements a simple event emitter.
 * Allows registering, removing and triggering event listeners.
 */
export class EventEmitter {
    constructor() {
        this.events = new Map();
    }

    /**
     * Registers a listener for an event.
     *
     * @param {string} event - The event name.
     * @param {Function} listener - The callback to execute.
     */
    on(event, listener) {
        if (!this.events.has(event)) {
            this.events.set(event, []);
        }

        this.events.get(event).push(listener);
    }

    /**
     * Removes a specific listener from an event.
     *
     * @param {string} event - The event name.
     * @param {Function} listener - The listener to remove.
     */
    off(event, listener) {
        if (!this.events.has(event)) {
            return;
        }

        if (this.events.get(event).length === 1) {
            this.events.delete(event);
            return;
        }

        const listeners = this.events.get(event);

        this.events.set(
            event,
            listeners.filter(fn => fn !== listener)
        );
    }

    /**
     * Executes all listeners registered for an event.
     *
     * @param {string} event - The event name.
     * @param {...*} args - Arguments passed to the listeners.
     */
    emit(event, ...args) {
        if (!this.events.has(event)) {
            return;
        }

        const listeners = this.events.get(event);

        for (const listener of listeners) {
            listener(...args);
        }
    }
}

