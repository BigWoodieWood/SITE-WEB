const express = require('express');
const router = express.Router();
const db = require('../models/db');

router.get('/', async (req, res) => {
    try {
        const [rows, fields] = await db.requete1();
        const columns = fields.map(f => f.name);
        res.render('pages/requete', { 
            title: 'Requête 1 - Pays avec population ≥ 100M et densité ≥ 100', 
            columns: columns,
            rows: rows
        });
    } catch (err) {
        console.error('Erreur requête 1:', err);
        res.status(500).render('error', { 
            message: 'Erreur lors de l\'exécution de la requête', 
            error: err 
        });
    }
});


module.exports = router;