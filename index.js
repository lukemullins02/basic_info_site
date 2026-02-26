const axios = require("axios");
const http = require("node:http");
const PORT = 8080;
const fs = require("node:fs");

const server = http.createServer();

server.on("request", (request, res) => {
  if (request.url === "/") {
    fs.readFile("index.html", function (error, data) {
      if (error) {
        res.writeHead(404);
        res.write("Error File Not Found");
      } else {
        res.write(data);
      }
    });
  } else if (request.url === "/about") {
    fs.readFile("about.html", function (error, data) {
      if (error) {
        res.writeHead(404);
        res.write("Error File Not Found");
      } else {
        res.write(data);
      }
    });
  } else if (request.url === "/contact-me") {
    fs.readFile("contact-me.html", function (error, data) {
      if (error) {
        res.writeHead(404);
        res.write("Error File Not Found");
      } else {
        res.write(data);
      }
    });
  } else {
    fs.readFile("404.html", function (error, data) {
      if (error) {
        res.writeHead(404);
        res.write("Error File Not Found");
      } else {
        res.write(data);
      }
    });
  }
});

server.listen(PORT, function (error) {
  if (error) {
    console.log("Something went wrong", error);
  } else {
    console.log("Server listening on port " + PORT);
  }
});
