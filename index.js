const express = require("express");
const mysql = require("mysql");
const { createServer } = require("node:http");
const { join } = require("node:path");
const { Server } = require("socket.io");

const mydb = {
    host: "localhost",
    user: "root",
    password: "",
    database: "chatbot"
};

const con = mysql.createConnection(mydb);
const app = express();
const server = createServer(app);
const io = new Server(server);

app.use(express.static(__dirname));

app.get("/", (req, res) => {
    res.sendFile(join(__dirname + "/index.html"));
});

con.connect((err) => {
    if (err) throw err;
    console.log("Connected to the database successfully.");
});

io.on('connection', (socket) => {
    socket.on('message', (msg) => {
        let sql = "SELECT * FROM chatbot WHERE query=? LIMIT 1;"
        con.query(sql, msg, (err, response) => {
            if (err) {
                socket.emit("error", "Database failed.");
                throw err;
            }
            if (response.length > 0) { 
                socket.emit("response", response[0].response);
                console.log("Sent response.")
            } else {
                socket.emit("response", "Sorry, I can't help with that.");
            }
        });
    });
});

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});