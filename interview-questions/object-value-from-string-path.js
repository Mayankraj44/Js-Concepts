// https://learnersbucket.com/examples/interview/get-object-value-from-the-string-path/
// given a nested object or an array of objects or arrays and a string path, we have to implement a function that will return the value at the given path.


const get = (obj, strPath) => {
    let path = strPath.replaceAll("[", ".")
    path = path.replaceAll("]", "")

    const keys = path.split(".").filter(Boolean)
    let curr = obj;
    for (let key of keys) {
        curr = curr[key]
        if (curr === undefined) {
            return undefined
        }
    }
    return curr
}




console.log(get({ developer: "Software Engineer" }, "developer"));
console.log(get({ developer: { firstName: "Tom", lastName: "Cruz" } }, "developer.lastName"));
console.log(get([{ developer: "Tom" }, { count: [0, 1] }], "[1].count[0]"));
console.log(get([{ developer: "Tom" }, [0, null]], "[1][1]"));
console.log(get([{ developer: "Tom" }, [0, null]], "[1][3]"));

// Output:
'Software Engineer'
'Cruz'
'0'
null
undefined
