import { useState } from "react";
import "./Main.css";
import Proyects from "./Proyects";
import Experience from "./Experience";

function Main() {
  // Estado para controlar qué pestaña está activa
  const [activeTab, setActiveTab] = useState("proyects");

  return (
    <main className="main">
      <section id="me" className="section-me">
        <img
          src="https://scontent.flov1-1.fna.fbcdn.net/v/t39.30808-1/599777012_4538196566414997_6442604349825221752_n.jpg?stp=dst-jpg_tt6&cstp=mx960x966&ctp=s200x200&_nc_cat=103&ccb=1-7&_nc_sid=e99d92&_nc_ohc=9ntbyUbaLH8Q7kNvwGBghpK&_nc_oc=AdpB4EcfPa2sbNL3zSAa3o8ZMilOetOI8bQkqJXG8KrLfchTDuksr0yXydiyGKjuL2I5OqPxosbOnugPvslHA4Tp&_nc_zt=24&_nc_ht=scontent.flov1-1.fna&_nc_gid=_tqcosZ4Pt7etSK-v7Uwcw&_nc_ss=7b2a8&oh=00_AQBxZP3MdaSlQUyWN0tmzsTveC2vb-T3d1tiEnlGCLAd9g&oe=6A5608EF"
          alt="Luis Fernando"
          className="me-photo"
        />
        <div className="me-info">
          <h1>Luis Fernando</h1>
          <h2>Full Stack Web Developer & Ingeniero Mecatrónico</h2>

          {/* <p>
            Desarrollador web enfocado en crear soluciones eficientes. Me
            apasiona la tecnología y la creación de aplicaciones funcionales de
            principio a fin.
          </p> */}
        </div>
      </section>

      {/* Botones de navegación */}
      <div className="tab-buttons" id="projects">
        <h2
          className={activeTab === "proyects" ? "btn-tab active" : "btn-tab"}
          onClick={() => setActiveTab("proyects")}
        >
          Proyectos
        </h2>
        <h2
          className={activeTab === "experience" ? "btn-tab active" : "btn-tab"}
          onClick={() => setActiveTab("experience")}
        >
          Experiencia
        </h2>
      </div>

      {/* Renderizado condicional del componente */}
      <section className="tab-content">
        {activeTab === "proyects" ? <Proyects /> : <Experience />}
      </section>
    </main>
  );
}

export default Main;
