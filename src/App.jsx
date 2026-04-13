import React, { useState } from "react";
import "./index.css";
import { products } from "./data";
import ExhibitsSection from "./ExhibitsSection";

const App = () => {
  const [view, setView] = useState("home"); // 'home' or 'living'

  return (
    <>
      <nav className="navbar container">
        <div className="brand-logo" onClick={() => setView("home")} style={{cursor: 'pointer'}}>
          The Ethereal Marketplace
        </div>
        <ul className="nav-links">
          <li className={view === "home" ? "active" : ""} onClick={() => setView("home")}>Curation</li>
          <li className={view === "living" ? "active" : ""} onClick={() => setView("living")}>Living</li>
          <li style={{ cursor: 'default', opacity: 0.5 }}>Apparel</li>
          <li style={{ cursor: 'default', opacity: 0.5 }}>Artisans</li>
        </ul>
        <div className="nav-right">
          <input
            type="text"
            placeholder="Search the collection..."
            className="search-input"
          />
          <svg
            style={{ width: "20px", height: "20px", cursor: "pointer" }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <svg
            style={{ width: "20px", height: "20px", cursor: "pointer" }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </div>
      </nav>

      {view === "home" ? (
        <>
          <header className="hero">
            <div className="hero-content container">
              <div className="hero-subtitle">Volume II : The Spring Edit</div>
              <h1 className="hero-title">
                Curated Living for the <br />
                Modern Home
              </h1>
              <div className="hero-buttons">
                <button className="btn-primary" onClick={() => setView("living")}>Explore Collections</button>
                <button className="btn-secondary">The Artisan Story</button>
              </div>
            </div>
          </header>

          <section className="new-arrivals container">
            <div className="section-header">
              <div>
                <div className="section-subtitle">Editor's Choice</div>
                <h2 className="section-title">New Arrivals</h2>
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                Showing 12 of 23 curated pieces.
              </div>
            </div>

            <div className="product-grid">
              {products.slice(0, 8).map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image-wrapper">
                    {product.isNew && <span className="badge-new">New</span>}
                    <img
                      src={product.img}
                      alt={product.title}
                      className="product-image"
                      loading="lazy"
                    />
                  </div>
                  <div className="product-info-header">
                    <h3 className="product-title">{product.title}</h3>
                    <span className="product-price">{product.price}</span>
                  </div>
                  <p className="product-desc">{product.description}</p>
                  <a
                    href="#"
                    className="view-details"
                    onClick={(e) => e.preventDefault()}
                  >
                    View Details
                  </a>
                </article>
              ))}
            </div>

            <div className="load-more-container">
              <button className="btn-secondary" onClick={() => setView("living")}>Discover More Creations</button>
            </div>
          </section>

          <section className="newsletter">
            <div className="newsletter-badge">Newsletter</div>
            <h2 className="newsletter-title">Join The Curation</h2>
            <p className="newsletter-desc">
              Receive bi-monthly journals on minimalist living, artisan profiles,
              and early access to new collections.
            </p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="newsletter-input"
                required
              />
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </form>
          </section>
        </>
      ) : (
        <ExhibitsSection />
      )}

      <footer className="footer-main">
        <div className="footer-container container">
          <div className="footer-left">
            <div className="footer-brand">The Ethereal Marketplace</div>
            <div className="footer-copyright">
              © 2024 THE ETHEREAL MARKETPLACE. CURATED WITH INTENT
            </div>
          </div>
          <div className="footer-right">
            <ul className="footer-links">
              <li>SUSTAINABILITY</li>
              <li>SHIPPING</li>
              <li>RETURNS</li>
              <li>PRIVACY</li>
              <li>JOURNAL</li>
            </ul>
          </div>
        </div>
      </footer>

      <div className="floating-bar">
        <div className="cart-info">
          <svg
            className="cart-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
          <div className="cart-text">
            <span className="cart-label">Your Cart</span>
            <span className="cart-count">2 Items</span>
          </div>
        </div>
        <div className="floating-divider"></div>
        <div className="floating-actions">
          <svg
            className="action-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
          <svg
            className="action-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
            />
          </svg>
          <svg
            className="action-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
      </div>
    </>
  );
};

export default App;
