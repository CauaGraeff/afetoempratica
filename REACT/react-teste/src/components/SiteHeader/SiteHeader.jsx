import './SiteHeader.css'

function SiteHeader({ siteName, homeHref, navigationItems }) {
  return (
    <header className="site-header">
      <a className="site-header__brand" href={homeHref}>
        {siteName}
      </a>
      <nav aria-label="Menu principal">
        <ul className="site-header__menu">
          {navigationItems.map((item) => (
            <li key={item.id}>
              <a
                className={`site-header__link ${
                  item.id === 'nav-item-about-project'
                    ? 'site-header__link--about'
                    : ''
                }`}
                href={item.href}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default SiteHeader
