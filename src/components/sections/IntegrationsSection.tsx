import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Github, Gitlab, MessageSquare, Hash, Cloud } from "lucide-react";

const integrations = [
  { name: "GitHub", icon: Github },
  { name: "GitLab", icon: Gitlab },
  { name: "Jira", icon: Cloud },
  { name: "Confluence", icon: Cloud },
  { name: "Slack", icon: MessageSquare },
  { name: "Discord", icon: Hash },
  { name: "Azure DevOps", icon: Cloud },
  { name: "Bitbucket", icon: Cloud },
];

export function IntegrationsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 lg:py-32" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Se integra con las herramientas{" "}
            <span className="gradient-text">que ya usas</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Sin cambiar tu stack. Sin curva de aprendizaje. Solo resultados.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16"
        >
          <div className="flex flex-wrap justify-center gap-6 lg:gap-8">
            {integrations.map((integration, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.1 * index }}
                className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card border border-border/50 shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                  <integration.icon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                </div>
                <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                  {integration.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
