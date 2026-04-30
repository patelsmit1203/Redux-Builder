import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    image: "https://cdn.mos.cms.futurecdn.net/FUi2wwNdyFSwShZZ7LaqWf.jpg"
  },
  {
    id: 2,
    name: "Phone",
    price: 20000,
    image: "https://crdms.images.consumerreports.org/prod/products/cr/models/399694-smartphones-apple-iphone-11-10008711.png"
  },
  {
    id: 3,
    name: "Headphones",
    price: 2000,
    image: "https://www.boat-lifestyle.com/cdn/shop/products/main2_b66dce6b-710d-49cb-9d1c-2bc8c9c0ab15_600x.png?v=1645698328"
  },
];

const ProductList = () => {
  const dispatch = useDispatch();

  return (
    <div className="products-container">
      <h2>🛍 Products</h2>

      <div className="products-grid">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            
            {/* 🖼 Image */}
            <img src={item.image} alt={item.name} />

            <h4>{item.name}</h4>
            <p>₹{item.price}</p>

            <button onClick={() => dispatch(addToCart(item))}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;