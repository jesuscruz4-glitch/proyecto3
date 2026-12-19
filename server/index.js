const { createApp, createDatabase } = require('./app');

const port = Number(process.env.PORT || 3000);
const database = createDatabase(process.env.DATABASE_PATH || 'server/data/books.sqlite');
const app = createApp(database);

app.listen(port, '0.0.0.0', () => {
  console.log(`API de lecturas disponible en http://localhost:${port}`);
  console.log(`Base de datos SQLite: ${process.env.DATABASE_PATH || 'server/data/books.sqlite'}`);
});
