import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addToCart,
  removeFromCart,
  deleteItem,
  clearCart
} from "../features/cart/cartSlice";

const Cart = () => {
  const { cartItems, totalAmount } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  return (
    <div className="cart">
      <h2>Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty">Cart is Empty</p>
      ) : (
        cartItems.map(item => (
          <div className="cart-item" key={item.id}>
            <h4>{item.name}</h4>

            <p>₹{item.price}</p>

            {/* 🔢 Quantity Controls */}
            <div>
              <button onClick={() => dispatch(removeFromCart(item.id))}>
                -
              </button>

              <span style={{ margin: "0 10px" }}>
                {item.quantity}
              </span>

              <button onClick={() => dispatch(addToCart(item))}>
                +
              </button>
            </div>

            {/* ❌ Remove completely */}
            <button onClick={() => dispatch(deleteItem(item.id))}>
              Remove
            </button>
          </div>
        ))
      )}

      <h3>Total: ₹{totalAmount}</h3>

      {/* 🧹 Clear full cart */}
      {cartItems.length > 0 && (
        <button onClick={() => dispatch(clearCart())}>
          Clear Cart
        </button>
      )}
    </div>
  );
};

export default Cart;