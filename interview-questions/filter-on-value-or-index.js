const arr = [
    { name: "Amir", id: "1" },
    { name: "Samlan", id: "2" },
    { name: "Shahrukh", id: "0" },
];


const filterObject = (arr, value) => {
    if (typeof value === 'number') {
        return arr[value]
    }
    for (let item of arr) {
        // console.log(item)
        for (let key in item) {
            if (item[key] === value) {
                return item
            }
        }
    }
    return undefined

}

console.log(filterObject(arr, 0));
console.log(filterObject(arr, "Amir"));
console.log(filterObject(arr, "0"));
console.log(filterObject(arr, "-1"));

// { name: "Amir", id: "1" }
// { name: "Amir", id: "1" }
// { name: "Shahrukh", id: "0" }
// undefined