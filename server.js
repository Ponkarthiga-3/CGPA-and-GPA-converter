// server.js
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/movies', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Define the Review schema and model
const reviewSchema = new mongoose.Schema({
  movieTitle: String,
  review: String,
  rating: Number,
});

const Review = mongoose.model('Review', reviewSchema);

// Endpoint to submit a review
app.post('/api/reviews', async (req, res) => {
  try {
    const review = new Review(req.body);
    await review.save();
    res.send({ success: true });
  } catch (error) {
    res.status(500).send({ success: false, message: error.message });
  }
});

// Start the server
app.listen(3000, () => console.log('Server running on http://localhost:3000'));
