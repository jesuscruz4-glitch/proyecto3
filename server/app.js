const cors = require('cors');
const express = require('express');
const { mkdirSync } = require('node:fs');
const { dirname } = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const sampleBooks = [
  ['El principito', 'Antoine de Saint-Exupéry', 'Ficción', 'Un piloto conoce a un pequeño viajero que recorre distintos planetas.'],
  ['Cien años de soledad', 'Gabriel García Márquez', 'Realismo mágico', 'La historia de la familia Buendía en el pueblo de Macondo.'],
  ['La casa de los espíritus', 'Isabel Allende', 'Ficción', 'Varias generaciones de una familia unidas por la memoria y lo sobrenatural.'],
  ['Don Quijote de la Mancha', 'Miguel de Cervantes', 'Clásico', 'Las aventuras de un hidalgo que decide convertirse en caballero andante.'],
  ['Hábitos atómicos', 'James Clear', 'Desarrollo personal', 'Una guía práctica para construir hábitos pequeños y sostenibles.'],
  ['Sapiens', 'Yuval Noah Harari', 'Historia', 'Un recorrido por la historia de la humanidad y sus grandes transformaciones.'],
  ['Mujeres que corren con los lobos', 'Clarissa Pinkola Estés', 'Ensayo', 'Relatos y reflexiones sobre la fuerza y la identidad de las mujeres.'],
  ['El viejo y el mar', 'Ernest Hemingway', 'Ficción', 'Un pescador emprende una larga lucha en alta mar.'],
];

function createDatabase(filename = 'server/data/books.sqlite') {
  if (filename !== ':memory:') {
    mkdirSync(dirname(filename), { recursive: true });
  }
  const database = new DatabaseSync(filename);
  database.exec(`
    CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      author TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL
    )
  `);

  const count = database.prepare('SELECT COUNT(*) AS count FROM books').get().count;
  if (count === 0) {
    const insert = database.prepare(
      'INSERT INTO books (title, author, category, description) VALUES (?, ?, ?, ?)',
    );
    database.exec('BEGIN');
    try {
      for (const book of sampleBooks) {
        insert.run(...book);
      }
      database.exec('COMMIT');
    } catch (error) {
      database.exec('ROLLBACK');
      throw error;
    }
  }

  return database;
}

function createApp(database = createDatabase()) {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/api/books', (request, response) => {
    const search = String(request.query.search || '').trim();
    const books = search
      ? database
          .prepare(`
            SELECT id, title, author, category, description
            FROM books
            WHERE title LIKE ? COLLATE NOCASE
               OR author LIKE ? COLLATE NOCASE
               OR category LIKE ? COLLATE NOCASE
               OR description LIKE ? COLLATE NOCASE
            ORDER BY title
          `)
          .all(...Array(4).fill(`%${search}%`))
      : database
          .prepare('SELECT id, title, author, category, description FROM books ORDER BY title')
          .all();

    response.json(books);
  });

  app.get('/health', (_request, response) => {
    response.json({ status: 'ok' });
  });

  return app;
}

module.exports = { createApp, createDatabase };
