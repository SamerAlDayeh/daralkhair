import React, { useMemo, useRef, useState, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";
import BOOKS_DATA from "../../data/Books.json";
import SPECIAL_OFFERS from "../../data/offers.json";
import {
  ShoppingBag,
  Menu,
  X,
  BookOpen,
  Percent,
  Info,
  Home as HomeIcon,
  Search,
} from "lucide-react";
import "./Navbar.css";

const SEARCHABLE_PAGES = [
  {
    title: "الرئيسية",
    path: "/",
    keywords:
      "دار الخير ناشرون دار النشر مختاراتنا الفاخرة إصدارات متميزة شركاء النجاح دور النشر الشريكة المعارض الدولية",
  },
  {
    title: "المكتبة والكتب",
    path: "/books",
    keywords: "الكتب كتاب الفهرس التصنيفات المؤلفون المطبوعات",
  },
  {
    title: "العروض الخاصة",
    path: "/offers",
    keywords: "خصومات أسعار عروض حصرية",
  },
  {
    title: "عن الدار",
    path: "/about",
    keywords: "معلومات تاريخ تأسيس الناشر من نحن رؤيتنا رسالتنا",
  },
];

export const Navbar = () => {
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const searchContainerRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();

  const matchingBooks = useMemo(() => {
    if (!normalizedQuery) return [];
    return BOOKS_DATA.filter((book) =>
      [
        book.title,
        book.author,
        book.investigator,
        book.publisher,
        book.category,
        book.ISBN,
        book.year,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLocaleLowerCase().includes(normalizedQuery),
        ),
    ).slice(0, 5);
  }, [normalizedQuery]);

  const matchingOffers = useMemo(() => {
    if (!normalizedQuery) return [];
    return SPECIAL_OFFERS.filter((offer) =>
      [offer.title, offer.description, offer.code]
        .filter(Boolean)
        .some((value) =>
          String(value).toLocaleLowerCase().includes(normalizedQuery),
        ),
    ).slice(0, 3);
  }, [normalizedQuery]);

  const matchingPages = useMemo(() => {
    if (!normalizedQuery) return [];
    return SEARCHABLE_PAGES.filter((page) =>
      `${page.title} ${page.keywords}`
        .toLocaleLowerCase()
        .includes(normalizedQuery),
    ).slice(0, 3);
  }, [normalizedQuery]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!searchContainerRef.current?.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const submitSearch = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    setIsSearchOpen(false);
    navigate(`/books?search=${encodeURIComponent(query)}`);
  };

  const closeSearch = () => setIsSearchOpen(false);

  return (
    <>
      <header className={`navbar-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="container navbar-container">
          <Link to="/" className="navbar-brand" onClick={closeMobileMenu}>
            <img
              src="/logo.webp"
              alt="شعار دار الخير للنشر والتوزيع"
              className="navbar-logo"
            />
            <span className="navbar-founded font-arabic">تأسست عام 2015م</span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="desktop-nav">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              الرئيسية
            </NavLink>
            <NavLink
              to="/books"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              المكتبة والكتب
            </NavLink>
            <NavLink
              to="/offers"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              العروض الخاصة
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              عن الدار
            </NavLink>
          </nav>

          <div className="navbar-search-container" ref={searchContainerRef}>
            <form
              className="navbar-search-form"
              role="search"
              onSubmit={submitSearch}
            >
              <Search size={19} className="navbar-search-icon" aria-hidden="true" />
              <input
                type="search"
                className="navbar-search-input font-arabic"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onFocus={() => setIsSearchOpen(true)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setIsSearchOpen(false);
                }}
                placeholder="ابحث في الموقع أو عن كتاب..."
                aria-label="ابحث في الموقع أو عن كتاب"
                aria-autocomplete="list"
                aria-expanded={isSearchOpen && Boolean(normalizedQuery)}
                aria-controls="navbar-search-results"
              />
              <button
                type="submit"
                className="navbar-search-submit"
                aria-label="بحث"
              >
                <Search size={18} aria-hidden="true" />
              </button>
            </form>

            {isSearchOpen && normalizedQuery && (
              <div
                id="navbar-search-results"
                className="navbar-search-results font-arabic"
              >
                {matchingBooks.length === 0 &&
                matchingOffers.length === 0 &&
                matchingPages.length === 0 ? (
                  <p className="navbar-search-empty">
                    لا توجد نتائج مطابقة. اضغط Enter للبحث في الكتب.
                  </p>
                ) : (
                  <>
                    {matchingBooks.length > 0 && (
                      <div className="navbar-search-group">
                        <h2 className="navbar-search-group-title">الكتب</h2>
                        {matchingBooks.map((book) => (
                          <Link
                            key={book.id}
                            to={`/books/${book.id}`}
                            className="navbar-search-result"
                            onClick={closeSearch}
                          >
                            <BookOpen size={17} aria-hidden="true" />
                            <span className="navbar-search-result-text">
                              <span className="navbar-search-result-title">
                                {book.title}
                              </span>
                              <span className="navbar-search-result-detail">
                                {book.author}
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}

                    {matchingOffers.length > 0 && (
                      <div className="navbar-search-group">
                        <h2 className="navbar-search-group-title">العروض</h2>
                        {matchingOffers.map((offer) => (
                          <Link
                            key={offer.id}
                            to="/offers"
                            className="navbar-search-result"
                            onClick={closeSearch}
                          >
                            <Percent size={17} aria-hidden="true" />
                            <span className="navbar-search-result-text">
                              <span className="navbar-search-result-title">
                                {offer.title}
                              </span>
                              <span className="navbar-search-result-detail">
                                {offer.discountBadge}
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}

                    {matchingPages.length > 0 && (
                      <div className="navbar-search-group">
                        <h2 className="navbar-search-group-title">
                          صفحات الموقع
                        </h2>
                        {matchingPages.map((page) => (
                          <Link
                            key={page.path}
                            to={page.path}
                            className="navbar-search-result"
                            onClick={closeSearch}
                          >
                            <Search size={17} aria-hidden="true" />
                            <span className="navbar-search-result-title">
                              {page.title}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>

          {/* Action Controls */}
          <div className="navbar-actions">
            {/* Theme Switcher */}
            <ThemeToggle />

            {/* Cart Icon Link */}
            <Link
              to="/cart"
              className="cart-icon-btn"
              aria-label="Shopping Cart"
            >
              <ShoppingBag size={22} />
              {totalItems > 0 && (
                <span className="cart-badge">{totalItems}</span>
              )}
            </Link>

            {/* Mobile Menu Hamburger Toggle */}
            <button
              className="mobile-hamburger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* تم إخراج القائمة هنا خارج الـ header لمنع مشاكل الشفافية والـ z-index */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-backdrop" onClick={closeMobileMenu}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer-header">
              <div className="mobile-drawer-brand">
                <img
                  src="/logo.webp"
                  alt="شعار دار الخير للنشر والتوزيع"
                  className="mobile-drawer-logo"
                />
                <span className="mobile-drawer-founded font-arabic">
                  تأسست عام 2015
                </span>
              </div>
              <button className="mobile-drawer-close" onClick={closeMobileMenu}>
                <X size={20} />
              </button>
            </div>

            <div className="mobile-drawer-links">
              <NavLink
                to="/"
                className="mobile-nav-link"
                onClick={closeMobileMenu}
              >
                <HomeIcon size={18} />
                <span>الرئيسية</span>
              </NavLink>
              <NavLink
                to="/books"
                className="mobile-nav-link"
                onClick={closeMobileMenu}
              >
                <BookOpen size={18} />
                <span>المكتبة والكتب</span>
              </NavLink>
              <NavLink
                to="/offers"
                className="mobile-nav-link"
                onClick={closeMobileMenu}
              >
                <Percent size={18} />
                <span>العروض الخاصة</span>
              </NavLink>
              <NavLink
                to="/about"
                className="mobile-nav-link"
                onClick={closeMobileMenu}
              >
                <Info size={18} />
                <span>عن الدار</span>
              </NavLink>
              <NavLink
                to="/cart"
                className="mobile-nav-link"
                onClick={closeMobileMenu}
              >
                <ShoppingBag size={18} />
                <span>السلة ({totalItems})</span>
              </NavLink>
            </div>

            <div className="mobile-drawer-footer">
              <div className="font-arabic text-center gold-text">
                دار الخير للنشر والتوزيع
              </div>
              <p className="mobile-footer-tag font-arabic">
                خدمة الكتاب الإسلامي وتحقيق المخطوطات
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
