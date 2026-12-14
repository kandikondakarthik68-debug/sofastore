import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowRight, ArrowUpRight, Armchair, BadgeCheck, MapPin, Menu, MessageCircle, Phone, Search, ShieldCheck, Sofa, X } from "lucide-react";
import "./styles.css";

const WHATSAPP_NUMBER = "919000000000"; // Replace with your showroom WhatsApp number, including country code.
const SHOWROOM_PHONE = "+91 90000 00000"; // Replace with your showroom phone number.
const SHOWROOM_ADDRESS = "Add your showroom address, city"; // Replace with your real showroom address.

const products = [
  { id: 1, name: "The Haven 3-Seater", category: "3 Seater", price: 32999, oldPrice: 38999, tag: "Bestseller", color: "Warm beige", material: "Premium fabric", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1100&q=85", description: "A welcoming everyday sofa with deep seats, soft cushions and a clean modern silhouette." },
  { id: 2, name: "Marlow L-Shape", category: "L-Shape", price: 54999, oldPrice: null, tag: "Popular", color: "Olive green", material: "Textured fabric", image: "https://images.unsplash.com/photo-1550254478-90c4dc8d9f4f?auto=format&fit=crop&w=1100&q=85", description: "A spacious corner sofa designed for movie nights, guests and relaxed family time." },
  { id: 3, name: "Arden Lounge Sofa", category: "2 Seater", price: 24999, oldPrice: null, tag: "New arrival", color: "Natural cream", material: "Linen-blend fabric", image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1100&q=85", description: "Compact, calm and comfortable. A beautiful fit for apartments and cosy corners." },
  { id: 4, name: "Monaco Leatherette", category: "3 Seater", price: 41999, oldPrice: 45999, tag: "Special price", color: "Cognac brown", material: "Leatherette", image: "https://images.unsplash.com/photo-1598300053653-2e6f8f2d9f9b?auto=format&fit=crop&w=1100&q=85", description: "A bold, timeless look with supportive seating and an easy-to-style finish." },
  { id: 5, name: "Nora Accent Sofa", category: "1 Seater", price: 15999, oldPrice: null, tag: "", color: "Dusty rose", material: "Soft-touch fabric", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1100&q=85", description: "A statement seat for reading corners, bedrooms and thoughtfully styled living spaces." },
  { id: 6, name: "The Sunday U-Shape", category: "L-Shape", price: 68999, oldPrice: null, tag: "Roomy comfort", color: "Stone grey", material: "Performance fabric", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85", description: "Generous seating for a home that loves hosting. Come try the comfort in our showroom." }
];

const categories = ["All Sofas", "1 Seater", "2 Seater", "3 Seater", "L-Shape"];

function money(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

function whatsappLink(product) {
  const message = product
    ? `Hi SofaStore! I'm interested in the ${product.name} (${money(product.price)}). Please share more details.`
    : "Hi SofaStore! I'd like to know more about your sofa collection and showroom.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function App() {
  const [activeCategory, setActiveCategory] = useState("All Sofas");
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleProducts = useMemo(() => products.filter((product) => {
    const categoryMatch = activeCategory === "All Sofas" || product.category === activeCategory;
    const searchMatch = `${product.name} ${product.category} ${product.color} ${product.material}`.toLowerCase().includes(search.toLowerCase());
    return categoryMatch && searchMatch;
  }), [activeCategory, search]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div>
      <div className="announcement">Thoughtful comfort for the way you live <span>•</span> Visit our showroom</div>
      <header className="header">
        <a className="brand" href="#home" aria-label="SofaStore home"><span className="brand-mark"><Sofa size={22}/></span><span>sofa<span className="brand-light">store.</span></span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#collection" onClick={closeMenu}>Shop sofas</a>
          <a href="#why-us" onClick={closeMenu}>Why SofaStore</a>
          <a href="#showroom" onClick={closeMenu}>Visit showroom</a>
        </nav>
        <a className="header-cta" href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Chat with us</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line"/> MADE FOR SLOWER, HAPPIER DAYS</div>
            <h1>Come home<br/>to <em>comfort.</em></h1>
            <p className="hero-text">A sofa is more than a seat. It is where stories happen, guests gather and everyday moments feel a little more special.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#collection">Explore collection <ArrowRight size={18}/></a>
              <a className="text-link" href="#showroom">Find our showroom <ArrowUpRight size={17}/></a>
            </div>
            <div className="hero-proof"><div className="proof-icon"><BadgeCheck size={19}/></div><div><strong>See it. Feel it. Love it.</strong><span>Try your favourite sofa in person.</span></div></div>
          </div>
          <div className="hero-visual">
            <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=90" alt="Warm modern living room with a comfortable sofa"/>
            <div className="hero-note"><span className="note-dot"/> YOUR COMFORT, YOUR WAY</div>
            <div className="hero-caption"><span>01 / 03</span><span>Spaces made for living</span></div>
          </div>
        </section>

        <section className="trust-strip" id="why-us">
          <div><Armchair/><span><strong>Comfort-first designs</strong><small>Made for everyday living</small></span></div>
          <div><ShieldCheck/><span><strong>Quality you can feel</strong><small>Explore materials in person</small></span></div>
          <div><MapPin/><span><strong>Visit our showroom</strong><small>Find the right fit for your home</small></span></div>
        </section>

        <section className="collection section" id="collection">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line"/> THE SOFA EDIT</div><h2>Find your <em>favourite.</em></h2><p>Explore our collection and discover the one that feels like home.</p></div>
            <a className="text-link desktop-link" href="#showroom">Not sure what fits? Visit us <ArrowUpRight size={17}/></a>
          </div>
          <div className="catalog-tools">
            <div className="category-list">{categories.map((category) => <button key={category} className={activeCategory === category ? "category active" : "category"} onClick={() => setActiveCategory(category)}>{category}</button>)}</div>
            <label className="search-box"><Search size={17}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search sofas..." aria-label="Search sofas"/></label>
          </div>
          <div className="product-grid">
            {visibleProducts.map((product) => <article className="product-card" key={product.id}>
              <button className="product-image" onClick={() => setSelectedProduct(product)} aria-label={`View ${product.name}`}>
                <img src={product.image} alt={product.name} loading="lazy"/>
                {product.tag && <span className="product-tag">{product.tag}</span>}
                <span className="quick-view">Quick view <ArrowUpRight size={15}/></span>
              </button>
              <div className="product-info">
                <div><span className="product-category">{product.category} · {product.color}</span><h3>{product.name}</h3></div>
                <div className="product-price"><strong>{money(product.price)}</strong>{product.oldPrice && <del>{money(product.oldPrice)}</del>}</div>
              </div>
              <button className="product-enquire" onClick={() => window.open(whatsappLink(product), "_blank", "noopener,noreferrer")}>Enquire on WhatsApp <ArrowUpRight size={16}/></button>
            </article>)}
          </div>
          {visibleProducts.length === 0 && <div className="empty-state"><Sofa size={30}/><h3>No sofas found</h3><p>Try another search or choose a different category.</p><button className="text-link" onClick={() => {setSearch(""); setActiveCategory("All Sofas");}}>Clear filters</button></div>}
        </section>

        <section className="visit-banner" id="showroom">
          <div className="visit-image"><img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1300&q=85" alt="Elegant furniture showroom interior" loading="lazy"/></div>
          <div className="visit-copy">
            <div className="eyebrow"><span className="eyebrow-line"/> A SEAT IS BETTER TESTED</div>
            <h2>Your sofa.<br/><em>Your comfort.</em><br/>Your showroom visit.</h2>
            <p>Photos can show the style. Only a visit can help you feel the fabric, test the seating and find your perfect fit.</p>
            <div className="visit-details"><MapPin size={19}/><span><strong>Come say hello</strong><small>{SHOWROOM_ADDRESS}</small></span></div>
            <div className="visit-actions"><a className="button button-dark" href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Plan your visit</a><a className="phone-link" href={`tel:${SHOWROOM_PHONE.replaceAll(" ", "")}`}><Phone size={16}/> {SHOWROOM_PHONE}</a></div>
          </div>
        </section>

        <section className="closing section">
          <div className="closing-mark"><Sofa size={26}/></div>
          <div><h2>Let's find your <em>comfort.</em></h2><p>Have a question about a sofa? We're just one message away.</p></div>
          <a className="button button-light" href={whatsappLink()} target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowUpRight size={17}/></a>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark"><Sofa size={21}/></span><span>sofa<span className="brand-light">store.</span></span></a>
        <p>Thoughtful comfort. Everyday living.</p>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} SofaStore. All rights reserved.</span><a href="#showroom">Showroom & contact</a></div>
      </footer>

      <a className="floating-whatsapp" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Chat with SofaStore on WhatsApp"><MessageCircle size={23}/><span>Chat with us</span></a>

      {selectedProduct && <div className="modal-backdrop" onClick={() => setSelectedProduct(null)}>
        <div className="product-modal" role="dialog" aria-modal="true" aria-label={`${selectedProduct.name} details`} onClick={(event) => event.stopPropagation()}>
          <button className="modal-close" onClick={() => setSelectedProduct(null)} aria-label="Close details"><X/></button>
          <img src={selectedProduct.image} alt={selectedProduct.name}/>
          <div className="modal-content"><span className="product-category">{selectedProduct.category} · {selectedProduct.color}</span><h2>{selectedProduct.name}</h2><div className="modal-price">{money(selectedProduct.price)} {selectedProduct.oldPrice && <del>{money(selectedProduct.oldPrice)}</del>}</div><p>{selectedProduct.description}</p><div className="spec-row"><span>Upholstery</span><strong>{selectedProduct.material}</strong></div><a className="button button-dark modal-cta" href={whatsappLink(selectedProduct)} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Enquire about this sofa</a><small className="modal-hint">Visit our showroom to check the comfort, colour and finish in person.</small></div>
        </div>
      </div>}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App/>);