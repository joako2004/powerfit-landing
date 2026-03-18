import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Target, Heart } from 'lucide-react';

const stats = [
  { icon: Users, label: 'Comunidad', value: '500+', description: 'Miembros activos' },
  { icon: Target, label: 'Experiencia', value: '10', description: 'Años en el rubro' },
  { icon: Heart, label: 'Pasión', value: '100%', description: 'Dedicación' },
];

export function About() {
  return (
    <section id="nosotros" className="py-24 bg-zinc-50 dark:bg-zinc-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="secondary" className="mb-4">Sobre nosotros</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              Más que un gimnasio, somos una comunidad
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                PowerFit nació en 2016 con una misión clara: crear un espacio donde cada persona pueda alcanzar su máximo potencial, sin importar su nivel de condición física.
              </p>
              <p>
                Contamos con equipamiento de última generación, espacios climatizados y un equipo de profesionales certificados que te acompañan en cada paso de tu transformación.
              </p>
              <p>
                Creemos que el fitness va más allá de levantar pesas. Se trata de construir hábitos, superar límites mentales y encontrar una comunidad que te impulse a ser mejor cada día.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8">
              {stats.map((stat) => (
                <Card key={stat.label} className="border-0 shadow-none bg-zinc-100/50 dark:bg-zinc-900/50">
                  <CardContent className="pt-4 text-center">
                    <stat.icon className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.description}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-800 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
              <div className="text-center p-8">
                <div className="text-6xl mb-4">🏋️</div>
                <div className="text-white text-xl font-semibold">Instalaciones Premium</div>
                <div className="text-zinc-400 text-sm mt-2">500m² de espacio de entrenamiento</div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
              <div className="text-3xl font-bold">10+</div>
              <div className="text-sm opacity-90">Años de experiencia</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
