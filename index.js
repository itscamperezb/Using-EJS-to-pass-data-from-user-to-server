import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index.ejs");
});

app.post("/submit", (req, res) => {
  const numberOfLetters =
    req.body["firstName"].length + req.body["lastName"].length;
  res.render("index.ejs", { numLetters: numberOfLetters });
});

app.listen(3000, () => {
  console.log(`El server esta corriendo en el port ${port}`);
});
