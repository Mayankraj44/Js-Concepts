
// return a object cause .value() method is accessible on this 
// Working with 1 ,2 3, 4 parameter and nesting of execution is also allowed 
// Value is being return on .value() method
// 1 2 3 cant be acheieved easily using return a new function and attaching a value method to it 
// cause if also an object 
// Object.prototype.valueOf() is a built-in method that returns the primitive value associated with a specified object
// We can override it to return the value of our choice

function add(...nums1) {
    let sum = nums1.reduce((acc, num) => acc + num, 0)
    function returnFunc(...nums2) {
        sum = nums2.reduce((acc, num) => acc + num, sum)
        return returnFunc
    }
    returnFunc.value = function () {
        return sum
    }
    returnFunc.valueOf = function () {
        return sum
    }
    return returnFunc


}

console.log(add(1)(2).value())
console.log(add(1, 2)(3).value())
console.log(add(1)(2)(3).value())
console.log(add(1)(2) + 3)


// add(1)(2).value() = 3;
// add(1, 2)(3).value() = 6;
// add(1)(2)(3).value() = 6;
// add(1)(2) + 3 = 6;