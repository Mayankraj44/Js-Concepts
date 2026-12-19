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
const wait = async (time) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve()
        }, time)
    })
}

function retryWithDelay(fn, retries, delay) {
    return new Promise((resolve, reject) => {
        return fn().then(resolve).catch(() => {
            if (retries > 0) {
                return wait(delay).then(() => retryWithDelay(fn, retries - 1, delay)).then(resolve).catch(reject)
            }
            return reject("Retry Failed")
        }
        )
    })
}



const test = async () => {
    await retryWithDelay(getTestFunc(), 10, 100);
    console.log('success');
    await retryWithDelay(getTestFunc(), 3, 100);
    console.log('will fail before getting here');
}

// Print the result
test().catch(console.error);

Output:
"success" // 1st test
"Retry failed" //2nd test