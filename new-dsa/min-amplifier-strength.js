/*
    You are given an integer array signal of length n, where signal[i] represents the minimum signal strength required by sensor i.

    Initially, every sensor has a signal strength of 0.

    You can install amplifiers at different sensor positions. Each amplifier has the same strength X and follows these rules:
    1. An amplifier installed at position i increases the signal strength of sensors from index i to min(n - 1, i + d) by exactly X.
    2. Multiple amplifiers can contribute to the same sensor. Their contributions are added together.
    3. You can install at most one amplifier at each position.
    4. You can install at most k amplifiers in total.
    Your task is to find the minimum possible amplifier strength X such that every sensor receives at least its required signal strength.

    If it is impossible to satisfy all sensors using at most k amplifiers, return -1.

    Constraints
    - 1 <= signal.length <= 10^5
    - 1 <= signal[i] <= 10^9
    - 0 <= d < signal.length
    - 0 <= k <= signal.length
    - X must be a positive integer.


    Input - 1 
    signal = [5];
    d = 0;
    k = 1;

    Output = 5


    Input - 2
    signal =[2, 4, 3, 5, 2]
    d = 1;
    k = 3;

    Output = 4

*/

var minimumAmplifierStrength = function (signal, d, k) {
    let len = signal.length
    let left = 1
    let right = signal.reduce((acc, num) => acc + num, 0)

    function canReachEnd(min) {

        const currentSignal = Array(len).fill(0)
        let active = 0
        let amplifierCount = 0
        for (let i = 0; i < len; i++) {
            active += currentSignal[i]
            if (signal[i] > active) {
                if (amplifierCount == k) return false
                //Add an amplifier here increase count and add strength to next d places
                amplifierCount++
                active += min
                if (i + d + 1 < len) {
                    currentSignal[i + d + 1] -= min;
                }
            }
            if (signal[i] > active) return false

        }
        return true
    }
    while (left < right) {
        let mid = left + Math.floor((right - left) / 2)

        if (canReachEnd(mid)) {
            right = mid
        }
        else {
            left = mid + 1
        }
    }
    return canReachEnd(left) ? left : -1;
};