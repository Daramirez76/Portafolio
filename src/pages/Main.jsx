import AppLayout from "../components/AppLayout.jsx";
import SectionCard from "../components/SectionCard.jsx";
import SidePanel from "../components/SidePanel.jsx";

export default function Main() {
  const side = [
    { title: "Lenguajes", desc: "Python, JavaScript, PHP" },
    { title: "Bases de datos", desc: "MySQL, SQLite" },
    { title: "Herramientas", desc: "Git, Linux, VSCode" },
    { title: "Metodologías", desc: "Scrum" },
    { title: "Stack", desc: "Frontend + API + Backend + DB" },
  ];

  return (
    <AppLayout
      title="Main"
      sideTitle="Herramientas dominadas"
      sideContent={<SidePanel items={side} />}
    >
      <SectionCard title="Presentación propia profesional">
        Desarrollador de software en formación, con dominio práctico de HTML, CSS, PHP, JavaScript y Python, así
como fundamentos sólidos en programación estructurada, programación orientada a objetos (POO) y patrones de
diseño, especialmente el modelo MVC. Me encuentro en búsqueda de una oportunidad que me permita aplicar y
potenciar mis capacidades técnicas, contribuyendo activamente a la calidad, optimización y evolución del software
dentro de una organización comprometida con las mejores prácticas de desarrollo.
      </SectionCard>

      <SectionCard title="Proyectos destacados">
        En desarrollo.
      </SectionCard>
    </AppLayout>
  );
}
