import { useState } from "react";
import CheckoutStepper from "./CheckoutStepper";
import FeedbackSurvey from "./FeedbackSurvey";

function Checkout({ cart, clearCart, setCurrentPage }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [showFeedback, setShowFeedback] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState([]);

  const [personalInfo, setPersonalInfo] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    province: "",
    postalCode: "",
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardholder: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const [errors, setErrors] = useState({});

  const orderItems = currentStep === 4 ? submittedOrder : cart;

  const subtotal = orderItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const originalSubtotal = orderItems.reduce(
    (total, item) => total + (item.originalPrice || item.price) * item.quantity,
    0,
  );

  const discount = originalSubtotal - subtotal;
  const shipping = subtotal === 0 ? 0 : subtotal >= 150 ? 0 : 12.95;
  const taxes = subtotal === 0 ? 0 : (subtotal + shipping) * 0.13;
  const total = subtotal + shipping + taxes;

  function formatPrice(price) {
    return price.toFixed(2);
  }

  function handlePersonalChange(event) {
    const { name, value } = event.target;
    setPersonalInfo({ ...personalInfo, [name]: value });
  }

  function handlePaymentChange(event) {
    const { name, value } = event.target;
    setPaymentInfo({ ...paymentInfo, [name]: value });
  }

  function validatePersonalInfo() {
    const newErrors = {};

    if (!personalInfo.fullName.trim())
      newErrors.fullName = "Full name is required.";
    if (!personalInfo.email.includes("@")) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!personalInfo.phone.trim())
      newErrors.phone = "Phone number is required.";
    if (!personalInfo.address.trim())
      newErrors.address = "Street address is required.";
    if (!personalInfo.city.trim()) newErrors.city = "City is required.";
    if (!personalInfo.province.trim())
      newErrors.province = "Province is required.";
    if (!personalInfo.postalCode.trim()) {
      newErrors.postalCode = "Postal code is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function validatePaymentInfo() {
    const newErrors = {};

    if (!paymentInfo.cardholder.trim()) {
      newErrors.cardholder = "Cardholder name is required.";
    }
    if (paymentInfo.cardNumber.replace(/\s/g, "").length < 12) {
      newErrors.cardNumber = "Please enter a valid card number.";
    }
    if (!paymentInfo.expiry.trim())
      newErrors.expiry = "Expiry date is required.";
    if (paymentInfo.cvv.trim().length < 3) newErrors.cvv = "CVV is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function goToStep(step) {
    setCurrentStep(step);
    setErrors({});
    window.scrollTo(0, 0);
  }

  function goToPayment() {
    if (validatePersonalInfo()) {
      goToStep(3);
    }
  }

  function placeOrder() {
    if (validatePaymentInfo()) {
      setSubmittedOrder(cart);
      clearCart();
      setErrors({});
      setCurrentStep(4);
      setShowFeedback(true);
      window.scrollTo(0, 0);
    }
  }

  if (cart.length === 0 && currentStep !== 4) {
    return (
      <section className="checkout-page">
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add an item before continuing to checkout.</p>
          <button
            className="primary-btn"
            onClick={() => setCurrentPage("shop")}
          >
            Shop Footwear
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <div className="checkout-header">
        <div>
          <p className="eyebrow">Secure checkout</p>
          <h1>Checkout</h1>
          <p>
            Complete your order in four clear steps.
          </p>
        </div>
      </div>

      <CheckoutStepper currentStep={currentStep} />

      <div className={`checkout-layout ${currentStep === 4 ? "confirmation-layout" : ""}`}>
        <section className="checkout-main">
          {currentStep === 1 && (
            <div className="checkout-card">
              <h2>Cart Review</h2>
              <p className="form-intro">
                Review your selected items before entering your information.
              </p>

              <div className="checkout-cart-list">
                {cart.map((item) => (
                  <article
                    className="checkout-cart-item"
                    key={`${item.id}-${item.selectedSize}`}
                  >
                    <img src={item.image} alt={item.name} />
                    <div>
                      <strong>{item.name}</strong>
                      <p>
                        {item.brand} · {item.color} · Size {item.selectedSize} · {item.quantity}x
                      </p>
                    </div>
                    <span>${formatPrice(item.price * item.quantity)}</span>
                  </article>
                ))}
              </div>

              <div className="checkout-actions">
                <button
                  className="secondary-btn"
                  onClick={() => setCurrentPage("cart")}
                >
                  Back to Cart
                </button>
                <button className="primary-btn" onClick={() => goToStep(2)}>
                  Continue
                </button>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="checkout-card">
              <h2>Personal Information</h2>
              <p className="form-intro">
                We’ll only use this information to process your order.
              </p>

              <div className="form-grid">
                <label>
                  Full name *
                  <input
                    name="fullName"
                    value={personalInfo.fullName}
                    onChange={handlePersonalChange}
                    placeholder="John Doe"
                  />
                  {errors.fullName && (
                    <span className="error-text">{errors.fullName}</span>
                  )}
                </label>

                <label>
                  Email address *
                  <input
                    name="email"
                    value={personalInfo.email}
                    onChange={handlePersonalChange}
                    placeholder="name@email.com"
                  />
                  {errors.email && (
                    <span className="error-text">{errors.email}</span>
                  )}
                </label>

                <label>
                  Phone number *
                  <input
                    name="phone"
                    value={personalInfo.phone}
                    onChange={handlePersonalChange}
                    placeholder="613-000-0000"
                  />
                  {errors.phone && (
                    <span className="error-text">{errors.phone}</span>
                  )}
                </label>

                <label>
                  Street address *
                  <input
                    name="address"
                    value={personalInfo.address}
                    onChange={handlePersonalChange}
                    placeholder="123 Soleo Street"
                  />
                  {errors.address && (
                    <span className="error-text">{errors.address}</span>
                  )}
                </label>

                <label>
                  City *
                  <input
                    name="city"
                    value={personalInfo.city}
                    onChange={handlePersonalChange}
                    placeholder="Ottawa"
                  />
                  {errors.city && (
                    <span className="error-text">{errors.city}</span>
                  )}
                </label>

                <label>
                  Province *
                  <select
                    name="province"
                    value={personalInfo.province}
                    onChange={handlePersonalChange}
                  >
                    <option value="">Select province</option>
                    <option>Ontario</option>
                    <option>Quebec</option>
                    <option>British Columbia</option>
                    <option>Alberta</option>
                    <option>Manitoba</option>
                    <option>Saskatchewan</option>
                    <option>Nova Scotia</option>
                    <option>New Brunswick</option>
                    <option>Newfoundland and Labrador</option>
                    <option>Prince Edward Island</option>
                  </select>
                  {errors.province && (
                    <span className="error-text">{errors.province}</span>
                  )}
                </label>

                <label>
                  Postal code *
                  <input
                    name="postalCode"
                    value={personalInfo.postalCode}
                    onChange={handlePersonalChange}
                    placeholder="K1A 0A6"
                  />
                  {errors.postalCode && (
                    <span className="error-text">{errors.postalCode}</span>
                  )}
                </label>
              </div>

              <div className="checkout-actions">
                <button className="secondary-btn" onClick={() => goToStep(1)}>
                  Back to Cart Review
                </button>
                <button className="primary-btn" onClick={goToPayment}>
                  Continue to Payment
                </button>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="checkout-card">
              <h2>Payment</h2>
              <p className="form-intro">
                This is a prototype. No real payment will be processed.
              </p>

              <div className="form-grid">
                <label>
                  Cardholder name *
                  <input
                    name="cardholder"
                    value={paymentInfo.cardholder}
                    onChange={handlePaymentChange}
                    placeholder="John Doe"
                  />
                  {errors.cardholder && (
                    <span className="error-text">{errors.cardholder}</span>
                  )}
                </label>

                <label>
                  Card number *
                  <input
                    name="cardNumber"
                    value={paymentInfo.cardNumber}
                    onChange={handlePaymentChange}
                    placeholder="4242 4242 4242 4242"
                  />
                  {errors.cardNumber && (
                    <span className="error-text">{errors.cardNumber}</span>
                  )}
                </label>

                <label>
                  Expiry date *
                  <input
                    name="expiry"
                    value={paymentInfo.expiry}
                    onChange={handlePaymentChange}
                    placeholder="MM/YY"
                  />
                  {errors.expiry && (
                    <span className="error-text">{errors.expiry}</span>
                  )}
                </label>

                <label>
                  CVV *
                  <input
                    name="cvv"
                    value={paymentInfo.cvv}
                    onChange={handlePaymentChange}
                    placeholder="123"
                  />
                  {errors.cvv && (
                    <span className="error-text">{errors.cvv}</span>
                  )}
                </label>
              </div>

              <div className="checkout-actions">
                <button className="secondary-btn" onClick={() => goToStep(2)}>
                  Back to Information
                </button>
                <button className="primary-btn" onClick={placeOrder}>
                  Place Order
                </button>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="checkout-card confirmation-card">
              <div className="success-icon">✓</div>
              <h2>Thank you! Your Soleo order has been placed.</h2>
              <p>
                A confirmation email would be sent with your order details.
              </p>

              <div className="confirmation-actions">
                <button
                  className="primary-btn"
                  onClick={() => setCurrentPage("shop")}
                >
                  Back to Shop
                </button>
                <button
                  className="secondary-btn"
                  onClick={() => setShowFeedback(true)}
                >
                  Share Feedback
                </button>
              </div>
            </div>
          )}
        </section>

        {currentStep !== 4 && (
            <aside className="order-summary">
          <h2>Order Summary</h2>

          <div className="mini-items">
            {orderItems.map((item) => (
              <div
                className="mini-item"
                key={`${item.id}-${item.selectedSize}`}
              >
                <img src={item.image} alt={item.name} />
                <div>
                  <strong>{item.name}</strong>
                  <span>
                    Size {item.selectedSize} · {item.quantity}x
                  </span>
                </div>
              </div>
            ))}
          </div>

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
        </aside>
        )}  
        
      </div>

      {showFeedback && (
        <FeedbackSurvey onClose={() => setShowFeedback(false)} />
      )}
    </section>
  );
}

export default Checkout;
