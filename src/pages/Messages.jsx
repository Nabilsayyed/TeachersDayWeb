import React from "react";
import MessageCard from "../components/MessageCard";

export default function Messages() {
  const messages = [
    "Thank you for guiding me like a mentor and supporting me like a friend.",
    "Happy Teacher’s Day! Your lessons go beyond books and inspire us every day.",
    "To my mentors, who shaped my path and gave me wisdom—Thank you!",
    "Teachers plant seeds of knowledge that grow forever 🌱.",
  ];

  return (
    <section className="messages-wrap">
      {messages.map((m, i) => (
        <MessageCard key={i} message={m} />
      ))}
    </section>
  );
}
