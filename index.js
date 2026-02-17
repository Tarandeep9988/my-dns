const dgram = require("node:dgram");

const server = dgram.createSocket("udp4");


server.on('message', (msg, rinfo) => {
  console.log({
    msg: msg.toString(),
    rinfo,
  });
})

const PORT = 2000;

server.bind(PORT, () => {
  console.log(`DNS Server is running on port ${PORT}`);
  
})