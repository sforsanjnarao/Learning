import express from "express";
import produce from "./producer";
import { startConsumer } from "./consumer";
const app= express()

app.use(express.json())

app.post("/event", async (req,res)=>{
    await produce("user_event", req.body);
    res.send("event sent")
});

startConsumer()
app.listen(5000,()=>console.log('kafkat is on server 5000'))