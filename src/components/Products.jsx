import { useState } from "react";
import "./Products.css";

const cars = [
  {
    id: 1,
    brand: "BMW",
    model: "M4 Competition",
    year: 2024,
    price: 80000,
    fuel: "Petrol",
    transmission: "Automatic",
    horsepower: 503,
    mileage: "12,500 km",
    color: "Black",
    engine: "3.0L Twin-Turbo",
    seats: 4,
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85",
  },

  {
    id: 2,
    brand: "Porsche",
    model: "911 Carrera",
    year: 2024,
    price: 116000,
    fuel: "Petrol",
    transmission: "Automatic",
    horsepower: 379,
    mileage: "8,200 km",
    color: "Silver",
    engine: "3.0L Twin-Turbo",
    seats: 2,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85",
  },

  {
    id: 3,
    brand: "Mercedes-Benz",
    model: "AMG GT",
    year: 2024,
    price: 136000,
    fuel: "Petrol",
    transmission: "Automatic",
    horsepower: 577,
    mileage: "6,700 km",
    color: "Black",
    engine: "4.0L V8 Biturbo",
    seats: 2,
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85",
  },

  {
    id: 4,
    brand: "Audi",
    model: "RS7",
    year: 2024,
    price: 127000,
    fuel: "Petrol",
    transmission: "Automatic",
    horsepower: 591,
    mileage: "10,300 km",
    color: "Grey",
    engine: "4.0L V8",
    seats: 5,
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85",
  },
];

function Products() {
  const [selectedCar, setSelectedCar] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState("");

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((item) => item !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const filteredCars = cars.filter((car) =>
    `${car.brand} ${car.model}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">

      {/* NAVBAR */}

     


        
       

      {/* HERO */}

      <section className="hero" id="home">

        <div className="hero-content">
          <span className="hero-tag">
            PREMIUM CAR COLLECTION
          </span>

          <h1>
            Find Your
            <br />
            <span>Dream Car.</span>
          </h1>

          <p>
            Explore our collection of premium performance
            cars and find the one that matches your style.
          </p>

          <a href="#cars" className="hero-btn">
            Explore Cars ↓
          </a>
        </div>

      </section>

      {/* CARS */}

      <section className="cars-section" id="cars">

        <div className="section-header">

          <div>
            <span className="section-tag">
              OUR COLLECTION
            </span>

            <h2>Featured Cars</h2>
          </div>

          <div className="search-box">
            🔍
            <input
              type="text"
              placeholder="Search cars..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

        </div>

        <div className="car-grid">

          {filteredCars.map((car) => (

            <div className="car-card" key={car.id}>

              {/* IMAGE */}

              <div className="car-image">

                <img
                  src={car.image}
                  alt={`${car.brand} ${car.model}`}
                />

                <button
                  className={`heart ${
                    favorites.includes(car.id)
                      ? "liked"
                      : ""
                  }`}
                  onClick={() =>
                    toggleFavorite(car.id)
                  }
                >
                  {favorites.includes(car.id)
                    ? "❤️"
                    : "♡"}
                </button>

                <span className="year">
                  {car.year}
                </span>

              </div>

              {/* CONTENT */}

              <div className="card-content">

                <span className="brand">
                  {car.brand}
                </span>

                <h3>{car.model}</h3>

                <div className="price">
                  ${car.price.toLocaleString()}
                </div>

                <div className="quick-specs">

                  <span>⚡ {car.horsepower} HP</span>

                  <span>⚙️ {car.transmission}</span>

                  <span>⛽ {car.fuel}</span>

                </div>

                <button
                  className="details-btn"
                  onClick={() => setSelectedCar(car)}
                >
                  View Details
                  <span>→</span>
                </button>

              </div>

            </div>

          ))}

        </div>

        {filteredCars.length === 0 && (
          <div className="no-results">
            <h3>No cars found 😕</h3>
            <p>
              Try searching for BMW, Porsche, Audi
              or Mercedes.
            </p>
          </div>
        )}

      </section>

      {/* ABOUT */}

      <section className="about" id="about">

        <span className="section-tag">
          WHY CARHUB
        </span>

        <h2>Premium Cars.<br />Simple Experience.</h2>

        <p>
          We bring together some of the world's most
          exciting performance cars in one beautiful
          place.
        </p>

      </section>

      {/* DETAILS MODAL */}

      {selectedCar && (

        <div
          className="modal-overlay"
          onClick={() => setSelectedCar(null)}
        >

          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="close-btn"
              onClick={() => setSelectedCar(null)}
            >
              ×
            </button>

            <img
              className="modal-image"
              src={selectedCar.image}
              alt={selectedCar.model}
            />

            <div className="modal-content">

              <span className="brand">
                {selectedCar.brand}
              </span>

              <h2>{selectedCar.model}</h2>

              <div className="modal-price">
                ${selectedCar.price.toLocaleString()}
              </div>

              <div className="all-specs">

                <div>
                  <span>📅</span>
                  <small>Year</small>
                  <strong>{selectedCar.year}</strong>
                </div>

                <div>
                  <span>⚡</span>
                  <small>Power</small>
                  <strong>
                    {selectedCar.horsepower} HP
                  </strong>
                </div>

                <div>
                  <span>⛽</span>
                  <small>Fuel</small>
                  <strong>{selectedCar.fuel}</strong>
                </div>

                <div>
                  <span>⚙️</span>
                  <small>Transmission</small>
                  <strong>
                    {selectedCar.transmission}
                  </strong>
                </div>

                <div>
                  <span>🛣️</span>
                  <small>Mileage</small>
                  <strong>{selectedCar.mileage}</strong>
                </div>

                <div>
                  <span>🎨</span>
                  <small>Color</small>
                  <strong>{selectedCar.color}</strong>
                </div>

                <div>
                  <span>🔧</span>
                  <small>Engine</small>
                  <strong>{selectedCar.engine}</strong>
                </div>

                <div>
                  <span>💺</span>
                  <small>Seats</small>
                  <strong>{selectedCar.seats}</strong>
                </div>

              </div>

              <button
                className="contact-btn"
                onClick={() =>
                  alert(
                    `Thanks! We will contact you about the ${selectedCar.brand} ${selectedCar.model}.`
                  )
                }
              >
                Contact Dealer
              </button>

            </div>

          </div>

        </div>

      )}

      {/* FOOTER */}

      <footer>
        <div className="logo">
          <span>CAR</span>HUB
        </div>

        <p>© 2026 CarHub. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Products;