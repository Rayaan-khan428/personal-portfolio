'use client';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-black border-b-4 border-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Name */}
          <div className="flex-shrink-0">
            <a href="#home" className="text-2xl font-extrabold uppercase tracking-tight text-white">
              Rayaan Khan
            </a>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:space-x-2">
            <a href="#about" className="nav-link text-sm font-bold uppercase border-2 border-black bg-white neo-shadow-sm neo-interactive-sm rounded-lg px-4 py-2">
              About
            </a>
            <a href="#experience" className="nav-link text-sm font-bold uppercase border-2 border-black bg-white neo-shadow-sm neo-interactive-sm rounded-lg px-4 py-2">
              Experience
            </a>
            <a href="#projects" className="nav-link text-sm font-bold uppercase border-2 border-black bg-white neo-shadow-sm neo-interactive-sm rounded-lg px-4 py-2">
              Projects
            </a>
            <a href="#photography" className="nav-link text-sm font-bold uppercase border-2 border-black bg-white neo-shadow-sm neo-interactive-sm rounded-lg px-4 py-2">
              Photography
            </a>
            <a href="#contact" className="nav-link text-sm font-bold uppercase border-2 border-black bg-white neo-shadow-sm neo-interactive-sm rounded-lg px-4 py-2">
              Contact
            </a>
          </nav>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <a href="#contact" className="nav-link text-sm font-bold uppercase border-2 border-black bg-white neo-shadow-sm neo-interactive-sm rounded-lg px-4 py-2">
              Hire Me
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
