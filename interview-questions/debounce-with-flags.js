/* Implements debounce function with expects delay time and flag for leading and trailing
    Trailing option is the calssic deboucen where function execution happends at the end
    Leading option is where function is executed on the call itself then timer runs untill that time is expired if 
    any subsequent calls is made in the timer period the will not be executed and reset the timer 
    if both are true then call will happen at start and end both but in between that timer period and call will
    not get executed immediately 

*/

function debounce(fn, delay, { trailing = true, leading = false }) {
    let timerId = null;

    return function (...args) {
        let isFirstCall = timerId === null
        clearTimeout(timerId)
        const context = this

        if (leading && isFirstCall) {
            fn.apply(context, args)
        }

        timerId = setTimeout(() => {
            if (trailing && !isFirstCall) {
                fn.apply(context, args)
            }
            timerId = null
        }, delay)
    }
}