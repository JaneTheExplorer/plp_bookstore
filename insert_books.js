// insert_books.js

const { MongoClient } = require('mongodb');

const uri = 'mongodb://localhost:27017';
const dbName = 'plp_bookstore';
const collectionName = 'books';

// Books data
const books = [
  {
    title: "Echoes of the Forgotten",
    author: "Mira Langston",
    genre: "Historical Fiction",
    published_year: 2018,
    price: 1995,
    in_stock: true
  },
  {
    title: "Quantum Drift",
    author: "Theo Ramirez",
    genre: "Science Fiction",
    published_year: 2021,
    price: 1250,
    in_stock: false
  },
  {
    title: "The Painted Veil of Truth",
    author: "Anika Desai",
    genre: "Thriller",
    published_year: 2020,
    price: 1600,
    in_stock: true
  },
  {
    title: "Beneath the Banyan Sky",
    author: "Rajiv Menon",
    genre: "Literary Fiction",
    published_year: 2017,
    price: 1875,
    in_stock: true
  },
  {
    title: "Code of Shadows",
    author: "Lena Hart",
    genre: "Cyberpunk",
    published_year: 2023,
    price: 1199,
    in_stock: false
  },
  {
    title: "Whispers in the Wind",
    author: "Caleb Monroe",
    genre: "Romance",
    published_year: 2019,
    price: 2100,
    in_stock: true
  },
  {
    title: "The Alchemist’s Heir",
    author: "Fiona Blackwood",
    genre: "Fantasy",
    published_year: 2022,
    price: 1345,
    in_stock: true
  },
  {
    title: "Fragments of Eden",
    author: "Omar Khalid",
    genre: "Philosophical Fiction",
    published_year: 2016,
    price: 1600,
    in_stock: true
  },
  {
    title: "The Last Ember",
    author: "Zoe Chen",
    genre: "Adventure",
    published_year: 2024,
    price: 1780,
    in_stock: false
  },
  {
    title: "Neon Souls",
    author: "Marcus Varela",
    genre: "Urban Fiction",
    published_year: 2025,
    price: 1525,
    in_stock: true
  }
];

// Insert books into MongoDB
async function insertBooks() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log('Connected to MongoDB server');

    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    const count = await collection.countDocuments();
    if (count > 0) {
      console.log(`Collection already contains ${count} documents. Dropping collection...`);
      await collection.drop();
      console.log('Collection dropped successfully');
    }

    const result = await collection.insertMany(books);
    console.log(` ${result.insertedCount} books were successfully inserted into the database`);

    console.log('\n Inserted books:');
    const insertedBooks = await collection.find({}).toArray();
    insertedBooks.forEach((book, index) => {
      console.log(`${index + 1}. "${book.title}" by ${book.author} (${book.published_year})`);
    });

  } catch (err) {
    console.error('Error occurred:', err);
  } finally {
    await client.close();
    console.log(' Connection closed');
  }
}

// Run the function
insertBooks().catch(console.error);
