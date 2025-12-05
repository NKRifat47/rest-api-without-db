const {v4: uuidv4} = require("uuid");
const users = [
    {
        id : uuidv4(),
        name : "Rifat",
        email:"rifat@gmail.com"
    },
    {
        id : uuidv4(),
        name : "Nowazesh",
        email:"nowazesh@gmail.com"
    },
    {
        id : uuidv4(),
        name : "Kobir",
        email:"kobir@gmail.com"
    }
]

module.exports = users;

