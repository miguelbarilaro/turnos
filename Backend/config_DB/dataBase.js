const mysql = require('mysql2'); 



const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Bari',
    database: 'Turnos_db'
});

connection.connect((err) => {
    if (err) {
        console.error('Error al conectar la base de datos:', err);
        return;
    }
    console.log('Conexión a la base de datos establecida');
});

module.exports = {connection};