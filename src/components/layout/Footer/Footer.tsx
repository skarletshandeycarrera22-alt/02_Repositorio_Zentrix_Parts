import { asset } from "@/utils/assets";
import "./Footer.css";

const SOCIAL_LINKS = {
  linkedIn: "https://www.linkedin.com/in/zentrix-latam-8b1149430",
  TikTok: "https://www.tiktok.com/@Zentrix_Latam",
  whatsapp: "https://wa.me/51935624189?text=Hola,%20deseo%20m%C3%A1s%20informaci%C3%B3n",
};

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Logo / Marca */}
        <div className="footer-brand">
          <img 
            src={asset("logos/zentrix-parts-w.png")} 
            alt="Zentrix Parts Logo" 
            className="footer-logo" 
          />
        </div>

        {/* Derechos de autor */}
        <div className="footer-copy">
          RUC: 20616416643 | © 2024 ZENTRIX PARTS E.I.R.L. Lima, Perú. All rights reserved.
        </div>

        {/* Enlaces y redes */}
        <div className="footer-links">
          <a 
            href={SOCIAL_LINKS.linkedIn} 
            target="_blank" 
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          {/* Email: no requiere target="_blank" para abrir el cliente de correo directamente */}
          <a 
            href={SOCIAL_LINKS.TikTok} 
            target="_blank" 
            rel="noopener noreferrer"
          >
            Tik Tok
          </a>

          <a 
            href={SOCIAL_LINKS.whatsapp} 
            target="_blank" 
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;