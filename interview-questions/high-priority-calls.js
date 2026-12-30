//Now you had add a code to make the urgent callback run first in teh provided space 
// We will use queueMicroTask to add the callback in microtask queue which has higher prioroty in event loop than macrotask queue
// in which the settimeout goes 
// What goes inside microtask - promise.then .catch .finally queuMicroTask mutationObserver


let callback = () => {
    console.log("Callback 3")
    fetch('https://jsonplaceholder.typicode.com/todos/1')
        .then(response => response.json())
        .then(json => console.log(json))
}
let callback2 = () => {
    console.log("Callback 2")
    fetch('https://jsonplaceholder.typicode.com/todos/2')
        .then(response => response.json())
        .then(json => console.log(json))
}
let urgentCallback = () => {
    console.log("Urgent Callback")
    fetch('https://jsonplaceholder.typicode.com/todos/3')
        .then(response => response.json())
        .then(json => console.log(json))
}

console.log("Main program started");
setTimeout(callback, 0);
setTimeout(callback2, 10);
// Add code here 
queueMicrotask(urgentCallback)
// Code end

console.log("Main program exiting");
