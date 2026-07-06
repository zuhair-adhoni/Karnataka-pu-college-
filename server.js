const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middlewares
app.use(express.json());
app.use(cors()); // Taaki aapka HTML bina kisi error ke backend se connect ho sake

// 1. ONLINE DATABASE CONNECTION (MongoDB Atlas)
// Jab aap future mein online database banayenge, toh uska link yahan kaam aayega.
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/karnatakaPuCollege'; 

mongoose.connect(mongoURI)
  .then(() => console.log('✔ MongoDB Connected Successfully!'))
  .catch(err => console.error('❌ Database Connection Error:', err));

// 2. Data Structure (Schema) - Form ka data kaisa dikhega
const admissionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  course: { type: String, required: true },
  message: { type: String },
  submittedAt: { type: Date, default: Date.now }
});

const Admission = mongoose.model('Admission', admissionSchema);

// Base Route (Check karne ke liye ki server live hai ya nahi)
app.get('/', (req, res) => {
  res.send('🚀 Karnataka PU College Backend is Live and Running!');
});

// 3. API Endpoint (Jahan HTML form apna data bhejega)
app.post('/api/register', async (req, res) => {
  try {
    const { fname, email, phone, course, message } = req.body;

    const newAdmission = new Admission({
      name: fname,
      email: email,
      phone: phone,
      course: course,
      message: message
    });

    await newAdmission.save(); // Data cloud database mein save ho jayega
    res.status(201).json({ success: true, message: 'Application saved successfully!' });
  } catch (error) {
    console.error('Server Error:', error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
});

// 4. Port Configuration (Online servers ke liye dynamic port)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});