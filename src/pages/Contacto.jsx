import AppLayout from "../components/AppLayout.jsx";
import SectionCard from "../components/SectionCard.jsx";
import SidePanel from "../components/SidePanel.jsx";
import ContactForm from "../components/ContactForm.jsx";

export default function Contacto() {
  const estado = [
    { title: "Disponibilidad", desc: "Abierto a proyectos / consultoría" },
    { title: "Horario", desc: "Lun–Vie (COT)" },
  ];

  return (
    <AppLayout
      title="Contacto"
      sideTitle="Estado de disponibilidad"
      sideContent={<SidePanel items={estado} />}
    >
      <SectionCard title="Descripción general canales de contacto">
        Aquí puedes encontrar el formulario para contactarme por temas de desarrollo, proyectos o colaboración técnica.
      </SectionCard>

      <SectionCard title="Formulario de contacto">
        <ContactForm />
      </SectionCard>
    </AppLayout>
  );
}
