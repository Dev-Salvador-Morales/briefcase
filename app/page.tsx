export default function About() {
  return (
    <div className="flex flex-col md:flex-row gap-12 items-center animate-fade-in">
      <div className="flex-1 space-y-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-2 text-center">Salvador Morales Alarcon.</h1>
          <h2 className="text-xl minimal-text font-medium">Ingeniero de Software & Docente</h2>
        </div>
        
        <p className="minimal-text text-lg">
          Tengo 25 años y soy un apasionado por la tecnología, el desarrollo de sistemas escalables y la enseñanza. 
          Me enfoco en optimizar procesos y compartir conocimiento.
        </p>

        <div className="minimal-card mt-8">
          <h3 className="text-xl font-bold mb-4">Intereses</h3>
          <ul className="space-y-3 minimal-text">
            <li>⚙️ <strong>Mecánica:</strong> Mantenimiento de mi Ford Focus 2000 (americano).</li>
            <li>🔊 <strong>Car Audio:</strong> Diseño y reparación de cajones para subwoofers.</li>
            <li>🎮 <strong>Gaming:</strong> Age of Empires y Call of Duty en mi ROG Ally X.</li>
            <li>🐕 <strong>Vida Diaria:</strong> Tiempo con mis perros y cuidado de búlgaros.</li>
          </ul>
        </div>
      </div>

      <div className="flex-1 w-full max-w-sm">
        <div className="image-placeholder aspect-[4/5] shadow-lg">
          <span className="text-4xl mb-4">📸</span>
          <span className="text-sm px-4 text-center">Espacio para fotografía</span>
        </div>
      </div>
    </div>
  );
}