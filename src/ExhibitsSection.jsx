import React, { useState } from "react";
import { products } from "./data";

const ExhibitsSection = () => {
  const categories = [
    { name: "All Collections", icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
      </svg>
    )},
    { name: "Ceramics", icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.05.547M5 8V5a2 2 0 012-2h10a2 2 0 012 2v3m2 4H3m2 4h14a2 2 0 002-2v-3a2 2 0 00-2-2H5a2 2 0 00-2 2v3a2 2 0 002 2z" />
      </svg>
    )},
    { name: "Textiles", icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    )},
    { name: "Furniture", icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1" />
      </svg>
    )},
    { name: "Apothecary", icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.05.547M5 8V5a2 2 0 012-2h10a2 2 0 012 2v3m2 4H3m2 4h14a2 2 0 002-2v-3a2 2 0 00-2-2H5a2 2 0 00-2 2v3a2 2 0 002 2z" />
      </svg>
    )},
  ];

  const filteredProducts = products;

  return (
    <div className="exhibits-layout container">
      <aside className="sidebar">
        <div className="sidebar-title-group">
          <div className="sidebar-name">The Curator's Filter</div>
          <div className="sidebar-subtitle">Refine by category</div>
        </div>

        <ul className="category-list">
          {categories.map((cat) => (
            <li 
              key={cat.name}
              className={`category-item ${cat.name === "All Collections" ? "active" : "disabled"}`}
              style={{ 
                cursor: cat.name === "All Collections" ? "pointer" : "default",
                pointerEvents: cat.name === "All Collections" ? "auto" : "none"
              }}
            >
              {cat.icon}
              {cat.name}
            </li>
          ))}
        </ul>

        <button className="apply-filters-btn" style={{ cursor: 'default', opacity: 0.7 }}>Apply Filters</button>
      </aside>

      <main className="exhibits-content">
        <header className="exhibits-header">
          <div className="curated-subtitle">Curated Exhibits</div>
          <h1 className="curated-title">All Collections</h1>
        </header>

        <div className="exhibits-grid">
          {filteredProducts.map((product) => (
            <div className="exhibit-card" key={product.id}>
              <div className="exhibit-img-container">
                {product.isNew && <span className="exhibit-badge">New Arrival</span>}
                <img src={product.img} alt={product.title} className="exhibit-img" />
              </div>
              <div className="exhibit-info">
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <div className="exhibit-price">{product.price}</div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default ExhibitsSection;
