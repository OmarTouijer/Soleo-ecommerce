function ProductCard({ product, onOpenProduct }) {
  return (
    <article
      className="product-card clickable-card"
      onClick={() => onOpenProduct(product)}
    >
      <div className="product-image-wrap">
        {product.sale && <span className="sale-badge">Sale</span>}
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-info">
        <div className="product-meta">
          <div className="brand-with-badge">
            <span>{product.brand}</span>

            {product.newArrival && (
              <span className="card-new-badge">New Arrival</span>
            )}
          </div>

          <span>{product.category}</span>
        </div>

        <h3>{product.name}</h3>

        <div className="rating-row card-rating">
          <span className="stars">★★★★★</span>
          <strong>{product.rating}</strong>
        </div>

        <div className="product-details">
          <span>{product.group}</span>
          <span>{product.color}</span>
        </div>

        <div className="price-row">
          <strong>${product.price}</strong>
          {product.originalPrice && (
            <span className="original-price">${product.originalPrice}</span>
          )}
        </div>

        <button className="add-cart-btn" type="button">
          View Details
        </button>
      </div>
    </article>
  );
}

export default ProductCard;