// https://learnersbucket.com/examples/interview/implement-maplimit-async-function/


const chop = (arr, pieceLength) => {
  const length = arr.length;
  if (isNaN(pieceLength) || pieceLength >= length || pieceLength < 1) return [arr]
  const result = []

  for (let i = 0; i < length; i += pieceLength) {
    result.push(arr.slice(i, i + pieceLength))
  }
  return result
}

const mapLimit = async (coll, limit, iteratee) => {
  // Make Array from collection 
  return new Promise((resolve, reject) => {
    const array = Array.from(coll)
    const arrParts = chop(array, limit)
    let final = arrParts.reduce((acc, part) => {
      return acc.then(val => {
        return new Promise((res, rej) => {
          const subResult = []
          let finished = 0

          part.forEach((e, ind) => {
            iteratee(e, (err, data) => {
              if (err) {
                reject(err)
              }
              else {
                finished++;
                subResult[ind] = data;
                if (finished === part.length) {
                  res([...val, ...subResult])
                }
              }
            })
          })
        })
      }
      )
    }, Promise.resolve([]))

    return final.then(val => resolve(val)).catch(err => reject(err))
  })

}



// // Input:
let numPromise = mapLimit([1, 2, 3, 4, 5], 1, function (num, callback) {
  setTimeout(function () {
    num = num * 2;
    console.log(num);
    callback(null, num);
  }, 2000 - num);
});

numPromise
  .then((result) => console.log("success:" + result))
  .catch(() => console.log("no success"));

// Output:
// /// first batch
// 2
// 4
// 6
// /// second batch
// 8
// 10
// /// final result
// "success: [2, 4, 6, 8, 10]


// Input:
// let numPromise2 = mapLimit([1, 2, 3, 4, 5], 1, function (num, callback) {
//   setTimeout(function () {
//     num = num * 2;
//     console.log(num);

//     // throw error
//     if (num === 6) {
//       callback(true);
//     } else {
//       callback(null, num);
//     }

//   }, 2000);
// });

// numPromise2
//   .then((result) => console.log("success:" + result))
//   .catch(() => console.log("no success"));

// Output:
// // first batch
// 2
// 4
// 6
// "no success"