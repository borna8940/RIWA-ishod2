const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const port = 3000;

// Parser za JSON podatke
app.use(bodyParser.json());
// CORS
app.use(cors({ origin: '*' }))


app.post("/api/ime", (req, res) => {
    console.log("BODY:", req.body);
    const data = req.body;
    const ime = "Ispiši ime:" + data.ime;
    const prezime = "Ispiši prezime:" + data.prezime;
    console.log(ime, prezime);
    res.send("Ime je:" + data.ime + " " + data.prezime);
});

app.listen(port, function () {
    console.log('Node app is running on port ' + port);
});