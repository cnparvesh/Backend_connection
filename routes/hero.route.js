const express = require("express");
const { heroModel } = require("../models/hero.model")
const heroRouter = express.Router();


heroRouter.post('/add', async (req, res) => {
    const hero = heroModel(req.body);
    await hero.save();
    res.send("Added the hero Succefully.");

});


heroRouter.get('/', async (req, res) => {
    const hero = await heroModel.find();
    res.send(hero);

});

module.exports = {
    heroRouter
};