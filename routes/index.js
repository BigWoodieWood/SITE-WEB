/**
 * @file        index.js 
 * @author      Elliot Wood
 * @version     1.2
 * @date        07/10/2025
 * @brief       Routeur principal pour la page d'accueil + gestion MQTT + Socket.IO
 */ 

const express = require('express'); 
const router = express.Router();          
const liste = require('../models/listeGlobale');


// Route GET Accueil
router.get('/', function(req, res) { 
    res.render('pages/accueil', {         title: 'Accueil',     });
});

module.exports = router;
