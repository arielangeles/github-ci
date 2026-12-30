const http = require("node:http");

const server = http.createServer((req, res) => {
  const routes = {
    "/healthz": { status: "not-ok" },
    "/version": { sha: process.env.GIT_SHA || "dev" },
  };
  const body = routes[req.url];
  res.writeHead(body ? 200 : 404, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body || { error: "not found" }));
});

if (require.main === module) server.listen(8080);
module.exports = server;
