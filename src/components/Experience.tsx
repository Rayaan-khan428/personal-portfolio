import ScrollAnimation from './ScrollAnimation';

const experiences = [
  {
    company: 'Scotia Bank Global Wealth Management',
    period: '2025',
    role: 'Full Stack Engineer',
    skills: ['Full Stack', 'React', 'Java', 'Spring Boot', 'GCP'],
    achievements: [
      'Incoming full-time position.',
    ],
  },
  {
    company: 'Scotia Wealth Management',
    period: '2024-2025',
    role: 'Software Engineering Intern',
    skills: ['GCP', 'Java', 'Spring Boot'],
    achievements: [
      'Automated onboarding, reducing process by 14 days.',
      'Built a Java testing app, cutting regression testing from 7 hours to 30 mins (95% reduction).',
      'Resolved Checkmarx security vulnerabilities and supported GCP migration.',
    ],
  },
  {
    company: 'Hitachi Rail',
    period: 'Jan-Apr 2024',
    role: 'Software Engineering Intern',
    skills: ['React', 'Django', 'Python'],
    achievements: [
      'Engineered a React app to digitize train monitoring, reducing testing from 7 to 2 days.',
      'Developed APIs for on-board computer units (OBCUs).',
      'Led dashboard development on Azure for international remote monitoring.',
    ],
  },
  {
    company: 'Dyne App',
    period: 'May-Aug 2023',
    role: 'Software Engineering Intern',
    skills: ['Python', 'Selenium', 'PostgreSQL'],
    achievements: [
      'Implemented Poisson Disk Sampling to overcome API limits.',
      'Scraped data from 3,000+ real estate listings using Selenium.',
      'Reduced scraping time by 40% via multi-threading and Google Places API.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <ScrollAnimation>
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-12">
          Experience
        </h2>
      </ScrollAnimation>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {experiences.map((exp, index) => (
          <ScrollAnimation key={index}>
            <div className="neo-interactive neo-shadow bg-white border-4 border-black rounded-lg p-6 h-full flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-extrabold">{exp.company}</h3>
                <span className="text-sm font-bold bg-black text-white border-2 border-black rounded-full px-3 py-1">
                  {exp.period}
                </span>
              </div>
              <h4 className="text-xl font-bold mb-4">{exp.role}</h4>
              <div className="flex flex-wrap gap-2 mb-4">
                {exp.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
              <ul className="list-disc list-inside space-y-2 font-medium flex-grow">
                {exp.achievements.map((achievement, idx) => (
                  <li key={idx}>{achievement}</li>
                ))}
              </ul>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </section>
  );
}
