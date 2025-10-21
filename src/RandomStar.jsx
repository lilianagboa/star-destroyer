import React, { useState, useEffect } from "react";
import Star from "./Star";

function getRandom(min = 0, max = 100) {
  return Math.random() * (max - min) + min;
}

const Stars = () => {
  const [randomStars, setStars] = useState([]);

  const addStar = () => {
    setStars((prev) => [
      ...prev,
      { id: Date.now(), x: getRandom(), y: getRandom() },
    ]);
  };

  const deleteStar = (id) => {
    setStars((prev) => prev.filter((star) => star.id !== id));
  };

  useEffect(() => {
    addStar(); 
    const interval = setInterval(addStar, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
      }}
    >
      {randomStars.map((star) => (
        <Star
          key={star.id}
          idx={star.id}
          x={star.x}
          y={star.y}
          deleteStar={deleteStar}
        />
      ))}
    </div>
  );
};

export default Stars;
