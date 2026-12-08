import http from "node:http";
import { server as wisp } from "@mercuryworkshop/wisp-js/server";

const port = parseInt(process.env.PORT || "8080", 10);

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Onyx Wisp Server Running");
});

server.on("upgrade", (req, socket, head) => {
  wisp.routeRequest(req, socket, head);
});

server.listen(port, () => {
  console.log(`Wisp server listening on port ${port}`);
});
