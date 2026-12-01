
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a href="#top" className="footer-logo">
          Caroline.
        </a>

        <p>CURIOUS BY NATURE. ALWAYS LEARNING.</p>

        <a href="#top" className="back-to-top">
          Back to top ↑
        </a>
      </div>

      <div className="footer-bottom">
        <span>© {currentYear} Brijit Joy Caroline A.</span>
        <span>Designed & built with curiosity.</span>
      </div>
    </footer>
  );
}

export default Footer;
