// https://learnersbucket.com/examples/interview/fetch-with-timeout-javascript/


function fetchWithTimeout(url, timeout) {
    return new Promise((resolve, reject) => {
        const controller = new AbortController()
        const signal = controller.signal
        let timeoutId = setTimeout(() => {
            controller.abort()
            timeoutId = null
        }, timeout)

        fetch(url, { signal }).then(resolve).catch(reject).finally(() => {
            clearTimeout(timeoutId)
        })
    })
}


fetchWithTimeout('https://jsonplaceholder.typicode.com/todos/1', 1000).then((resp) => {
    console.log(resp);
}).catch((error) => {
    console.error(error);
});

// Aborted
// error