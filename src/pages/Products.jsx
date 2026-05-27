import { useEffect, useState } from "react";
import axios from "axios";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "https://fakestoreapi.com/products"
      );

      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="products-container">
      {products.map((product) => (
        <div className="product-card" key={product.id}>
          
          <img
            src={product.image}
            alt={product.title}
            className="product-image"
          />

          <h2>{product.title}</h2>

          <p className="price">₹ {product.price}</p>

          <p className="rating">
            ⭐ Rating: {product.rating.rate}
          </p>

          <p className="count">
            Reviews: {product.rating.count}
          </p>

          <p className="description">
            {product.description}
          </p>

          <button>Add To Cart</button>
        </div>
      ))}
    </div>
  );
}

export default Products;

