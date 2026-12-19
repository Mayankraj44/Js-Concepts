function computeAmount() {
    this.num = 0;
    this.value = () => this.num;
    this.hundred = function (amount) {
        this.num += amount * (100)
        return this
    }
    this.thousand = function (amount) {
        this.num += amount * (1000)
        return this
    }
    this.lacs = function (amount) {
        this.num += amount * (100000)
        return this
    }
    this.crore = function (amount) {
        this.num += amount * (10000000)
        return this
    }
    return this

}


// Input:
const amount = computeAmount().lacs(15).crore(5).crore(2).lacs(20).thousand(45).crore(7).value();
console.log(amount)

// Output:
// 143545000