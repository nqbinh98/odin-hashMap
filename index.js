class HashSet {
    constructor(load = 0.75, capacity = 16) {
        this.load = load;
        this.capacity = capacity;
        this.items = 0;
        this.buckets = [];
        this.buckets.length = this.capacity;
    }

    hash (key) {
        let hashCode = 0;
        
        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }

        return hashCode;
    }

    add (key, value = null, isResizing = false) {
        let index = this.hash(key);
        let isNewEntry = false;

        if (this.buckets[index]) {
            let isHasKey = this.buckets[index].findKeyIndex(key);
            if (isHasKey !== null) {
                return;
            } else {
                this.buckets[index].append(key, value);
            }
        } else {
            let newBucket = new LinkedList();
            newBucket.append(key, value);
            this.buckets[index] = newBucket;
            isNewEntry = true;
        }
      
        if (isResizing === false && isNewEntry === true) {
            this.items++;
            if (this.items >= (this.capacity * this.load)) {
                this.resize();
            }
        }
    }

    resize () {
        let oldBuckets = this.buckets;
        this.buckets = []
        this.capacity = this.capacity * 2;
        this.buckets.length = this.capacity;
        let index = 0;
        let key = '';
        let value = '';
        while (index < oldBuckets.length) {
            if (oldBuckets[index]) {
                let currentNode = oldBuckets[index].head;
                while (currentNode) {
                    key = currentNode.key;
                    value = currentNode.value;
                    this.add(key, value, true);
                    currentNode = currentNode.nextNode;
                } 
            }
            index++;
        }
    }

    has (key) {
        let indexHash = this.hash(key)
        if (this.buckets[indexHash]) {
            let currentNode = this.buckets[indexHash].head;
            while (currentNode) {
                if (currentNode.key === key) {
                    return true;
                }
                currentNode = currentNode.nextNode;
            }
        }
        return false;
    }

    remove (key) {
        let indexHash = this.hash(key);
        if (this.buckets[indexHash]) {
            let currentLinkedLists = this.buckets[indexHash];
            let index = currentLinkedLists.findKeyIndex(key);
            if (index !== null) {
                this.buckets[indexHash].removeAt(index);
                // this.buckets[indexHash].length--;
                this.items--;
                return true;
            }
        }
        return false;
    }

    length () {
        return this.items;
    }

    clear () {
        this.buckets = [];
        this.capacity = 16;
        this.buckets.length = this.capacity;
        this.items = 0;
    }

    keys () {
        let index = 0;
        let arrKeys = [];
        while (index < this.buckets.length) {
            if (this.buckets[index]) {
                let currentNode = this.buckets[index].head;
                while (currentNode) {
                    arrKeys.push(currentNode.key);
                    currentNode = currentNode.nextNode;
                }
            }
            index++;
        } 
        return arrKeys;
    }

}

class HashMap {
    constructor(load = 0.75, capacity = 16) {
        this.load = load;
        this.capacity = capacity;
        this.items = 0;
        this.buckets = [];
        this.buckets.length = this.capacity;
    }

    hash (key) {
        let hashCode = 0;
        
        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }

        return hashCode;
    }

    set (key, value, isResizing = false) {
        let index = this.hash(key);
        let isNewEntry = false;

        if (this.buckets[index]) {
            let isContains = this.buckets[index].updateNode(key, value);
            if (!isContains) {
                this.buckets[index].append(key, value);
                isNewEntry = true;
            }
        } else {
            let newBucket = new LinkedList();
            newBucket.append(key, value);
            this.buckets[index] = newBucket;
            isNewEntry = true;
        }
      
        if (isResizing === false && isNewEntry === true) {
            this.items++;
            if (this.items >= (this.capacity * this.load)) {
                this.resize();
            }
        }
    }

    resize () {
        let oldBuckets = this.buckets;
        this.buckets = [];
        this.capacity = this.capacity * 2;
        this.buckets.length = this.capacity;
        let index = 0;
        let key = '';
        let value = '';
        while (index < oldBuckets.length) {
            if (oldBuckets[index]) {
                let currentNode = oldBuckets[index].head;
                while (currentNode) {
                    key = currentNode.key;
                    value = currentNode.value;
                    this.set(key, value, true);
                    currentNode = currentNode.nextNode;
                } 
            }
            index++;
        }
    }

    get (key) {
        let indexHash = this.hash(key);
        if (this.buckets[indexHash]) {
            let currentNode = this.buckets[indexHash].head;
            while (currentNode) {
                if (currentNode.key === key) {
                    return currentNode.value;
                }
                currentNode = currentNode.nextNode;
            }
        } 
        return null;
    }

    has (key) {
        let indexHash = this.hash(key)
        if (this.buckets[indexHash]) {
            let currentNode = this.buckets[indexHash].head;
            while (currentNode) {
                if (currentNode.key === key) {
                    return true;
                }
                currentNode = currentNode.nextNode;
            }
        }
        return false;
    }

    remove (key) {
        let indexHash = this.hash(key);
        if (this.buckets[indexHash]) {
            let currentLinkedLists = this.buckets[indexHash];
            let index = currentLinkedLists.findKeyIndex(key);
            if (index !== null) {
                this.buckets[indexHash].removeAt(index);
                this.items--;
                return true;
            }
        }
        return false;
    }

    length () {
        return this.items;
    }

    clear () {
        this.buckets = [];
        this.capacity = 16;
        this.buckets.length = this.capacity;
        this.items = 0;
    }

    keys () {
        let index = 0;
        let arrKeys = [];
        while (index < this.buckets.length) {
            if (this.buckets[index]) {
                let currentNode = this.buckets[index].head;
                while (currentNode) {
                    arrKeys.push(currentNode.key);
                    currentNode = currentNode.nextNode;
                }
            }
            index++;
        } 
        return arrKeys;
    }

    values () {
        let index = 0;
        let arrValues = [];
        while (index < this.buckets.length) {
            if (this.buckets[index]) {
                let currentNode = this.buckets[index].head;
                while (currentNode) {
                    arrValues.push(currentNode.value);
                    currentNode = currentNode.nextNode;
                }
            }
            index++;
        } 
        return arrValues;
    }

    entries () {
        let index = 0;
        let arr = [];
        let value = '';
        let key = '';
        while (index < this.buckets.length) {
            if (this.buckets[index]) {
                let currentNode = this.buckets[index].head;
                while (currentNode) {
                    value = currentNode.value;
                    key = currentNode.key;
                    arr.push([key, value]);
                    currentNode = currentNode.nextNode;
                }
            }
            index++;
        } 
        return arr;
    }


}

class Node {
    constructor (key, value) {
        this.key = key;
        this.value = value;
        this.nextNode = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.length = 0;
    }

    append(key, value) {
        let newNode = new Node(key, value);
        if (this.head == null) {
            this.head = newNode;
            this.length++;
        } else {
            let currentNode = this.head;
            while (currentNode.nextNode != null) {
                currentNode = currentNode.nextNode;
            }
            currentNode.nextNode = newNode;
            this.length++;
        }
    }
    
    prepend(value) {
        let newNode = new Node(value);
        newNode.nextNode = this.head;
        this.head = newNode;
        this.length++;        
    }

    size() {
        return this.length;
    }

    head() {
        return this.head;
    }

    tail() {
        let currentNode = this.head;
        while (currentNode.nextNode != null) {
            currentNode = currentNode.nextNode;
        }
        return currentNode;
    }

    at(index) {
        if (index < 0 || index >= this.length || this.head == null) {
            return null;
        }
        let currentNode = this.head;  
        while (index > 0) {
            currentNode = currentNode.nextNode;
            index--;
        }
        return currentNode;
    }
    
    pop() {
        if (this.head == null) {
            return;
        }
        
        if (this.length == 1) {
            this.head = null;
            this.length--;
            return;
        }
        
        this.at(this.length - 2).nextNode = null;
        this.length--;
    }

    contains(value) {
        let currentNode = this.head;
        let curIndex = 0;
        while (curIndex < this.length) {
            if (currentNode.value === value) {
                return true;
            }
            currentNode = currentNode.nextNode;
            curIndex++
        }
        return false;
    }

    updateNode(key, value) {
        let currentNode = this.head;
        let curIndex = 0;
        while (curIndex < this.length) {
            if (currentNode.key === key) {
                currentNode.value = value;
                return true;
            }
            currentNode = currentNode.nextNode;
            curIndex++
        }
        return false;
    }

    find(value) {
        let currentNode = this.head;
        let curIndex = 0;
        while (curIndex < this.length) {
            if (currentNode.value === value) {
                return curIndex;
            }
            currentNode = currentNode.nextNode;
            curIndex++
        }
        return null; 
    }

    findKeyIndex(key) {
        let currentNode = this.head;
        let curIndex = 0;
        while (curIndex < this.length) {
            if (currentNode.key === key) {
                return curIndex;
            }
            currentNode = currentNode.nextNode;
            curIndex++
        }
        return null; 
    }

    toString() {
        let value = '';
        let temp = '';
        let currentNode = this.head;
        while (currentNode != null) {
            temp = `( ${currentNode.value} ) -> `;
            value += temp;
            currentNode = currentNode.nextNode;
        }
        return value += `null`;
    }

    insertAt(value, index) {
        if (index < 0 || index > this.length || this.head == null) {
            return null;
        }

        if (index == 0) {
            this.prepend(value);
            return;
        } else if (index == this.length) {
            this.append(value);
            return;
        }
    
        let currentNode = this.head;
            
        while (index > 1) {
            currentNode = currentNode.nextNode;
            index--;
        }
        let newNode = new Node(value);
        newNode.nextNode = currentNode.nextNode;
        currentNode.nextNode = newNode;
    }

    removeAt(index) {
        if (index < 0 || index >= this.length || this.head == null) {
            return null;
        }

        if (index == 0) {
            this.head = this.head.nextNode;
            this.length--;
            return;
        } else if (index == this.length - 1) {
            this.pop();
            return;
        }
    
        let prevNode = null;
        let currentNode = this.head;

        while (index > 0) {
            prevNode = currentNode;
            currentNode = currentNode.nextNode;
            index--;
        }
        prevNode.nextNode = currentNode.nextNode;
        this.length--;

    }
}

const test = new HashSet;

test.add('apple')
test.add('banana')
test.add('carrot')
test.add('dog')
test.add('elephant')
test.add('frog')
test.add('grape')
test.add('hat')
test.add('jacket')
test.add('kite')
test.add('lion')
test.add('moon')

console.log(test.buckets)