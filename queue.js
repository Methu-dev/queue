class Queue {
    constructor(){
        this.items = [];
    }


    // add item 
    enqueue(value){
        this.items.push(value);
    }

    //  remove item 
    dequeue(){
        if(this.isEpmty()){
            return "queue is empty"
        }
        return this.items.shift()
    }
    // see font item
    peek(){
        if(this.isEpmty()){
            return "queue is empty"
        }
        return this.items[0]
    }

    // check is isEpmty
    isEpmty(){
        return this.items.length === 0;
    }

    print(){
        console.log(this.items)
    }
}

const queue = new Queue();
queue.enqueue(10);
queue.enqueue(20)
queue.enqueue(30)
queue.dequeue()
queue.print()
console.log(queue.peek());
