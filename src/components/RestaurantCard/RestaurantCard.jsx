"use client";

import { useState } from "react";
import styles from "./RestaurantCard.module.css";

const RestaurantCard = ({name, location, image, isNew=false, slug}) => {
  const [liked, setLiked] = useState(false);
  return (
    <>
        <div className={styles.restaurant_card}>
          <a href={`restaurant/${slug}`} className={styles.restaurant_link}>
             {isNew && <span className={styles.new_badge}>Nouveau</span>}
            <img
              src={image}
              alt={name}
              className = {styles.restaurant_image}
            />
          </a>    
          <div className = {styles.card_content}>
            <a href={`restaurant/${slug}`} className={styles.restaurant_link}>
              <div>
                <h3>{name}</h3>
                <p>{location}</p>
              </div>
            </a>
            <div
              className = {`${styles.heart_icon} ${liked ? styles.liked : ""}`}
              onClick={() => setLiked(!liked)}
            >
              <svg className = {styles.heart_svg} 
                    viewBox="0 0 24 24" 
                    fill={liked ? "url(#gradient)" : "none"} 
                    stroke="currentColor" 
                    strokeWidth="2"
              >
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FF79DA" />
                    <stop offset="100%" stopColor="#9356DC" />
                  </linearGradient>
                </defs>
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          </div>
        </div>
    </>
  );
};
export default RestaurantCard;