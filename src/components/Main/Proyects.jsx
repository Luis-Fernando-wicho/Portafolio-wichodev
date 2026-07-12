import "./Proyects.css";

const projectsData = [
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
    image: "../../web_project_around_react.png",
    type: "Frontend",
    tech: ["JavaScript", "HTML", "CSS"],
    description:
      "Proyecto de desarrollo web enfocado en la interacción del DOM y diseño responsivo.",
    repoUrl: "https://github.com/Luis-Fernando-wicho/web_project_around_react",
    liveUrl: "https://github.com/Luis-Fernando-wicho/web_project_around_react",
  },
];

function Proyects() {
  return (
    <div className="projects-grid">
      {projectsData.map((project) => (
        <div className="project-card" key={project.id}>
          <a
            href={project.liveUrl !== "#" ? project.liveUrl : project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="image-container"
          >
            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />
            <div className="project-overlay">
              <p>{project.description}</p>
            </div>
          </a>

          {/* Información debajo de la imagen */}
          <div className="project-info">
            <h3>{project.title}</h3>
            <span className={`project-type ${project.type.toLowerCase()}`}>
              {project.type}
            </span>

            <div className="project-tech">
              {project.tech.map((tech, index) => (
                <span key={index} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>

            <div className="project-links">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-repo"
              >
                Ver Código (GitHub)
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Proyects;
