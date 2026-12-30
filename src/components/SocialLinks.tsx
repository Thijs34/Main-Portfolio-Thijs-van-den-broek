import { site } from "../site";

export const SocialLinks = () => (
  <ul className="social-links">
    {site.socials.map(({ label, href }) => (
      <li key={label}>
        <a href={href} target="_blank" rel="noreferrer">
          {label}
        </a>
      </li>
    ))}
  </ul>
);
