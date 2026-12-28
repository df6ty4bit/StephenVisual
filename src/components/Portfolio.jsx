import React, { useState, useEffect } from "react";
import portfolioItems from "../data/portfolioData";
import "./Portfolio.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

const Portfolio = () => {
  const [filter, setFilter] = useState("All");
  const [currentImageIndex, setCurrentImageIndex] = useState({});
  const [zoomedImage, setZoomedImage] = useState(null);
  const [loadingStates, setLoadingStates] = useState(() => {
    return portfolioItems.reduce((acc, item) => {
      if (item.image && (!item.images || item.images.length <= 1)) {
        acc[`item-${item.id}`] = true;
      } else {
        acc[`item-${item.id}`] = false;
      }
      return acc;
    }, {});
  });

  const categories = ["All", ...new Set(portfolioItems.map((item) => item.category))];
  const filteredItems = filter === "All"
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === filter);

  useEffect(() => {
    const intervalIds = {};
    filteredItems.forEach((item) => {
      if (item.images && item.images.length > 1) {
        intervalIds[`item-${item.id}`] = setInterval(() => {
          setCurrentImageIndex((prevIndexes) => ({
            ...prevIndexes,
            [`item-${item.id}`]: ((prevIndexes[`item-${item.id}`] || 0) + 1) % item.images.length,
          }));
        }, 9000);
      }
    });
    return () => Object.values(intervalIds).forEach(clearInterval);
  }, [filteredItems]);

  const getCurrentImage = (item) => {
    if (item.images?.length) return item.images[currentImageIndex[`item-${item.id}`] || 0];
    return item.image;
  };

  const handleImageLoad = (itemId) => {
    const item = portfolioItems.find((entry) => entry.id === itemId);
    if (item?.image && (!item.images || item.images.length <= 1)) {
      setLoadingStates((previous) => ({ ...previous, [`item-${itemId}`]: false }));
    }
  };

  const handleImageError = (itemId) => {
    const item = portfolioItems.find((entry) => entry.id === itemId);
    if (item?.image && (!item.images || item.images.length <= 1)) {
      setLoadingStates((previous) => ({ ...previous, [`item-${itemId}`]: "error" }));
    }
    console.error(`Error loading image for item ${itemId}`);
  };

  return (
    <section className="portfolio-section">
      <h2>Stories worth keeping.</h2>
      <p className="portfolio-intro">A considered collection of celebrations, portraits and the details in between.</p>
      <div className="filter-buttons" aria-label="Filter portfolio by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setFilter(category)}
            className={filter === category ? "active" : ""}
            aria-pressed={filter === category}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="portfolio-grid">
        {filteredItems.map((item) => {
          const isSingleImageItem = item.image && (!item.images || item.images.length <= 1);
          return (
            <article key={item.id} className="portfolio-item">
              <button
                type="button"
                className="portfolio-image-container"
                onClick={() => {
                  if (isSingleImageItem && loadingStates[`item-${item.id}`]) return;
                  setZoomedImage(getCurrentImage(item));
                }}
                aria-label={`View larger image: ${item.title}`}
              >
                {isSingleImageItem && loadingStates[`item-${item.id}`] === true && (
                  <div className="loading-spinner"><FontAwesomeIcon icon={faSpinner} spin size="3x" /></div>
                )}
                {isSingleImageItem && loadingStates[`item-${item.id}`] === "error" && (
                  <div className="loading-error"><span>Image failed to load.</span></div>
                )}
                <img
                  key={getCurrentImage(item)}
                  src={getCurrentImage(item)}
                  alt={item.title}
                  className="stock-image"
                  loading="lazy"
                  style={{ display: isSingleImageItem && loadingStates[`item-${item.id}`] ? "none" : "block" }}
                  onLoad={() => handleImageLoad(item.id)}
                  onError={() => handleImageError(item.id)}
                />
              </button>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          );
        })}
      </div>
      {zoomedImage && (
        <div className="modal" role="dialog" aria-modal="true" aria-label="Expanded portfolio photograph" onClick={() => setZoomedImage(null)}>
          <button type="button" className="modal-close" onClick={() => setZoomedImage(null)} aria-label="Close expanded photograph">×</button>
          <img src={zoomedImage} alt="Expanded portfolio photograph" className="modal-image" />
        </div>
      )}
    </section>
  );
};

export default Portfolio;
