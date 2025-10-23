const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function deleteBookByTitle() {
  try {
    await client.connect();
    const db = client.db("plp_bookstore");
    const books = db.collection("books");

    const titleToDelete = "Fragments of Eden";

    const result = await books.deleteOne({ title: titleToDelete });

    if (result.deletedCount > 0) {
      console.log(` Book titled "${titleToDelete}" deleted successfully`);
    } else {
      console.log(` No book found with title "${titleToDelete}"`);
    }

  } catch (err) {
    console.error("Error deleting book:", err);
  } finally {
    await client.close();
  }
}

deleteBookByTitle();
