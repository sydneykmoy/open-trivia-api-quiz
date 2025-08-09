var express = require('express');
var router = express.Router();
const fs = require("fs");
const userDBFileName = "./model/userDB.json";

function readUserDB() {
    let data = fs.readFileSync(userDBFileName, "utf-8");
    return JSON.parse(data);
}

function writeUserDB(users){
    let data = JSON.stringify(users, null, 2);
    fs.writeFileSync(userDBFileName, data, "utf-8");
}

router.get('/login', function(req, res, next) {
    res.render('login');
});

router.get('/signup', function(req, res, next) {
    res.render('signup');
});

router.post("/login/submit", (req, res) => {
    let userDB = readUserDB();
    const username = req.body.username;
    const password = req.body.password;

    for(user of userDB) {
        if(user.username === username 
            && user.password == password){
                res.redirect("/home");
        }
    }

    const myerror = {
        message: "Invalid Login. Please try again.",
        status: "403 Forbidden",
        stack: ""
    }

    res.render("error", {error: myerror});
});

router.post("/signup/submit", (req, res) => {
    let userDB = readUserDB();
    const username = req.body.username;
    const password = req.body.password;
    const fullname = req.body.fullname;
    const email = req.body.email;

    for(user of userDB) {
        if(user.username === username){
            const myerror = {
                message: "Username taken. Please try again.",
                status: "403 Forbidden",
                stack: ""
            }
            res.render("error", {error: myerror});
        }
    }

    userDB.push({
        username: username,
        password: password,
        fullname: fullname,
        email: email,
        scores: []
    });
    writeUserDB(userDB);
    res.render("login");
});

module.exports = router;