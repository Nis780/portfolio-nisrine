import React from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { ContactSection } from '@/components/sections/ContactSection';
import { SectionTitle } from '@/components/ui/section-title';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { Clock, MapPin, Coffee, Zap } from 'lucide-react';

const Contact = () => {
  const { t } = useLanguage();

  const workingStyle = [
    {
      icon: Clock,
      title: 'Disponibilité flexible',
      description: 'Adaptable aux horaires de travail selon les besoins du projet'
    },
    {
      icon: MapPin,
      title: 'Basée à Casablanca',
      description: 'Disponible pour projets locaux et internationaux en remote'
    },
    {
      icon: Coffee,
      title: 'Collaboration étroite',
      description: 'Communication régulière et transparente tout au long du projet'
    },
    {
      icon: Zap,
      title: 'Livraison rapide',
      description: 'Développement agile avec des livrables fréquents et de qualité'
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-16">
        {/* Header */}
        <section className="py-20 bg-gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <SectionTitle
                title={t('contact.title')}
                subtitle="Prête à donner vie à votre projet web ? Discutons de vos idées et créons quelque chose d'exceptionnel ensemble."
                centered
              />
            </div>
          </div>
        </section>

        {/* Working Style */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
                  Comment je travaille
                </h2>
                <p className="text-muted-foreground text-lg">
                  Mon approche pour garantir le succès de vos projets
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {workingStyle.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Card key={index} className="card-elegant">
                      <CardContent className="p-6 text-center">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Icon className="h-6 w-6 text-accent" />
                        </div>
                        <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                        <p className="text-muted-foreground text-sm">{item.description}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <ContactSection />

        {/* FAQ or Additional Info */}
        <section className="py-16 section-gradient">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-heading text-3xl font-bold text-foreground mb-8">
                Questions fréquentes
              </h2>
              
              <div className="space-y-6 text-left">
                <Card className="card-elegant">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-2">
                      Quels types de projets acceptez-vous ?
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Je travaille sur des sites web, applications web, e-commerce, et projets sur mesure. 
                      Spécialisée en Laravel et React, je peux gérer du développement frontend, backend ou full-stack.
                    </p>
                  </CardContent>
                </Card>

                <Card className="card-elegant">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-2">
                      Quel est votre processus de travail ?
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Je commence par comprendre vos besoins, puis je propose une solution technique adaptée. 
                      Le développement se fait de manière itérative avec des points réguliers et des livrables fréquents.
                    </p>
                  </CardContent>
                </Card>

                <Card className="card-elegant">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-2">
                      Proposez-vous de la maintenance ?
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Oui, je propose des services de maintenance et d'évolution pour assurer la pérennité 
                      de votre application. Support technique et nouvelles fonctionnalités selon vos besoins.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;