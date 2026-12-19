//https://learnersbucket.com/examples/interview/execute-async-functions-in-series/


/*
    Input array can be promise or non promise -> Convert with Promise.resolve for non promise
    Execute one at a time so can use async await or execute next index promise in the finally block of promise

*/

const asyncTask = function (i) {
    return function () {
        return new Promise((resolve, reject) => {
            setTimeout(() => resolve(`Completing ${i}`), 100 * i)
        });
    }
}

const promises = [
    asyncTask(3),
    asyncTask(1),
    asyncTask(7),
    asyncTask(2),
    asyncTask(5),
    6
];

const asyncSeriesExecuter = async (promises) => {
    const arr = Array.from(promises)
    try {
        for (let i = 0; i < arr.length; i++) {
            if (typeof arr[i] === "function") {
                await arr[i]().then(console.log).catch(console.log)
            }
            else {
                console.log(arr[i])
            }

        }
    }
    catch (err) {
        console.log(err)
    }
}

asyncSeriesExecuter(promises);

Output:
"Completing 3"
"Completing 1"
"Completing 7"
"Completing 2"
"Completing 5"