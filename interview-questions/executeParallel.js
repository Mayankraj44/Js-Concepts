
// https://learnersbucket.com/examples/interview/execute-async-functions-in-parallel-javascript/?




function createAsyncTask() {
    const value = Math.floor(Math.random() * 10);
    return function (callback) {
        setTimeout(() => {
            callback(value);
        }, value * 1000);
    };
}

const asyncParallel = (list, callback) => {
    try {
        const array = Array.from(list)
        const result = Array.from({ length: array.length })
        let finishCount = 0
        list.forEach((task, index) => {
            task((val) => {
                finishCount++
                result[index] = val;
                if (finishCount === array.length) {
                    callback(result)
                }
            })
        });
    }
    catch (err) {
        callback("Some Error Occured")
    }
}

// Input:
// const taskList = [
//     createAsyncTask(),
//     createAsyncTask(),
//     createAsyncTask(),
//     createAsyncTask(),
//     createAsyncTask(),
//     createAsyncTask()
// ];

// asyncParallel(taskList, result => {
//     console.log('results', result);
// });

// Output: Numbers can varies as using Math.random
// "results" // [object Array] (6)
// [1,6,7,7,9,9]


const sequenceExecution = (task, callback) => {
    const result = []

    function next(index) {
        if (index === task.length) {
            return callback(result)
        }
        task[index]((val) => {
            result.push(val)
            return next(index + 1)
        })
    }

    return next(0)
}

// const taskList2 = [
//     createAsyncTask(),
//     createAsyncTask(),
//     createAsyncTask()
// ];

// sequenceExecution(taskList2, result => {
//     console.log('results', result);
// });



function createAsyncTaskPromise() {
    const value = Math.floor(Math.random() * 10);
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (value < 5) {
                reject(`Error ${value}`);
            } else {
                resolve(value * 1000);
            }
        }, value * 1000);
    });
}

function asyncParallelPromise(list, callback) {
    const result = []
    const errors = []
    let completedCount = 0
    list.forEach((promise, ind) => {
        Promise.resolve(promise).then(val => {
            result.push(val);
        }).catch(err => {
            errors.push(err)
        }).finally(() => {
            completedCount++;
            if (completedCount === list.length) {
                callback(errors, result)
            }
        })
    })
}

const taskList3 = [
    createAsyncTaskPromise(),
    createAsyncTaskPromise(),
    createAsyncTaskPromise(),
    createAsyncTaskPromise(),
    createAsyncTaskPromise(),
    createAsyncTaskPromise()
];

asyncParallelPromise(taskList3, (error, result) => {
    console.log("errors", error);
    console.log("results", result);
});


//errors (4) ["Error 0", "Error 1", "Error 1", "Error 2"]
//results (2) [5000, 9000]