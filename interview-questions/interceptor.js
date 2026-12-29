const originalFetch = globalThis.fetch

const requestInterceptor = (args) => {
    console.log("Before Request", args)

}

const responseInterceptor = (resp) => {
    console.log("After response", resp)

}

globalThis.fetch = async function (...args) {
    requestInterceptor(args)
    const result = await originalFetch(...args)
    responseInterceptor(result)
    return result
}




fetch('https://jsonplaceholder.typicode.com/todos/1')
    .then(response => response.json())
    .then(json => console.log(json))

