import React from 'react';
import { SectionTitle } from '@/components/ui/section-title';
import { SkillBadge } from '@/components/ui/skill-badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { Code, Database, Globe, Users, MessageCircle, Target, Ear } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const { t } = useLanguage();

  const technicalSkills = [
    { category: 'Frontend', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap'], icon: Globe },
    { category: 'Backend', skills: ['PHP', 'Laravel', 'Python', 'Node.js'], icon: Code },
    { category: 'Database', skills: ['MySQL', 'MongoDB', 'SQL'], icon: Database }
  ];

  const softSkills = [
    { key: 'communication', icon: MessageCircle },
    { key: 'teamwork', icon: Users },
    { key: 'adaptation', icon: Target },
    { key: 'listening', icon: Ear }
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <SectionTitle
            title={t('skills.title')}
            subtitle={t('skills.subtitle')}
            centered
          />
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Technical Skills */}
          {technicalSkills.map((category, index) => {
            const Icon = category.icon;
            return (
              <div 
                key={category.category}
                className="card-elegant p-6 text-center space-y-4"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {category.skills.map((skill) => (
                    <SkillBadge key={skill} skill={skill} variant="accent" />
                  ))}
                </div>
              </div>
            );
          })}

          {/* Soft Skills */}
          <div className="card-elegant p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              {t('skills.softSkills.title')}
            </h3>
            <div className="space-y-3">
              {softSkills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <div key={skill.key} className="flex items-center space-x-3 text-sm">
                    <Icon className="h-4 w-4 text-accent flex-shrink-0" />
                    <span className="text-muted-foreground">
                      {t(`skills.softSkills.${skill.key}`)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};