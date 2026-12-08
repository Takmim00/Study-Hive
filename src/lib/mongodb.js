import { MongoClient, ServerApiVersion } from "mongodb";

const options = {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
};

function getClientPromise() {
  if (!globalThis._mongoClientPromise) {
    const uri =
      process.env.DB_USER && process.env.DB_PASS
        ? `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.fcial.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`
        : process.env.MONGODB_URI;
    const client = new MongoClient(uri, options);
    globalThis._mongoClientPromise = client.connect();
  }
  return globalThis._mongoClientPromise;
}

export async function getDb() {
  const client = await getClientPromise();
  return client.db("studyHive");
}

export async function getCollections() {
  const db = await getDb();
  return {
    tutorCollection: db.collection("tutors"),
    userCollection: db.collection("users"),
    metarialCollection: db.collection("metarial"),
    bookedCollection: db.collection("booked"),
    reviewCollection: db.collection("reviews"),
    noteCollection: db.collection("notes"),
    rejectCollection: db.collection("rejects"),
  };
}
