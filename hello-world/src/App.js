import React, { useState, useRef, useEffect } from "react";

const App = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [noPosition, setNoPosition] = useState(null);
  const [hearts, setHearts] = useState([]);
  const cardRef = useRef(null);

  // Generate floating hearts
  useEffect(() => {
    const interval = setInterval(() => {
      const x = Math.random() * 480; // card width approx
      const y = 300; // start at bottom of card
      const size = Math.random() * 20 + 10;
      setHearts((prev) => [
        ...prev,
        { x, y, size, id: Date.now() + Math.random() },
      ]);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setHearts((prev) =>
        prev
          .map((h) => ({ ...h, y: h.y - 2 })) // move hearts upward
          .filter((h) => h.y > -50)
      );
    }, 50);

    return () => clearInterval(timer);
  }, []);

  const handleYesClick = () => {
    setShowPopup(true);
  };

  const handleNoHover = () => {
    if (!cardRef.current) return;

    const card = cardRef.current;
    const cardWidth = card.clientWidth;
    const cardHeight = card.clientHeight;

    const buttonWidth = 80;
    const buttonHeight = 40;

    const x = Math.random() * (cardWidth - buttonWidth - 20);
    const y = Math.random() * (cardHeight - buttonHeight - 20);

    setNoPosition({ left: x, top: y });
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#ffe6e6", // light pink background
      }}
    >
      {/* Card */}
      <div
        ref={cardRef}
        style={{
          background: "white",
          padding: "50px",
          borderRadius: "20px",
          boxShadow: "0 6px 12px rgba(0,0,0,0.2)",
          textAlign: "center",
          position: "relative",
          width: "500px",
          height: "300px",
          overflow: "hidden",
        }}
      >
        {/* Hearts */}
        {hearts.map((h) => (
          <span
            key={h.id}
            style={{
              position: "absolute",
              left: h.x,
              top: h.y,
              fontSize: h.size,
              color: "red",
              pointerEvents: "none",
            }}
          >
            ❤️
          </span>
        ))}

        <h2>“Would you choose me all over again if you had the chance?” ❤️</h2>

        {/* Buttons */}
        <div style={{ marginTop: "40px", display: "flex", justifyContent: "center", gap: "30px" }}>
          <button
            onClick={handleYesClick}
            style={{
              padding: "12px 25px",
              fontSize: "16px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Yes
          </button>

          <button
            onMouseEnter={handleNoHover}
            style={{
              padding: "12px 25px",
              fontSize: "16px",
              borderRadius: "6px",
              cursor: "pointer",
              position: noPosition ? "absolute" : "static",
              top: noPosition?.top,
              left: noPosition?.left,
            }}
          >
            No
          </button>
        </div>
      </div>

      {/* Popup */}
      {showPopup && (
        <div
          onClick={() => setShowPopup(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "white",
              padding: "40px",
              borderRadius: "10px",
              textAlign: "center",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            }}
          >
            <h3>“Yay! That’s the best thing I could hear on our anniversary!” 🎉❤️</h3>
             <h3 style={{ marginTop: "15px" }}>“Happy Anniversary, dear!” 💖</h3>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;