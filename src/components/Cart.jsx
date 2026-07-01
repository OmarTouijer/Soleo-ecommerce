import { useNavigate } from "react-router-dom";

function Cart({ cart, removeFromCart, updateQuantity, setCurrentPage }) {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const originalSubtotal = cart.reduce(
    (total, item) => total + (item.originalPrice || item.price) * item.quantity,
    0,
  );

  const discount = originalSubtotal - subtotal;
  const shipping = subtotal === 0 ? 0 : subtotal >= 150 ? 0 : 12.95;
  const taxes = subtotal === 0 ? 0 : (subtotal + shipping) * 0.13;
  const total = subtotal + shipping + taxes;

  const navigate = useNavigate();

  function openProductDetail(productId) {
    navigate(`/product/${productId}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function formatPrice(price) {
    return price.toFixed(2);
  }

  return (
    <section className="cart-page">
      <div className="cart-header">
        <div>
          <p className="eyebrow">Cart review</p>
          <h1>Your Cart</h1>
          <p>Review your selected items before continuing to checkout.</p>
        </div>

        <button
          className="secondary-btn"
          onClick={() => setCurrentPage("shop")}
        >
          Keep Shopping
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>
            Explore Soleo styles and add your favourite pair to get started.
          </p>
          <button
            className="primary-btn"
            onClick={() => setCurrentPage("shop")}
          >
            Shop Footwear
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <article
                className="cart-item"
                key={`${item.id}-${item.selectedSize}`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-clickable-image"
                  onClick={() => openProductDetail(item.id)}
                />

                <div className="cart-item-info">
                  <div>
                    <p className="cart-brand">{item.brand}</p>
                    <button
                      className="cart-title-button"
                      onClick={() => openProductDetail(item.id)}
                    >
                      {item.name}
                    </button>
                    <p>
                      {item.color} · Size {item.selectedSize} · {item.group}
                    </p>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id, item.selectedSize)}
                  >
                    Remove
                  </button>
                </div>

                <div className="quantity-control">
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.selectedSize,
                        item.quantity - 1,
                      )
                    }
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.selectedSize,
                        item.quantity + 1,
                      )
                    }
                  >
                    +
                  </button>
                </div>

                <div className="cart-item-price">
                  <strong>${formatPrice(item.price * item.quantity)}</strong>
                  {item.originalPrice && (
                    <span>
                      ${formatPrice(item.originalPrice * item.quantity)}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>

          <aside className="order-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>${formatPrice(subtotal)}</strong>
            </div>

            <div className="summary-row">
              <span>Discount</span>
              <strong>-${formatPrice(discount)}</strong>
            </div>

            <div className="summary-row">
              <span>Estimated shipping</span>
              <strong>
                {shipping === 0 ? "Free" : `$${formatPrice(shipping)}`}
              </strong>
            </div>

            <div className="summary-row">
              <span>Estimated taxes</span>
              <strong>${formatPrice(taxes)}</strong>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>${formatPrice(total)}</strong>
            </div>

            <p className="summary-note">
              Free shipping on Canadian orders over $150.
            </p>

            <button
              className="primary-btn full-width"
              onClick={() => setCurrentPage("checkout")}
            >
              Continue to Checkout
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}

export default Cart;
