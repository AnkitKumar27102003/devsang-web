
function Footer() {
  return (
    <footer className="bg-base-200 border-t border-base-300">

      {/* Main Footer */}
      <div className="footer sm:footer-horizontal max-w-7xl mx-auto px-6 md:px-8 py-10">

        {/* Brand Section */}
        <aside>
          <a href="/" className="text-2xl font-bold tracking-tight">
            <span className="text-primary">{"</>"}</span> devsang
            <span className="text-primary">.</span>
          </a>

          <p className="font-medium">
            Connect. Collaborate. Create.
          </p>

          <p className="text-base-content/60 max-w-xs">
            Find your people. Share your passion.
            Build something amazing together.
          </p>
        </aside>

        {/* Platform Links */}
        <nav>
          <h6 className="footer-title">Platform</h6>

          <a href="/" className="link link-hover">
            Discover
          </a>

          <a href="/connections" className="link link-hover">
            Connections
          </a>

          <a href="/about" className="link link-hover">
            About us
          </a>
        </nav>

        {/* Support Links */}
        <nav>
          <h6 className="footer-title">Support</h6>

          <a href="/contact" className="link link-hover">
            Contact us
          </a>

          <a href="/privacy" className="link link-hover">
            Privacy policy
          </a>

          <a href="/terms" className="link link-hover">
            Terms of use
          </a>
        </nav>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-base-300">

        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 px-6 md:px-8 py-4 text-sm text-base-content/60">

          <p>
            © {new Date().getFullYear()} Devsang. All rights reserved.
          </p>

          <p>
            Built with <span className="text-error">♥</span> for developers.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
