const { MongoClient } = require("mongodb");

const uri =
  "mongodb+srv://youssefsaidm123:c5moWTMoz2eBbQGh@cluster0.lzbnv.mongodb.net/learning?retryWrites=true&w=majority&appName=Cluster0";

async function testConnection() {
  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 10000,
  });

  try {
    console.log("Testing connection...");
    await client.connect();
    console.log("✅ Connected successfully!");

    const db = client.db();
    const collections = await db.listCollections().toArray();
    console.log(
      "Collections:",
      collections.map((c) => c.name),
    );
  } catch (error) {
    console.error("❌ Connection failed:", error.message);
  } finally {
    await client.close();
  }
}

testConnection();
