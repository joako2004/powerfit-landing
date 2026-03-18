import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900" />
      
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="relative container mx-auto px-4 md:px-6 py-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Apertura 2026 - Primer mes gratis
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6">
            Transformá tu cuerpo,
            <span className="text-primary"> transformá tu vida</span>
          </h1>

          <p className="text-lg text-zinc-400 mb-8 max-w-xl">
            Equipamiento de última generación, entrenadores certificados y una comunidad que te motiva a dar lo mejor de vos. Tu mejor versión comienza acá.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="text-lg h-12">
              <a href="#contacto" className="flex items-center">
                Empezar ahora
                <ArrowRight className="ml-2 h-5 w-5" data-icon="inline-end" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="text-lg h-12 border-zinc-700 text-white hover:bg-zinc-800 hover:text-white">
              <a href="#servicios" className="flex items-center">
                <Play className="mr-2 h-5 w-5" data-icon="inline-start" />
                Ver instalaciones
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-zinc-800">
            <div>
              <div className="text-3xl font-bold text-white">500+</div>
              <div className="text-sm text-zinc-500">Miembros activos</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">15+</div>
              <div className="text-sm text-zinc-500">Entrenadores</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">24/7</div>
              <div className="text-sm text-zinc-500">Acceso</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
