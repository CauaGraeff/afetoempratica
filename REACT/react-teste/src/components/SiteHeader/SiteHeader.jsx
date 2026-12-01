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
              <a className="site-header__link" href={item.href}>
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
