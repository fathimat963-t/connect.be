const jsonserver = require("json-server");
//imprt jsomserver that is already installed
const server =  jsonserver.create();
//create a server using json server
server.use(jsonserver.defaults())
//return middlewares used by json.server
//middlewares-jsom parsing,.securities etc
const route = jsonserver.router('db.json')
//tell where the data to be stored
server.use(route)
server.listen(3000,()=>{
    console.log('server is running in port',3000)
})