import { server } from "./app"

server.listen({ port: 3000 }, (err, address) => {
  console.log(`Server is running on ${address}`)
})