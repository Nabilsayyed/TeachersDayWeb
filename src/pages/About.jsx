import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">
      <div className="about-content">
        <h2>About Teachers’ Day</h2>
        <p>
          Teachers’ Day in India is celebrated every year on <b>5th September</b> 
          to honor the birth anniversary of <b>Dr. Sarvepalli Radhakrishnan</b>, 
          a great philosopher, scholar, and the second President of India. 
          When his students wanted to celebrate his birthday, he suggested 
          that it would be a greater honor if the day was celebrated as 
          Teachers’ Day instead.
        </p>
        <p>
          Teachers play a vital role in shaping our lives — they not only 
          impart knowledge but also guide us to become better human beings. 
          They inspire curiosity, discipline, confidence, and values 
          that last a lifetime.
        </p>
        <p>
          On this day, students express their gratitude and appreciation 
          for their mentors through heartfelt wishes, performances, and 
          small gestures of love and respect.
        </p>
        <blockquote>
          “A teacher is like a candle – it consumes itself to light the way for others.” 🌟
        </blockquote>
      </div>
    </div>
  );
}

export default About;
