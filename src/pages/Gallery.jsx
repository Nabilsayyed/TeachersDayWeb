import React, { useState } from "react";

/*
 Place teacher1.jpg, teacher2.jpg, teacher3.jpg inside /public
 Example: public/teacher1.jpg
*/

const IMAGES = ["/teacher1.jpg", "/teacher2.jpg", "/teacher3.jpg"];

export default function Gallery() {
  const [idx, setIdx] = useState(0);

  const prev = () => setIdx((p) => (p - 1 + IMAGES.length) % IMAGES.length);
  const next = () => setIdx((p) => (p + 1) % IMAGES.length);
  return (
    <section className="gallery-root">
      <div className="slider">
        <img src={IMAGES[idx]} alt={`Slide ${idx + 1}`} />
        <button className="btn left" onClick={prev} aria-label="Previous">‹</button>
        <button className="btn right" onClick={next} aria-label="Next">›</button>
      </div>

      <div className="thumb-row">
        {IMAGES.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`thumb-${i}`}
            onClick={() => setIdx(i)}
            className={i === idx ? "active" : ""}
          />
        ))}
      </div>
      
    </section>
  );
}
