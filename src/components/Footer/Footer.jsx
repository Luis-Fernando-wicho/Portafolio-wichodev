import { useState } from "react";
import "./Footer.css";
import linkedinlogo from "../../../public/brand-linkedin.svg";
import maillogo from "../../../public/mail.svg";
import celnumberlogo from "../../../public/file-phone.svg";
import facebooklogo from "../../../public/brand-facebook.svg";
import IGlogo from "../../../public/brand-instagram.svg";
import whatsapplogo from "../../../public/brand-whatsapp.svg";
import wichologo from "../../../public/WICHODEV.svg";

function Footer() {
  const [copiado, setCopiado] = useState(false);
  const numeroTelefono = "7121803294";

  const handleCopiarNumero = (e) => {
    e.preventDefault();
    navigator.clipboard
      .writeText(numeroTelefono)
      .then(() => {
        setCopiado(true);

        setTimeout(() => setCopiado(false), 2000);
      })
      .catch((err) => {
        console.error("Error al copiar el número: ", err);
      });
  };

  return (
    <>
      <footer id="contact" className="footer">
        <img src={wichologo} alt="Wicho Dev" className="footer__logo" />
        <div className="footer__links">
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/luis-fernandomswx/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={linkedinlogo}
              alt="LinkedIn"
              className="footer__link"
              title="LinkedIn"
            />
          </a>

          {/* Correo Electrónico */}
          <a href="mailto:luisfernandomsmg@gmail.com">
            <img
              src={maillogo}
              alt="Correo"
              className="footer__link"
              title="Enviar correo"
            />
          </a>

          {/* Copiar Número de Teléfono */}
          <button
            onClick={handleCopiarNumero}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              cursor: "pointer",
            }}
            title={copiado ? "¡Copiado!" : "Copiar número"}
          >
            <img src={celnumberlogo} alt="Teléfono" className="footer__link" />
          </button>

          {/* Facebook */}
          <a
            href="https://www.facebook.com/wichofms/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={facebooklogo}
              alt="Facebook"
              className="footer__link"
              title="Facebook"
            />
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/wicho_wx/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={IGlogo}
              alt="Instagram"
              className="footer__link"
              title="Instagram"
            />
          </a>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/52${7121803294}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={whatsapplogo}
              alt="WhatsApp"
              className="footer__link"
              title="WhatsApp"
            />
          </a>
        </div>
      </footer>
    </>
  );
}

export default Footer;
