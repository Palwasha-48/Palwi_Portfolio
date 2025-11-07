import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Zuhraa App",
    description: "A multilingual Next.js app featuring English and Urdu content with a clean UI.",
    image: "/projects/zuhraa.png",
    tags: ["Next.js", "TailwindCSS"],
    demoUrl: "https://zuhraa.vercel.app/",
    githubUrl: "https://github.com/Palwasha-48/Zuhraa",
  },
  {
    id: 2,
    title: "Miaslap",
    description: "A simple and elegant static website built with HTML and custom styling.",
    image: "/projects/miaslap.png",
    tags: ["HTML", "CSS"],
    demoUrl: "https://miaslap.infinityfreeapp.com/",
    githubUrl: "https://github.com/Palwasha-48/Writingjourneystarthere",
  },
  {
    id: 3,
    title: "Bio Card",
    description: "An interactive bio card website showcasing user info with TailwindCSS.",
    image: "/projects/biocard.png",
    tags: ["HTML", "TailwindCSS"],
    demoUrl: "https://bio-card-kohl.vercel.app/",
    githubUrl: "https://github.com/Palwasha-48/Bio-Card",
  },
  {
    id: 4,
    title: "Unit Converter",
    description: "A Python Streamlit app to convert values between multiple measurement units.",
    image: "/projects/unitconverter.png",
    tags: ["Python", "Streamlit"],
    demoUrl: "https://unitconverter-2nfcrbwunvseynwv2z2hew.streamlit.app/",
    githubUrl: "https://github.com/Palwasha-48/unit_converter",
  },
  {
    id: 5,
    title: "Student Report Card Generator",
    description: "Streamlit app that generates digital report cards based on student data.",
    image: "/projects/reportcard.png",
    tags: ["Python", "Streamlit"],
    demoUrl: "https://student-report-card-generator-nyp7myojs7dcdmdrwixbgg.streamlit.app/",
    githubUrl: "https://github.com/Palwasha-48/student-report-card-generator",
  },
  {
    id: 6,
    title: "Quote Generator",
    description: "Generates random inspirational quotes using Streamlit.",
    image: "/projects/quoteapp.png",
    tags: ["Python", "Streamlit"],
    demoUrl: "https://quote-generator-phgawdjsjubhkobtymtx7k.streamlit.app/",
    githubUrl: "https://github.com/Palwasha-48/quote-generator",
  },
  {
    id: 7,
    title: "Data Encryption System",
    description: "Encrypts and decrypts data using Streamlit and Python security modules.",
    image: "/projects/encryption.png",
    tags: ["Python", "Streamlit"],
    demoUrl: "https://data-encryption-system-6sjrxstdpbvdc3cbdvvyx4.streamlit.app/",
    githubUrl: "https://github.com/Palwasha-48/data-encryption-system",
  },
  {
    id: 8,
    title: "Blog Writing Assistant",
    description: "AI-powered Streamlit app to generate blog titles, intros, and writing tips.",
    image: "/projects/blogassistant.png",
    tags: ["Python", "Streamlit"],
    demoUrl: "https://about-page-gfdbjiwwswfqjcr9x6pjik.streamlit.app/",
    githubUrl: "https://github.com/Palwasha-48/blog-writing-assistant",
  },
  {
    id: 9,
    title: "Data Sweeper",
    description: "Streamlit app for cleaning, filtering, and summarizing messy datasets.",
    image: "/projects/datasweeper.png",
    tags: ["Python", "Streamlit"],
    demoUrl: "https://aioutfpysdddorvetnvxlm.streamlit.app/",
    githubUrl: "https://github.com/Palwasha-48/streamlit-project-/tree/main",
  },
  {
    id: 10,
    title: "Password Strength Meter",
    description: "Streamlit app that evaluates and visualizes password strength levels.",
    image: "/projects/passwordmeter.png",
    tags: ["Python", "Streamlit"],
    demoUrl: "https://password-strength-meter-pw6rhvrezjruevvbsheuuv.streamlit.app/",
    githubUrl: "https://github.com/Palwasha-48/password-strength-meter",
  },
  {
    id: 11,
    title: "Personal Library Manager",
    description: "Streamlit-based app to organize and manage personal book collections.",
    image: "/projects/library.png",
    tags: ["Python", "Streamlit"],
    demoUrl: "https://personal-library-76lqdobehmgky4bznq4of9.streamlit.app/",
    githubUrl: "https://github.com/Palwasha-48/personal-library",
  },
  {
    id: 12,
    title: "E-Commerce Website",
    description: "Static e-commerce site built with Next.js, TypeScript, and TailwindCSS.",
    image: "/projects/ecommerce.png",
    tags: ["Next.js", "TypeScript", "TailwindCSS"],
    demoUrl: "https://e-commerce-website-eta-five.vercel.app/",
    githubUrl: "https://github.com/Palwasha-48/E-commerce_website",
  },
  {
    id: 13,
    title: "Downloadable Resume",
    description: "A clean HTML/CSS resume website with downloadable PDF support.",
    image: "/projects/downloadableresume.png",
    tags: ["HTML", "CSS"],
    demoUrl: "https://downloadable-resume-beta.vercel.app/",
    githubUrl: "https://github.com/Palwasha-48/Downloadable-Resume",
  },
  {
    id: 14,
    title: "Static Resume",
    description: "A minimal and responsive static resume built using HTML and CSS.",
    image: "/projects/staticresume.png",
    tags: ["HTML", "CSS"],
    demoUrl: "https://static-resume-wine.vercel.app/",
    githubUrl: "https://github.com/Palwasha-48/Static-Resume",
  },
  {
    id: 15,
    title: "Dynamic Resume",
    description: "Dynamic resume project with interactive elements and clean layout.",
    image: "/projects/dynamicresume.png",
    tags: ["HTML", "CSS"],
    demoUrl: "https://dynamic-resume-rho.vercel.app/",
    githubUrl: "https://github.com/Palwasha-48/Dynamic-Resume",
  },
  {
    id: 16,
    title: "To-Do List App",
    description: "A task management app built using TypeScript and React.",
    image: "/projects/todolist.png",
    tags: ["TypeScript", "React"],
    demoUrl: "https://todo-list-weld-tau.vercel.app/",
    githubUrl: "https://github.com/Palwasha-48/Todo-list",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-14 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects 🚀 </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A glimpse into the work I've done, from ideas to fully functional web experiences.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/Palwasha-48"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};