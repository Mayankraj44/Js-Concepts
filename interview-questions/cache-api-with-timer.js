/* https://learnersbucket.com/examples/interview/cached-api-call-with-expiry-time/

Implement a function in JavaScript that caches the API response for the given amount of time.
If a new call is made between that time, the response from the cache will be returned,
else a fresh API call will be made.

*/

const generateKey = (path, config = {}) => {
    config = config ?? {};
    // Cause config can be undefined or null and Object.keys(will throw error for them)
    try {
        const key = Object.keys(config).sort().reduce((result, key) => {
            result[key] = JSON.stringify(config[key])
            return result
        }, {})
        return path + "?" + key
    }
    catch (err) {
        return path + "?" + JSON.stringify(config)
    }
}

const cachedApiCall = (cacheTime) => {
    let cache = {}
    return async function (...args) {
        const cacheKey = generateKey(...args)
        const cacheResponse = cache[cacheKey]
        if (cacheResponse && Date.now() <= cacheResponse.expiryTime) {
            console.log("Returning Cached Response")
            return cacheResponse.value
        }
        try {
            console.log("Making New Api Call")
            const result = await fetch(...args);
            const response = await result.json()
            if (result.ok) {
                // result.ok generally is true when status code is in range 200-299 else false
                cache[cacheKey] = { expiryTime: Date.now() + cacheTime, value: response }

            }
            return response


        }
        catch (err) {
            // We are not caching if the api is failed
            // console.log("Api failed due to some reason ", err)
            return err
        }
    }

}

const call = cachedApiCall(1500);

// first call
// an API call will be made and its response will be cached
call('https://jsonplaceholder.typicode.com/todos/1', { a: null }).then((a) => console.log(a)).catch(err => console.log(err));
//"making new api call"
/*
{
  "userId": 1,
  "id": 1,
  "title": "delectus aut autem",
  "completed": false
}
*/

// cached response will be returned
// it will be quick
setTimeout(() => {
    call('https://jsonplaceholder.typicode.com/todos/1', null).then((a) => console.log(a)).catch(err => console.log(err));
}, 700);
/*
{
  "userId": 1,
  "id": 1,
  "title": "delectus aut autem",
  "completed": false
}
*/

// a fresh API call is made
// as time for cached entry is expired
setTimeout(() => {
    call('https://jsonplaceholder.typicode.com/todos/1', {}).then((a) => console.log(a)).catch(err => console.log(err));
}, 2000);
//"making new api call"
/*
{
  "userId": 1,
  "id": 1,
  "title": "delectus aut autem",
  "completed": false
}
*/