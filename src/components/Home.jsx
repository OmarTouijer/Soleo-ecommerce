function Home({ setCurrentPage, navigateToShop }) {
  return (
    <section className="home-page">
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">Summer styles up to 30% off</p>
          <h1>Find your fit. Step into your style.</h1>
          <p>
            Everyday shoes, sporty essentials, and seasonal styles made easy to
            explore.
          </p>

          <div className="hero-actions">
            <button className="primary-btn" onClick={() => navigateToShop()}>
              Shop Now
            </button>
            <button
              className="secondary-btn"
              onClick={() => navigateToShop({ saleOnly: true })}
            >
              View Sale
            </button>
          </div>
        </div>

        <div className="hero-card">
          <img
            src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80"
            alt="White sneakers displayed on a clean background"
          />
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Shop by category</p>
          <h2>Made for every step</h2>
        </div>

        <div className="category-grid image-category-grid">
          {[
            {
              name: "Sneakers",
              image:
                "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
            },
            {
              name: "Running",
              image:
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
            },
            {
              name: "Casual",
              image:
                "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
            },
            {
              name: "Boots",
              image:
                "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=80",
            },
            {
              name: "Sandals",
              image:
                "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=800&q=80",
            },
          ].map((category) => (
            <button
              key={category.name}
              className="category-card image-category-card"
              onClick={() => navigateToShop({ category: category.name })}
            >
              <img src={category.image} alt={`${category.name} shoes`} />
              <div>
                <span>{category.name}</span>
                <small>Explore styles</small>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="promo-banner">
        <div>
          <p className="eyebrow">Limited-time deals</p>
          <h2>Refresh your rotation without overthinking it.</h2>
        </div>
        <button className="primary-btn" onClick={() => navigateToShop()}>
          Browse Footwear
        </button>
      </section>
      <section className="help-section">
        <div>
          <p className="eyebrow">Need a hand?</p>
          <h2>Helpful details before you check out</h2>
          <p>
            Soleo keeps the shopping process clear with size options, delivery
            notes, order summaries, and free return information.
          </p>
        </div>

        <div className="help-grid">
          <article>
            <h3>Shipping</h3>
            <p>Free Canadian shipping on orders over $150.</p>
          </article>

          <article>
            <h3>Returns</h3>
            <p>Free returns within 30 days on unworn footwear.</p>
          </article>

          <article>
            <h3>Size help</h3>
            <p>Choose your size directly on each product page.</p>
          </article>
        </div>
      </section>
    </section>
  );
}

export default Home;
