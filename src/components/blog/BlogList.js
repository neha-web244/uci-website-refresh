
import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import blogBanner from "../../assets/blog-slider.png";
import {
  blogPosts,
  blogCategories,
  getBlogUrl,
  getBlogIndexUrl,
  getDateLabel,
  canShowImage
} from "./blogPosts";

import "./Blog.css";

const BlogList = () => {
  const location = useLocation();

  const selectedCategory = new URLSearchParams(
    location.search
  ).get("category");

  const activeCategory =
    Array.isArray(blogCategories) &&
    blogCategories.includes(selectedCategory)
      ? selectedCategory
      : "All";

  const categories = ["All", ...blogCategories];

  const filteredPosts =
    activeCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) =>
          post.categories?.includes(activeCategory)
        );

  useEffect(() => {
    document.title = "Blog | United Consulting International";
  }, []);

  return (
    <main className="uci-blog-page">

   <section
  className="background_blog"
  aria-labelledby="uci-blog-heading"
  style={{ backgroundImage: `url(${blogBanner})` }}
>
  <div className="container blog_slider_head text-center">
    <h1 id="uci-blog-heading" className="accent">
      Blog
    </h1>
  </div>
</section>

      <section className="uci-blog-section">
        <div className="container">

          {/* Category Filters */}
          <div
            className="uci-blog-filters"
            role="group"
            aria-label="Filter blog articles by category"
          >
            {categories.map((category) => (
              <Link
                key={category}
                to={getBlogIndexUrl(category)}
                className={`uci-blog-filter ${
                  activeCategory === category ? "is-active" : ""
                }`}
                aria-current={
                  activeCategory === category ? "true" : undefined
                }
              >
                {category}
              </Link>
            ))}
          </div>

          {/* Results Count */}
          <p className="uci-blog-results" aria-live="polite">
            {filteredPosts.length}{" "}
            {filteredPosts.length === 1 ? "article" : "articles"}
          </p>

          {/* Blog List */}
          <div className="uci-blog-list">

            {filteredPosts.map((post) => {
              const dateLabel = getDateLabel(post);
              const postUrl = getBlogUrl(
                post.slug,
                activeCategory
              );

              return (
                <article
                  className="uci-blog-list-item"
                  key={post.id}
                >

                  {/* Blog Thumbnail */}
                  {canShowImage(post) && (
                    <Link
                      className="uci-blog-list-image-link"
                      to={postUrl}
                      aria-hidden="true"
                      tabIndex={-1}
                    >
                      <img
                        src={post.image}
                        alt=""
                        className="uci-blog-list-image"
                        loading="lazy"
                        width="800"
                        height="450"
                      />
                    </Link>
                  )}

                  {/* Blog Content */}
                  <div className="uci-blog-list-content">

                    {/* Categories */}
                    <div className="uci-blog-categories">
                      {post.categories?.map((category) => (
                        <Link
                          key={category}
                          to={getBlogIndexUrl(category)}
                          className="uci-blog-category"
                        >
                          {category}
                        </Link>
                      ))}
                    </div>

                    {/* Date */}
                    {dateLabel && (
                      <time
                        className="uci-blog-date"
                        dateTime={post.date || undefined}
                      >
                        {dateLabel}
                      </time>
                    )}

                    {/* Blog Title */}
                    <h4 className="uci-blog-list-title">
                      <Link to={postUrl}>
                        {post.title}
                      </Link>
                    </h4>

                    {/* Blog Description */}
                    {post.excerpt && (
                      <p className="uci-blog-list-description">
                        {post.excerpt}
                      </p>
                    )}

                    {/* Read More */}
                    <Link
                      className="uci-blog-list-read-more"
                      to={postUrl}
                      aria-label={`Read more: ${post.title}`}
                    >
                      Read more <span aria-hidden="true">→</span>
                    </Link>

                  </div>
                </article>
              );
            })}

          </div>

          {/* Empty State */}
          {filteredPosts.length === 0 && (
            <div className="uci-blog-empty">
              <h5>No articles found</h5>
              <Link to="/allblog">
                View all articles
              </Link>
            </div>
          )}

        </div>
      </section>
    </main>
  );
};

export default BlogList;
