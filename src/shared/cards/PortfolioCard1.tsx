import { Link } from "react-router-dom";
import { ensureVisibleDataImage } from "@/services/api";

export type PortfolioCard1Tag = {
  label: string;
  href?: string;
};

export type PortfolioCard1Props = {
  link: string;
  img: string;
  fallbackImg?: string;
  title: string;
  description: string;
  tags: PortfolioCard1Tag[];
  classList?: string;
};

export default function PortfolioCard1({
  link,
  img,
  fallbackImg = "/assets/imgs/pages/img-11.webp",
  title,
  description,
  tags,
  classList = "",
}: PortfolioCard1Props) {
  return (
    <div className={`${classList} mg-portfolio-item anim-zoomin-wrap`}>
      <div className="mg-portfolio-thumb anim-zoomin not-hide-cursor">
        <Link to={link} className="mg-portfolio-thumb d-block">
          <img
            src={img}
            alt={title}
            data-speed=".8"
            data-delay=".4"
            data-fade-from="bottom"
            data-ease="bounce"
            data-parallax
            data-parallax-speed="0.45"
            data-parallax-range="100"
            className="img-cover"
            onLoad={(e) => ensureVisibleDataImage(e.currentTarget, fallbackImg)}
            onError={(e) => {
              if (e.currentTarget.src !== window.location.origin + fallbackImg) {
                e.currentTarget.src = fallbackImg;
              }
            }}
          />
        </Link>
        <div className="mg-portfolio-content cs-portfolio-content d-flex align-items-center flex-wrap flex-md-nowrap justify-content-between">
          <div className="w-md-75">
            <h5 className="cs-portfolio-title at-title-anim fix mr-20">
              <Link to={link} className="at-title-text">
                {title}
              </Link>
            </h5>
            <p className="mg-portfolio-desc fz-font-lg neutral-500">{description}</p>
          </div>
          <div className="cs-portfolio-tag">
            <ul className="d-flex justify-content-md-end flex-wrap text-nowrap">
              {tags.map((tag, i) => (
                <li key={`${tag.label}-${i}`}>
                  {tag.href && tag.href !== "#" ? (
                    <Link to={tag.href}>{tag.label}</Link>
                  ) : (
                    <span className="d-inline-block px-3 py-1 rounded-pill border-100 fz-font-sm">
                      {tag.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

