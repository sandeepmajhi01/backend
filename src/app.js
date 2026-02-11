const express = require('express')

const app = express()

app.use(express.json())

const notes = []

app.post('/notes',(req,res)=>{
    result = req.body
    console.log(result)
    notes.push(result)

    res.send("got the result")
})

app.get('/notes',(req,res)=>{
    console.log(notes)
    res.send(notes)
    
})

app.delete('/notes/:id',(req,res)=>{
    const index = req.params.id
    console.log(index)
    delete notes[index]

    res.status(200).json({
        message : "message delete successfully"
    })

})

app.patch('/notes/:id',(req,res)=>{
    const index = req.params.id
    notes[index] = req.body
    res.status(200).json({
        message : "updated"
    })
    
})


module.exports = app