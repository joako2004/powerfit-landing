import { Dumbbell, Instagram, Facebook, Twitter } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const socialLinks = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
];

const footerLinks = [
  { label: 'Términos', href: '#' },
  { label: 'Privacidad', href: '#' },
  { label: 'Horarios', href: '#' },
];

export function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-200">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 font-bold text-xl text-white mb-4">
              <Dumbbell className="h-6 w-6" />
              <span>PowerFit</span>
            </div>
            <p className="text-zinc-400 max-w-md mb-6">
              Transformá tu cuerpo y tu vida. Equipamiento premium, entrenadores certificados y una comunidad que te motiva a dar lo mejor de vos.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="h-10 w-10 rounded-lg bg-zinc-800 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Horarios</h3>
            <div className="space-y-2 text-sm text-zinc-400">
              <div className="flex justify-between">
                <span>Lunes - Viernes</span>
                <span>6:00 - 23:00</span>
              </div>
              <div className="flex justify-between">
                <span>Sábados</span>
                <span>8:00 - 20:00</span>
              </div>
              <div className="flex justify-between">
                <span>Domingos</span>
                <span>9:00 - 14:00</span>
              </div>
              <div className="flex justify-between">
                <span>Feriados</span>
                <span>Cerrado</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Contacto</h3>
            <div className="space-y-2 text-sm text-zinc-400">
              <p>Av. Libertador 4500</p>
              <p>Palermo, CABA</p>
              <p>+54 11 5555-1234</p>
              <p>info@powerfit.com.ar</p>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-zinc-800" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-zinc-500">
            © 2026 PowerFit. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-sm text-zinc-500">
            {footerLinks.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-white transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
