const os = require('os')
const { cursorTo } = require('readline')
//info about user

const user = os.userInfo()
console.log(user)

console.log(`the system Uptiem ${os.uptime()}`)
const currentOS = {
  name: os.type(),
  release: os.release(),
  totalMem: os.totalmem(),
  freeMem: os.freemem(),  
  
}
console.log(currentOS)