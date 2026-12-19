
// Create an iterator method that accepts an array and returns a new method, that will return the next array value on each invocation.


const helper = (items) => {
    let index = 0
    const length = items.length
    return {
        next: () => {
            return index < length ? items[index++] : null
        },
        done: () => {
            return index >= length
        }
    }
}

let iterator = helper([1, 2, "hello"]);
console.log(iterator.next()); // 1
console.log(iterator.next()); // 2
console.log(iterator.done()); // false
console.log(iterator.next()); // "hello"
console.log(iterator.done()); // true
console.log(iterator.next()); // "null"

