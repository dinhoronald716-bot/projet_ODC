import React from "react";
import { Star, Quote } from "lucide-react";
import "./TestimonialCard.css";

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="testimonial-card">
      <Quote className="testimonial-card__quote-icon" size={30} />
      <div className="testimonial-card__stars">
        {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
          <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
        ))}
      </div>
      <p className="testimonial-card__text">« {testimonial.quote} »</p>
      <div className="testimonial-card__author">
        <img src={testimonial.avatar} alt={testimonial.name} loading="lazy" />
        <div>
          <strong>{testimonial.name}</strong>
          <span>{testimonial.role}</span>
        </div>
      </div>
    </div>
  );
}
