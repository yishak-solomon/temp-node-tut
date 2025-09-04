const http = require('http')

const server = http.createServer((req, res) => {
 if(req.url === '/'){
  res.end('welcome back')
 }
 else if(req.url === "/about"){
  res.end('here is our short his history')
 }else{
    res.end(`
  <h1>Ooops!</h1>
  <p> can't find your history</p>
  <a href="/">go home</a>
  `)
    }

})
server.listen(5000)