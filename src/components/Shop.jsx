import { useEffect, useMemo, useState } from "react";
import { products } from "../data/products";
import ProductCard from "./ProductCard";

function Shop({ openProduct, presetFilters }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [group, setGroup] = useState("");
  const [brand, setBrand] = useState("");
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [minPrice, setMinPrice] = useState(50);
  const [maxPrice, setMaxPrice] = useState(450);
  const [draftMinPrice, setDraftMinPrice] = useState(50);
  const [draftMaxPrice, setDraftMaxPrice] = useState(450);
  const [saleOnly, setSaleOnly] = useState(false);
  const [minRating, setMinRating] = useState("");
  const [sort, setSort] = useState("featured");

  const [newOnly, setNewOnly] = useState(false);
  const [focus, setFocus] = useState("");

  useEffect(() => {
    if (!presetFilters) return;

    setSearchTerm("");
    setCategory(presetFilters.category || "");
    setGroup(presetFilters.group || "");
    setBrand("");
    setColor("");
    setSize("");
    setMinPrice(50);
    setMaxPrice(450);
    setDraftMinPrice(50);
    setDraftMaxPrice(450);
    setSaleOnly(Boolean(presetFilters.saleOnly));
    setNewOnly(Boolean(presetFilters.newOnly));
    setMinRating("");
    setSort("featured");
    setFocus(presetFilters.focus || "");
  }, [presetFilters]);

  const categories = ["Sneakers", "Running", "Casual", "Boots", "Sandals"];
  const groups = ["Women", "Men", "Unisex"];
  const brands = ["Nike", "Adidas", "New Balance", "Puma", "Converse", "Vans"];
  const colors = ["Black", "White", "Grey", "Blue", "Red", "Beige", "Green"];
  const sizes = [7, 8, 9, 10, 11, 12];

  const filteredProducts = useMemo(() => {
    let list = products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory = category === "" || product.category === category;
      const matchesGroup = group === "" || product.group === group;
      const matchesBrand = brand === "" || product.brand === brand;
      const matchesColor = color === "" || product.color === color;
      const matchesSize = size === "" || product.size.includes(Number(size));
      const matchesMinPrice = product.price >= Number(minPrice);
      const matchesMaxPrice = product.price <= Number(maxPrice);
      const matchesSale = !saleOnly || product.sale;
      const matchesRating =
        minRating === "" || product.rating >= Number(minRating);
      const matchesNew = !newOnly || product.newArrival;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesGroup &&
        matchesBrand &&
        matchesColor &&
        matchesSize &&
        matchesMinPrice &&
        matchesMaxPrice &&
        matchesSale &&
        matchesNew &&
        matchesRating
      );
    });

    if (sort === "price-low") {
      list = [...list].sort((a, b) => a.price - b.price);
    }

    if (sort === "price-high") {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [
    searchTerm,
    category,
    group,
    brand,
    color,
    size,
    minPrice,
    maxPrice,
    saleOnly,
    newOnly,
    minRating,
    sort,
  ]);

  function clearFilters() {
    setSearchTerm("");
    setCategory("");
    setGroup("");
    setBrand("");
    setColor("");
    setSize("");
    setMinPrice(50);
    setMaxPrice(450);
    setDraftMinPrice(50);
    setDraftMaxPrice(450);
    setSaleOnly(false);
    setMinRating("");
    setSort("featured");
    setNewOnly(false);
    setFocus("");
  }

  function handleDraftMinPrice(value) {
    const newMin = Number(value);
    setDraftMinPrice(Math.min(newMin, draftMaxPrice - 10));
  }

  function handleDraftMaxPrice(value) {
    const newMax = Number(value);
    setDraftMaxPrice(Math.max(newMax, draftMinPrice + 10));
  }

  function commitPriceRange() {
    setMinPrice(draftMinPrice);
    setMaxPrice(draftMaxPrice);
  }

  function getShopTitle() {
    if (newOnly) return "New Arrivals";
    if (saleOnly) return "Sale Footwear";
    if (group) return `${group}'s Footwear`;
    if (category) return category;
    return "Shop Footwear";
  }

  return (
    <section className="shop-page">
      <div className="shop-header">
        <div>
          <p className="eyebrow">Explore footwear</p>
          <h1>{getShopTitle()}</h1>
          <p>
            Use filters to quickly find the right pair for your style, size, and
            budget.
          </p>
        </div>

        <div className="shop-summary">
          <strong>{filteredProducts.length}</strong>
          <span>products found</span>
        </div>
      </div>

      <div className="shop-layout">
        <aside className="filters-panel">
          <div className="filters-title-row">
            <h2>Filters</h2>
            <button onClick={clearFilters}>Clear all</button>
          </div>

          <label className="filter-control">
            Search
            <input
              type="text"
              placeholder="Search by product name"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>

          <label className="filter-control">
            Category
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="filter-control">
            Gender
            <select
              value={group}
              onChange={(event) => setGroup(event.target.value)}
            >
              <option value="">Any</option>
              {groups.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label
            className={`filter-control ${focus === "brand" ? "highlight-filter" : ""}`}
          >
            Brand
            <select
              value={brand}
              onChange={(event) => setBrand(event.target.value)}
            >
              <option value="">All brands</option>
              {brands.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="filter-control">
            Color
            <select
              value={color}
              onChange={(event) => setColor(event.target.value)}
            >
              <option value="">All colors</option>
              {colors.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="filter-control">
            Size
            <select
              value={size}
              onChange={(event) => setSize(event.target.value)}
            >
              <option value="">All sizes</option>
              {sizes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <div className="filter-control">
            <span>Price range</span>

            <div className="price-values">
              <strong>${draftMinPrice}</strong>
              <strong>${draftMaxPrice}</strong>
            </div>

            <div
              className="dual-range"
              style={{
                "--min-percent": `${((draftMinPrice - 50) / 400) * 100}%`,
                "--max-percent": `${((draftMaxPrice - 50) / 400) * 100}%`,
              }}
              onMouseUp={commitPriceRange}
              onTouchEnd={commitPriceRange}
              onKeyUp={commitPriceRange}
              onBlur={commitPriceRange}
            >
              <div className="dual-range-track"></div>
              <div className="dual-range-active"></div>

              <input
                type="range"
                min="50"
                max="450"
                step="10"
                value={draftMinPrice}
                onChange={(event) => handleDraftMinPrice(event.target.value)}
                aria-label="Minimum price"
              />

              <input
                type="range"
                min="50"
                max="450"
                step="10"
                value={draftMaxPrice}
                onChange={(event) => handleDraftMaxPrice(event.target.value)}
                aria-label="Maximum price"
              />
            </div>
          </div>

          <label className="filter-control">
            Minimum rating
            <select
              value={minRating}
              onChange={(event) => setMinRating(event.target.value)}
            >
              <option value="">Any rating</option>
              <option value="4">4.0+ stars</option>
              <option value="4.5">4.5+ stars</option>
              <option value="4.8">4.8+ stars</option>
            </select>
          </label>

          <div className="filter-checkbox-group">
            <label className="checkbox-control">
              <input
                type="checkbox"
                checked={newOnly}
                onChange={(event) => setNewOnly(event.target.checked)}
              />
              New arrivals only
            </label>

            <label className="checkbox-control">
              <input
                type="checkbox"
                checked={saleOnly}
                onChange={(event) => setSaleOnly(event.target.checked)}
              />
              Sale only
            </label>
          </div>
        </aside>

        <section className="products-section">
          <div className="products-toolbar">
            <p>
              Showing <strong>{filteredProducts.length}</strong> matching styles
            </p>

            <label>
              Sort by
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="rating">Highest rated</option>
              </select>
            </label>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenProduct={openProduct}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No products found</h2>
              <p>
                Try changing your filters or clearing them to see more Soleo
                styles.
              </p>
              <button className="primary-btn" onClick={clearFilters}>
                Clear Filters
              </button>
            </div>
          )}
        </section>
      </div>
    </section>
  );
}

export default Shop;
