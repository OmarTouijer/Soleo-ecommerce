import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { products } from "../data/products";

function ProductDetail({ addToCart, navigateToShop }) {
  const { productId } = useParams();
  const navigate = useNavigate();

  const product = products.find((item) => item.id === Number(productId));
  const [selectedSize, setSelectedSize] = useState(product?.size[0] || "");

  if (!product) {
    return (
      <section className="page-shell">
        <h1>Product not found</h1>
        <p>This product could not be found.</p>
        <button className="primary-btn" onClick={() => navigate("/shop")}>
          Back to Shop
        </button>
      </section>
    );
  }

  function handleAddToCart() {
    addToCart({
      ...product,
      selectedSize,
    });
  }

  return (
    <section className="product-detail-page">
      <button className="back-link" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="product-detail-page-grid">
        <div className="product-detail-page-image">
          {product.sale && <span className="sale-badge">Sale</span>}

          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-detail-page-info">
          <div className="detail-title-row">
            <p className="eyebrow">{product.brand}</p>

            {product.newArrival && (
              <span className="text-badge">New Arrival</span>
            )}
          </div>

          <h1>{product.name}</h1>

          <div className="rating-row">
            <span className="stars">★★★★★</span>
            <strong>{product.rating}</strong>
            <span>({product.reviews} reviews)</span>
          </div>

          <p className="detail-description">{product.description}</p>

          <div className="detail-facts">
            <span>{product.category}</span>
            <span>{product.group}</span>
            <span>{product.color}</span>
          </div>

          <div className="stock-status">
            {product.stock > 0 ? (
              <span className="in-stock">
                In stock · {product.stock} available
              </span>
            ) : (
              <span className="out-stock">Out of stock</span>
            )}
          </div>

          <div className="price-row detail-price">
            <strong>${product.price}</strong>
            {product.originalPrice && (
              <span className="original-price">${product.originalPrice}</span>
            )}
          </div>

          <label className="size-picker detail-size-picker">
            Select size
            <select
              value={selectedSize}
              onChange={(event) => setSelectedSize(Number(event.target.value))}
            >
              {product.size.map((size) => (
                <option key={size} value={size}>
                  Size {size}
                </option>
              ))}
            </select>
          </label>

          <button
            className="primary-btn full-width"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            Add to Cart
          </button>

          <button
            className="secondary-btn full-width detail-cart-button"
            onClick={() => navigate("/cart")}
          >
            Go to Cart
          </button>

          <div className="detail-help">
            <p>Free Canadian shipping on orders over $150.</p>
            <p>Free returns within 30 days on unworn footwear.</p>
            <p>No real transaction is processed in this prototype.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
