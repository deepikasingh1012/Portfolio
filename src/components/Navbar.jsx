import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="bg-white/80 dark:bg-gray-900/80 shadow-md fixed top-0 left-0 w-full z-50 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
          Deepika
        </h1>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <nav className="hidden md:flex gap-8 text-gray-700 dark:text-gray-300 font-medium">
            <a href="#about" className="hover:text-blue-600 dark:hover:text-blue-400">About</a>
            <a href="#skills" className="hover:text-blue-600 dark:hover:text-blue-400">Skills</a>
            <a href="#projects" className="hover:text-blue-600 dark:hover:text-blue-400">Projects</a>
            <a href="#experience" className="hover:text-blue-600 dark:hover:text-blue-400">Experience</a>
            <a href="#contact" className="hover:text-blue-600 dark:hover:text-blue-400">Contact</a>
          </nav>

          {/* Dark Mode Button */}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
