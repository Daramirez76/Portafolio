import AppLayout from "../components/AppLayout.jsx";
import SectionCard from "../components/SectionCard.jsx";
import SidePanel from "../components/SidePanel.jsx";

export default function Proyectos() {
  const recientes = [
    { title: "Proyecto A", desc: "Dashboard + API" },
    { title: "Proyecto B", desc: "Automatización + reportes" },
    { title: "Proyecto C", desc: "Deploy con Docker" },
  ];

  return (
    <AppLayout
      title="Proyectos"
      sideTitle="Proyectos recientes"
      sideContent={<SidePanel items={recientes} footer="(placeholder)" />}
    >
      <SectionCard title="Descripción general de los proyectos">
        Resumen por líneas de servicio: productos, integraciones, analytics, etc.
      </SectionCard>

      <SectionCard title="Grilla de proyectos">
        Aquí luego montamos cards en grid (con filtros por tags si quieres).
      </SectionCard>
    </AppLayout>
  );
}
