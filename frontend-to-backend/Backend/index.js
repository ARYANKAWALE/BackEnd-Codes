import express from "express";

const app = express();

// app.get("/", (req,res)=>{
//     res.send("This is a response")
// })

app.get("/api/jokes", (req,res)=>{
    const jokes = [
        {
            id:1,
            title:"joke 1", 
            joke:"Why was the math book sad? Because it had too many problems"
        },
        {
            id:2,
            title:"joke 2",
            joke:"Why was the math book sad? Because it had too many problems"
        },
        {
            id:3,
            title:"joke 3",
            joke:"Why was the math book sad? Because it had too many problems"
        },
        {
            id:4,
            title:"joke 4",
            joke:"Why was the math book sad? Because it had too many problems"
        },
        {
            id:5,
            title:"joke 5",
            joke:"Why was the math book sad? Because it had too many problems"
        },
    ]
    res.send(jokes)
})

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})