'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageCircle, MapPin, Phone, Clock } from 'lucide-react';

const contactInfo = [
  { icon: MapPin, label: 'Ubicación', value: 'Av. Libertador 4500, Palermo' },
  { icon: Phone, label: 'Teléfono', value: '+54 11 5555-1234' },
  { icon: Clock, label: 'Horarios', value: 'Lun-Vie: 6:00-23:00 | Sáb: 8:00-20:00' },
];

const MAP_URL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.5!2d-58.4456!3d-34.5836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDM1JzA0LjIiUyA1OMKwMjYnNDMuNiJX!5e0!3m2!1ses!2sar!4v1234567890';

export function Contact() {
  const handleWhatsApp = () => {
    const phone = '5491155551234';
    const message = encodeURIComponent('Hola! Quiero información sobre planes y precios');
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  return (
    <section id="contacto" className="py-24 bg-zinc-50 dark:bg-zinc-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge variant="secondary" className="mb-4">Contacto</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            ¿Listo para empezar?
          </h2>
          <p className="text-muted-foreground">
            Escribinos por WhatsApp y te ayudamos a elegir el plan perfecto para vos. Sin compromiso.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="border-zinc-200 dark:border-zinc-800">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <MessageCircle className="h-6 w-6 text-primary" />
                Escribinos por WhatsApp
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground">
                Resolvé todas tus dudas de forma rápida. Te respondemos en menos de 2 horas durante horario de atención.
              </p>

              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <div key={info.label} className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                      <info.icon className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">{info.label}</div>
                      <div className="font-medium">{info.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <Button size="lg" className="w-full text-lg h-14 bg-[#25D366] hover:bg-[#25D366]/90" onClick={handleWhatsApp}>
                <MessageCircle className="mr-2 h-5 w-5" />
                Contactar por WhatsApp
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                Al iniciar el chat aceptás nuestra política de privacidad
              </p>
            </CardContent>
          </Card>

          <Card className="border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                Cómo llegar
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="aspect-video w-full">
                <iframe
                  src={MAP_URL}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación del gimnasio"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
