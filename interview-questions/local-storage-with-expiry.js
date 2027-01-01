

// will not work in node js run in js script for html

window.myLocalStorage = {
    setItem(key, value, expiryTime) {
        const resultObj = { result: value }
        if (expiryTime) {
            resultObj.expiryTime = Date.now() + expiryTime
        }
        localStorage.setItem(key, JSON.stringify(resultObj))

    },
    getItem(key) {
        let value = localStorage.getItem(key)
        if (value) {
            value = JSON.parse(value)
            if (value?.expiryTime < Date.now()) {
                localStorage.removeItem(key)
                console.log(
                    "No key is present "
                )
                return
            }
            else {
                return value?.result
            }

        }
        else {
            console.log(
                "No key is present "
            )
        }
    },
    removeItem(key) {
        window.localStorage.removeItem(key);
    },

    // clear the storage
    clear() {
        window.localStorage.clear();
    }

}


myLocalStorage.setItem('foo', 'bar', 30 * 1000);

// after 2 seconds
console.log(myLocalStorage.getItem('foo'));
// null