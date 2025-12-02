/**
 * @file        inserts.js
 * @author      Elliot Wood
 * @version     1.0
 * @date        07/10/2025
 * @brief       Routeur principal pour la page d'insertion de pays
 */ 

const express = require('express'); 
const router = express.Router();          
const db = require('../models/db');



router.get('/', function(req, res) { 
    res.render('pages/insert', { title: 'Insertion de pays' });
});
router.post('/', (req, res) => {
        const { nom, NbHab, Capitale, DensitePop, DejaVisite } = req.body;
        const pib = req.body.PIB || req.body.pib || null;
        const dejaVisite = (DejaVisite || '').trim().toUpperCase().startsWith('O') ? 'O' : 'N';


        db.insert(nom, Capitale, NbHab, DensitePop, pib, dejaVisite);
        res.redirect('/requeteAlls');

});

module.exports = router;
