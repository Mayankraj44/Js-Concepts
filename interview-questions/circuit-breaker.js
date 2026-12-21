// test function

// Version 1 where it uses setTimeout to stop the serivice 
const circuitBreaker = (fn, retires, serviceCloseTime) => {
    let closeTimeId = null
    let numberOfCalls = 0
    return function (...args) {
        if (closeTimeId !== null) {
            console.log("service is not available")
        }
        try {
            numberOfCalls++
            const result = fn(...args)
            numberOfCalls = 0
            return result
        }
        catch (err) {
            console.log("error")

            if (numberOfCalls == retires) {
                closeTimeId = setTimeout(() => {
                    closeTimeId = null
                    numberOfCalls = 0
                }, serviceCloseTime)
            }
        }
    }

}

// Uses JS Date so doesnt depend on settimeout cause it doesnt guartenee that service will be open at exactly at serviceCloseTime
const circuitBreakerV2 = (fn, retires, serviceCloseTime) => {
    let serviceEndTime = 0
    let numberOfCalls = 0
    return function (...args) {
        const currentTime = Date.now()
        if (currentTime < serviceEndTime) {
            console.log("service is not available")
            return
        }
        if (serviceEndTime !== 0) {
            serviceEndTime = 0
            numberOfCalls = 0
        }
        try {
            const result = fn(...args)
            numberOfCalls = 0
            return result
        }
        catch (err) {
            numberOfCalls++
            console.log("error")
            if (numberOfCalls == retires) {
                serviceEndTime = Date.now() + serviceCloseTime
            }
        }
    }
}

const testFunction = () => {
    let count = 0;

    return function () {
        count++;
        if (count < 4) {
            throw "failed";
        } else {
            return "hello";
        }
    }
};


let t = testFunction();
let c = circuitBreakerV2(t, 3, 200);

c(); // "error"
c(); // "error"
c(); // "error"

// service is closed for 200 MS
c(); // "service unavailable" 
c(); // "service unavailable"
c(); // "service unavailable"
c(); // "service unavailable"
c(); // "service unavailable"

// service becomes available after 300ms
setTimeout(() => { console.log(c()); }, 300); // "hello";