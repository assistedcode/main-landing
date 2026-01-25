import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Bot, TestTube, Shield, FileText, Plug, Layers } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "Desarrollo Autónomo",
    description: "Agentes que escriben código de producción siguiendo tus estándares. TypeScript, Python, Java, y más.",
  },
  {
    icon: TestTube,
    title: "Testing Automatizado",
    description: "Unit tests, integration tests, y e2e tests generados automáticamente. Cobertura completa sin esfuerzo.",
  },
  {
    icon: Shield,
    title: "Code Review IA",
    description: "Análisis profundo de calidad, seguridad, performance y mejores prácticas. Detecta problemas antes del merge.",
  },
  {
    icon: FileText,
    title: "Documentación Inteligente",
    description: "READMEs, API docs, y documentación técnica generada y actualizada automáticamente.",
  },
  {
    icon: Plug,
    title: "Integración Nativa",
    description: "Conecta con GitHub, Atlassian, Slack, Discord y más. Tu flujo de trabajo, potenciado.",
  },
  {
    icon: Layers,
    title: "Arquitectura Escalable",
    description: "Diseñado para crecer contigo. Desde MVP hasta enterprise sin cambiar de plataforma.",
  },
];

export function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="py-24 lg:py-32 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Capacidades que{" "}
            <span className="gradient-text">transforman tu desarrollo</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Todo lo que necesitas para llevar tu desarrollo al siguiente nivel
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
              className="group p-8 rounded-2xl bg-card border border-border/50 shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 group-hover:gradient-brand flex items-center justify-center mb-6 transition-all duration-300">
                <feature.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
