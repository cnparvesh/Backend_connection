const express = require("express");
const { userModel } = require("../models/user.model")
const userRouter = express.Router();


userRouter.post('/add', async (req, res) => {
    const user = userModel(req.body);
    await user.save();
    res.send("Added the user Succefully.");

});


userRouter.get('/', async (req, res) => {
    const users = await userModel.find();
    res.send(users);

});

userRouter.patch('/update/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await userModel.findByIdAndUpdate({ _id: id }, req.body);
        res.send("UserData will be updated");
    } catch (err) {
        console.log(err)
        console.log("Something went Wrong");
    }
});

userRouter.delete('/delete/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await userModel.findByIdAndDelete({ _id: id });
        res.send("UserData will be deleted");
    } catch (err) {
        console.log(err)
        console.log("Something went Wrong");
    }
});

module.exports = {
    userRouter
};