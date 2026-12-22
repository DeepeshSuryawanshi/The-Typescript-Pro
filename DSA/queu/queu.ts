export default class Queue<T> {
  private items: T[] = [];

  // Add element
  enqueue(item: T): void {
    this.items.push(item);
  }

  // Remove first element
  dequeue(): T | undefined {
    return this.items.shift();
  }

  // Get first element without removing
  peek(): T | undefined {
    return this.items[0];
  }

  // Check if queue is empty
  isEmpty(): boolean {
    return this.items.length === 0;
  }

  // Get queue size
  size(): number {
    return this.items.length;
  }

  // Remove all elements
  clear(): void {
    this.items = [];
  }

  // Display elements
  display(): T[] {
    return [...this.items];
  }
}