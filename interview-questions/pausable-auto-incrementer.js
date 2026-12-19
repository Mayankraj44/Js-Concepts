/*
Create a pausable auto incrementer in JavaScript, which takes an initial value 
and steps as input and increments the initial value with given steps every second.
The incrementer can be paused and resumed back.
*/

// Using setTimeout we can increment the value every second 
// Now to pause it we need to return a pause and resume function 
// a timerId which is used by pause function to stop the set interval
// the sameTimerid updated by resume function 


const timer = (initial = 0, step = 1) => {
    let value = initial
    let timerId = null

    const startTimer = () => {
        timerId = setInterval(() => {
            console.log(value)
            value += step

        }, 1000)
    }
    return {
        stopTimer: () => {
            clearInterval(timerId)
            timerId = null
        },
        startTimer: () => {
            if (timerId !== null) {
                console.log("Incrementor is not paused")
            }
            else {
                startTimer()
            }
        }
    }
}

const timerObj = timer(10, 10);
//start
timerObj.startTimer();

//stop
setTimeout(() => {
    timerObj.stopTimer();
}, 6000);
