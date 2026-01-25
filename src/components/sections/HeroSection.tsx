import { motion } from "framer-motion";
import { ArrowRight, Play, Zap, Clock, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { icon: TrendingUp, value: "70%", label: "Menos costo vs consultoras" },
  { icon: Clock, value: "24/7", label: "Desarrollo continuo" },
  { icon: Zap, value: "10x", label: "Más rápido" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 lg:pt-0 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
              🚀 Revolucionando el Desarrollo de Software
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-8 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-foreground"
          >
            Tu equipo de desarrollo{" "}
            <span className="gradient-text">potenciado por IA</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Nova conecta tus proyectos de GitHub y Atlassian con agentes inteligentes 
            que desarrollan, prueban y despliegan features. Calidad enterprise al 70% menos del costo.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button variant="hero" size="xl">
              Comienza tu prueba gratuita
              <ArrowRight className="ml-1" />
            </Button>
            <Button variant="hero-outline" size="xl">
              <Play className="mr-1" size={18} />
              Ver demo en vivo
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-6 rounded-2xl bg-card shadow-card border border-border/50"
              >
                <stat.icon className="w-8 h-8 text-primary mb-3" />
                <span className="text-3xl font-bold text-foreground">{stat.value}</span>
                <span className="text-sm text-muted-foreground mt-1">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 relative max-w-5xl mx-auto"
        >
          <div className="animate-float">
            <div className="relative rounded-2xl border border-border/50 bg-card shadow-2xl overflow-hidden">
              {/* Mock Browser Bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50 bg-secondary/30">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/80" />
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <div className="w-3 h-3 rounded-full bg-primary/60" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-4 py-1 rounded-md bg-background text-xs text-muted-foreground">
                    app.nova.dev/dashboard
                  </div>
                </div>
              </div>
              
              {/* Dashboard Content */}
              <div className="p-6 bg-gradient-to-br from-background to-secondary/20">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { label: "Tareas completadas", value: "47" },
                    { label: "En progreso", value: "12" },
                    { label: "Code review", value: "5" },
                  ].map((item, i) => (
                    <div key={i} className="p-4 rounded-xl bg-card border border-border/50">
                      <p className="text-2xl font-bold text-foreground">{item.value}</p>
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                    </div>
                  ))}
                </div>
                <div className="h-40 rounded-xl bg-gradient-to-r from-primary/10 to-accent-light/10 border border-border/50 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 rounded-full gradient-brand mx-auto mb-2 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-sm font-medium text-muted-foreground">Agentes trabajando...</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Glow Effect */}
          <div className="absolute -inset-4 bg-primary/20 blur-3xl -z-10 rounded-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
