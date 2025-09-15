import React from 'react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { Mail, ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-image.jpg';

export const HeroSection: React.FC = () => {
  const { t } = useLanguage();

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-subtle relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                {t('hero.name')}
              </h1>
              <div className="text-xl md:text-2xl text-accent font-medium">
                {t('hero.role')}
              </div>
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                {t('hero.description')}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={scrollToContact}
                size="lg" 
                className="bg-gradient-primary hover:shadow-accent transition-all duration-300 transform hover:scale-105"
              >
                <Mail className="mr-2 h-5 w-5" />
                {t('hero.contactCta')}
              </Button>
              
              <Button 
                onClick={scrollToProjects}
                variant="outline" 
                size="lg"
                className="border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300"
              >
                <ArrowDown className="mr-2 h-5 w-5" />
                {t('hero.projectsCta')}
              </Button>
            </div>

            {/* Quick Info */}
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse-soft" />
                <span>Disponible pour projets</span>
              </div>
              <div>📍 Casablanca, Maroc</div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-slide-in-right">
            <div className="relative">
              <img
                src={heroImage}
                alt="Nisrine Abaly - Développeuse Full-Stack"
                className="w-full h-auto rounded-2xl shadow-elegant object-cover"
              />
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-accent/10 backdrop-blur-sm rounded-full p-4 border border-accent/20">
                <div className="text-accent font-bold text-sm">2+ ans</div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 shadow-card border border-border">
                <div className="text-xs text-muted-foreground">Spécialisée en</div>
                <div className="font-semibold text-foreground">Laravel & React</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </div>
    </section>
  );
};