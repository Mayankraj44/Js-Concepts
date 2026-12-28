// https://learnersbucket.com/examples/interview/set-object-value-at-the-string-path/



const object = { 'a': [{ 'b': { 'c': 3 } }] };


const set = (obj, path, value) => {
    if (typeof path === "string") {
        // Replace all [ with . and replace all ] with ""
        path = path.replace(/\[/g, ".").replace(/\]/g, "")
        path = path.split(".")
    }
    // Now check the path is exist then update value else add the value
    let result = obj
    for (let i = 0; i < path.length - 1; i++) {
        const key = path[i]

        if (typeof result[key] !== "object" || result[key] === null) {
            console.log("Entry ")
            if (isNaN(path[i + 1])) {
                result[key] = {}

            }
            else {
                result[key] = []
            }

        }
        result = result[key]

    }
    result[path.at(-1)] = value
}

// set(object, 'a[0].b.c', 4);
// console.log(object.a[0].b.c);
// // 4

// set(object, ['x', '0', 'y', 'z'], 5);
// console.log(object.x[0].y.z);
// 5

console.log(object)

const obj = {
    users: {
        0: {
            name: "Rahul"
        }
    }
};
console.log(obj)
set(obj, "users[0].age", 25);
console.log(obj)