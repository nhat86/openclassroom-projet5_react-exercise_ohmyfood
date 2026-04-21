'use client';

import styles from './MenuClient.module.css';
import Image from 'next/image';
import { useState } from 'react';
import MenuItem from '../MenuItem/MenuItem';

export default function MenuClient({ restaurant }) {
  const [liked, setLiked] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

  const toggleItem = (itemName) => {
    setSelectedItems((prev) =>
      prev.includes(itemName)
        ? prev.filter((i) => i !== itemName)
        : [...prev, itemName]
    );
  };
  const menu = restaurant.menu ?? {};

  return (
    <div className={styles.menuPage}>
      <div className={styles.heroImage}>
        <Image
          src={restaurant.image}
          alt={restaurant.name}
          fill
          style={{ objectFit: 'cover' }}
          priority
        />
      </div>

      <div className={styles.menuContent}>
        <div className={styles.menuHeader}>
          <h2 className={styles.restaurantName}>{restaurant.name}</h2>

          <div
            className={`${styles.heartIcon} ${liked ? styles.liked : ""}`}
            onClick={() => setLiked(!liked)}
          >
            <svg
              className={styles.heartSvg}
              viewBox="0 0 24 24"
              fill={liked ? "url(#gradient)" : "none"}
              stroke="currentColor"
              strokeWidth="2"
            >
              <defs>
                <linearGradient id="gradient">
                  <stop offset="0%" stopColor="#FF79DA" />
                  <stop offset="100%" stopColor="#9356DC" />
                </linearGradient>
              </defs>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </div>

        <section className={styles.menuSection}>
          <h3 className={styles.sectionTitle}>ENTRÉES</h3>
          <div className={styles.sectionUnderline}></div>
          {menu.entrées?.map((item, index) => (
            <MenuItem
              key={index}
              item={item}
              isSelected={selectedItems.includes(item.nom)}
              onToggle={toggleItem}
            />
          ))}
        </section>

        <section className={styles.menuSection}>
          <h3 className={styles.sectionTitle}>PLATS</h3>
          <div className={styles.sectionUnderline}></div>
          {menu.plats?.map((item, index) => (
            <MenuItem
              key={index}
              item={item}
              isSelected={selectedItems.includes(item.nom)}
              onToggle={toggleItem}
            />
          ))}
        </section>

        <section className={styles.menuSection}>
          <h3 className={styles.sectionTitle}>DESSERTS</h3>
          <div className={styles.sectionUnderline}></div>
          {menu.desserts?.map((item, index) => (
            <MenuItem
              key={index}
              item={item}
              isSelected={selectedItems.includes(item.nom)}
              onToggle={toggleItem}
            />
          ))}
        </section>

        <div className={styles.orderButtonContainer}>
          <button className={styles.orderButton}>Commander</button>
        </div>
      </div>
    </div>
  );
}