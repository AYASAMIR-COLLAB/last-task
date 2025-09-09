import { useState } from "react";
import "./App.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  
  const slides = [
    {
      src: "/images/1.jpeg",
      title: "Summer Dress",
      description: "Light and stylish dress for summer days.",
      category: "summer",
    },
    {
      src: "/images/2.jpeg",
      title: "Casual Jacket",
      description: "Comfortable jacket perfect for everyday wear.",
      category: "winter",
    },
    {
      src: "/images/3.jpeg",
      title: "Classic Shirt",
      description: "Elegant shirt suitable for both work and events.",
      category: "summer",
    },
    {
      src: "/images/4.jpeg",
      title: "Denim Jeans",
      description: "Trendy and durable jeans for all occasions.",
      category: "winter",
    },
    {
      src: "/images/5.jpeg",
      title: "Sport Sneakers",
      description: "Comfortable sneakers for active lifestyle.",
      category: "summer",
    },
  ];


  const filteredSlides = slides.filter(
    (slide) => slide.category === selectedCategory
  );

  return (
    <>
      {}
      <header style={{ textAlign: "center", margin: "30px 0" }}>
        <h1 style={{ fontSize: "36px", fontWeight: "bold", marginBottom: "10px" }}>
          Fashion Store
        </h1>
        <p style={{ fontSize: "18px", color: "#555" }}>
          Discover our latest collection of stylish clothes
        </p>
      </header>

      {}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button
          onClick={() => setSelectedCategory("summer")}
          style={{
            padding: "10px 20px",
            margin: "0 10px",
            border: "none",
            borderRadius: "6px",
            backgroundColor: "#f39c12",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Summer Collection
        </button>
        <button
          onClick={() => setSelectedCategory("winter")}
          style={{
            padding: "10px 20px",
            margin: "0 10px",
            border: "none",
            borderRadius: "6px",
            backgroundColor: "#3498db",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Winter Collection
        </button>
      </div>

      {}
      {selectedCategory === null ? (
        <p style={{ textAlign: "center", fontSize: "18px", color: "#777" }}>
          Please select a collection to view products
        </p>
      ) : filteredSlides.length > 0 ? (
        <div style={{ minHeight: "400px" }}>
          <Swiper
            className="mySwiper"
            spaceBetween={20}
            slidesPerView={3}
            navigation
            pagination={{ type: "progressbar" }}
            modules={[Navigation, Pagination]}
          >
            {filteredSlides.map((slide, index) => (
              <SwiperSlide key={index}>
                <div style={{ textAlign: "center" }}>
                  <img
                    src={slide.src}
                    alt={slide.title}
                    className="product-image"
                  />
                  <h3 style={{ margin: "5px 0" }}>{slide.title}</h3>
                  <p style={{ fontSize: "14px", color: "#555" }}>
                    {slide.description}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      ) : (
        <div
          style={{
            minHeight: "400px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <p style={{ textAlign: "center", fontSize: "18px", color: "red" }}>
            Not available now
          </p>
        </div>
      )}
    </>
  );
}

export default App;

