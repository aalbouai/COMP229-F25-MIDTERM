/**
 * Midterm API Project - COMP229
 */

const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());

// Serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// Array of 7 games (including 2 personalized, no duplicates)
let games = [
  { title: 'The Legend of Zelda: Breath of the Wild', genre: 'Adventure', platform: 'Nintendo Switch', year: 2017, developer: 'Nintendo' },
  { title: 'God of War', genre: 'Action', platform: 'PlayStation 4', year: 2018, developer: 'Santa Monica Studio' },
  { title: 'Hollow Knight', genre: 'Metroidvania', platform: 'PC', year: 2017, developer: 'Team Cherry' },
  { title: 'Forza Horizon 5', genre: 'Racing', platform: 'Xbox Series X|S', year: 2021, developer: 'Playground Games' },
  { title: 'Stardew Valley', genre: 'Simulation', platform: 'Nintendo Switch', year: 2016, developer: 'ConcernedApe' },
  { title: 'The Witcher 3: Wild Hunt', genre: 'RPG', platform: 'PC', year: 2015, developer: 'CD Projekt Red' },
  { title: 'Portal 2', genre: 'Puzzle', platform: 'PC', year: 2011, developer: 'Valve' }
];

// Set the port for the server
const PORT = 3000;

// Serve index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '/index.html'));
});

// GET /api/games - Get all games
app.get('/api/games', (req, res) => {
  res.json(games);
});

// GET /api/games/filter?genre=GENRE - Filter games by genre
app.get('/api/games/filter', (req, res) => {
  const genre = req.query.genre;
  if (!genre) return res.status(400).json({ error: 'Genre query parameter is required.' });
  const filteredGames = games.filter(game => game.genre.toLowerCase() === genre.toLowerCase());
  res.json(filteredGames);
});

// GET /api/games/:id - Get a game by index
app.get('/api/games/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id) || id < 0 || id >= games.length) return res.status(404).json({ error: 'Game not found' });
  res.json(games[id]);
});

// POST /api/games - Add a new game
app.post('/api/games', (req, res) => {
  const newGame = req.body;
  if (!newGame.title || !newGame.genre || !newGame.platform || !newGame.year || !newGame.developer) {
    return res.status(400).json({ error: 'Missing required game fields.' });
  }
  games.push(newGame);
  res.status(201).json(newGame);
});

// PUT /api/games/:id - Update a game by index
app.put('/api/games/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const updatedGame = req.body;
  if (isNaN(id) || id < 0 || id >= games.length) return res.status(404).json({ error: 'Game not found' });
  if (!updatedGame.title || !updatedGame.genre || !updatedGame.platform || !updatedGame.year || !updatedGame.developer) {
    return res.status(400).json({ error: 'Missing required game fields.' });
  }
  games[id] = updatedGame;
  res.json(games[id]);
});

// DELETE /api/games/:id - Remove a game by index
app.delete('/api/games/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id) || id < 0 || id >= games.length) return res.status(404).json({ error: 'Game not found' });
  const deletedGame = games.splice(id, 1);
  res.json(deletedGame[0]);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});