import { createContext, useState } from "react";
import Swal from "sweetalert2";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    const exists = cartItems.some((item) => item.id === product.id);

    if (exists) {
      Swal.fire({
        icon: "warning",
        title: "Already Added",
        text: "This product is already in your cart.",
      });
      return;
    }

    setCartItems((prev) => [...prev, product]);

    Swal.fire({
      icon: "success",
      title: "Added!",
      text: "Product added to cart successfully.",
      timer: 1500,
      showConfirmButton: false,
    });
  };

  const cartCount = cartItems.length;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        addToCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};