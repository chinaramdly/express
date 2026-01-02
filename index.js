const express = require("express");
const fs = require("fs")

const app = express()

app.get("/employees", (req, res) => {
  fs.readFile("employees.json", (err, data) => {
    if (err) {
      res.send("Xəta baş verdi");
    } else {
      res.send(data)
    }
  });
});

app.listen(3000, ()=> {
  console.log("Server 3000 portunda işleyir")
})
