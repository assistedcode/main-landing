import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Startup",
    price: "$2,999",
    period: "USD/mes",
    description: "Perfecto para equipos pequeños comenzando",
    features: [
      "Hasta 5 proyectos activos",
      "100 horas de agente por mes",
      "Integraciones con GitHub y Jira",
      "Code review automatizado",
      "Soporte por email (24-48h)",
      "Documentación básica",
    ],
    cta: "Comenzar ahora",
    highlighted: true,
  },
  {
    name: "Scale",
    price: "$7,999",
    period: "USD/mes",
    description: "Para equipos en crecimiento acelerado",
    features: [
      "Proyectos ilimitados",
      "500 horas de agente por mes",
      "Todas las integraciones",
      "Testing automatizado completo",
      "Soporte prioritario (4h)",
      "Account manager dedicado",
      "Reportes avanzados",
    ],
    cta: "Contactar ventas",
    highlighted: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "Precio personalizado",
    description: "Soluciones a medida para grandes empresas",
    features: [
      "Todo lo de Scale, más:",
      "Despliegue on-premise disponible",
      "SLA garantizado 99.9%",
      "Capacitación para tu equipo",
      "Integraciones custom",
      "Soporte 24/7 dedicado",
      "Auditoría de seguridad",
    ],
    cta: "Agendar llamada",
    highlighted: false,
  },
];

export function PricingSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="pricing" className="py-24 lg:py-32 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Desarrollo enterprise{" "}
            <span className="gradient-text">sin precio enterprise</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Planes diseñados para crecer con tu negocio
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
              className={`relative p-8 rounded-2xl border transition-all duration-300 ${plan.highlighted
                  ? "bg-card border-primary shadow-brand scale-105"
                  : "bg-card border-border/50 shadow-card hover:shadow-card-hover"
                }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 px-4 py-1 rounded-full gradient-brand text-white text-sm font-medium">
                    <Sparkles className="w-4 h-4" />
                    Recomendado
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-foreground">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {plan.description}
                </p>
              </div>

              <div className="mb-8">
                <span className="text-4xl font-bold text-foreground">
                  {plan.price}
                </span>
                <span className="text-muted-foreground ml-2">{plan.period}</span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.highlighted ? "brand" : "outline"}
                size="lg"
                className="w-full"
                asChild
              >
                <a href="mailto:edisson@innovadev.com.co">{plan.cta}</a>
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 text-primary text-sm font-medium">
            💡 En promedio, nuestros clientes ahorran 70% comparado con el costo de consultoras tradicionales
          </p>
        </motion.div>
      </div>
    </section>
  );
}
