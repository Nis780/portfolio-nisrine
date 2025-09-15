import React, { useState } from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { SectionTitle } from '@/components/ui/section-title';
import { ProjectCard } from '@/components/ui/project-card';
import { Button } from '@/components/ui/button';
import { SkillBadge } from '@/components/ui/skill-badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { projects } from '@/data/projects';
import { Filter } from 'lucide-react';

const Projects = () => {
  const { t } = useLanguage();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  // Get all unique technologies from projects
  const allTechnologies = Array.from(
    new Set(projects.flatMap(project => project.stack))
  ).sort();

  const filters = [
    { key: 'all', label: 'Tous les projets' },
    ...allTechnologies.map(tech => ({ key: tech, label: tech }))
  ];

  const filteredProjects = selectedFilter === 'all' 
    ? projects 
    : projects.filter(project => project.stack.includes(selectedFilter));

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-16">
        {/* Header */}
        <section className="py-20 bg-gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <SectionTitle
                title={t('projects.title')}
                subtitle="Découvrez mes réalisations en développement web, des projets académiques aux solutions professionnelles."
                centered
              />
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 bg-background border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-center">
              <div className="flex items-center space-x-2 mb-4">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Filtrer par technologie :</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {filters.map((filter) => (
                <Button
                  key={filter.key}
                  variant={selectedFilter === filter.key ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedFilter(filter.key)}
                  className={selectedFilter === filter.key ? "bg-accent text-accent-foreground" : ""}
                >
                  {filter.label}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            {filteredProjects.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">
                  Aucun projet trouvé pour ce filtre.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((project, index) => (
                  <div 
                    key={project.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <ProjectCard project={project} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 section-gradient">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-2xl mx-auto space-y-6">
              <h2 className="font-heading text-3xl font-bold text-foreground">
                Intéressé par une collaboration ?
              </h2>
              <p className="text-muted-foreground text-lg">
                Je suis toujours ouverte à de nouveaux projets et opportunités de développement.
              </p>
              <Button 
                asChild 
                size="lg" 
                className="bg-gradient-primary hover:shadow-accent transition-all duration-300"
              >
                <a href="/#contact">Me contacter</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Projects;