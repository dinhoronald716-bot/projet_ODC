import React from "react";
import { Helmet } from "react-helmet-async";

export default function SEO({ title, description, path = "/", image }) {
  const fullTitle = title
    ? `${title} | LUMINA STUDIO`
    : "LUMINA STUDIO — Photographie & Vidéo Premium";
  const url = `https://www.luminastudio.fr${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={url} />
      {image && <meta property="og:image" content={image} />}
    </Helmet>
  );
}
