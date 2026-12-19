// function CALC() {

//     return {
//         add: function (num) {
//             this.total += num;
//             return this
//         },
//         subtract: function (num) {
//             this.total -= num;
//             return this
//         },
//         divide: function (num) {
//             this.total /= num;
//             return this
//         },
//         multiply: function (num) {
//             this.total *= num;
//             return this
//         },
//         total: 0
//     }
// }

function CALC() {

    this.total = 0
    this.add = function (num) {
        this.total += num
        return this
    }
    this.subtract = function (num) {
        this.total -= num
        return this
    }
    this.divide = function (num) {
        this.total /= num
        return this
    }
    this.multiply = function (num) {
        this.total *= num
        return this
    }

}

// Input:
const calculator = new CALC();
calculator.add(10).subtract(2).divide(2).multiply(5);
console.log(calculator.total);

/* 
Output:
20
*/