/*
    Problem Statement
    A company operates a fleet of autonomous delivery drones across a city.

    Each drone must complete a sequence of n delivery routes. Every route consumes a certain amount of battery energy, represented by the array energy.

    Before starting a delivery route, the drone must have enough battery to complete that route. The drone cannot partially complete a route.

    The company has a special battery charging station that can recharge the drone between routes. However, due to operational restrictions, the drone can recharge at most k times during its entire journey.

    You are given:
    - An integer array energy, where energy[i] represents the battery required for route i.
    - An integer k, representing the maximum number of recharges allowed.
    The drone starts with a fully charged battery.

    Your task is to find the minimum battery capacity required to complete all routes in their given order using at most k recharges.

    Important rules:
    1. Routes must be completed in the given order.
    2. The drone cannot recharge in the middle of a route.
    3. Recharging restores the battery to its maximum capacity.
    4. The drone may recharge between any two consecutive routes.
    5. The initial full charge does not count as a recharge.
    Return the minimum battery capacity that allows the drone to complete all routes.

    Input:
    energy = [4, 3, 6, 2, 5]
    k = 1

    Output:
    13

    Input:
    energy = [2, 2, 2, 2, 2]
    k = 2

    Output:
    4

*/

/**
 * @param {number[]} energy
 * @param {number} k
 * @return {number}
 */
var minimumBatteryCapacity = function (energy, k) {
    let left = 0
    let right = 0
    for (let num of energy) {
        right += num
        if (num > left) {
            left = num
        }
    }
    function canDeliver(minCharge) {
        let rechargeCount = 0
        let charge = minCharge
        for (let required of energy) {
            if (required > charge) {
                if (rechargeCount == k) return false
                charge = minCharge
                rechargeCount++
            }
            charge -= required
        }
        return true
    }
    while (left < right) {
        let mid = left + Math.floor((right - left) / 2)
        if (canDeliver(mid)) {
            right = mid
        }
        else {
            left = mid + 1
        }
    }
    return left
};

console.log(minimumBatteryCapacity([4, 3, 6, 2, 5], 1))
console.log(minimumBatteryCapacity([2, 2, 2, 2, 2], 2))
