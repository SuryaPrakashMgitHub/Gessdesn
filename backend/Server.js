const  express = require("express")
const cors = require ("cors")

const app = express();
app.use(cors())

const products = [
  { id: 1, 
    name: "Key board",
     price: 800, 
     category: "Electronics" },

  { id: 2,
     name: "Shirt",
      price: 1200,
    category: "Fashion" },
  { id: 3,
     name: "Mouse",
     price: 500,
     category: "Electronics" },

  { id: 4,
     name: "Shoes",
      price: 1500,
       category: "Fashion" }
];

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.listen(5000, () => console.log("Server running on port 5000"));
