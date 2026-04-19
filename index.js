import http from "http";

const app = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    res.end("Hello Devops");
  }
});

const port = 5001;

app.listen(port, () => {
  console.log(`Server is on port ${port}/${new Date()}`);
  console.log(`Server is on port ${port}/${Math.round(Math.random() * 100)}`);
});
