const express = require('express');
const router = express.Router();
const db = require('../models/db');

router.get('/', async (req, res) => {
    try {
        const [rows, fields] = await db.requete3();
        const columns = fields.map(f => f.name);
        res.render('pages/requete', { 
            title: 'Requête 3 - Pays commençant par A avec capitale contenant A', 
            columns: columns,
            rows: rows
        });
    } catch (err) {
        console.error('Erreur requête 3:', err);
        res.status(500).render('error', { 
            message: 'Erreur lors de l\'exécution de la requête', 
            error: err 
        });
    }
});

module.exports = router;
