import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dumbbell, Users, Clock, Zap, Shield, Heart } from 'lucide-react';

const features = [
  {
    icon: Dumbbell,
    title: 'Musculación',
    description: 'Área completa con equipamiento premium para todos los niveles. Pesas libres, máquinas y espacio funcional.',
  },
  {
    icon: Users,
    title: 'Clases Grupales',
    description: 'Spinning, HIIT, yoga, crossfit y más. Entrenamientos dinámicos guiados por instructores certificados.',
  },
  {
    icon: Clock,
    title: 'Acceso 24/7',
    description: 'Entrená cuando quieras. Acceso con tarjeta las 24 horas, los 365 días del año.',
  },
  {
    icon: Zap,
    title: 'Zona Cardio',
    description: 'Cinta, elípticas, bikes y remadoras con pantallas interactivas y seguimiento de progreso.',
  },
  {
    icon: Shield,
    title: 'Personal Training',
    description: 'Planes personalizados diseñados por nuestros trainers para alcanzar tus objetivos más rápido.',
  },
  {
    icon: Heart,
    title: 'Bienestar',
    description: 'Zona de descanso, vestuarios con sauna y productos saludables en nuestro bar protein.',
  },
];

export function Features() {
  return (
    <section id="servicios" className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge variant="secondary" className="mb-4">Nuestros servicios</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Todo lo que necesitás para entrenar
          </h2>
          <p className="text-muted-foreground">
            Instalaciones de primer nivel, equipamiento de última generación y un equipo que te acompaña en cada paso.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title} className="group border-zinc-200 dark:border-zinc-800 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
