const express = require('express');
const app = express();
const port = 3344;
const { connection, userModel, heroModel } = require("./db")
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Home Page")
});

app.post('/adduser', async (req, res) => {
    const user = userModel(req.body);
    await user.save();
    res.send("Added the user Succefully.");

});


app.get('/users', async (req, res) => {
    const users = await userModel.find();
    res.send(users);

});

app.post('/addhero', async (req, res) => {
    const hero = heroModel(req.body);
    await hero.save();
    res.send("Added the hero Succefully.");

});


app.get('/heros', async (req, res) => {
    const hero = await heroModel.find();
    res.send(hero);

});

app.patch('/updateuser/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await userModel.findByIdAndUpdate({ _id: id }, req.body);
        res.send("UserData will be updated");
    } catch (err) {
        console.log(err)
        console.log("Something went Wrong");
    }
});

app.delete('/deleteuser/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await userModel.findByIdAndDelete({ _id: id });
        res.send("UserData will be deleted");
    } catch (err) {
        console.log(err)
        console.log("Something went Wrong");
    }
})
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

