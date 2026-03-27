const express = require("express");

const {listUsers, createUser, deleteUser} = require("../database/users");

const router = express.Router();

router.get("/", async function(req,res){
    const users = await listUsers();
    res.status(200).json(users);
})
router.post("/", async function(req,res){
    const {name,email} = req.body;
    const users = await createUser(name,email);
    res.status(201).json(users);
})
router.delete("/:id", async function(req,res){
    const id = req.params.id;
    const user = await deleteUser(id);
    if (user.message){
        res.status(404).json(user);
    }else{
        res.status(200).json(user);
    }
    
})

module.exports = router;