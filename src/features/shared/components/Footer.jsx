import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>TiendaVirtual</h3>
        
        <p className="footer-about">
          En <strong>TiendaVirtual</strong> ofrecemos productos de calidad con un servicio confiable. 
          Nuestro objetivo es hacer tu compra fácil, rápida y segura.
        </p>

        <p>© {new Date().getFullYear()} TiendaVirtual. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;

