const http = require("http");
const { read_file, write_file } = require("./kk-manager/file-manager.js");


function sendJson(res, data, status = 200) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(data));
}


function handleGet(res, fileName) {
  const data = read_file(fileName);
  sendJson(res, data);
}

const app = http.createServer((req, res) => {

 
  if (req.url === "/dard" && req.method === "GET") {
    return handleGet(res, "dard.json");
  }

  if (req.url === "/lk" && req.method === "GET") {
    return handleGet(res, "lk.json");
  }

  if (req.url === "/km" && req.method === "GET") {
    return handleGet(res, "km.json");
  }

  if (req.url === "/jm" && req.method === "GET") {
    return handleGet(res, "jm.json");
  }

  if (req.url === "/hn" && req.method === "GET") {
    return handleGet(res, "hn.json");
  }

  if (req.url === "/get_all_products" && req.method === "GET") {
    return handleGet(res, "product.json");
  }

  if (req.url === "/add_user" && req.method === "POST") {
    req.on("data", (chunk) => {
      const data = JSON.parse(chunk);
      const fileData = read_file("user.json");

      fileData.push(data);
      write_file("user.json", fileData);

      sendJson(res, { message: "Added new user" }, 201);
    });
    return;
  }


  if (req.url === "/add_product" && req.method === "POST") {
    req.on("data", (chunk) => {
      const data = JSON.parse(chunk);
      const fileData = read_file("product.json");

      fileData.push(data);
      write_file("product.json", fileData);

      sendJson(res, { message: "Added new product" }, 201);
    });
    return;
  }


  sendJson(res, { error: "Route not found" }, 404);
});

app.listen(3000, () => {
  console.log("server is running at : 3000");
});
