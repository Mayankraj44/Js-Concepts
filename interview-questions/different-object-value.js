let obj = {
    i: 0
};

// Use Object.define Property to change the object property 

// let value = obj.i
// Object.defineProperty(obj, 'i', {
//     get() {
//         return ++value
//     }
// })


console.log(obj.i); // 1
console.log(obj.i); // 2
console.log(obj.i); // 3


// Or user Proxy 
const proxy = new Proxy(obj, {
    get(target, property) {
        target[property]++
        return target[property]
    }
})



console.log(proxy.i); // 1
console.log(proxy.i); // 2
console.log(proxy.i); // 3


