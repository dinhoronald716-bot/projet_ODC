import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import SEO from "../components/SEO.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import { api } from "../api.js";
import "./BlogPost.css";

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setNotFound(false);
    setPost(null);
    api
      .get("/blog")
      .then((posts) => {
        const found = posts.find((p) => p.slug === slug);
        if (!found) setNotFound(true);
        else setPost(found);
      })
      .catch(() => setNotFound(true));
  }, [slug]);

  if (notFound) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <h1>Article introuvable</h1>
          <p>Cet article n'existe pas ou a été déplacé.</p>
          <Link to="/blog" className="btn btn-outline-dark">Retour au blog</Link>
        </div>
      </section>
    );
  }

  if (!post) return null;

  return (
    <>
      <SEO title={post.title} description={post.excerpt} path={`/blog/${post.slug}`} image={post.image} />

      <section className="blog-post-hero">
        <img src={post.image} alt={post.title} />
        <div className="blog-post-hero__scrim" />
        <div className="container blog-post-hero__content">
          <Link to="/blog" className="blog-post-back">
            <ArrowLeft size={16} /> Retour au blog
          </Link>
          <span className="badge badge--sky">{post.category}</span>
          <h1>{post.title}</h1>
          <div className="blog-post-meta">
            <span><User size={14} /> {post.author}</span>
            <span><Calendar size={14} /> {new Date(post.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</span>
            <span><Clock size={14} /> {post.readTime} de lecture</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container blog-post-body">
          <ScrollReveal>
            <p className="blog-post-lead">{post.excerpt}</p>
            <p>{post.content}</p>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="blog-post-cta">
            <h3>Un projet en tête ?</h3>
            <p>Discutons de votre besoin autour d'un premier échange sans engagement.</p>
            <Link to="/contact" className="btn btn-primary">Nous contacter</Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
