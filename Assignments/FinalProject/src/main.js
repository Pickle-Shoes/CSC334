const express = require("express")
const dbloader = require("better-sqlite3")
const e = require("express")

const db = dbloader("data.db") //path is relative to node or the root of our project

const app = express()
app.use(express.json())
app.use(express.static("src/public"))



app.listen(3000)