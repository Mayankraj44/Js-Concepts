// Input:
const val = { salary: 10000 };

const getSalary = (person) => person.salary
const addBonus = (netSalary) => netSalary + 1000;
const deductTax = (grossSalary) => grossSalary - (grossSalary * .3);


const pipe = (...fns) => {
    return function (val) {
        return fns.reduce((value, fn) => fn(value), val)
    }
}

const result = pipe(
    getSalary,
    addBonus,
    deductTax
)(val);
console.log(result)

// Output:
// 7700