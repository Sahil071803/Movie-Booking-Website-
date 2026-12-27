
import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  Popcorn,
  ShoppingBag,
  Plus,
  Minus,
  ArrowLeft,
  ArrowRight,
  Check,
  X,
  Ticket,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/snacks.css";

const categories = [
  "All",
  "Popcorn",
  "Nachos",
  "Indian Snacks",
  "Fries",
  "Burgers",
  "Sandwiches",
  "Beverages",
  "Special Combos",
];

const snacks = [
  {
    id: 1,
    name: "Classic Salted Popcorn",
    category: "Popcorn",
    price: 99,
    emoji: "🍿",
    description: "Freshly popped salted popcorn",
    tag: "Popular",
  },
  {
    id: 2,
    name: "Caramel Popcorn",
    category: "Popcorn",
    price: 149,
    emoji: "🍿",
    description: "Sweet and crunchy caramel popcorn",
  },
  {
    id: 3,
    name: "Cheese Popcorn",
    category: "Popcorn",
    price: 139,
    emoji: "🧀",
    description: "Popcorn with delicious cheese flavour",
  },
  {
    id: 4,
    name: "Peri Peri Popcorn",
    category: "Popcorn",
    price: 139,
    emoji: "🍿",
    description: "Spicy peri peri flavoured popcorn",
  },
  {
    id: 5,
    name: "Cheese Nachos",
    category: "Nachos",
    price: 169,
    emoji: "🧀",
    description: "Crispy nachos with cheese dip",
    tag: "Popular",
  },
  {
    id: 6,
    name: "Masala Nachos",
    category: "Nachos",
    price: 179,
    emoji: "🌮",
    description: "Nachos with spicy masala seasoning",
  },
  {
    id: 7,
    name: "Mini Samosa",
    category: "Indian Snacks",
    price: 79,
    emoji: "🥟",
    description: "Crispy bite-sized mini samosas",
  },
  {
    id: 8,
    name: "Masala Makhana",
    category: "Indian Snacks",
    price: 99,
    emoji: "🥜",
    description: "Light and crunchy roasted makhana",
  },
  {
    id: 9,
    name: "Masala Chips",
    category: "Indian Snacks",
    price: 79,
    emoji: "🥔",
    description: "Crispy Indian masala potato chips",
  },
  {
    id: 10,
    name: "Classic Fries",
    category: "Fries",
    price: 99,
    emoji: "🍟",
    description: "Golden crispy french fries",
  },
  {
    id: 11,
    name: "Peri Peri Fries",
    category: "Fries",
    price: 119,
    emoji: "🍟",
    description: "French fries with peri peri seasoning",
  },
  {
    id: 12,
    name: "Cheese Fries",
    category: "Fries",
    price: 139,
    emoji: "🍟",
    description: "Crispy fries topped with cheese",
  },
  {
    id: 13,
    name: "Classic Veg Burger",
    category: "Burgers",
    price: 129,
    emoji: "🍔",
    description: "Crispy vegetable patty burger",
  },
  {
    id: 14,
    name: "Paneer Burger",
    category: "Burgers",
    price: 159,
    emoji: "🍔",
    description: "Delicious paneer burger",
  },
  {
    id: 15,
    name: "Grilled Cheese Sandwich",
    category: "Sandwiches",
    price: 119,
    emoji: "🥪",
    description: "Grilled sandwich with melted cheese",
  },
  {
    id: 16,
    name: "Paneer Sandwich",
    category: "Sandwiches",
    price: 149,
    emoji: "🥪",
    description: "Grilled paneer and vegetable sandwich",
  },
  {
    id: 17,
    name: "Cola",
    category: "Beverages",
    price: 89,
    emoji: "🥤",
    description: "Chilled fizzy cola",
  },
  {
    id: 18,
    name: "Orange Drink",
    category: "Beverages",
    price: 89,
    emoji: "🍹",
    description: "Refreshing orange flavoured drink",
  },
  {
    id: 19,
    name: "Cold Coffee",
    category: "Beverages",
    price: 129,
    emoji: "☕",
    description: "Chilled creamy cold coffee",
  },
  {
    id: 20,
    name: "Iced Tea",
    category: "Beverages",
    price: 109,
    emoji: "🧋",
    description: "Refreshing iced tea",
  },
  {
    id: 21,
    name: "Mineral Water",
    category: "Beverages",
    price: 30,
    emoji: "💧",
    description: "Packaged drinking water",
  },
  {
    id: 22,
    name: "Classic Movie Combo",
    category: "Special Combos",
    price: 249,
    originalPrice: 299,
    emoji: "🍿",
    description: "1 Large Popcorn + 2 Regular Colas",
    tag: "Bestseller",
  },
  {
    id: 23,
    name: "Crunchy Combo",
    category: "Special Combos",
    price: 299,
    originalPrice: 349,
    emoji: "🌮",
    description: "1 Cheese Nachos + 1 Peri Peri Fries + 1 Cola",
  },
  {
    id: 24,
    name: "Burger Combo",
    category: "Special Combos",
    price: 249,
    originalPrice: 299,
    emoji: "🍔",
    description: "1 Veg Burger + 1 Classic Fries + 1 Cola",
  },
  {
    id: 25,
    name: "Sweet Treat Combo",
    category: "Special Combos",
    price: 229,
    originalPrice: 269,
    emoji: "🍿",
    description: "1 Caramel Popcorn + 1 Cold Coffee",
  },
  {
    id: 26,
    name: "Desi Munch Combo",
    category: "Special Combos",
    price: 199,
    originalPrice: 239,
    emoji: "🥟",
    description: "4 Mini Samosas + Masala Chips + 1 Cola",
  },
  {
    id: 27,
    name: "Sandwich Combo",
    category: "Special Combos",
    price: 229,
    originalPrice: 279,
    emoji: "🥪",
    description: "1 Grilled Cheese Sandwich + Fries + 1 Cola",
  },
  {
    id: 28,
    name: "Couple Combo",
    category: "Special Combos",
    price: 449,
    originalPrice: 529,
    emoji: "💑",
    description: "1 Large Popcorn + 2 Veg Burgers + 2 Colas",
    tag: "Special",
  },
  {
    id: 29,
    name: "Family Combo",
    category: "Special Combos",
    price: 699,
    originalPrice: 829,
    emoji: "🎬",
    description: "2 Popcorn + 2 Burgers + 1 Nachos + 4 Colas",
  },
];

function Snacks() {
  const navigate = useNavigate();
  const location = useLocation();
  const { title } = useParams();

  const bookingData = location.state || {};

  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const filteredSnacks =
    activeCategory === "All"
      ? snacks
      : snacks.filter(
          (item) => item.category === activeCategory
        );

  const snackTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const addToCart = (product) => {
    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, amount) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const continueToPayment = (includeSnacks) => {
    navigate(`/checkout/${title || "movie"}`, {
      state: {
        ...bookingData,
        includeSnacks,
        snacks: includeSnacks ? cart : [],
        snackTotal: includeSnacks ? snackTotal : 0,
      },
    });
  };

  return (
    <>
      <Navbar />

      <main className="snacks-page">
        <div className="snacks-container">

          <button
            className="snacks-back-btn"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={17} />
            Back to Seats
          </button>

          <section className="snacks-hero">
            <div className="snacks-hero-content">
              <span className="snacks-eyebrow">
                <Popcorn size={16} />
                CINEBOOK FOOD & BEVERAGES
              </span>

              <h1>
                Make it a <span>Movie Feast!</span>
              </h1>

              <p>
                Great movies deserve great snacks.
                Pick your favourites and enjoy your show.
              </p>

              <div className="snacks-hero-tags">
                <span>🍿 Fresh Popcorn</span>
                <span>🥤 Chilled Drinks</span>
                <span>🎬 Movie Combos</span>
              </div>
            </div>

            <div className="snacks-hero-emoji">🍿</div>
          </section>

          <section className="snacks-booking-info">
            <div className="snacks-booking-icon">
              <Ticket size={23} />
            </div>

            <div>
              <h3>Your Movie Booking</h3>
              <p>
                {bookingData.movieTitle ||
                  title?.replaceAll("-", " ") ||
                  "Selected Movie"}
                {" • "}
                {bookingData.cinema || "Cinema details"}
              </p>
            </div>

            <span className="snacks-ticket-label">
              Ticket Selected
            </span>
          </section>

          <section className="snacks-menu-section">
            <div className="snacks-section-heading">
              <div>
                <span className="snacks-small-label">
                  EXPLORE OUR MENU
                </span>
                <h2>Choose Your Snacks</h2>
                <p>Something delicious for every movie moment.</p>
              </div>

              <button
                className="snacks-cart-button"
                onClick={() => setCartOpen(true)}
              >
                <ShoppingBag size={19} />
                My Cart
                <span>{totalItems}</span>
              </button>
            </div>

            <div className="snacks-category-list">
              {categories.map((category) => (
                <button
                  key={category}
                  className={
                    activeCategory === category
                      ? "snacks-category active"
                      : "snacks-category"
                  }
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="snacks-product-grid">
              {filteredSnacks.map((product) => {
                const cartItem = cart.find(
                  (item) => item.id === product.id
                );

                return (
                  <article
                    className="snacks-product-card"
                    key={product.id}
                  >
                    <div className="snacks-product-image">
                      <span>{product.emoji}</span>

                      {product.tag && (
                        <span className="snacks-product-tag">
                          {product.tag}
                        </span>
                      )}
                    </div>

                    <div className="snacks-product-info">
                      <span className="snacks-product-category">
                        {product.category}
                      </span>

                      <h3>{product.name}</h3>
                      <p>{product.description}</p>

                      <div className="snacks-product-bottom">
                        <div>
                          <strong>₹{product.price}</strong>

                          {product.originalPrice && (
                            <del>₹{product.originalPrice}</del>
                          )}
                        </div>

                        {cartItem ? (
                          <div className="snacks-quantity">
                            <button
                              onClick={() =>
                                updateQuantity(product.id, -1)
                              }
                              aria-label="Decrease quantity"
                            >
                              <Minus size={14} />
                            </button>

                            <span>{cartItem.quantity}</span>

                            <button
                              onClick={() => addToCart(product)}
                              aria-label="Increase quantity"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        ) : (
                          <button
                            className="snacks-add-button"
                            onClick={() => addToCart(product)}
                          >
                            <Plus size={16} />
                            Add
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="snacks-bottom-cart">
            <div>
              <span>{totalItems} items selected</span>
              <h3>₹{snackTotal}</h3>
            </div>

            <button
              onClick={() => setCartOpen(true)}
              disabled={totalItems === 0}
            >
              View Cart
              <ArrowRight size={18} />
            </button>
          </section>

          <section className="snacks-skip-section">
            <div>
              <h3>Don't want any snacks?</h3>
              <p>You can continue with your movie ticket only.</p>
            </div>

            <button onClick={() => continueToPayment(false)}>
              Skip Snacks
              <ArrowRight size={17} />
            </button>
          </section>
        </div>
      </main>

      {cartOpen && (
        <div
          className="snacks-cart-overlay"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="snacks-cart-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="snacks-cart-header">
              <div>
                <h2>My Snack Cart</h2>
                <p>{totalItems} items in your cart</p>
              </div>

              <button onClick={() => setCartOpen(false)}>
                <X size={22} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="snacks-empty-cart">
                <span>🍿</span>
                <h3>Your cart is empty</h3>
                <p>Add some delicious snacks for your movie.</p>
                <button onClick={() => setCartOpen(false)}>
                  Explore Snacks
                </button>
              </div>
            ) : (
              <>
                <div className="snacks-cart-items">
                  {cart.map((item) => (
                    <div className="snacks-cart-item" key={item.id}>
                      <div className="snacks-cart-item-emoji">
                        {item.emoji}
                      </div>

                      <div className="snacks-cart-item-info">
                        <h4>{item.name}</h4>
                        <p>₹{item.price} each</p>

                        <div className="snacks-quantity">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, -1)
                            }
                          >
                            <Minus size={13} />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() => addToCart(item)}
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>

                      <strong>
                        ₹{item.price * item.quantity}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="snacks-cart-summary">
                  <div>
                    <span>Snack subtotal</span>
                    <strong>₹{snackTotal}</strong>
                  </div>

                  <p>Snacks will be added to your movie booking.</p>

                  <button
                    onClick={() => continueToPayment(true)}
                  >
                    Continue to Payment
                    <ArrowRight size={18} />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default Snacks;
