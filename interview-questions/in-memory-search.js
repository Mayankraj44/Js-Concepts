// https://learnersbucket.com/examples/interview/implement-an-in-memory-search-engine/



class InMemorySearch {
    constructor() {
        this.documents = new Map()
    }

    doesDocExist(docName) {
        return this.documents.has(docName)
    }
    getDocumentData(docKey) {
        if (!this.doesDocExist(docKey)) return null
        return this.documents.get(docKey)
    }
    addDocuments(docKey, ...lists) {
        if (!this.doesDocExist(docKey)) {
            this.documents.set(docKey, [])
        }
        this.documents.set(docKey, [...this.getDocumentData(docKey), ...lists])

        // console.log(doc)
    }
    search(docKey, callback, sort = {}) {
        if (!this.doesDocExist) return "No document Found"
        const doc = this.getDocumentData(docKey)


        const items = doc.filter(callback)
        if (sort) {
            const { key, asc } = sort
            return items.sort((a, b) => {
                if (asc) {
                    return a[key] - b[key]
                }
                else {
                    return b[key] - a[key]
                }
            })
        }
        return items
    }

}

const searchEngine = new InMemorySearch();
searchEngine.addDocuments('Movies',
    { name: 'Avenger', rating: 8.5, year: 2017 },
    { name: 'Black Adam', rating: 8.7, year: 2022 },
    { name: 'Jhon Wick 4', rating: 8.2, year: 2023 },
    { name: 'Black Panther', rating: 9.0, year: 2022 }
);
console.log(searchEngine.search('Movies', (e) => e.rating > 8.5, { key: 'rating', asc: false }));

/*
[
  {
    "name": "Black Panther",
    "rating": 9,
    "year": 2022
  },
  {
    "name": "Black Adam",
    "rating": 8.7,
    "year": 2022
  }
]
*/