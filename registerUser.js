import bcrypt from 'bcrypt'; 
import mysql from 'mysql2';

const db = mysql.createConnection({ host: '127.0.0.1', user: 'root', password: '123456', database: 'biblioteca', port: 3307 });

db.connect((err) => { 
    if (err) { 
        console.error('Error conectando a la base de datos:', err.message); 
        return; 
    } 
        console.log('Conectado a la base de datos MySQL.'); 
        });

const saltRounds = 10; 
const usuario = 'juan'; 
const password = 'contraseña123';

bcrypt.hash(password, saltRounds, (err, hash) => {
    if (err) {
        console.error('Error al encriptar la contraseña:', err.message);
        
    }

    db.query(
        'INSERT INTO usuarios (usuario, password) VALUES (?, ?)', 
        [usuario, hash], 
        (err, result) => {
            if (err) {
                console.error('Error al registrar el usuario:', err.message);
            } else {
                console.log('Usuario registrado en la base de datos con éxito:');
            }
            db.end()
        }
        
    );
});