/**
 * @file        app.js
 * @author      Elliot Wood
 * @version     1
 * @date        22/09/2025
 * @brief       Projet Lab 4 - Serveur Express + Socket.io
 */

const PORT = 8080;
const express = require('express');
const path = require('path');
const app = express();
const server = app.listen(PORT, () => {
    const now = new Date();
    console.log(`Serveur démarré sur http://localhost:${PORT} à ${now.toLocaleString()}`);
});

app.set('view engine', 'ejs');
app.set('views', './views');
// Simple logger for incoming requests (helps debug static routing)
app.use(function(req, res, next) { console.log('REQ', req.method, req.url); next(); });
app.use(express.static('./public'));
// Serve project-level assets (style, images, scripts)
app.use('/assets', express.static(path.join(__dirname, 'assets')));
// Also serve gojs-kit assets if some sample files live there (tries first, then falls back to the project assets)
app.use('/assets', express.static(path.join(__dirname, 'gojs-kit', 'assets')));
// Expose the gojs-kit folder (optional) so relative links inside it work
app.use('/gojs-kit', express.static(path.join(__dirname, 'gojs-kit')));
// Serve GoJS release files from node_modules so /release/go.js resolves
app.use('/release', express.static(path.join(__dirname, 'node_modules', 'gojs', 'release')));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));


// Helper to safely require and mount route modules and diagnose non-function exports
function safeMount(mountPath, modulePath) {
    try {
        const mod = require(modulePath);
        const t = typeof mod;
        if (t === 'function' || (mod && typeof mod === 'object' && typeof mod.use === 'function')) {
            if (mountPath) app.use(mountPath, mod); else app.use(mod);
        } else {
            console.error(`Skipping mount ${modulePath} at '${mountPath || '/'}' — exported type: ${t}`, mod);
        }
    } catch (err) {
        console.error(`Error requiring ${modulePath}:`, err);
    }
}

safeMount(null, './routes/index');
safeMount('/contact', './routes/contacts');
safeMount('/requete1', './routes/requete1');
safeMount('/requete2', './routes/requete2');
safeMount('/requete3', './routes/requete3');
safeMount('/requete4', './routes/requete4');
safeMount('/requete5', './routes/requete5');
safeMount('/requete6', './routes/requete6');
safeMount('/inserts', './routes/inserts');
safeMount('/requeteAlls', './routes/requeteAlls');
safeMount('/deletes', './routes/deletes');
safeMount('/exemple', './routes/exemple');
safeMount('/waves', './routes/waves');
safeMount('/gojsTests', './routes/gojsTests');

app.use(function (req, res, next) {
    res.status(404);
    res.render('pages/404.ejs');
});

module.exports = { app };
