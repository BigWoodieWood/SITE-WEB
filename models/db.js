const mysql = require('mysql2');

class Database {
    constructor() {
        this.pool = mysql.createPool({
            host     : 'localhost',
            user     : 'root',
            password : 'root',
            database : 'paysg20',
            waitForConnections: true,
            queueLimit: 0
        }).promise();
    }

    requete1() {
        return this.pool.query(`
            SELECT *
            FROM caracpays
            WHERE NbHab >= 100000000 AND DensitePop >= 100;
        `);
    }

    requete2() {
        return this.pool.query(`
            SELECT *
            FROM caracpays
            WHERE dejaVisite='O' AND (PIB>2000 OR NbHab > 300000000);
        `);
    }

    requete3() {
        return this.pool.query(`
            SELECT *
            FROM caracpays
            WHERE Pays LIKE 'A%' AND Capitale LIKE '%A%';
        `);
    }

    requete4() {
        return this.pool.query(`
            SELECT *
            FROM caracpays
            WHERE (dejaVisite='N' AND(PIB IS NULL OR DensitePop < 50)) OR (dejaVisite='O' AND NbHab<50000000);
        `);
    }

    requete5() {
        return this.pool.query(`
            SELECT *
            FROM caracpays
            ORDER BY PIB DESC
            LIMIT 1;
        `);
    }

    requete6() {
        return this.pool.query(`
            SELECT *
            FROM caracpays
            ORDER BY NbHab ASC
            LIMIT 1;
        `);
    }
    requeteAll(){
        return this.pool.query(`
            SELECT *
            FROM caracpays;
        `);
    }
    insert(pays, capitale, nbhab, densitepop, pib, dejavisite) {
        return this.pool.query(`
            INSERT INTO caracpays (Pays, Capitale, NbHab, DensitePop, PIB, dejaVisite)
            VALUES (?, ?, ?, ?, ?, ?);
        `, [pays, capitale, nbhab, densitepop, pib, dejavisite]);
    }
    remove(pays) {
        return this.pool.query(`
            DELETE FROM caracpays
            WHERE Pays = ?;
        `, [pays]);
    }
}

module.exports = new Database();