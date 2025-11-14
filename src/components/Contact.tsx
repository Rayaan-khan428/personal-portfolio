import ScrollAnimation from './ScrollAnimation';

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 text-center">
      <ScrollAnimation>
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
          Get In Touch
        </h2>
      </ScrollAnimation>
      <ScrollAnimation>
        <p className="text-xl md:text-2xl font-medium my-8 max-w-2xl mx-auto">
          I&apos;m actively seeking new opportunities and creative challenges. Let&apos;s build something amazing together.
        </p>
      </ScrollAnimation>
      <ScrollAnimation>
        <a 
          href="mailto:rayaan.k.ca@gmail.com"
          className="neo-interactive neo-shadow inline-block bg-black text-white border-4 border-black rounded-lg px-10 py-5 font-extrabold uppercase text-2xl transition-all hover:bg-gray-800"
        >
          Email Me
        </a>
      </ScrollAnimation>
    </section>
  );
}
