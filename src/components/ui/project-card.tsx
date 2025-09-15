import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SkillBadge } from '@/components/ui/skill-badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { Project } from '@/data/projects';
import { ExternalLink, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProjectCardProps {
  project: Project;
  showCaseStudyLink?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ 
  project, 
  showCaseStudyLink = true 
}) => {
  const { t } = useLanguage();

  return (
    <Card className="card-elegant group overflow-hidden">
      <CardHeader className="space-y-3">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>{project.period}</span>
        </div>
        <h3 className="font-heading text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {project.description}
        </p>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Stack badges */}
        <div className="flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((tech) => (
            <SkillBadge key={tech} skill={tech} variant="accent" />
          ))}
          {project.stack.length > 4 && (
            <SkillBadge 
              skill={`+${project.stack.length - 4}`} 
              variant="secondary" 
            />
          )}
        </div>

        {/* Key features */}
        <div className="space-y-2">
          <h4 className="font-medium text-sm text-foreground">
            Fonctionnalités clés :
          </h4>
          <ul className="space-y-1">
            {project.features.slice(0, 3).map((feature, index) => (
              <li key={index} className="text-sm text-muted-foreground flex items-start">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 mr-2 flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>

      <CardFooter className="pt-0 space-x-2">
        {showCaseStudyLink && (
          <Button asChild variant="default" size="sm" className="flex-1">
            <Link to={`/projects/${project.id}`}>
              <ExternalLink className="h-4 w-4 mr-2" />
              {t('projects.caseStudy')}
            </Link>
          </Button>
        )}
        
        {project.links.demo && (
          <Button asChild variant="outline" size="sm">
            <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
              Démo
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};