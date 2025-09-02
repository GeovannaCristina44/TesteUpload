import mysql from 'mysql2';

const servidor = mysql.createservidor({
  host: 'localhost',
  user: 'geovanna',
  password: 'abc123',
  database: 'gegeo'
});



export default servidor;
