import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Zen Tea House</h1>
        <p>Your oasis for premium teas and tranquility</p>
      </header>
      <section className="menu-section">
        <h2>Our Tea Menu</h2>
        <div className="tea-menu">
          <div className="tea-item">
            <h3>Green Tea</h3>
            <p>Fresh and invigorating</p>
            <span className="price">$3.50</span>
          </div>
          <div className="tea-item">
            <h3>Black Tea</h3>
            <p>Rich and bold flavor</p>
            <span className="price">$3.00</span>
          </div>
          <div className="tea-item">
            <h3>Oolong Tea</h3>
            <p>Semi-oxidized perfection</p>
            <span className="price">$4.00</span>
          </div>
          <div className="tea-item">
            <h3>Herbal Tea</h3>
            <p>Caffeine-free relaxation</p>
            <span className="price">$3.75</span>
          </div>
        </div>
      </section>
      <section className="about-section">
        <h2>About Us</h2>
        <p>At Zen Tea House, we believe in the art of tea. Our carefully selected teas come from the finest gardens around the world. Join us for a moment of peace in your busy day.</p>
      </section>
      <section className="contact-section">
        <h2>Visit Us</h2>
        <p>123 Tea Street, Serenity City<br />
        Open daily: 8 AM - 8 PM<br />
        Phone: (555) 123-TEA4</p>
      </section>
    </div>
  );
}

export default App;
