const skills = [
  'Python',
  'Java',
  'C',
  'Go',
  'Rust',
  'TypeScript',
  'JavaScript',
  'Django',
  'ExpressJS',
  'React',
  'NodeJS',
  'SQL',
  'MongoDB',
  'Git',
  'Spring Boot',
  'AWS',
  'PostgreSQL',
  'Googling',
  'Hiking',
  'Camping',
  'Motoracing',
  'Photography',
  'Travel',
  'Reading',
  'Cooking',
  'Fitness',
];

const skillColors = [
  'text-black',
  'text-black',
  'text-black',
  'text-gray-500',
  'text-black',
  'text-black',
  'text-black',
  'text-black',
  'text-black',
  'text-gray-500',
  'text-black',
  'text-black',
  'text-black',
  'text-black',
  'text-black',
  'text-gray-500',
  'text-black',
  'text-black',
  'text-black',
  'text-gray-500',
  'text-black',
  'text-black',
  'text-gray-500',
  'text-black',
  'text-black',
  'text-black',
];

export default function SkillsMarquee() {
  return (
    <section className="w-full py-10 bg-white border-y-4 border-black overflow-hidden">
      <div className="marquee-inner">
        {/* List 1 */}
        {skills.map((skill, index) => (
          <span key={`skill-1-${index}`} className={`marquee-item ${skillColors[index]}`}>
            {skill}
          </span>
        ))}
        {/* List 2 (for seamless loop) */}
        {skills.map((skill, index) => (
          <span key={`skill-2-${index}`} className={`marquee-item ${skillColors[index]}`}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
