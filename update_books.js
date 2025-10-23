const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function updateBookPrice() {
  try {
    await client.connect();
    const db = client.db("plp_bookstore");
    const books = db.collection("books");

    const titleToUpdate = "Quantum Drift";
    const newPrice = 19.99;

    const result = await books.updateOne(
      { title: titleToUpdate },
      { $set: { price: newPrice } }
    );

    if (result.modifiedCount > 0) {
      console.log(` Price updated for "${titleToUpdate}" to $${newPrice}`);
    } else {
      console.log(` No book found with title "${titleToUpdate}"`);
    }

  } catch (err) {
    console.error("Error updating book price:", err);
  } finally {
    await client.close();
  }
}

updateBookPrice();
