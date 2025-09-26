// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// require('dotenv').config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pranverse', {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
// }).then(() => console.log('MongoDB connected'))
//   .catch(err => console.error('MongoDB connection error:', err));

// const userRoutes = require('./routes/userRoutes');
// app.use('/api/users', userRoutes);

// const PORT = process.env.PORT || 8000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
const MONGO_URI = process.env.MONGODB_URI || process.env.MONGO || process.env.MONGODB || 'mongodb://localhost:27017/pranverse';
mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes: adjust paths if your project has a different structure
const userRoutes = require('./routes/userRoutes');     // you already had this
const productRoutes = require('./routes/products');    // new - create file (see below)
const checkoutRoutes = require('./routes/checkout');  // new - create file (see below)

app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/checkout', checkoutRoutes);

// Optional: serve static uploads (if you later add an uploads folder)
// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
