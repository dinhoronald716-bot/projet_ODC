import React from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import "./PricingTable.css";

export default function PricingTable({ plans }) {
  return (
    <div className="pricing-grid">
      {plans.map((plan) => (
        <div key={plan.id} className={`pricing-card ${plan.highlight ? "pricing-card--highlight" : ""}`}>
          {plan.highlight && <span className="pricing-card__ribbon">Le plus demandé</span>}
          <h3>{plan.name}</h3>
          <div className="pricing-card__price">
            <span className="pricing-card__amount">{plan.price}</span>
            <span className="pricing-card__unit">{plan.unit}</span>
          </div>
          <ul className="pricing-card__features">
            {plan.features.map((f, i) => (
              <li key={i}>
                <Check size={16} /> {f}
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className={`btn btn-block ${plan.highlight ? "btn-primary" : "btn-outline-dark"}`}
          >
            Demander un devis
          </Link>
        </div>
      ))}
    </div>
  );
}
