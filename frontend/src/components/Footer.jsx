const Footer = () => {
  return (
    <footer
      className="footer py-5"
      style={{ backgroundColor: "#1D3557", color: "#F1FAEE" }}
    >
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-4 mb-md-0">
            <h4 className="fw-bold mb-3">Hotel Booking System</h4>
            <p className="text-white-50">
              We make your stay worth it.
            </p>
          </div>
          <div className="col-md-2 mb-4 mb-md-0">
            <h6 className="fw-bold mb-3">For Beginners</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a
                  href="/new-account"
                  className="text-white-50 text-decoration-none"
                >
                  New Account
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="/start-booking"
                  className="text-white-50 text-decoration-none"
                >
                  Start Booking
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="/use-payments"
                  className="text-white-50 text-decoration-none"
                >
                  Use Payments
                </a>
              </li>
            </ul>
          </div>
          <div className="col-md-2 mb-4 mb-md-0">
            <h6 className="fw-bold mb-3">Explore Us</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="/about" className="text-white-50 text-decoration-none">
                  Our Careers
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="/privacy"
                  className="text-white-50 text-decoration-none"
                >
                  Privacy
                </a>
              </li>
              <li className="mb-2">
                <a href="/terms" className="text-white-50 text-decoration-none">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>
          <div className="col-md-4">
            <h6 className="fw-bold mb-3">Connect With Us</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a
                  href="mailto:support@hbs.com"
                  className="text-white-50 text-decoration-none"
                >
                  support@hbs.com
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="tel:+94112345678"
                  className="text-white-50 text-decoration-none"
                >
                  +975 17 234 567
                </a>
              </li>
              <li className="mb-2">
                <span className="text-white-50">Kabjesa, Thimphu</span>
              </li>
            </ul>
          </div>
        </div>
        <hr
          className="my-4"
          style={{ borderColor: "rgba(241, 250, 238, 0.2)" }}
        />
        <div className="text-center text-white-50">
          <p className="mb-0">© 2025 HBS. All rights reserved by Group2.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
