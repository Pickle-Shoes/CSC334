const express = require("express")
const dbloader = require("better-sqlite3")
const e = require("express")

const db = dbloader("data.db") //path is relative to node or the root of our project

const app = express()
app.use(express.json())
app.use(express.static("src/public"))

app.get("/api/users/all", (_req, res) => {

    try{    
        const data = db.prepare("SELECT * FROM users")
            .all()

        if(!data){
            res.sendStatus(404);
        }else{
            res.send(data);
        }
    }
    catch(err){
        console.log(err)
    
        if(err.code == "SQLITE_ERROR"){
            res.status(500).send("Table does not exist")
        }else{
            res.sendStatus(500)
        }
    }

})  

app.get("/api/users/:id", (req, res) => {
    const id = parseInt(req.params.id)

    if(isNaN(id)){
        res.sendStatus(400);
        return;
    }

    try{
        const data = db.prepare("SELECT * FROM users WHERE id = ?")
            .get(id)

        if(!data){
            res.sendStatus(404);
        }else{
            res.send(data);
        }
    }
    catch(err){
        console.log(err)
    
        if(err.code == "SQLITE_ERROR"){
            res.status(500).send("ID does not exist")
        }else{
            res.sendStatus(500)
        }
    }

})



// POST /api/users
// email: string
// username: string?

app.post("/api/users", (req, res) =>{
    // const id = parseInt(req.params.id)
    // const email = req.params.email
    // const username = req.params.username

    //input validation goes here
    if (!req.body || !req.body.email){
        res.sendStatus(400)
        return
    }

    try{
        //error prone code 
        //code that relies on that
        
        const data = db.prepare("INSERT INTO users (email, username) VALUES ($email, $username)")
        .run({
            email: req.body.email,
            username: req.body.username
        })
        
        const user = db.prepare("SELECT * FROM users WHERE id = ?")
        .get(data.lastInsertRowid)        
        
        
        if(!user){
            res.sendStatus(404)
        }else{
            res.send(user)
        }
    } catch(err){
        console.log(err)
    
        if(err.code == "SQLITE_CONSTRAINT_UNIQUE"){
            res.status(400).send("resource already exists")
        }else{
            res.sendStatus(500)
        }
    }
})


app.delete("/api/users/:id", (req, res) => {
    const id = parseInt(req.params.id)

    if(isNaN(id)){
        res.sendStatus(400);
        return;
    }

    try{
        const data = db.prepare("DELETE FROM users WHERE id = ?")
            .run(id)

        if(!data){
            res.sendStatus(200);
        }else{
            res.send(data);
        }
    }
    catch(err){
        console.log(err)
    
        if(err.code == "SQLITE_ERROR"){
            res.status(400).send("Resource does not exist") //tring to delete user that does not exist
        }else{
            res.sendStatus(500)
        }
    }
})


//patch request
//updated username: string
//updated email: string (must be unique)
app.patch("/api/users/:id", (req, res) => {
    const id = parseInt(req.params.id)

    if (!req.body || !req.body.email){
        res.sendStatus(400)
        return
    }

    if(isNaN(id)){
        res.sendStatus(400);
        return;
    }

    try{
        //error prone code 
        //code that relies on that
        
        const data = db.prepare("UPDATE users SET email = $email, username = $username WHERE id = $id")
        .run({
            email: req.body.email,
            username: req.body.username,
            id
        })
     
        const user = db.prepare("SELECT * FROM users WHERE id = ?")
            .get(id)       
        
        if(!user){
            res.sendStatus(404)
        }else{
            res.send(user)
        }
    }catch(err){
        console.log(err)
    
        if(err.code == "SQLITE_CONSTRAINT_UNIQUE"){
            res.status(400).send("resource already exists")
        }else{
            res.sendStatus(500)
        }
    }

})

app.listen(3000)