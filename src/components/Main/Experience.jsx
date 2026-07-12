import "./Experence.css";

const experenceData = [
  {
    id: 1,
    title: "WiX-O3D Frontend",
    image: "../../../public/wixopage.png",
    type: "Frontend",
    tech: ["React", "JavaScript", "CSS", "HTML"],
    description:
      "Interfaz de usuario para el sistema de gestión automatizado de pedidos de impresión 3D estilo Kanban.",
    repoUrl: "https://github.com/Luis-Fernando-wicho/WiX-O3D-frontend",
    liveUrl: "https://luis-fernando-wicho.github.io/WiX-O3D-frontend/",
  },
  {
    id: 2,
    title: "WiX-O3D Backend",
    image: "../../../public/wixobackend.png",
    type: "Backend",
    tech: ["Node.js", "Express", "MongoDB"],
    description:
      "API y servidor para el manejo de base de datos, estados de fabricación y logística de pedidos.",
    repoUrl: "https://github.com/Luis-Fernando-wicho/WiX-O3D-backend",
    liveUrl: "#",
  },
  {
    id: 3,
    title: "SIP Page",
    image: "../../../sipage.png",
    type: "Frontend",
    tech: ["React", "JavaScript", "CSS", "HTML"],
    description:
      "Landing page corporativa para SIP, enfocada en mantenimiento eléctrico e instalación de cámaras de seguridad.",
    repoUrl: "https://github.com/Luis-Fernando-wicho/SIP-page",
    liveUrl: "https://luis-fernando-wicho.github.io/SIP-page/",
  },
  {
    id: 4,
    title: "Web Project api full",
    image: "../../../apifull.png",
    type: "fullstack",
    tech: ["React", "JavaScript", "CSS", "HTML"],
    description:
      "Proyecto de desarrollo web enfocado en utilizar fronend y backend en un solo proyecto",
    repoUrl: "https://github.com/Luis-Fernando-wicho/web_project_api_full",
    liveUrl: "https://github.com/Luis-Fernando-wicho/web_project_api_full",
  },
  {
    id: 5,
    title: "web_project_around_react",
    company: "../../web_project_around_react.png",
    date: "Frontend",
    tech: ["JavaScript", "HTML", "CSS"],
    description:
      "Proyecto de desarrollo web enfocado en la interacción del DOM y diseño responsivo.",
    repoUrl: "https://github.com/Luis-Fernando-wicho/web_project_around_react",
    liveUrl: "https://github.com/Luis-Fernando-wicho/web_project_around_react",
  },
];

function Experience() {
  return (
    <div className="experience-container">
      <div className="tech-skills">
        <h3>Tecnologías y Herramientas</h3>
        <div className="tech-icons-container">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"
            alt="JavaScript"
            title="JavaScript"
          />
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
            alt="React"
            title="React"
          />
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg"
            alt="Node.js"
            title="Node.js"
          />
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg"
            alt="Express"
            title="Express"
          />
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg"
            alt="MongoDB"
            title="MongoDB"
          />
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vite/vite-original.svg"
            alt="Vite"
            title="Vite"
          />
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg"
            alt="CSS3"
            title="CSS3"
          />
        </div>
      </div>

      <div className="jobs-list">
        <h3>Experiencia Profesional</h3>

        <div className="job-item">
          <h4>Desarrollo Full Stack</h4>
          <p className="job-company">WiX-O | Empresa Impresión 3D</p>
          <p className="job-date">2023 - Presente</p>
          <ul>
            <li>
              Desarrollo de un sistema interno automatizado estilo Kanban para
              la gestión de pedidos y logística.
            </li>
            <li>
              Diseño, cotización y fabricación de productos mediante manufactura
              aditiva.
            </li>
          </ul>
        </div>

        <div className="job-item">
          <h4>Desarrollador Web Freelance</h4>
          <p className="job-company">SIP Mantenimiento Eléctrico</p>
          <p className="job-date">Mayo 2026</p>
          <ul>
            <li>
              Desarrollo de landing page responsiva para servicios corporativos
              y de seguridad.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Experience;
