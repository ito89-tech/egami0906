import { navItems, site } from "@/data/site";
import { ChevronRight, IconCode, IconGrid } from "./Icons";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-cols">
          <div>
            <p className="foot-tagline">設計から運用まで、まるごと、ひとりで。</p>
            <Logo />
            <p className="foot-role">
              {site.roleJa}
              <br />
              Frontend / Backend / AWS・Google Cloud・Azure
            </p>
          </div>
          <nav className="foot-nav" aria-label="フッターナビゲーション">
            {navItems.map((item) => (
              <a href={`#${item.id}`} key={item.id}>
                <b>{item.label}</b>
                {item.ja}
              </a>
            ))}
          </nav>
        </div>
        <div className="foot-bottom">
          <p className="foot-copy">© {site.copyright}</p>
          <div className="foot-btns">
            <a className="foot-btn" href="#works">
              <IconGrid />
              <span>Works</span>
              <ChevronRight className="chev" />
            </a>
            <a className="foot-btn" href="#skills">
              <IconCode />
              <span>Skills</span>
              <ChevronRight className="chev" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
