
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const CartContext = createContext();

// PRODUCT DATA
export const products = [
  {
    id: 1,
    name: "Golden Elegance Necklace",
    category: "Necklaces",
    price: 45000,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800",
    description:
      "A beautiful gold-tone necklace designed to add elegance and sophistication to your everyday look.",
  },
  {
    id: 2,
    name: "Classic Diamond Ring",
    category: "Rings",
    price: 65000,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800",
    description:
      "A timeless ring with a brilliant finish, perfect for special occasions.",
  },
  {
    id: 3,
    name: "Luxury Gold Bracelet",
    category: "Bracelets",
    price: 35000,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800",
    description:
      "A stylish bracelet that brings a refined touch to casual and formal outfits.",
  },
  {
    id: 4,
    name: "Pearl Drop Earrings",
    category: "Earrings",
    price: 28000,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800",
    description:
      "Elegant earrings with a graceful finish for everyday beauty and special events.",
  },
  {
    id: 5,
    name: "Royal Gold Wristwatch",
    category: "Wristwatches",
    price: 85000,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800",
    description:
      "A sophisticated wristwatch with a luxurious appearance.",
  },
  {
    id: 6,
    name: "Golden Charm Anklet",
    category: "Anklets",
    price: 18000,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800",
    description:
      "A delicate anklet that adds a beautiful finishing touch to your style.",
  },
  {
    id: 7,
    name: "Luxury Jewellery Set",
    category: "Jewellery Sets",
    price: 95000,
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800",
    description:
      "A coordinated jewellery set designed for celebrations and special occasions.",
  },
];

// CART PROVIDER
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("obyno-cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // SAVE CART
  useEffect(() => {
    localStorage.setItem("obyno-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // ADD PRODUCT TO CART
  const addToCart = (product) => {
    setCartItems((previousItems) => {
      const existingProduct = previousItems.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previousItems,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  // UPDATE QUANTITY
  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;

    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  // REMOVE PRODUCT
  const removeFromCart = (id) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    );
  };

  // CLEAR CART
  const clearCart = () => {
    setCartItems([]);
  };

  // TOTAL QUANTITY
  const count = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + item.quantity,
        0
      ),
    [cartItems]
  );

  // CART SUBTOTAL
  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total + Number(item.price || 0) * item.quantity,
        0
      ),
    [cartItems]
  );

  const value = {
    cartItems,
    count,
    subtotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

// CUSTOM CART HOOK
export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside a CartProvider"
    );
  }

  return context;
};
