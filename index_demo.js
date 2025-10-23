const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function runIndexDemo() {
  try {
    await client.connect();
    const db = client.db("bookstore");
    const books = db.collection("books");

    // Create an index on the title field
    await books.createIndex({ title: 1 });
    console.log("Index created on 'title'");

    // Create a compound index on author and published_year
    await books.createIndex({ author: 1, published_year: -1 });
    console.log("Compound index created on 'author' and 'published_year'");

    // Use explain() to demonstrate performance improvement
    const query = { title: "The Hobbit" };
    const explainResult = await books.find(query).explain("executionStats");

    console.log("Explain output for title search:");
    console.log("Query used index:", explainResult.queryPlanner.winningPlan.inputStage.indexName);
    console.log("Documents examined:", explainResult.executionStats.totalDocsExamined);
    console.log("Execution time (ms):", explainResult.executionStats.executionTimeMillis);

  } catch (err) {
    console.error("Error running index demo:", err);
  } finally {
    await client.close();
  }
}

runIndexDemo();
