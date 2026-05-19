require('dotenv').config();

const mongoose = require('mongoose');

async function connectToDb() {
    const uri = (process.env.MONGODB_URI || '').trim();
    if (!uri.startsWith('mongodb://') && !uri.startsWith('mongodb+srv://')) {
        throw new Error(
            'MONGODB_URI must start with mongodb:// or mongodb+srv://. Check your .env file.',
        );
    }
    await mongoose.connect(uri);
}

mongoose.connection.on('error', err => {
    console.log(err);
});

module.exports = () =>
    connectToDb()
        .then(() => console.log('Connected to MongoDB Atlas'))
        .catch(console.log);
