import ScrollAnimation from './ScrollAnimation';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-1">
          <ScrollAnimation>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
              About Me
            </h2>
          </ScrollAnimation>
        </div>
        <div className="md:col-span-2 space-y-6">
          <ScrollAnimation>
            <p className="text-xl md:text-2xl font-medium leading-relaxed">
              I&apos;m a Computer Science student at Wilfrid Laurier University (graduating 2026) with a proven track record of delivering high-impact solutions as a software engineering intern at companies like Scotia Wealth Management, Hitachi Rail, and Dyne.
            </p>
          </ScrollAnimation>
          <ScrollAnimation>
            <p className="text-xl md:text-2xl font-medium leading-relaxed">
              My passion lies in full-stack development, automation, and optimizing systems. I&apos;ve built apps that saved companies thousands of hours and are used by thousands of students. I&apos;m fluent in a wide array of technologies, from Python and Java to React and GCP.
            </p>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
