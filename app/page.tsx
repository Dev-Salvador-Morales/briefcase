export default function About() {
  return (
    <div className="flex flex-col gap-12 animate-fade-in">
      <div className="flex flex-col md:flex-row gap-12 items-start">
        <div className="flex-1">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2 text-center md:text-left">Nombre: Salvador Morales Alarcon.</h1>
            <h2 className="text-xl minimal-text font-medium text-center md:text-left">Título Profesional: Ingeniero de Software & Docente</h2>
          </div>

          <p className="minimal-text text-lg text-justify">
            "Tengo 25 años y soy Ingeniero en Sistemas Computacionales, impulsado por una profunda pasión por la tecnología, el desarrollo de sistemas robustos 
            y la enseñanza. Mi enfoque profesional combina la rigurosidad técnica para optimizar procesos con la claridad pedagógica necesaria para transmitir 
            conocimientos complejos de forma accesible. Creo firmemente en el aprendizaje práctico y continuo. Cuando no estoy diseñando arquitecturas de software 
            o impartiendo clases en el aula, dedico mi tiempo libre a explorar la ingeniería desde otra perspectiva: la mecánica automotriz, el car audio de alta 
            fidelidad y el gaming estratégico.
          </p>
        </div>

        <div className="w-full md:w-96 flex-shrink-0 self-start">
          <div className="image-placeholder w-full shadow-lg rounded-3xl flex flex-col items-center justify-center p-6 md:min-h-[420px]">
            <span className="text-4xl mb-4">📸</span>
            <span className="text-sm px-4 text-center">Espacio para fotografía</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        <div className="minimal-card w-full">
          <h3 className="text-xl font-bold mb-4">Skills</h3>
          <ul className="space-y-3 minimal-text">
            <li>⚙️ <strong>Frontend:</strong> React,Next,Typescript,Tailwind CSS</li>
            <li>🔊 <strong>Sistemas:Administración y personalización de entornos Linux (Ubuntu) mediante terminal.</strong> Rels B.</li>
            <li>🎮 <strong>Backend:Spring Boot (Microservicios)</strong> Age of Empires y Call of Duty.</li>
            <li>🐕 <strong>Vida Diaria:</strong>Me gusta salir de paseso.</li>
          </ul>
        </div>

        <div className="minimal-card w-full">
          <h3 className="text-xl font-bold mb-4">Intereses</h3>
          <ul className="space-y-3 minimal-text">
            <li>⚙️ <strong>Mecánica:</strong> Me apasiona los Automoviles.</li>
            <li>🔊 <strong>Artista Favorito:</strong> Rels B.</li>
            <li>🎮 <strong>Gaming:</strong> Age of Empires y Call of Duty.</li>
            <li>🐕 <strong>Vida Diaria:</strong>Me gusta salir de paseso.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}