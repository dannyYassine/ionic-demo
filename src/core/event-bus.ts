// event-bus.ts

type EventCallback = (...args: any[]) => void;

class EventBus {
  private listeners: Map<string, EventCallback[]>;

  constructor() {
    this.listeners = new Map();
  }

  /**
   * Subscribes to an event.
   * @param eventName The name of the event to subscribe to.
   * @param callback The function to call when the event is published.
   */
  public on(eventName: string, callback: EventCallback): void {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, []);
    }
    this.listeners.get(eventName)?.push(callback);
  }

  /**
   * Unsubscribes from an event.
   * @param eventName The name of the event to unsubscribe from.
   * @param callback The specific callback to remove.
   */
  public off(eventName: string, callback: EventCallback): void {
    const eventListeners = this.listeners.get(eventName);
    if (eventListeners) {
      const index = eventListeners.indexOf(callback);
      if (index !== -1) {
        eventListeners.splice(index, 1);
      }
    }
  }

  /**
   * Publishes an event, calling all registered listeners.
   * @param eventName The name of the event to publish.
   * @param args Arguments to pass to the listeners.
   */
  public emit(eventName: string, ...args: any[]): void {
    const eventListeners = this.listeners.get(eventName);
    if (eventListeners) {
      eventListeners.forEach(callback => {
        try {
          callback(...args);
        } catch (error) {
          console.error(`Error in event handler for '${eventName}':`, error);
        }
      });
    }
  }
}

// Export a single, global instance of the event bus.
export default new EventBus();