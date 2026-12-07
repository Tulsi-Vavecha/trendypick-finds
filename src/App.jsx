
import React, { useMemo, useState } from "react";
import "./App.css";

/* ==============================
   LUXURY BOUTIQUE PRODUCTS
============================== */

const products = [
  {
    id: 1,
    name: "Elegant Floral Dress",
    category: "Dresses",
    price: 44,
    oldPrice: 55,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=85",
    link: "#",
  },
  {
    id: 2,
    name: "Luxury Everyday Handbag",
    category: "Bags",
    price: 38,
    oldPrice: 48,
    badge: "SALE",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=85",
    link: "#",
  },
  {
    id: 3,
    name: "Chic Casual Top",
    category: "Tops",
    price: 29,
    oldPrice: null,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85",
    link: "#",
  },
  {
    id: 4,
    name: "Golden Pearl Jewellery",
    category: "Accessories",
    price: 22,
    oldPrice: null,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=85",
    link: "#",
  },
  {
    id: 5,
    name: "Beautiful Party Dress",
    category: "Dresses",
    price: 49,
    oldPrice: 59,
    badge: "SALE",
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85",
    link: "#",
  },
  {
    id: 6,
    name: "Classic Denim Jeans",
    category: "Bottoms",
    price: 35,
    oldPrice: null,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=85",
    link: "#",
  },
  {
    id: 7,
    name: "Premium Shoulder Bag",
    category: "Bags",
    price: 42,
    oldPrice: null,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85",
    link: "#",
  },
  {
    id: 8,
    name: "Elegant Gold Accessories",
    category: "Accessories",
    price: 25,
    oldPrice: 32,
    badge: "SALE",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=85",
    link: "#",
  },
];

/* ==============================
   CATEGORY DATA
============================== */

const categories = [
  {
    name: "Dresses",
    image:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Tops",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Bottoms",
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Bags",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=85",
  },
];

/* ==============================
   ANNOUNCEMENT BAR
============================== */

function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <span>FREE SHIPPING ON ORDERS $75+</span>
      <span>NEW FINDS, NEW YOU ♡</span>
      <span>HANDPICKED WITH LOVE</span>
    </div>
  );
}

/* ==============================
   HEADER
============================== */

function Header({
  search,
  setSearch,
  bagCount,
  setSelectedCategory,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const goToCategory = (category) => {
    setSelectedCategory(category);
    setMenuOpen(false);

    document.getElementById("new-arrivals")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand-logo" href="#home">
          <span className="brand-script">TrendyPick</span>
          <span className="brand-subtitle">FINDS ♡</span>
        </a>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            HOME
          </a>

          <a
            href="#new-arrivals"
            onClick={() => setMenuOpen(false)}
          >
            NEW ARRIVALS
          </a>

          <button onClick={() => goToCategory("Dresses")}>
            DRESSES
          </button>

          <button onClick={() => goToCategory("Tops")}>
            TOPS
          </button>

          <button onClick={() => goToCategory("Accessories")}>
            ACCESSORIES
          </button>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            CONTACT
          </a>
        </nav>

        <div className="header-actions">
          <label className="search-box">
            <span>⌕</span>

            <input
              type="search"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>

          <a
            className="header-icon"
            href="#contact"
            aria-label="Account"
          >
            ♡
          </a>

          <a
            className="header-icon bag-icon"
            href="#new-arrivals"
            aria-label="Shopping bag"
          >
            ♧
            <span className="bag-count">{bagCount}</span>
          </a>
        </div>
      </div>
    </header>
  );
}

/* ==============================
   HERO SECTION
============================== */

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <p className="script-eyebrow">
          A little something lovely
        </p>

        <p className="hero-welcome">WELCOME TO</p>

        <h1>
          TrendyPick
          <span>Finds</span>
        </h1>

        <div className="hero-line"></div>

        <p className="hero-description">
          Chic styles. Lovely finds.
          <br />
          A little inspiration for your everyday.
        </p>

        <a href="#new-arrivals" className="primary-button">
          SHOP NEW ARRIVALS <span>→</span>
        </a>

        <p className="hero-note">
          Find your style. Feel beautiful. ♡
        </p>
      </div>

      <div className="hero-image-wrap">
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85"
          alt="Fashion model in a stylish outfit"
          className="hero-image"
        />

        <div className="hero-image-caption">
          <span>STYLE</span>
          <strong>Made Lovely</strong>
        </div>

        <div className="hero-floating-heart">♡</div>
      </div>
    </section>
  );
}

/* ==============================
   TRUST STRIP
============================== */

function TrustStrip() {
  const features = [
    {
      icon: "♡",
      title: "Lovely Finds",
      text: "Handpicked styles",
    },
    {
      icon: "✧",
      title: "Everyday Style",
      text: "Looks you'll love",
    },
    {
      icon: "❀",
      title: "Affordable Finds",
      text: "Style for less",
    },
    {
      icon: "☆",
      title: "Shop With Ease",
      text: "Discover your picks",
    },
  ];

  return (
    <section className="trust-strip">
      {features.map((item) => (
        <div className="trust-item" key={item.title}>
          <span className="trust-icon">{item.icon}</span>

          <div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

/* ==============================
   SECTION HEADING
============================== */

function SectionHeading({
  eyebrow,
  title,
  description,
}) {
  return (
    <div className="section-heading">
      <p className="script-eyebrow">{eyebrow}</p>

      <h2>{title}</h2>

      {description && (
        <p className="section-description">
          {description}
        </p>
      )}

      <span className="heading-decoration">♡</span>
    </div>
  );
}

/* ==============================
   CATEGORY SECTION
============================== */

function Categories({ setSelectedCategory }) {
  return (
    <section
      className="categories-section section-padding"
      id="categories"
    >
      <SectionHeading
        eyebrow="Find your new favorite"
        title="Shop by Category"
        description="A little something lovely for every style."
      />

      <div className="category-grid">
        {categories.map((category) => (
          <button
            className="category-card"
            key={category.name}
            onClick={() => {
              setSelectedCategory(category.name);

              document
                .getElementById("new-arrivals")
                ?.scrollIntoView({
                  behavior: "smooth",
                });
            }}
          >
            <div className="category-image-wrap">
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
              />

              <span className="category-heart">♡</span>
            </div>

            <h3>{category.name}</h3>

            <span className="category-shop">
              SHOP NOW →
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ==============================
   PRODUCT CARD
============================== */

function ProductCard({ product, onAddToBag }) {
  const [saved, setSaved] = useState(false);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <a href={product.link}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
          />
        </a>

        {product.badge && (
          <span
            className={`product-badge ${
              product.badge === "SALE" ? "sale-badge" : ""
            }`}
          >
            {product.badge}
          </span>
        )}

        <button
          className="product-heart"
          aria-label={
            saved ? "Remove from favorites" : "Add to favorites"
          }
          onClick={() => setSaved(!saved)}
        >
          {saved ? "♥" : "♡"}
        </button>

        <button
          className="quick-add"
          onClick={() => onAddToBag(product)}
        >
          ADD TO BAG +
        </button>
      </div>

      <div className="product-info">
        <p className="product-category">
          {product.category}
        </p>

        <h3>{product.name}</h3>

        <div className="product-price">
          <span>${product.price.toFixed(2)}</span>

          {product.oldPrice && (
            <del>${product.oldPrice.toFixed(2)}</del>
          )}
        </div>
      </div>
    </article>
  );
}

/* ==============================
   NEW ARRIVALS
============================== */

function NewArrivals({
  search,
  selectedCategory,
  setSelectedCategory,
  onAddToBag,
}) {
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        product.category
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        (selectedCategory === "Sale" &&
          product.badge === "SALE") ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <section
      className="new-arrivals-section section-padding"
      id="new-arrivals"
    >
      <SectionHeading
        eyebrow="Handpicked with love"
        title="New Arrivals"
        description="Fresh favorites you'll want to make your own."
      />

      <div className="filter-buttons">
        {[
          "All",
          "Dresses",
          "Tops",
          "Bottoms",
          "Bags",
          "Accessories",
          "Sale",
        ].map((category) => (
          <button
            key={category}
            className={
              selectedCategory === category
                ? "filter-active"
                : ""
            }
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToBag={onAddToBag}
            />
          ))}
        </div>
      ) : (
        <p className="no-products">
          No products found. Try another search. ♡
        </p>
      )}
    </section>
  );
}

/* ==============================
   ABOUT SECTION
============================== */

function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-image-wrap">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85"
          alt="Women enjoying a fashion shopping experience"
          loading="lazy"
        />
      </div>

      <div className="about-content">
        <p className="script-eyebrow">
          A little boutique magic
        </p>

        <h2>
          Lovely Finds.
          <span>Lovely Feelings.</span>
        </h2>

        <div className="about-divider">♡</div>

        <p>
          Discover lovely fashion, beautiful accessories
          and everyday favorites. We bring together styles
          that make you feel confident, comfortable and
          beautifully you.
        </p>

        <a href="#categories" className="outline-button">
          EXPLORE OUR FINDS →
        </a>
      </div>
    </section>
  );
}

/* ==============================
   NEWSLETTER
============================== */

function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    setMessage("Thank you for joining our lovely list! ♡");
    setEmail("");
  };

  return (
    <section className="newsletter-section">
      <p className="script-eyebrow">
        A little note from us
      </p>

      <h2>Let's Stay in Touch!</h2>

      <p>
        Get lovely finds and style inspiration in your inbox.
      </p>

      <form
        className="newsletter-form"
        onSubmit={handleSubmit}
      >
        <input
          type="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">
          SUBSCRIBE →
        </button>
      </form>

      {message && (
        <p className="newsletter-message">{message}</p>
      )}
    </section>
  );
}

/* ==============================
   FOOTER
============================== */

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" className="brand-logo footer-logo">
            <span className="brand-script">TrendyPick</span>
            <span className="brand-subtitle">FINDS ♡</span>
          </a>

          <p>
            Lovely finds, beautiful styles
            <br />
            and a little inspiration every day.
          </p>

          <span className="footer-heart">
            Made with love ♡
          </span>
        </div>

        <div className="footer-column">
          <h3>EXPLORE</h3>

          <a href="#home">Home</a>
          <a href="#categories">Shop Categories</a>
          <a href="#new-arrivals">New Arrivals</a>
          <a href="#about">Our Story</a>
        </div>

        <div className="footer-column">
          <h3>CATEGORIES</h3>

          <a href="#categories">Dresses</a>
          <a href="#categories">Tops</a>
          <a href="#categories">Bottoms</a>
          <a href="#categories">Bags & Accessories</a>
        </div>

        <div className="footer-column footer-social">
          <h3>LET'S CONNECT</h3>

          <p>
            Follow along for lovely finds and inspiration.
          </p>

          <a
            href="https://www.pinterest.com/"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            <span className="social-icon pinterest-icon">
              P
            </span>
            Pinterest
          </a>

          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            <span className="social-icon youtube-icon">
              ▶
            </span>
            YouTube
          </a>

          <a
            href="mailto:hello@trendypickfinds.com"
            className="social-link"
          >
            <span className="social-icon">✉</span>
            Contact Us
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} TrendyPick Finds.
          All rights reserved.
        </p>

        <p>
          Discover your style. Love your finds. ♡
        </p>
      </div>
    </footer>
  );
}

/* ==============================
   MAIN APP
============================== */

function App() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");
  const [bagCount, setBagCount] = useState(0);

  const handleAddToBag = () => {
    setBagCount((count) => count + 1);
  };

  return (
    <>
      <AnnouncementBar />

      <Header
        search={search}
        setSearch={setSearch}
        bagCount={bagCount}
        setSelectedCategory={setSelectedCategory}
      />

      <main>
        <Hero />

        <TrustStrip />

        <Categories
          setSelectedCategory={setSelectedCategory}
        />

        <NewArrivals
          search={search}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          onAddToBag={handleAddToBag}
        />

        <AboutSection />

        <Newsletter />
      </main>

      <Footer />
    </>
  );
}

export default App;
