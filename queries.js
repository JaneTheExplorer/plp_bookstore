const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function runQueries() {
  try {
    await client.connect();
    const db = client.db("bookstore");
    const books = db.collection("books");

    // Find books published after a certain year
    const booksAfter2025 = await books.find({ published_year: { $gt: 2018 } }).toArray();
    console.log("Books published after 2018:", booksAfter2025);

    // Find books by a specific author
    const booksByLena = await books.find({ author: "Lena Hart" }).toArray();
    console.log("Books by Lena Hart:", booksByLena);

    // Update the price of a specific book
    const updateResult = await books.updateOne(
      { title: "Quantum Drift" },
      { $set: { price: 19.99 } }
    );
    console.log("Price update result:", updateResult.modifiedCount > 0 ? "Updated" : "Not found");

    // Delete a book by its title
    const deleteResult = await books.deleteOne({ title: "Twilight" });
    console.log("Delete result:", deleteResult.deletedCount > 0 ? " Deleted" : "Not found");

    //  Find books in stock and published after 2010 (project title, author, price)
    const inStockRecent = await books.find(
      { in_stock: true, published_year: { $gt: 2010 } },
      { projection: { title: 1, author: 1, price: 1, _id: 0 } }
    ).toArray();
    console.log("In-stock books after 2018:", inStockRecent);

    // Sort by price ascending
    const sortedAsc = await books.find().sort({ price: 1 }).toArray();
    console.log("Books sorted by price (ascending):", sortedAsc);

    // Sort by price descending
    const sortedDesc = await books.find().sort({ price: -1 }).toArray();
    console.log("Books sorted by price (descending):", sortedDesc);

    // Pagination: Page 1 (5 books per page)
    const page = 1;
    const limit = 5;
    const skip = (page - 1) * limit;
    const paginated = await books.find().sort({ price: 1 }).skip(skip).limit(limit).toArray();
    console.log(`Page ${page} (5 books):`, paginated);

    // Aggregation: Average price by genre
    const avgPriceByGenre = await books.aggregate([
      { $group: { _id: "$genre", averagePrice: { $avg: "$price" }, count: { $sum: 1 } } },
      { $sort: { averagePrice: -1 } }
    ]).toArray();
    console.log("Average price by genre:", avgPriceByGenre);

    // Aggregation: Author with most books
    const topAuthor = await books.aggregate([
      { $group: { _id: "$author", bookCount: { $sum: 1 } } },
      { $sort: { bookCount: -1 } },
      { $limit: 1 }
    ]).toArray();
    console.log("Author with most books:", topAuthor);

    //Aggregation: Group by decade
    const booksByDecade = await books.aggregate([
      {
        $addFields: {
          decade: {
            $concat: [
              { $toString: { $subtract: ["$published_year", { $mod: ["$published_year", 10] }] } },
              "s"
            ]
          }
        }
      },
      {
        $group: {
          _id: "$decade",
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]).toArray();
    console.log("Books grouped by decade:", booksByDecade);

  } catch (err) {
    console.error(" Error running queries:", err);
  } finally {
    await client.close();
  }
}

runQueries();
