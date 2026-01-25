import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Linkedin } from "lucide-react";

const team = [
  {
    name: "Edisson Andrés García Herrera",
    role: "Co-Founder & Solutions Architect",
    linkedin: "https://www.linkedin.com/in/edisson-andres-garcia-herrera-63a91517b/",
  },
  {
    name: "Andrés Camilo Leal Ramos",
    role: "Co-Founder & Solutions Architect",
    linkedin: "https://www.linkedin.com/in/andres-camilo-leal-ramos-97647b70/",
  },
  {
    name: "Julieth Daniela Rodríguez Manrique",
    role: "Lead Full Stack Developer",
    linkedin: "https://www.linkedin.com/in/julieth-daniela-rodr%C3%ADguez-manrique-559724179/",
  },
  {
    name: "Manuel Felipe Lemus Viña",
    role: "DevOps & AI Engineer",
    linkedin: "https://www.linkedin.com/in/manuel-felipe-lemus-vi%C3%B1a-7326441b0/",
  },
  {
    name: "Orlando Velásquez D.",
    role: "DevOps & AI Engineer",
    linkedin: "https://www.linkedin.com/in/orlando-velasquez-d-0a4a92159/",
  },
  {
    name: "Sergio Alejandro Sanabria Herrera",
    role: "Full Stack Developer",
    linkedin: "https://www.linkedin.com/in/sergio-alejandro-sanabria-herrera-a06080248/",
  },
  {
    name: "Dayanna Padilla",
    role: "UX/UI Designer",
    linkedin: "https://www.linkedin.com/in/dayanna-padilla-1a7b71316/",
  },
];

export function TeamSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="team" className="py-24 lg:py-32" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Construido por ingenieros,{" "}
            <span className="gradient-text">para ingenieros</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Nuestro equipo combina más de 40 años de experiencia colectiva en desarrollo enterprise, 
            arquitectura cloud y soluciones de inteligencia artificial.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
              className="group text-center p-6 rounded-2xl bg-card border border-border/50 shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300"
            >
              {/* Avatar */}
              <div className="w-24 h-24 mx-auto rounded-full gradient-brand flex items-center justify-center mb-4 group-hover:animate-glow-pulse transition-all duration-300">
                <span className="text-2xl font-bold text-white">
                  {member.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-foreground">
                {member.name}
              </h3>
              <p className="text-sm text-muted-foreground mt-1 mb-4">
                {member.role}
              </p>

              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary hover:gradient-brand hover:text-white transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
