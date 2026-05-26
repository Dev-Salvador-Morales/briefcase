export default function Education() {
  return (
    <div className="space-y-8">
      <h1 className="minimal-heading">Educación</h1>
      
      <div className="minimal-card relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-zinc-800 dark:bg-zinc-200"></div>
        <h3 className="text-2xl font-bold mb-1">Ingeniería en Sistemas Computacionales</h3>
        <p className="minimal-text text-sm mb-4">Titulado</p>
        
        <p className="minimal-text mb-6">
          Formación en desarrollo de software, arquitectura de microservicios, diseño web y gestión de bases de datos.
        </p>

        <h4 className="font-semibold mb-3">Stack Tecnológico:</h4>
        <div className="flex flex-wrap gap-2">
          {['Java', 'Spring Boot', 'JavaScript', 'React', 'TypeScript', 'HTML/CSS', 'Microservicios'].map((tech) => (
            <span key={tech} className="minimal-tag">{tech}</span>
          ))}
        </div>
      </div>
      
      <div className="image-placeholder w-full h-48">
        <span>📸 Espacio para certificados</span>
      </div>
    </div>
  );
}