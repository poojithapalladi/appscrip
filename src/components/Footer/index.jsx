import "./index.css";
import { FaGooglePay, FaCcMastercard, FaPaypal, FaCcAmex, FaApplePay } from "react-icons/fa";
 
 import { FaInstagram, FaLinkedin } from "react-icons/fa";
 
const Footer = () => {
  return (
    <footer className="footer">

      {/* Top section */}
      <div className="footer-top">

        <div className="newsletter">
          <h4>BE THE FIRST TO KNOW</h4>
          <p>Sign up for updates from mettā muse.</p>

          <div className="newsletter-input">
            <input type="email" placeholder="Enter your e-mail..." />
            <button>SUBSCRIBE</button>
          </div>
        </div>

        <div className="contact">
          <h4>CONTACT US</h4>
          <p>+44 221 133 5360</p>
          <p>customercare@mettamuse.com</p>

          <h4 className="currency-title">CURRENCY</h4>
          <p>🇺🇸 USD</p>
          <span className="currency-note">
            Transactions will be completed in Euros and a currency reference is available on hover.
          </span>
        </div>

      </div>

      <hr />

      {/* Bottom links */}
      <div className="footer-bottom">

        <div className="footer-col">
          <h4>mettā muse</h4>
          <a>About Us</a>
          <a>Stories</a>
          <a>Artisans</a>
          <a>Boutiques</a>
          <a>Contact Us</a>
          <a>EU Compliances Docs</a>
        </div>

        <div className="footer-col">
          <h4>QUICK LINKS</h4>
          <a>Orders & Shipping</a>
          <a>Join/Login as a Seller</a>
          <a>Payment & Pricing</a>
          <a>Return & Refunds</a>
          <a>FAQs</a>
          <a>Privacy Policy</a>
          <a>Terms & Conditions</a>
        </div>

        <div className="footer-col">
          <h4>FOLLOW US</h4>

          <div className="social-icons">
              <FaInstagram />
              <FaLinkedin />

            </div>

          <h4 className="accepts-title">mettā muse ACCEPTS</h4>

 <div className="payment-icons">
   <div className="pay-box"><FaGooglePay /></div>
  <div className="pay-box"><FaCcMastercard /></div>
  <div className="pay-box"><FaPaypal /></div>
  <div className="pay-box"><FaCcAmex /></div>
  <div className="pay-box"><FaApplePay /></div>
  

           </div>
        </div>

      </div>

      <p className="copyright">
        Copyright © 2023 mettamuse. All rights reserved.
      </p>

    </footer>
  );
};

export default Footer;
