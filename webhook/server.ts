import express from 'express';
import bodyParser from 'body-parser';
const app = express();
const PORT =  3000;
app.use(bodyParser.json());


app.post("/hook", (req, res) => {
    console.log(req.body)
    res.status(200).end() 
  })
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})
