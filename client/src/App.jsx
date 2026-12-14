import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");

  // async function getProducts() {
  //   const response = await axios.get("http://localhost:4001/products");
  //   setProducts(response.data.data);
  // }

  async function getProducts() {
  try {
    setStatus("loading");

    const response = await axios.get(
      "http://localhost:4001/products"
    );

    setProducts(response.data.data);

    setStatus("complete");

  } catch (error) {
    console.log(error);


    setStatus("failed");
  }
}

  async function deleteProduct(id) {
    await axios.delete(`http://localhost:4001/products/${id}`);
    await getProducts();
  }



  useEffect(() => {
    getProducts();
  }, []);

// console.log(products);

  return (
<div className="product-list">

{status === "loading" && <h2>Loading...</h2>}

{status === "failed" && <h2>Fetching Error...</h2>}

  {status === "complete" && products.map((product) => (
    <div className="product" key={product.id}>

      <div className="product-preview">
        <img
          src={product.image}
          alt={product.name}
          width="350"
          height="350"
        />
      </div>

      <div className="product-detail">
        <h1>Product name: {product.name}</h1>
        <h2>Product price: {product.price} Baht</h2>
        <p>Product description: {product.description}</p>
      </div>

      <button className="delete-button" onClick={() => deleteProduct(product.id)}>
        x
      </button>

    </div>
  ))}
</div>

  )}

export default App;
