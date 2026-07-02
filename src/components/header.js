import { useEffect, useRef, useState } from 'react';
import './header.css';

const NORTHERN_CIRCUIT_LINKS = [
  { label: 'Serengeti', href: '#serengeti' },
  { label: 'Ngorongoro', href: '#ngorongoro' },
  { label: 'Tarangire', href: '#tarangire' },
  { label: 'Lake Manyara', href: '#manyara' },
  { label: 'Arusha National Park', href: '#arusha-park' },
];

const SOUTHERN_CIRCUIT_LINKS = [
  { label: 'Mikumi', href: '#mikumi' },
  { label: 'Nyerere', href: '#nyerere' },
  { label: 'Ruaha', href: '#ruaha' },
  { label: 'Udzungwa', href: '#udzungwa' },
];

const ISLAND_LINKS = [
  { label: 'Zanzibar', href: '#zanzibar' },
  { label: 'Mafia', href: '#mafia' },
];

const TREKKING_LINKS = [
  { label: 'Mount Kilimanjaro', href: '#kilimanjaro' },
  { label: 'Mount Meru', href: '#meru' },
];

const NAV_LINKS = [
  { label: 'Safaris', href: '#safaris' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const DESTINATION_SUBMENUS = [
  {
    id: 'northern-circuit-menu',
    headingId: 'northern-circuits-heading',
    label: 'Northern Circuits',
    links: NORTHERN_CIRCUIT_LINKS,
    stateKey: 'northern',
  },
  {
    id: 'southern-circuit-menu',
    headingId: 'southern-circuits-heading',
    label: 'Southern Circuits',
    links: SOUTHERN_CIRCUIT_LINKS,
    stateKey: 'southern',
  },
  {
    id: 'island-destinations-menu',
    headingId: 'island-destinations-heading',
    label: 'Tanzania Island',
    links: ISLAND_LINKS,
    stateKey: 'island',
  },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [destOpen, setDestOpen] = useState(false);
  const [openDestSubmenu, setOpenDestSubmenu] = useState(null);
  const [trekOpen, setTrekOpen] = useState(false);
  const [suppressDropdownHover, setSuppressDropdownHover] = useState(false);
  const destRef = useRef(null);
  const trekRef = useRef(null);

  const isDesktopNav = () => window.matchMedia('(min-width: 769px)').matches;

  const closeDestSubmenus = () => setOpenDestSubmenu(null);

  const isDestSubmenuOpen = (stateKey) => openDestSubmenu === stateKey;

  const openDestSubmenuOnly = (stateKey) => setOpenDestSubmenu(stateKey);

  const toggleDestSubmenu = (stateKey) => {
    setOpenDestSubmenu((current) => (current === stateKey ? null : stateKey));
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setDestOpen(false);
    closeDestSubmenus();
    setTrekOpen(false);
  };

  const clearDropdownHover = () => {
    setSuppressDropdownHover(false);
    setDestOpen(false);
    closeDestSubmenus();
    setTrekOpen(false);
  };

  const handleNavClick = (href, { fromDropdown = false } = {}) => (event) => {
    closeMenu();
    if (fromDropdown) {
      setSuppressDropdownHover(true);
      event.currentTarget.blur();
    }
    if (href === '/') {
      event.preventDefault();
      if (window.location.hash) {
        window.location.hash = '';
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (destRef.current && !destRef.current.contains(event.target)) {
        setDestOpen(false);
        closeDestSubmenus();
      }
      if (trekRef.current && !trekRef.current.contains(event.target)) {
        setTrekOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="site-header site-header--enter">
      <div className="site-header__bar">
        <div className="site-header__inner">
          <a className="site-header__brand" href="/" onClick={handleNavClick('/')}>
            <span className="site-header__logo" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="20" r="8" fill="currentColor" opacity="0.15" />
                <path
                  d="M16 6c-1 4-4 7-8 8 4 1 7 4 8 8 1-4 4-7 8-8-4-1-7-4-8-8z"
                  fill="currentColor"
                />
                <path d="M16 22v4M12 26h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </span>
            <span className="site-header__brand-text">
              <span className="site-header__name">Mori Tours</span>
              <span className="site-header__tagline">Safari &amp; Travel</span>
            </span>
          </a>

          <nav
            id="site-header-nav"
            className={`site-header__nav ${menuOpen ? 'site-header__nav--open' : ''}`}
            aria-label="Main navigation"
          >
            <ul className="site-header__links">
              <li>
                <a href="/" onClick={handleNavClick('/')}>
                  Home
                </a>
              </li>

              <li
                ref={destRef}
                className={`site-header__dropdown${destOpen ? ' site-header__dropdown--open' : ''}${
                  suppressDropdownHover ? ' site-header__dropdown--hover-suppressed' : ''
                }`}
                onMouseEnter={() => {
                  if (isDesktopNav()) setDestOpen(true);
                }}
                onMouseLeave={() => {
                  if (isDesktopNav()) clearDropdownHover();
                }}
              >
                <button
                  type="button"
                  className="site-header__dropdown-toggle"
                  aria-expanded={destOpen}
                  aria-haspopup="true"
                  aria-controls="destinations-menu"
                  onClick={() => {
                    if (!isDesktopNav()) setDestOpen((open) => !open);
                  }}
                >
                  Destinations
                  <span className="site-header__dropdown-chevron" aria-hidden="true" />
                </button>
                <ul id="destinations-menu" className="site-header__dropdown-menu">
                  {DESTINATION_SUBMENUS.map((submenu) => {
                    const submenuOpen = isDestSubmenuOpen(submenu.stateKey);

                    return (
                      <li
                        key={submenu.stateKey}
                        className={`site-header__subdropdown${
                          submenuOpen ? ' site-header__subdropdown--open' : ''
                        }`}
                        onMouseEnter={() => {
                          if (isDesktopNav()) openDestSubmenuOnly(submenu.stateKey);
                        }}
                        onMouseLeave={() => {
                          if (isDesktopNav()) closeDestSubmenus();
                        }}
                      >
                        <button
                          type="button"
                          className="site-header__subdropdown-toggle"
                          id={submenu.headingId}
                          aria-expanded={submenuOpen}
                          aria-haspopup="true"
                          aria-controls={submenu.id}
                          onClick={() => {
                            if (!isDesktopNav()) toggleDestSubmenu(submenu.stateKey);
                          }}
                        >
                          {submenu.label}
                          <span
                            className="site-header__subdropdown-chevron"
                            aria-hidden="true"
                          />
                        </button>
                        <ul id={submenu.id} className="site-header__subdropdown-menu">
                          {submenu.links.map((link) => (
                            <li key={link.href}>
                              <a
                                href={link.href}
                                onClick={handleNavClick(link.href, { fromDropdown: true })}
                              >
                                {link.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </li>
                    );
                  })}
                </ul>
              </li>

              <li
                ref={trekRef}
                className={`site-header__dropdown${trekOpen ? ' site-header__dropdown--open' : ''}${
                  suppressDropdownHover ? ' site-header__dropdown--hover-suppressed' : ''
                }`}
                onMouseEnter={() => {
                  if (isDesktopNav()) setTrekOpen(true);
                }}
                onMouseLeave={() => {
                  if (isDesktopNav()) {
                    setSuppressDropdownHover(false);
                    setTrekOpen(false);
                  }
                }}
              >
                <button
                  type="button"
                  className="site-header__dropdown-toggle"
                  aria-expanded={trekOpen}
                  aria-haspopup="true"
                  aria-controls="trekking-menu"
                  onClick={() => {
                    if (!isDesktopNav()) setTrekOpen((open) => !open);
                  }}
                >
                  Trekking
                  <span className="site-header__dropdown-chevron" aria-hidden="true" />
                </button>
                <ul id="trekking-menu" className="site-header__dropdown-menu">
                  {TREKKING_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={handleNavClick(link.href, { fromDropdown: true })}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>

              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={handleNavClick(link.href)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a className="site-header__cta" href="#contact" onClick={closeMenu}>
              Plan your trip
            </a>
          </nav>

          <button
            type="button"
            className="site-header__toggle"
            aria-expanded={menuOpen}
            aria-controls="site-header-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="site-header__toggle-bar" />
            <span className="site-header__toggle-bar" />
            <span className="site-header__toggle-bar" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
