const endorsements = [
    { skill: 'css', user: 'Bill' },
    { skill: 'javascript', user: 'Chad' },
    { skill: 'javascript', user: 'Bill' },
    { skill: 'css', user: 'Sue' },
    { skill: 'javascript', user: 'Sue' },
    { skill: 'html', user: 'Sue' }
];


function aggregate(arr, who, on) {
    const result = arr.reduce((acc, obj) => {
        if (acc[obj[who]] === undefined) {
            acc[obj[who]] = []
        }
        acc[obj[who]].push(obj[on])
        return acc
    }, {})
    const output = []
    for (let key in result) {
        output.push({ [who]: key, [on]: result[key] })
    }
    return output
}

console.log(aggregate(endorsements, "user", "skill"));

// Output:
// [
//   {
//     "user": "Bill",
//     "skill": [
//       "css",
//       "javascript"
//     ]
//   },
//   {
//     "user": "Chad",
//     "skill": [
//       "javascript"
//     ]
//   },
//   {
//     "user": "Sue",
//     "skill": [
//       "css",
//       "javascript",
//       "html"
//     ]
//   }
// ]