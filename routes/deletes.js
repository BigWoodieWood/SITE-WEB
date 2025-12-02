/**
 * @file        deletes.js
 * @author      Elliot Wood
 * @version     1.0
 * @date        07/10/2025
 * @brief       Routeur principal pour la page de suppression de pays
 */ 

const express = require('express'); 
const router = express.Router();          
const db = require('../models/db');



router.get('/', function(req, res) { 
    res.render('pages/delete', { title: 'Suppression de pays' });
});
router.post('/', (req, res) => {
        db.remove(req.body.nom);
        res.redirect('/requeteAlls');
});

module.exports = router;
