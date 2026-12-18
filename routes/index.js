
var express = require('express');
var router = express.Router();

//var tasks = require('../data/tasks-store');

/* GET home page. */
router.get('/', function (req, res, next) {
    res.render('index', {
        title: 'Express',
        //tasks: tasks
    });
});

module.exports = router;
