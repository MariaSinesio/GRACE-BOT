const { MongoClient } = require('mongodb'); ///cuidado, usa-se aqui common js
const dotenv = require('dotenv');
const path = require('path');


dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const client = new MongoClient(process.env.DB);

async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

// Call this only when your application terminates
async function disconnectFromMongoDB() {
}

module.exports = { connectToMongoDB, disconnectFromMongoDB };