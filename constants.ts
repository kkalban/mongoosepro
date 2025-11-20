export const SNIPPET_ENV = `PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/photocopieuse?retryWrites=true&w=majority`;

export const SNIPPET_USER_MODEL = `const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  age: {
    type: Number
  }
});

module.exports = mongoose.model('User', UserSchema);`;

export const SNIPPET_SERVER = `const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config({ path: './config/.env' });
const User = require('./models/User');

const app = express();

// Middleware pour parser le JSON
app.use(express.json());

// Connexion à la base de données
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connecté...'))
  .catch(err => console.error(err));

// GET : RETOURNER TOUS LES UTILISATEURS
app.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST : AJOUTER UN NOUVEAU UTILISATEUR
app.post('/users', async (req, res) => {
  const newUser = new User(req.body);
  try {
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT : ÉDITER UN UTILISATEUR PAR ID
app.put('/users/:id', async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    );
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE : SUPPRIMER UN UTILISATEUR PAR ID
app.delete('/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Utilisateur supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(\`Serveur démarré sur le port \${PORT}\`));`;
