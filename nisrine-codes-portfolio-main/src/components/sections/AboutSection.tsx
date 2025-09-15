import React from 'react';
import { SectionTitle } from '@/components/ui/section-title';
import { useLanguage } from '@/contexts/LanguageContext';
import { GraduationCap, Calendar, MapPin, Languages } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();

  const educationItems = [
    {
      title: t('education.dts'),
      period: '2023 - 2025',
      location: t('education.location'),
      icon: GraduationCap
    },
    {
      title: t('education.bac'),
      period: '2022',
      location: 'Casablanca',
      icon: GraduationCap
    }
  ];

  const languages = [
    t('languages.arabic'),
    t('languages.french'),
    t('languages.english')
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* About */}
          <div className="lg:col-span-2 space-y-8">
            <SectionTitle title={t('about.title')} />
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t('about.description')}
            </p>
          </div>

          {/* Quick Info */}
          <div className="space-y-8">
            {/* Education */}
            <div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-4 flex items-center">
                <GraduationCap className="h-5 w-5 mr-2 text-accent" />
                {t('education.title')}
              </h3>
              <div className="space-y-4">
                {educationItems.map((item, index) => (
                  <div key={index} className="border-l-2 border-accent/20 pl-4 pb-4">
                    <div className="text-sm text-accent flex items-center space-x-2 mb-1">
                      <Calendar className="h-3 w-3" />
                      <span>{item.period}</span>
                    </div>
                    <h4 className="font-medium text-foreground">{item.title}</h4>
                    <div className="text-sm text-muted-foreground flex items-center space-x-1 mt-1">
                      <MapPin className="h-3 w-3" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-4 flex items-center">
                <Languages className="h-5 w-5 mr-2 text-accent" />
                {t('languages.title')}
              </h3>
              <div className="space-y-2">
                {languages.map((language, index) => (
                  <div key={index} className="text-muted-foreground">
                    • {language}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};