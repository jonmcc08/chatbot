// KÖR DENNA FÖRSTA GÅNGEN FÖR ATT SKAPA SAMMA DATABAS.

const mysql = require("mysql");

// Ändra inställningarna
const mydb = {
    host: "localhost", // Host-addressen, brukar vara localhost.
    user: "root", // Användarnamnet, ändras vid behov.
    password: "" // Lösernordet, ändras vid behov.
}

// Kan lägga till hur många queries med responses under!

const responses = [
    // Lägg till under med objektet som nedan:
    {
        prompt: "Hej",
        response: "Hej, jag är en Chattbot som är till för att hjälpa dig, vad behöver du hjälp med?"
    },
    {
        prompt: "Vem är du?", 
        response: "Jag är en Chattbot designerad för att hjälpa dig."
    },
    {
        prompt: "Vad är 1+1",
        response: "Det är 2."
    },
    {
        prompt: "Vad för kurs använder man SQL i?",
        response: "Webbserverprogrammering."
    }
]

const con = mysql.createConnection(mydb);

con.connect((err) => {
    if (err) throw err;
    console.log("Skapar databas...");
    con.query("CREATE DATABASE IF NOT EXISTS chatbot", (err, results) => {
        if (err) throw err;
        console.log("Skapade en databas med namn: chatbot.");
        con.query("USE chatbot", (err) => {
            if (err) throw err;

            console.log("Försöker skapa tabeller...");

            con.query("CREATE TABLE IF NOT EXISTS chatbot (id int AUTO_INCREMENT PRIMARY KEY, query VARCHAR(255), response VARCHAR(255), used INT(11) DEFAULT 0)", (err, results) => {
                if (err) throw err;
                console.log("Databasen klar!");

                console.log("Skapar promptsen...");
                responses.forEach(response => {
                    con.query(`INSERT INTO chatbot (query, response) VALUES ('${response.prompt}', '${response.response}')`, (err) => {
                        if (err) throw err;
                        console.log("Promptsen lyckades.")
                    });
                });

                con.end();
            });
        });
    });
});