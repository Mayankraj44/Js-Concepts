const obj = {
    a: {
        b: {
            c: [1, 2, 3]
        }
    }
};

const get = (obj, path) => {
    path = path.replace(/\[/g, ".").replace(/\]/g, "")
    path = path.split(".")
    let result = obj
    for (let key of path) {
        if (key in result) {
            result = result[key]
        }
        else {
            result = undefined
            break
        }
    }
    return result
}

console.log(get(obj, 'a.b.c'));
console.log(get(obj, 'a.b.c.0'));
console.log(get(obj, 'a.b.c[1]'));
console.log(get(obj, 'a.b.c[3]'));


// Output:
// [1,2,3]
// 1
// 2
// undefined