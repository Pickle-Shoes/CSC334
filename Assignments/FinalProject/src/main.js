const express = require("express")
const dbloader = require("better-sqlite3")
const e = require("express")

const db = dbloader("data.db") //path is relative to node or the root of our project

const app = express()
app.use(express.json())
app.use(express.static("src/public"))

app.get("/api/projects/:id", (req, res) => { //update for new database table
    const id = parseInt(req.params.id)

    if(isNaN(id)){
        res.sendStatus(400);
        return;
    }

    try{
        const data = db.prepare("SELECT * FROM projects WHERE id = ?")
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

app.post("/api/projects", (req, res) =>{
    // const id = parseInt(req.params.id)
    // const project_title = req.params.project_title
    // const project_description = req.params.project_description

    //input validation goes here
    if (!req.body || !req.body.project_title){
        res.sendStatus(400)
        return
    }

    try{
        //error prone code 
        //code that relies on that
        
        const data = db.prepare("INSERT INTO projects (project_title, project_description) VALUES ($project_title, $project_description)")
        .run({
            project_title: req.body.project_title,
            project_description: req.body.project_description
        })
        
        const project = db.prepare("SELECT * FROM projects WHERE id = ?")
        .get(data.lastInsertRowid)        
        
        
        if(!project){
            res.sendStatus(404)
        }else{
            res.send(project)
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

app.delete("/api/projects/:id", (req, res) => {
    const id = parseInt(req.params.id)

    if(isNaN(id)){
        res.sendStatus(400);
        return;
    }

    try{
        const data = db.prepare("DELETE FROM projects WHERE id = ?")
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
            res.status(400).send("Resource does not exist") //tring to delete project that does not exist
        }else{
            res.sendStatus(500)
        }
    }

})

app.listen(3000)