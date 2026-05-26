export default function Experience() {
  return (
    <div className="space-y-8">
      <h1 className="minimal-heading">Experiencia</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="minimal-card flex flex-col">
          <h3 className="text-xl font-bold mb-1">Docente de Tecnología</h3>
          <p className="minimal-text text-sm mb-4">Preparatoria y Universidad</p>
          <ul className="minimal-text space-y-2 list-disc list-inside flex-grow">
            <li>Análisis y Modelación de Sistemas de Software.</li>
            <li>Desarrollo de herramientas administrativas con Sheets/Excel.</li>
            <li>Diseño de evaluaciones diagnósticas.</li>
          </ul>
        </div>

        <div className="minimal-card flex flex-col">
          <h3 className="text-xl font-bold mb-1">Arquitectura Back-End</h3>
          <p className="minimal-text text-sm mb-4">SEGUROS/VIDA-BIEN S.A. de C.V.</p>
          <ul className="minimal-text space-y-2 list-disc list-inside flex-grow">
            <li>Diseño de arquitectura de microservicios.</li>
            <li>Desarrollo con Java y Spring Boot.</li>
          </ul>
          <div className="image-placeholder w-full h-24 mt-4 text-xs">🖼️ Diagrama</div>
        </div>

        <div className="minimal-card flex flex-col md:col-span-2">
          <h3 className="text-xl font-bold mb-1">Desarrollo de IA Corporativa</h3>
          <p className="minimal-text text-sm mb-4">Grupo Walmart</p>
          <ul className="minimal-text space-y-2 list-disc list-inside">
            <li>Conceptualización de la IA "Socio".</li>
            <li>Diseño de identidad y propuestas tecnológicas adaptadas.</li>
          </ul>
          <div className="image-placeholder w-full h-32 mt-4 text-xs">🖼️ Render de la IA</div>
        </div>
      </div>
    </div>
  );
}