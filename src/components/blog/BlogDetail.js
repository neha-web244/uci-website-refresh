import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  blogPosts,
  getBlogIndexUrl,
  getDateLabel,
  canShowImage,
  SHOW_DRAFT_IMAGES
} from "./blogPosts";

import "./Blog.css";

/* Render paragraph text and reference links */

const renderInline = (block) => {
  if (!Array.isArray(block.parts) || !block.parts.length) {
    return block.text;
  }

  return block.parts.map((part, index) => {
    let content = part.text;

    if (part.bold) content = <strong>{content}</strong>;
    if (part.italic) content = <em>{content}</em>;

    if (part.href && /^https?:\/\//i.test(part.href)) {
      content = (
        <a
          href={part.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
        </a>
      );
    }

    return (
      <React.Fragment key={index}>
        {content}
      </React.Fragment>
    );
  });
};

/* Article images and placeholders */

const ArticleFigure = ({
  src,
  alt,
  caption,
  filename,
  isInfographic = false,
  approved = false
}) => {
  const [failed, setFailed] = useState(false);

  const showImage = Boolean(
    src && !failed && (approved || SHOW_DRAFT_IMAGES)
  );

  if (!showImage && !SHOW_DRAFT_IMAGES) return null;

  return (
    <figure
      className={
        isInfographic
          ? "uci-blog-infographic"
          : "uci-blog-featured-image"
      }
    >
      {showImage ? (
        <img
          src={src}
          alt={alt || ""}
          loading={isInfographic ? "lazy" : "eager"}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="uci-blog-image-placeholder"
          role="img"
          aria-label={alt || "Article image pending"}
        >
          <span>
            {isInfographic ? "Infographic" : "Article image"}
          </span>

          <small>
            Image pending
            {filename ? `: ${filename}` : ""}
          </small>
        </div>
      )}

      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
};

/* Dynamic content blocks */

const ArticleBlock = ({ block }) => {
  switch (block.type) {
    case "h2":
      return <h2>{renderInline(block)}</h2>;

    case "h3":
      return <h3>{renderInline(block)}</h3>;

    case "h4":
      return <h4>{renderInline(block)}</h4>;

    case "ul":
      return (
        <ul>
          {(block.items || []).map((item, i) => (
            <li key={i}>
              {typeof item === "string"
                ? item
                : renderInline(item)}
            </li>
          ))}
        </ul>
      );

    case "ol":
      return (
        <ol>
          {(block.items || []).map((item, i) => (
            <li key={i}>
              {typeof item === "string"
                ? item
                : renderInline(item)}
            </li>
          ))}
        </ol>
      );

    case "quote":
      return (
        <blockquote>
          {renderInline(block)}
        </blockquote>
      );

    case "image":
      return (
        <ArticleFigure
          key={`${block.src || "pending"}-${block.filename}`}
          src={block.src}
          alt={block.alt}
          caption={block.caption}
          filename={block.filename}
          approved={Boolean(block.approved)}
          isInfographic
        />
      );

    case "callout":
      return (
        <aside className="uci-blog-question">
          <h3>{block.title}</h3>
          <p>{block.text}</p>
        </aside>
      );

    case "reading":
      return (
        <div className="uci-blog-further-reading">
          <h2>{block.title || "Further reading"}</h2>

          <ul>
            {(block.items || []).map((item, i) => (
              <li key={i}>
                {item.href && /^https?:\/\//i.test(item.href) ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.text}
                  </a>
                ) : (
                  item.text
                )}
              </li>
            ))}
          </ul>
        </div>
      );

    default:
      return <p>{renderInline(block)}</p>;
  }
};

/* Main Blog Detail Page */

const BlogDetail = () => {
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const slug = params.get("post");
  const activeCategory = params.get("category");

  const post = blogPosts.find(
    (article) => article.slug === slug
  );

  const dateLabel = post ? getDateLabel(post) : null;

  useEffect(() => {
    window.scrollTo(0, 0);

    document.title = post
      ? `${post.title} | United Consulting International`
      : "Article Not Found | UCI";
  }, [post]);

  /* Article Not Found */

  if (!post) {
    return (
      <main className="uci-blog-detail">
        <div className="container uci-blog-empty">

          <h1>Article Not Found</h1>

          <p>
            The article you are looking for is unavailable.
          </p>

          <Link
            to="/allblog"
            className="uci-blog-back-button"
          >
            Back to Blog
          </Link>

        </div>
      </main>
    );
  }

  return (
    <main className="uci-blog-detail">

      {/* Breadcrumb */}

      <div className="uci-blog-breadcrumb-wrapper">
        <div className="container">

          <nav
            className="uci-blog-breadcrumb"
            aria-label="Breadcrumb"
          >
            <ol>
              <li>
                <Link to={getBlogIndexUrl(activeCategory)}>
                  Blog
                </Link>
              </li>

              <li aria-hidden="true">/</li>

              <li aria-current="page">
                {post.title}
              </li>
            </ol>
          </nav>

        </div>
      </div>

      {/* Main Article */}

      <div className="container">

        <article className="uci-blog-article">

          <header className="uci-blog-article-header">

            <div className="uci-blog-categories">

              {post.categories.map((category) => (
                <Link
                  key={category}
                  to={getBlogIndexUrl(category)}
                  className="uci-blog-category"
                >
                  {category}
                </Link>
              ))}

            </div>

            <h1 className="uci-blog-article-title">
              {post.title}
            </h1>

            {dateLabel && (
              <time
                className="uci-blog-date"
                dateTime={post.date || undefined}
              >
                {dateLabel}
              </time>
            )}

            {post.intro && (
              <p className="uci-blog-article-intro">
                {post.intro}
              </p>
            )}

          </header>

          {/* Featured Image */}

          {(canShowImage(post) || SHOW_DRAFT_IMAGES) && (
            <ArticleFigure
              key={`${post.slug}-${post.image || "pending"}`}
              src={post.image}
              alt={post.imageAlt}
              caption={post.imageCaption}
              approved={post.imageApproved}
            />
          )}

          {/* Complete Article Content */}

          <div className="uci-blog-article-content">

            {post.body?.length > 0 ? (
              post.body.map((block, index) => (
                <ArticleBlock
                  key={`${post.slug}-${index}`}
                  block={block}
                />
              ))
            ) : (
              <p className="uci-blog-content-pending">
                Article content is currently being
                prepared for publication.
              </p>
            )}

          </div>

          {/* Back Button */}

          <footer className="uci-blog-article-footer">

            <Link
              to={getBlogIndexUrl(activeCategory)}
              className="uci-blog-back-button"
            >
              <span aria-hidden="true">←</span>
              Back to Blog
            </Link>

          </footer>

        </article>

      </div>

    </main>
  );
};

export default BlogDetail;