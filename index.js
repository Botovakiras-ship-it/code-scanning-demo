const express = require("express");
const app = express();

const site = await Bun.file("./index.html").text();

app.get("/", async (req, res) => {
let userName = req.query.name || "World"; // Берем имя из URL (или World, если пусто)
let sanitizedUserName = userName.replace(/</g, "&lt;").replace(/>/g, "&gt;"); // Очищаем от скриптов
let greet = site.replace("%%USER_NAME%%", sanitizedUserName); // Вставляем безопасное имя  res.send(greet);
});

app.listen(8080, () => {
  console.log("The webpage is live on http://localhost:8080 :)");
});
