var express = require('express');
var axios = require('axios');
var fs = require("fs");
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index');
});

router.get('/home', function(req, res, next) {
  res.render('home');
});

const questionsFileName = "./model/questions.json";

function readQuestions() {
  let data = fs.readFileSync(questionsFileName, "utf-8");
  return JSON.parse(data);
}

function writeQuestions(questions){
  let data = JSON.stringify(questions, null, 2);
  fs.writeFileSync(questionsFileName, data, "utf-8");
}

router.post("/quizoptions/submit", (req, res) => {
  const number = req.body.number;
  const num = number.trim();
  const category = req.body.category;
  const difficulty = req.body.difficulty;
  const type = req.body.type;

  axios.get(`https://opentdb.com/api.php?amount=${num}&category=${category}&difficulty=${difficulty}&type=${type}`) 
      .then(response => {
        writeQuestions(response.data);
        let questionDB = readQuestions();
        res.render('question', {questionArray: questionDB});
       })
       .catch(error => {
           // Handle error 
          console.error(error);
       });

});

router.post("/question/submit", (req, res) => {
  var score = 0;
  var total = 0;
  //const answers = req.body.choices;
  
  for (i of req.body.choices) {
    if (i == "1") {
      score = score + 1;
    };
    total = total + 1;
  };

  res.render('score', {score: score, total: total});

});


router.post("/score/submit", (req, res) => {
  var savedScore = req.body.score;
  let readFile = readScores();
  readFile.push(savedScore);
  writeScores(readFile);
  res.redirect('/home')
});
/*
router.post("scoreboard", (req, res) => {
  var savedScore = req.body.score;
  let readFile = readScores();
  readFile.push(savedScore);
  writeScores(readFile);
  res.redirect('/scoreboard')
});
*/
module.exports = router;
