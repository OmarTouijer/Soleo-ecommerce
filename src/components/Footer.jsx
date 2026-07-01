function Footer({ navigateToShop }) {
  const categories = ["Sneakers", "Running", "Casual", "Boots", "Sandals"];

  return (
    <footer className="footer">
      <div className="footer-brand">
        <h3>Soleo</h3>
        <p>Find your fit. Step into your style. Canadian footwear for every day.</p>
      </div>

      <div>
        <h4>Shop</h4>
        {categories.map((category) => (
          <button
            key={category}
            className="footer-link"
            onClick={() => navigateToShop({ category })}
          >
            {category}
          </button>
        ))}
      </div>

      <div>
        <h4>Additional Info</h4>
        <p>Free Canadian shipping on orders over $150.</p>
        <p>Size selection is available on each product detail page.</p>
      </div>

      <div>
        <h4>Returns Policy</h4>
        <p>Free returns within 30 days on all unworn items. No questions asked.</p>
      </div>
    </footer>
  );
}

export default Footer;