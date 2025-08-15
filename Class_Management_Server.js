const express = require('express');
const app = express();
const PORT = 3000;


app.use(express.json());
let users = [
      {id:1, lastName:`abuel`, firstName:`john carlo`, section:`BSIT-4C`, status:`present`} 
      {id:2, lastName:`abuel`, firstName:`john carlo`, section: `BSIT-4C`, status:`absent`}
    

];

app.get('./user', (req, res) => {
    console.log(`POST request receive for /users`);
    const {lastName, firstName, section, status} = req.body;
    const userIndex = user.findIndex(user => users.lastName === lastName && users.firstName === firstName);

    if (userIndex !== -1) {

        users[userIndex].status = status;
        console.log(`Updated attendance for ${lastName} ${firstName} to : ${status}`);
        res.status(200).json({message: `Attendance for ${lastName} ${firstName} has been updated to ${status}`});
    }
    else {

    const newUser = {
        id:users.length + 1, 
        firstName,
        lastName,
        section,
        status
    };
    users.push(newUser)
    console.log(`New user succesfully added: ${lastName} ${firstName} to : ${status}`);
    res.status(201).json(newUser);

    }


    // if (!firstName||!lastName||!section||status) {
    //     return res.status(400).json({error:'All fields are required.'})
    // }
    // const newUser = {
    //     id:user.length + 1,
    //     firstName,
    //     lastName,
    //     section,
    //     status
    // };

});

app.get(`/users`, (req, res) => {
    res.status(200).json(users);
});

app.get(`/`, (req, res) => {
    res.send(`Server is up and running`);
});

app.listen(PORT,() => {
    console.log(`Server is running on http://localhost:${PORT}`);
});