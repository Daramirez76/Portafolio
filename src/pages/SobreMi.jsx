import AppLayout from "../components/AppLayout.jsx";
import SectionCard from "../components/SectionCard.jsx";
import SidePanel from "../components/SidePanel.jsx";

export default function SobreMi() {
  const intereses = [
    {desc: "desarrollo de videojuegos en Godot" },
    {desc: " IA aplicada a educación" },
    {desc: "lectura de ciencia ficción" }
  ];

  return (
    <AppLayout
      title="Sobre mi"
      sideTitle="Intereses"
      sideContent={<SidePanel items={intereses} />}
    >
      <SectionCard title="Descripción propia personal">
        Historia breve, enfoque, y cómo trabajas (ownership, métricas, calidad).
      </SectionCard>

      <SectionCard title="Métodos de aprendizaje y certificaciones">
        
      </SectionCard>
    </AppLayout>
  );
}
