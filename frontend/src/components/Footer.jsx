import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons.jsx';

const SOCIAL_LINKS = [
  { href: 'https://github.com/Sanjay7127', label: 'GitHub', Icon: GithubIcon },
  {
    href: 'https://www.linkedin.com/in/prakash-sanjay-palani-b23111290/',
    label: 'LinkedIn',
    Icon: LinkedinIcon,
  },
  { href: 'mailto:sanjaydamass12@gmail.com', label: 'Email', Icon: Mail },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-credit">Built with ❤️ by Prakash Sanjay Palani</p>
        <div className="footer-links">
          {SOCIAL_LINKS.map(({ href, label, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
