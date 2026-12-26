import { Link } from "react-router-dom";

export type ArticleCard1Props = {
  classList?: string;
  category?: string;
  linkPost: string;
  linkAuthor: string;
  img: string;
  title: string;
  author: string;
  date: string;
};

export default function ArticleCard1({
  classList = "",
  category,
  linkPost,
  linkAuthor,
  img,
  title,
  author,
  date,
}: ArticleCard1Props) {
  const safePostLink = linkPost && linkPost !== "#" ? linkPost : "/blog";
  const safeAuthorLink =
    linkAuthor && linkAuthor !== "#" && linkAuthor !== "/team-details"
      ? linkAuthor
      : "/about-me";

  return (
    <div className={`blog-card ${classList} mb-30`} data-category={category}>
      <div className="blog-card__thumb hover-effect-1">
        <Link to={safePostLink} className="blog-card__img-link">
          <img
            src={img}
            className="blog-card__img22"
            alt={title}
            width={450}
            height={350}
            loading="lazy"
          />
        </Link>
      </div>
      <div className="blog-card__content">
        <h6 className="blog-card__title">
          <Link to={safePostLink} className="blog-card__title-link">
            {title}
          </Link>
        </h6>
        <p className="blog-card__meta">
          <span className="blog-card__meta-text">By </span>
          <Link to={safeAuthorLink} className="blog-card__author">
            {author}
          </Link>
          <span className="blog-card__meta-text"> – {date}</span>
        </p>
      </div>
    </div>
  );
}


