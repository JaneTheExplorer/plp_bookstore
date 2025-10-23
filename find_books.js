const { MongoClient } = require("mongodb");


const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function runFindQueries() {
  try {
    await client.connect();
    const db = client.db("plp_bookstore");
    const books = db.collection("books");

    // Find all books in a specific genre
    const genre = "Fantasy";
    const booksByGenre = await books.find({ genre }).toArray();
    console.log(`Books in genre "${genre}":`, booksByGenre);

    // Find books published after a certain year
    const year = 2015;
    const booksAfterYear = await books.find({ published_year: { $gt: year } }).toArray();
    console.log(`Books published after ${year}:`, booksAfterYear);

    // Find books by a specific author
    const author = "J.K. Rowling";
    const booksByAuthor = await books.find({ author }).toArray();
    console.log(`Books by ${author}:`, booksByAuthor);

  } catch (err) {
    console.error("Error running find queries:", err);
  } finally {
    await client.close();
  }
}

runFindQueries();
