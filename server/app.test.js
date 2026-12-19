const assert = require('node:assert/strict');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { after, before, test } = require('node:test');
const { createServer } = require('node:http');
const { createApp, createDatabase } = require('./app');

const database = createDatabase(':memory:');
const server = createServer(createApp(database));
let baseUrl;

before(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve())),
  );
  database.close();
});

test('GET /api/books filters title, author, and category by query string', async () => {
  const response = await fetch(`${baseUrl}/api/books?search=Garc%C3%ADa`);
  assert.equal(response.status, 200);
  const books = await response.json();
  assert.equal(books.length, 1);
  assert.equal(books[0].title, 'Cien años de soledad');
});

test('GET /api/books without a query returns the seeded catalog', async () => {
  const response = await fetch(`${baseUrl}/api/books`);
  assert.equal(response.status, 200);
  const books = await response.json();
  assert.equal(books.length, 8);
});

test('the SQLite catalog remains available after reopening the database', () => {
  const directory = mkdtempSync(join(tmpdir(), 'proyecto3-books-'));
  const filename = join(directory, 'books.sqlite');
  try {
    const firstDatabase = createDatabase(filename);
    firstDatabase.close();
    const reopenedDatabase = createDatabase(filename);
    const result = reopenedDatabase.prepare('SELECT COUNT(*) AS count FROM books').get();
    assert.equal(result.count, 8);
    reopenedDatabase.close();
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
