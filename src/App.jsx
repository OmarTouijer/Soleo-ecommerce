import { useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Home from "./components/Home";
import Shop from "./components/Shop";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import ProductDetail from "./components/ProductDetail";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState(null);
  const [shopPreset, setShopPreset] = useState({});

  function showToast(message) {
    const id = Date.now();
    setToast({ id, message });

    setTimeout(() => {
      setToast(null);
    }, 2200);
  }

  function smoothScrollTop() {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 0);
  }

  function goToPage(page) {
    const routes = {
      home: "/",
      shop: "/shop",
      cart: "/cart",
      checkout: "/checkout",
    };

    navigate(routes[page] || "/");
    smoothScrollTop();
  }

  function navigateToShop(preset = {}) {
    setShopPreset({ ...preset, presetId: Date.now() });
    navigate("/shop");
    smoothScrollTop();
  }

  function openProduct(product) {
    navigate(`/product/${product.id}`);
    smoothScrollTop();
  }

  function addToCart(product) {
    const chosenSize = product.selectedSize || product.size[0];

    const existingItem = cart.find(
      (item) => item.id === product.id && item.selectedSize === chosenSize,
    );

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id && item.selectedSize === chosenSize
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
          selectedSize: chosenSize,
        },
      ]);
    }

    showToast("Added to Cart");
  }

  function removeFromCart(productId, selectedSize) {
    setCart(
      cart.filter(
        (item) =>
          !(item.id === productId && item.selectedSize === selectedSize),
      ),
    );

    showToast("Item removed");
  }

  function updateQuantity(productId, selectedSize, newQuantity) {
    if (newQuantity < 1) return;

    setCart(
      cart.map((item) =>
        item.id === productId && item.selectedSize === selectedSize
          ? { ...item, quantity: newQuantity }
          : item,
      ),
    );
  }

  function clearCart() {
    setCart([]);
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <Header navigateToShop={navigateToShop} cartCount={cartCount} />

      {toast && (
        <div className="cart-toast" key={toast.id}>
          {toast.message}
        </div>
      )}

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Home setCurrentPage={goToPage} navigateToShop={navigateToShop} />
            }
          />

          <Route
            path="/shop"
            element={
              <Shop openProduct={openProduct} presetFilters={shopPreset} />
            }
          />

          <Route
            path="/product/:productId"
            element={
              <ProductDetail
                addToCart={addToCart}
                navigateToShop={navigateToShop}
              />
            }
          />

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                removeFromCart={removeFromCart}
                updateQuantity={updateQuantity}
                setCurrentPage={goToPage}
              />
            }
          />

          <Route
            path="/checkout"
            element={
              <Checkout
                cart={cart}
                clearCart={clearCart}
                setCurrentPage={goToPage}
              />
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer navigateToShop={navigateToShop} />
    </>
  );
}

export default App;
