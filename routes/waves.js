/** 
  * @file       contacts.js 
  * @author     Elliot Wood
  * @version    1 
  * @date       22/09/2025 
  * @brief      Routeur principal pour la page de contact
  */
var express = require('express');
var router = express.Router();


router.get('/', function(req, res, next) {
    console.log("Route /waves");
    res.render('pages/waves');
});


// Export a middleware function that delegates to the router. This ensures the
// exported value is callable (function) which `app.use()` accepts in all cases.
module.exports = function(req, res, next) {
    return router(req, res, next);
};