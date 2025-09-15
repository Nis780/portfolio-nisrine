import React from 'react';
import { SectionTitle } from '@/components/ui/section-title';
import { ProjectCard } from '@/components/ui/project-card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { getFeaturedProjects } from '@/data/projects';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ProjectsSection: React.FC = () => {
  const { t } = useLanguage();
  const featuredProjects = getFeaturedProjects();

  return (
    <section id="projects" className="py-20 section-gradient">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <SectionTitle
            title={t('projects.title')}
            subtitle={t('projects.subtitle')}
            centered
          />
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {featuredProjects.map((project, index) => (
            <div 
              key={project.id} 
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button asChild variant="outline" size="lg" className="group">
            <Link to="/projects">
              {t('projects.viewAll')}
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};