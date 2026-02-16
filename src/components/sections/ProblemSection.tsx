import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { DollarSign, Users, Clock, ArrowDown, Sparkles } from "lucide-react";

const painPoints = [
  {
    icon: DollarSign,
    title: "Costos prohibitivos",
    description: "Las grandes consultoras cobran entre $150-300 USD/hora. Para las PYMEs, escalar el desarrollo se vuelve financieramente imposible.",
  },
  {
    icon: Users,
    title: "Escasez de talento",
    description: "Encontrar y retener desarrolladores senior es una batalla constante. Los mejores talentos van a las big tech.",
  },
  {
    icon: Clock,
    title: "Tiempos eternos",
    description: "Los proyectos se extienden meses más allá de lo planificado. Cada retraso cuesta dinero y oportunidades.",
  },
];

export function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 lg:py-32 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-4">
        {/* Problem */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            El desarrollo tradicional tiene un{" "}
            <span className="gradient-text">cuello de botella</span>
          </h2>
        </motion.div>

        {/* Pain Points */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
              className="p-8 rounded-2xl bg-card border border-border/50 shadow-card hover:shadow-card-hover transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-destructive/10 flex items-center justify-center mb-6">
                <point.icon className="w-7 h-7 text-destructive" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {point.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Transition */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-20 flex flex-col items-center"
        >
          <p className="text-xl text-muted-foreground mb-6">
            Pero hay una mejor manera...
          </p>
          <ArrowDown className="w-8 h-8 text-primary animate-bounce" />
        </motion.div>

        {/* Solution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-primary/10 border border-primary/20">
            <Sparkles className="w-6 h-6 text-primary" />
            <p className="text-lg sm:text-xl font-medium text-foreground">
              AssistedCode resuelve esto con agentes IA que trabajan como tu equipo extendido
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
