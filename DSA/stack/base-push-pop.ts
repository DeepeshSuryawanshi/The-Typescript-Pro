// the main class of stack

class Stack {
  private items: number[] = [];

  //insert an item in the stack
  push(item: number):string | undefined {
    this.items.push(item);
    return `save:${item}`;
  }

  // remove an item from the stack
  pop(): number | undefined {
    return this.items.pop();
  }

  //   check the peak item
  peak(): number | undefined {
    return this.items[this.items.length - 1];
  }
  // get the size of the stack
  size(): number | undefined {
    return this.items.length;
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }
}


const myStack = new Stack();

console.log(myStack.isEmpty())
console.log(myStack.push(10))
console.log(myStack.push(20))
console.log(myStack.push(30))
console.log(myStack.push(40))
console.log(myStack.push(50))
console.log(myStack.peak())
console.log(myStack.pop())
console.log(myStack.peak())
console.log(myStack)