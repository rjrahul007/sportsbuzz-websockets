import experss from "express";

const app = experss();
const port = 8000;

app.use(experss.json());

app.get("/", (req, res) => {
  res.send("Hello from Express server!");
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
