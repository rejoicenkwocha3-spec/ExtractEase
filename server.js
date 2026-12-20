// Entry file for Hostinger Node.js hosting (and any host that needs a start file).
const { createServer } = require("http");
const next = require("next");
const port = parseInt(process.env.PORT || "3000", 10);
const app = next({ dev: false, hostname: "0.0.0.0", port });
const handle = app.getRequestHandler();
app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(port, () => console.log(`ExtractEase ready on :${port}`));
});
