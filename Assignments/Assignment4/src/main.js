const express = require("express")
const dbloader = require("better-sqlite3")
const e = require("express")

const db = dbloader("data.db") //path is relative to node or the root of our project

const app = express()
app.use(express.json())
app.use(express.static("src/public"))

app.get("/api/users/:id", (req, res) => {
    const id = parseInt(req.params.id)

    if(isNaN(id)){
        res.sendStatus(400);
        return;
    }

    const data = db.prepare("SELECT * FROM users WHERE id = ?")
        .get(id)

    if(!data){
        res.sendStatus(404);
    }else{
        res.send(data);
    }

})