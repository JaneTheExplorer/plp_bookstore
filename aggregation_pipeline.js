const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function runAggregationPipelines() {
  try {
    await client.connect();
    const db = client.db("plp_bookstore");
    const books = db.collection("books");

    // Average price of books by genre
    const avgPriceByGenre = await books.aggregate([
      {
        $group: {
          _id: "$genre",
          averagePrice: { $avg: "$price" },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { averagePrice: -1 }
      }
    ]).toArray();
    console.log("Average price by genre:", avgPriceByGenre);

    // Author with the most books
    const topAuthor = await books.aggregate([
      {
        $group: {
          _id: "$author",
          bookCount: { $sum: 1 }
        }
      },
      {
        $sort: { bookCount: -1 }
      },
      {
        $limit: 1
      }
    ]).toArray();
    console.log("Author with most books:", topAuthor);

    // Group books by publication decade and count them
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
      {
        $sort: { _id: 1 }
      }
    ]).toArray();
    console.log("Books grouped by decade:", booksByDecade);

  } catch (err) {
    console.error("Error running aggregation pipelines:", err);
  } finally {
    await client.close();
  }
}

runAggregationPipelines();
