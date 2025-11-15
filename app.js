const express = require('express');
const app = express();
const port = 3344;
const { connection } = require("./db")
const { userRouter } = require("./routes/User.route")
const { heroRouter } = require("./routes/hero.route")
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Home page")
})


app.use('/users', userRouter)
app.use('/heros', heroRouter)

app.listen(port, async () => {
    try {
        await connection;
        console.log('Server connected with the DB');
    } catch (err) {
        console.log(err);
        console.log("Something Went Wrong");
    }
    console.log(`Server is running on ${port} port number`);
});

