import React from 'react';
import './Footer.css';


/* ===============================
   DEFAULT FOOTER COMPONENT
   =============================== */
function Footer() {
  return (
    <footer className="footer">
      <p className="footer__text">
        {/* Support message */}
        Can't find your institute? Contact your institute administrator or email us at{' '}
        
        {/* Email link */}
        <a
          href="mailto:support@schoolcoreos.com"
          className="footer__link"
        >
          support@schoolcoreos.com
        </a>
      </p>
    </footer>
  );
}


/* ===============================
   ROLE-BASED FOOTER COMPONENT
   =============================== */

function FooterRole() {
  return (
    <footer className="footerRole">
      <p className="footerRole__text">
        {/* Same support message */}
        Can't find your institute? Contact your institute administrator or email us at{' '}
        
        <a
          href="mailto:support@schoolcoreos.com"
          className="footerRole__link"
        >
          support@schoolcoreos.com
        </a>
      </p>
    </footer>
  );
}



export default Footer;

