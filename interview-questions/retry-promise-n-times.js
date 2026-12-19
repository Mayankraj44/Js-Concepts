// https://learnersbucket.com/examples/interview/retry-promises-n-number-of-times-in-javascript/
// Implement a function in JavaScript that retries promises N number of times with a delay between each call.

const getTestFunc = () => {
    let callCounter = 0;
    return async () => {
        callCounter += 1;
        // if called less than 5 times
        // throw error
        if (callCounter < 5) {
            throw new Error('Not yet');
        }
    }
}

const wait = (delay) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve()
        }, delay)
    })
}

const retryWithDelay = (fn, retries, delay, finalError) => {
    return new Promise((resolve, reject) => {
        return fn().then(resolve).catch((err) => {
            if (retries > 0) {
                return wait(delay).then(() => retryWithDelay(fn, retries - 1, delay, finalError)).then(resolve).catch(reject)
            }
            reject(finalError)
        })
    })
}




const test = async () => {
    await retryWithDelay(getTestFunc(), 10, 100, finalError = 'Retry failed');
    console.log('success');
    await retryWithDelay(getTestFunc(), 3, 100, finalError = 'Retry failed');
    console.log('will fail before getting here');
}

// Print the result
test().catch(console.error);

Output:
"success" // 1st test
"Retry failed" //2nd test