const path = require('path')
console.log(path.sep)

const felePath = path.join('/content', 'subfolder', 'test.txt')
console.log(felePath)

const base = path.basename(felePath)
console.log(base)

const absolute = path.resolve(__dirname, 'content', 'subfolder', 'test.txt')
console.log(absolute)