import Link from "next/link";

export const Header: React.FC = () => (
  <header>
    <h1>
      <Link href="/">Oliver Joseph Ash</Link>
    </h1>
    <ul>
      <li>Northamptonshire, UK</li>
      <li>
        Software engineer at <a href="https://www.bloomberg.com/">Bloomberg</a>
      </li>
      <li>
        <a href="https://bsky.app/profile/oliverjash.me">Bluesky</a>
      </li>
      <li>
        <a href="https://github.com/OliverJAsh">GitHub</a>
      </li>
    </ul>
  </header>
);
