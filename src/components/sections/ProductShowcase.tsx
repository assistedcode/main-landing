import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

const screenshots = [
    {
        src: "/product/mvp-dashboard.png",
        alt: "MVP Dashboard",
        label: "Dashboard Intuitivo",
    },
    {
        src: "/product/mvp-analytics.png",
        alt: "MVP Analytics",
        label: "Analíticas Detalladas",
    },
    {
        src: "/product/mvp-settings.png",
        alt: "MVP Settings",
        label: "Configuración Flexible",
    },
    {
        src: "/product/mvp-graph.png",
        alt: "MVP Graph",
        label: "Visualización de Datos",
    },
    {
        src: "/product/mvp-users.png",
        alt: "MVP Users",
        label: "Gestión de Usuarios",
    },
    {
        src: "/product/mvp-mobile.png",
        alt: "MVP Mobile",
        label: "Optimizado para Móvil",
    },
    {
        src: "/product/mvp-details.png",
        alt: "MVP Details",
        label: "Detalles en Profundidad",
    },
];

export const ProductShowcase = () => {
    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">
                        Avance del Desarrollo MVP
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Estamos construyendo una experiencia excepcional. Echa un vistazo a
                        nuestro progreso actual y lo que está por venir.
                    </p>
                </div>

                <div className="max-w-5xl mx-auto">
                    <Carousel
                        opts={{
                            align: "start",
                            loop: true,
                        }}
                        className="w-full"
                    >
                        <CarouselContent>
                            {screenshots.map((shot, index) => (
                                <CarouselItem key={index} className="md:basis-1/2 lg:basis-2/3">
                                    <div className="p-1">
                                        <Card className="overflow-hidden border-none shadow-nav hover:shadow-lg transition-all duration-300">
                                            <CardContent className="flex aspect-video items-center justify-center p-0 relative group">
                                                <img
                                                    src={shot.src}
                                                    alt={shot.alt}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                />
                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                                    <span className="text-white font-medium text-lg px-4 py-2 bg-black/20 backdrop-blur-sm rounded-full">
                                                        {shot.label}
                                                    </span>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious className="hidden md:flex -left-12 bg-background/80 backdrop-blur-sm hover:bg-background" />
                        <CarouselNext className="hidden md:flex -right-12 bg-background/80 backdrop-blur-sm hover:bg-background" />
                    </Carousel>
                </div>
            </div>
        </section>
    );
};
