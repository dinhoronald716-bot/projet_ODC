import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import SEO from "../components/SEO.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import { api } from "../api.js";
import "./Blog.css";

export default function Blog() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get("/blog").then((data) => {
      setPosts([...data].sort((a, b) => new Date(b.date) - new Date(a.date)));
    }).catch(() => {});
  }, []);

  return (
    <>
      <SEO
        title="Blog — Conseils photographie mariage, immobilier & corporate"
        description="Le blog de LUMINA STUDIO : conseils d'experts pour choisir votre photographe de mariage, comprendre la photographie immobilière par drone et sublimer votre image de marque."
        path="/blog"
      />

      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Le journal LUMINA</p>
          <h1>Regards d'experts sur l'art de la lumière</h1>
          <p className="page-hero__lead">
            Conseils, tendances et coulisses de nos métiers : mariage, immobilier de prestige,
            portrait corporate et stratégie de contenu.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="blog-grid">
            {posts.map((post, i) => (
              <ScrollReveal key={post.id} delay={(i % 3) * 0.08}>
                <Link to={`/blog/${post.slug}`} className="blog-card shadow-card">
                  <div className="blog-card__image">
                    <img src={post.image} alt={post.title} loading="lazy" />
                    <span className="badge blog-card__badge">{post.category}</span>
                  </div>
                  <div className="blog-card__body">
                    <div className="blog-card__meta">
                      <span><Calendar size={13} /> {new Date(post.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</span>
                      <span><Clock size={13} /> {post.readTime}</span>
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <span className="blog-card__link">
                      Lire l'article <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
