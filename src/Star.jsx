import React from "react";

const Star = ({ idx, x, y, deleteStar }) => {
  return (
    <div
      onClick={() => deleteStar(idx)}
      style={{
        position: "absolute",
        top: `${y}%`,
        left: `${x}%`,
        width: "15px",
        height: "15px",
        borderRadius: "50%",
        backgroundColor: "yellow",
        cursor: "pointer",
      }}
    ></div>
  );
};

export default Star;
