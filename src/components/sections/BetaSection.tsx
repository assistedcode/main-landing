import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FlaskConical, Check, Loader, Calendar } from "lucide-react";

const roadmap = [
  { label: "Integración con GitHub", status: "done" },
  { label: "Agentes de desarrollo básicos", status: "done" },
  { label: "Code review automatizado", status: "done" },
  { label: "Dashboard de monitoreo", status: "done" },
  { label: "Integración Atlassian", status: "progress" },
  { label: "Testing automatizado", status: "progress" },
  { label: "Despliegue automatizado", status: "planned" },
];

const statusIcons = {
  done: Check,
  progress: Loader,
  planned: Calendar,
};

const statusLabels = {
  done: "Completado",
  progress: "En desarrollo",
  planned: "En roadmap",
};

export function BetaSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 lg:py-32 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 mb-6">
              <FlaskConical className="w-4 h-4" />
              Beta Privada
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              Estamos en fase de{" "}
              <span className="gradient-text">desarrollo activo</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Nova está actualmente en beta privada, trabajando de cerca con empresas 
              seleccionadas para perfeccionar nuestra plataforma.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {roadmap.map((item, index) => {
              const StatusIcon = statusIcons[item.status as keyof typeof statusIcons];
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
                  className={`flex items-center gap-3 p-4 rounded-xl border transition-all duration-300 ${
                    item.status === "done"
                      ? "bg-green-500/10 border-green-500/30"
                      : item.status === "progress"
                      ? "bg-yellow-500/10 border-yellow-500/30"
                      : "bg-card border-border/50"
                  }`}
                >
                  <StatusIcon
                    className={`w-5 h-5 flex-shrink-0 ${
                      item.status === "done"
                        ? "text-green-500"
                        : item.status === "progress"
                        ? "text-yellow-500 animate-spin"
                        : "text-muted-foreground"
                    }`}
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="text-xs text-muted-foreground">
                      {statusLabels[item.status as keyof typeof statusLabels]}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
