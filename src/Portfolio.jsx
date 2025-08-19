import React from "react";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Mail, Phone, Linkedin } from "lucide-react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans dark:bg-gray-900 dark:text-gray-200">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 px-6 shadow-md dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left: Name + Title + Social */}
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-md">
              Deepika Singh
            </h1>
            <p className="text-lg md:text-2xl text-blue-100 mt-2">
              MERN Stack Developer
            </p>

            {/* Social Links */}
            <div className="flex justify-center md:justify-start gap-4 mt-6">
              <a
                href="mailto:deepika.singh1012@gmail.com"
                className="flex items-center gap-2 bg-white text-blue-600 px-4 py-2 rounded-lg shadow hover:scale-105 hover:bg-blue-50 transition dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
              >
                <Mail size={18} /> Email
              </a>
              <a
                href="tel:+919970883499"
                className="flex items-center gap-2 bg-white text-blue-600 px-4 py-2 rounded-lg shadow hover:scale-105 hover:bg-blue-50 transition dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
              >
                <Phone size={18} /> Call
              </a>
              <a
                href="https://linkedin.com/in/deepikasingh10"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-white text-blue-600 px-4 py-2 rounded-lg shadow hover:scale-105 hover:bg-blue-50 transition dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
              >
                <Linkedin size={18} /> LinkedIn
              </a>
            </div>
          </div>

          {/* Right: Profile Image */}
          <img
            src="/Deepika_Singh.jpg"
            alt="Deepika Singh"
            className="w-28 h-28 md:w-36 md:h-36 rounded-full border-4 border-white shadow-xl object-cover hover:scale-105 transition dark:border-gray-700"
          />
        </div>
      </section>

      {/* Professional Summary */}
      <section id="about" className="max-w-5xl mx-auto my-16 px-4">
        <Card className="hover:shadow-lg transition dark:bg-gray-800 dark:border-gray-700">
          <CardContent className="p-8">
            <h2 className="text-3xl font-semibold mb-6 text-blue-600 dark:text-blue-400 border-l-4 border-blue-600 dark:border-blue-400 pl-3">
              Professional Summary
            </h2>
            <ul className="list-disc pl-6 space-y-3 text-gray-700 leading-relaxed dark:text-gray-300">
              <li>
                MERN Stack developer with 2+ years of experience designing and
                maintaining responsive web apps.
              </li>
              <li>Skilled in React.js, Router, Redux & Context API.</li>
              <li>Background in QA with 1.3 years as a Software Test Engineer.</li>
              <li>Strong in API integration, responsive design, and reusable UI.</li>
              <li>Passionate about clean code & continuous learning.</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-5xl mx-auto my-16 px-4">
        <h2 className="text-3xl font-semibold mb-6 text-blue-600 dark:text-blue-400">
          Technical Skills
        </h2>
        <div className="flex flex-wrap gap-3">
          {[
            "React.js",
            "Redux",
            "JavaScript (ES6+)",
            "HTML5",
            "CSS3",
            "Bootstrap 5",
            "Node.js",
            "REST APIs",
            "MySQL",
            "GitHub",
            "VS Code",
            "Postman",
          ].map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-medium hover:bg-blue-600 hover:text-white transition shadow-sm dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-blue-500"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="max-w-5xl mx-auto my-16 px-4">
        <h2 className="text-3xl font-semibold mb-6 text-blue-600 dark:text-blue-400">
          Professional Experience
        </h2>
        <div className="space-y-6">
          <Card className="hover:shadow-lg transition dark:bg-gray-800 dark:border-gray-700">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold">Software Developer – Arnav Technosys</h3>
              <p className="text-gray-500 dark:text-gray-400">Pune, India | Apr 2023 – Present</p>
              <ul className="list-disc list-inside mt-2 space-y-1 text-gray-700 dark:text-gray-300">
                <li>Developed responsive UI with React.js, Bootstrap, CSS3.</li>
                <li>Integrated REST APIs using Axios & Fetch.</li>
                <li>Collaborated across teams to meet deadlines & goals.</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition dark:bg-gray-800 dark:border-gray-700">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold">Software Test Engineer – Blend IT Solutions</h3>
              <p className="text-gray-500 dark:text-gray-400">Pune, India | Apr 2015 – Jul 2016</p>
              <ul className="list-disc list-inside mt-2 space-y-1 text-gray-700 dark:text-gray-300">
                <li>Performed functional, regression, & integration testing.</li>
                <li>Logged & tracked 150+ bugs with dev team.</li>
                <li>Prepared test cases & ensured quality releases.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-5xl mx-auto my-16 px-4">
        <h2 className="text-3xl font-semibold mb-6 text-blue-600 dark:text-blue-400">
          Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: "ATai Chatbot & Ticket Bot",
              role: "Frontend Developer",
              team: "7",
              duration: "Ongoing",
              desc: "AI chatbot & dashboard in React.js with ticket system, role-based dashboards, reminders, and real-time sync.",
            },
            {
              title: "Multi-Vendor E-Commerce Web App",
              role: "Frontend Developer",
              team: "11",
              duration: "11 months",
              desc: "Built e-commerce app with reusable UI, API integration, and real-time operations.",
            },
          ].map((project) => (
            <Card
              key={project.title}
              className="hover:shadow-xl hover:-translate-y-1 transition dark:bg-gray-800 dark:border-gray-700"
            >
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  <strong>Role:</strong> {project.role} | <strong>Team:</strong>{" "}
                  {project.team} | <strong>Duration:</strong> {project.duration}
                </p>
                <p className="text-gray-700 dark:text-gray-300">{project.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Education */}
      <section id="education" className="max-w-5xl mx-auto my-16 px-4">
        <h2 className="text-3xl font-semibold mb-6 text-blue-600 dark:text-blue-400">
          Education & Certifications
        </h2>
        <Card className="hover:shadow-lg transition dark:bg-gray-800 dark:border-gray-700">
          <CardContent className="p-6 space-y-3">
            <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300">
              <li>M.Sc (Computer Science) – 2012 – 66%</li>
              <li>B.Sc (Computer Science) – 2010 – 63%</li>
              <li>12th (CBSE) – 2007 – 67%</li>
              <li>10th (CBSE) – 2004 – 63%</li>
            </ul>
            <h3 className="text-xl font-semibold mt-4">Certifications</h3>
            <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300">
              <li>Diploma in Software Testing – Grade A+</li>
              <li>Certification in C# Programming</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="text-center py-16 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-800 dark:to-gray-900"
      >
        <h2 className="text-3xl font-semibold mb-4 text-blue-700 dark:text-blue-400">
          Let’s Work Together
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Interested in collaborating or hiring me? Let’s connect.
        </p>
        <Button className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:scale-105 transition dark:bg-blue-500">
          Contact Me
        </Button>
      </section>
    </div>
  );
}
