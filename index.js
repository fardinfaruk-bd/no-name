const express = require("express");
const app = express();
const cors = require("cors");
const { MongoClient, ServerApiVersion } = require("mongodb");
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
//simpleCrudUser
//tmPCSvODnzVsoo8w

//mongodb+srv://<db_username>:<db_password>@cluster0.tzcpgmh.mongodb.net/?appName=Cluster0

//mongodb+srv://simpleCrudUser:tmPCSvODnzVsoo8w@cluster0.tzcpgmh.mongodb.net/?appName=Cluster0
const uri = "mongodb+srv://simpleCrudUser:tmPCSvODnzVsoo8w@cluster0.tzcpgmh.mongodb.net/?appName=Cluster0";
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

const run = async () => {
  try {
    await client.connect();
    const db = client.db("Simple-CRUD");
    const collection = db.collection("users");

    app.get("/users", async (req, res) => {
        const cursor = collection.find();
        const result = await cursor.toArray();
        console.log(result);
        res.send(result);

    })

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!",);
  } finally {
    // await client.close();
  }
};
run().catch(console.dir);





app.get("/", (req, res) => {
  res.send("Simple CRUD Server is Running");
});

app.listen(port, () => {
  console.log(`Simple CRUD Server is Running on port ${port}`);
});
