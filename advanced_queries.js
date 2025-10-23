const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function runAdvancedQueries() {
  try {
    await client.connect();
    const db = client.db("bplp_ookstore");
    const books = db.collection("books");

    // Find books that are in stock and published after 2010
    const filter = {
      in_stock: true,
      published_year: { $gt: 2010 }
    };

    //  Projection: only return title, author, and price
    const projection = {
      title: 1,
      author: 1,
      price: 1,
      _id: 0
    };

    // Sorting by price (ascending)
    const sortedAsc = await books
      .find(filter, { projection })
      .sort({ price: 1 })
      .toArray();
    console.log(" Books sorted by price (ascending):", sortedAsc);

    // Sorting by price (descending)
    const sortedDesc = await books
      .find(filter, { projection })
      .sort({ price: -1 })
      .toArray();
    console.log(" Books sorted by price (descending):", sortedDesc);

    // Pagination: 5 books per page
    const page = 1; // Change this to 2, 3, etc. for other pages
    const limit = 5;
    const skip = (page - 1) * limit;

    const paginatedBooks = await books
      .find(filter, { projection })
      .sort({ price: 1 })
      .skip(skip)
      .limit(limit)
      .toArray();
    console.log(`Page ${page} (5 books per page):`, paginatedBooks);

  } catch (err) {
    console.error("Error running advanced queries:", err);
  } finally {
    await client.close();
  }
}

runAdvancedQueries();
