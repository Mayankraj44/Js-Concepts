async function a() {
    return Promise.resolve("A")
}
async function b() {
    return await Promise.resolve("B")
}
async function c() {
    return "C"
}


a().then(console.log)
b().then(console.log)
c().then(console.log)