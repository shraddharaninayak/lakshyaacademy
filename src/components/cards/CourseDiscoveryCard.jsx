import React from 'react';
import { Link } from 'react-router-dom';

export default function CourseDiscoveryCard({
  to,
  category,
  title,
  imgSrc,
  imgAlt,
  badgeText,
  descText,
  footerTags = []
}) {
  return (
    <Link
      to={to}
      className="course-discovery-card reveal-fade-up"
      data-category={category}
      data-title={title}
    >
      <div className="course-discovery-card__img-wrap">
        <img
          src={imgSrc}
          alt={imgAlt}
          className="course-discovery-card__img"
          loading="lazy"
          decoding="async"
        />
        <span className="course-discovery-card__badge">{badgeText}</span>
      </div>
      <div className="course-discovery-card__content">
        <h3 className="course-discovery-card__title">{title}</h3>
        <p className="course-discovery-card__desc">{descText}</p>
        <div className="course-discovery-card__footer">
          {footerTags.map((tag, i) => (
            <React.Fragment key={tag}>
              {i > 0 && <span>•</span>}
              <span>{tag}</span>
            </React.Fragment>
          ))}
        </div>
        <span className="course-discovery-card__cta">
          Explore Course <span className="course-discovery-card__cta-arrow">&rarr;</span>
        </span>
      </div>
    </Link>
  );
}
