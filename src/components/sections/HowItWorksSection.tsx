import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link2, Settings, UserPlus, CheckCircle, Rocket } from "lucide-react";

const steps = [
  {
    icon: Link2,
    title: "Conecta",
    description: "Integra Nova con tu stack actual en minutos. Soportamos GitHub, GitLab, Jira, Confluence, y más. Sin migración, sin fricción.",
  },
  {
    icon: Settings,
    title: "Configura",
    description: "Define tus estándares de código, arquitectura preferida, y reglas de negocio. Nova aprende cómo trabaja tu equipo.",
  },
  {
    icon: UserPlus,
    title: "Asigna",
    description: "Los agentes de Nova toman tareas directamente de tu backlog. Como un desarrollador más en tu daily, pero disponible 24/7.",
  },
  {
    icon: CheckCircle,
    title: "Revisa",
    description: "Cada línea de código pasa por análisis de calidad, seguridad y mejores prácticas. Tú tienes la última palabra.",
  },
  {
    icon: Rocket,
    title: "Despliega",
    description: "CI/CD integrado con aprobaciones configurables. De feature a producción con confianza total.",
  },
];

export function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="py-24 lg:py-32" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            De backlog a producción en{" "}
            <span className="gradient-text">minutos, no meses</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Un flujo de trabajo diseñado para la velocidad sin sacrificar calidad
          </p>
        </motion.div>

        <div className="mt-20 relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
                className={`relative lg:grid lg:grid-cols-2 lg:gap-8 items-center ${
                  index % 2 === 0 ? "" : "lg:flex-row-reverse"
                }`}
              >
                <div
                  className={`${
                    index % 2 === 0 ? "lg:text-right lg:pr-16" : "lg:order-2 lg:pl-16"
                  }`}
                >
                  <div
                    className={`inline-flex items-center gap-4 ${
                      index % 2 === 0 ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    <div className="w-14 h-14 rounded-xl gradient-brand flex items-center justify-center shadow-brand">
                      <step.icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <span className="text-sm font-medium text-primary">
                        Paso {index + 1}
                      </span>
                      <h3 className="text-2xl font-bold text-foreground">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-4 text-muted-foreground max-w-md">
                    {step.description}
                  </p>
                </div>

                {/* Center dot */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-brand" />

                <div className={`${index % 2 === 0 ? "lg:order-2" : ""}`} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
