import ScrollAnimation from './ScrollAnimation';

const projects = [
  {
    name: 'WLU Maps',
    skills: ['React', 'Firebase', 'Tailwind'],
    description: 'Campus study spot finder with live availability, adopted by 3,000+ students. Saves students an average of 40 minutes.',
    siteUrl: 'https://www.wlumaps.com',
  },
  {
    name: 'Leetr',
    skills: ['React', 'TypeScript', 'Prisma', 'PostgreSQL'],
    description: 'Technical interview prep app for 300+ users. Includes a Chrome extension, Anki-inspired SMS reminders, and a social leaderboard.',
    siteUrl: 'https://www.leetr.io',
  },
  {
    name: 'WeatherSat',
    skills: ['FastAPI', 'Swift', 'Redis', 'Docker'],
    description: 'iOS app with offline decoding and satellite messaging. FastAPI microservice integrates GPT-4, reducing payload by 70%.',
    githubUrl: 'https://github.com/Rayaan-khan428',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <ScrollAnimation>
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-12">
          Projects
        </h2>
      </ScrollAnimation>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ScrollAnimation key={index}>
            <div className="neo-interactive neo-shadow bg-white border-4 border-black rounded-lg p-6 flex flex-col">
              <h3 className="text-2xl font-extrabold mb-2">{project.name}</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
              <p className="font-medium mb-4 flex-grow">
                {project.description}
              </p>
              <a 
                href={project.siteUrl || project.githubUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="neo-interactive-sm neo-shadow-sm self-start bg-black text-white border-2 border-black rounded-lg px-4 py-2 font-bold uppercase text-sm hover:bg-gray-800"
              >
                {project.siteUrl ? 'View Site' : 'View Code'}
              </a>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </section>
  );
}
