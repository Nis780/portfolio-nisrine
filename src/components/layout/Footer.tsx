import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { LanguageToggle } from '@/components/ui/language-toggle';
import { useLanguage } from '@/contexts/LanguageContext';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="font-heading font-bold text-2xl">
              Nisrine Abaly
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Développeuse Full-Stack passionnée par la création d'expériences web modernes et performantes.
            </p>
            <div className="flex space-x-3">
              <Button
                variant="ghost"
                size="sm"
                className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
                onClick={() => window.open('#', '_blank')}
              >
                <Github className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
                onClick={() => window.open('#', '_blank')}
              >
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Navigation</h3>
            <div className="space-y-2">
              <Link 
                to="/" 
                className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
              >
                {t('nav.home')}
              </Link>
              <Link 
                to="/projects" 
                className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
              >
                {t('nav.projects')}
              </Link>
              <Link 
                to="/cv" 
                className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
              >
                {t('nav.cv')}
              </Link>
              <Link 
                to="/contact" 
                className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
              >
                {t('nav.contact')}
              </Link>
            </div>
          </div>

          {/* Contact rapide */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">{t('footer.quickContact')}</h3>
            <div className="space-y-3">
              <a 
                href="mailto:nissrineabaly@gmail.com"
                className="flex items-center space-x-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
              >
                <Mail className="h-4 w-4" />
                <span>nissrineabaly@gmail.com</span>
              </a>
              <div className="flex items-center space-x-2">
                <LanguageToggle />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-primary-foreground/60 text-sm">
            {t('footer.copyright')}
          </p>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={scrollToTop}
            className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 mt-4 sm:mt-0"
          >
            <ArrowUp className="h-4 w-4 mr-2" />
            Retour en haut
          </Button>
        </div>
      </div>
    </footer>
  );
};