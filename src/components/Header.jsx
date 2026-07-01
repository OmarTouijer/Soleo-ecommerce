import { FiShoppingCart } from "react-icons/fi";
import { useLocation, useNavigate } from "react-router-dom";

function Header({ navigateToShop, cartCount }) {
  const navigate = useNavigate();
  const location = useLocation();

  function goHome() {
    navigate("/");

    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 0);
  }

  return (
    <header className="site-header">
      <button className="logo" onClick={goHome}>
        Soleo
      </button>

      <nav className="main-nav">
        <button
          className={location.pathname === "/" ? "active" : ""}
          onClick={goHome}
        >
          Home
        </button>

        <button onClick={() => navigateToShop({ newOnly: true })}>
          New Arrivals
        </button>

        <button onClick={() => navigateToShop({ group: "Women" })}>
          Women
        </button>

        <button onClick={() => navigateToShop({ group: "Men" })}>Men</button>

        {/* <button onClick={() => navigateToShop({ focus: "brand" })}>
          Brands
        </button> */}

        <button onClick={() => navigateToShop({ saleOnly: true })}>Sale</button>
      </nav>

      <button
        className="cart-button"
        onClick={() => navigate("/cart")}
        aria-label="Open cart"
      >
        <FiShoppingCart />
        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
      </button>
    </header>
  );
}

export default Header;
