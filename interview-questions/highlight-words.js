// Combine the highlighted word if they are overlapping


function highlight(str, keywords) {
    const uniqueWords = new Set(keywords)
    let words = str.split(" ")
    const result = words.map((word) => {
        let output = ""
        if (uniqueWords.has(word)) {
            output = `<strong>${word}</strong>`
        }
        else {
            // Check for every combination 
            for (let i = 0; i < word.length; i++) {
                const prefix = word.substring(0, i + 1)
                const suffix = word.substring(i + 1)
                if (uniqueWords.has(prefix) && uniqueWords.has(suffix)) {
                    output = `<strong>${word}</strong>`
                    break
                }
                else if (uniqueWords.has(prefix) && !uniqueWords.has(suffix)) {
                    output = `<strong>${prefix}</strong>${suffix}`
                }
                else if (!uniqueWords.has(prefix) && uniqueWords.has(suffix)) {
                    output = `${prefix}<strong>${suffix}</strong>`
                }
            }

        }
        return output === "" ? word : output
    })
    return result.join(" ")

}

const str = "Ultimate JavaScript / FrontEnd <Guide";
const words = ['Front', 'End', 'JavaScript', "ide", "<strong>"];




console.log(highlight(str, words));

// Ultimate <strong>JavaScript</strong> / <strong>FrontEnd</strong> <Gu<strong>ide</strong>