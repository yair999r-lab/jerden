import express, { urlencoded } from "express"
import path from "path"

const app = express()

const data = []
app.use(urlencoded({extended: true}))
app.use(express.static("."))

app.get("/", (req, res) =>{
    res.sendFile(path.resolve("home.html"))
})

app.post("/contact", async (req, res) => {
    console.log(req.body)
    data.push(req.body)
    res.send(data)
})

app.listen(3000, () => console.log("ruuning"))