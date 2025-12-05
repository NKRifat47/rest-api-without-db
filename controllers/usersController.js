let users = require ("../models/usersModel");
const {v4: uuidv4} = require("uuid");


// Get users
const getAllusers =  (req, res) =>{
    res.status(200).json({users});

}

// Create users
const creatUser =  (req, res) =>{

    const newUser = {
        id : uuidv4(),
        name: req.body.name,
        email: req.body.email
    };
    users.push(newUser);
    res.status(201).json(users);

}

// Update users

const updateUser =  (req, res) =>{
    const userid = req.params.id;
    const {name, email} = req.body;

    users.filter((user) => user.id === userid).map((selectedUser)=>{
        selectedUser.name = name;
        selectedUser.email = email;
    })
    res.status(200).json(users);

}

// Delete Users
const deleteUser =  (req, res) =>{
    const userid = req.params.id;
    
    users = users.filter((user) => user.id !== userid);
    res.status(200).json(users);

}


module.exports = {getAllusers, creatUser, updateUser, deleteUser};
