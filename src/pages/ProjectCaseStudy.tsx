import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { SkillBadge } from '@/components/ui/skill-badge';
import { getProjectById } from '@/data/projects';
import { ArrowLeft, Calendar, Target, CheckCircle, Lightbulb, ExternalLink, Github } from 'lucide-react';

const ProjectCaseStudy = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const project = projectId ? getProjectById(projectId) : null;

  if (!project) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <main className="pt-16 py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">Projet non trouvé</h1>
            <Button asChild>
              <Link to="/projects">Retour aux projets</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-16">
        {/* Header */}
        <section className="py-20 bg-gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="flex items-center space-x-4 mb-8">
              <Button asChild variant="ghost" size="sm">
                <Link to="/projects">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Retour aux projets
                </Link>
              </Button>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center space-x-2 text-accent mb-4">
                <Calendar className="h-4 w-4" />
                <span className="text-sm">{project.period}</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-sm">{project.context}</span>
              </div>
              
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
                {project.title}
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.stack.map((tech) => (
                  <SkillBadge key={tech} skill={tech} variant="accent" />
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                {project.links.demo && (
                  <Button asChild variant="default" size="lg">
                    <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Voir la démo
                    </a>
                  </Button>
                )}
                {project.links.github && (
                  <Button asChild variant="outline" size="lg">
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      Code source
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12">
                {/* Objectifs & Défis */}
                <Card className="card-elegant">
                  <CardHeader>
                    <h2 className="font-heading text-2xl font-semibold text-foreground flex items-center">
                      <Target className="h-6 w-6 mr-3 text-accent" />
                      Objectifs du projet
                    </h2>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Contexte</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        Projet réalisé dans le cadre de {project.context.toLowerCase()}, 
                        avec pour objectif de créer une solution web moderne et fonctionnelle.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Mon rôle</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {project.role}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Fonctionnalités */}
                <Card className="card-elegant">
                  <CardHeader>
                    <h2 className="font-heading text-2xl font-semibold text-foreground flex items-center">
                      <CheckCircle className="h-6 w-6 mr-3 text-accent" />
                      Fonctionnalités développées
                    </h2>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {project.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <CheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground text-sm leading-relaxed">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Résultats & Impact */}
              <Card className="card-elegant mt-12">
                <CardHeader>
                  <h2 className="font-heading text-2xl font-semibold text-foreground flex items-center">
                    <Lightbulb className="h-6 w-6 mr-3 text-accent" />
                    Résultats & Impact
                  </h2>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {project.results.map((result, index) => (
                      <div key={index} className="flex items-start space-x-3 p-4 bg-accent/5 rounded-lg border border-accent/20">
                        <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-accent font-bold text-xs">{index + 1}</span>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {result}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Technologies utilisées */}
              <Card className="card-elegant mt-12">
                <CardHeader>
                  <h2 className="font-heading text-2xl font-semibold text-foreground">
                    Technologies & Stack technique
                  </h2>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {project.stack.map((tech) => (
                      <div key={tech} className="p-3 bg-muted/50 rounded-lg border border-border text-center">
                        <span className="font-medium text-foreground">{tech}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Leçons apprises */}
              <Card className="card-elegant mt-12">
                <CardHeader>
                  <h2 className="font-heading text-2xl font-semibold text-foreground">
                    Leçons apprises
                  </h2>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-accent/5 rounded-lg border border-accent/20">
                      <h3 className="font-semibold text-foreground mb-2">Compétences techniques développées</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        Ce projet m'a permis d'approfondir mes connaissances en {project.stack.slice(0, 3).join(', ')} 
                        et de découvrir de nouvelles approches de développement.
                      </p>
                    </div>
                    <div className="p-4 bg-secondary/5 rounded-lg border border-secondary/20">
                      <h3 className="font-semibold text-foreground mb-2">Gestion de projet</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        L'expérience m'a enseigné l'importance de la planification, des tests réguliers 
                        et de la communication avec les parties prenantes.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 section-gradient">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-2xl mx-auto space-y-6">
              <h2 className="font-heading text-3xl font-bold text-foreground">
                Projet similaire en tête ?
              </h2>
              <p className="text-muted-foreground text-lg">
                Discutons de votre idée et voyons comment nous pouvons la concrétiser ensemble.
              </p>
              <Button 
                asChild 
                size="lg" 
                className="bg-gradient-primary hover:shadow-accent transition-all duration-300"
              >
                <a href="/#contact">Démarrer un projet</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectCaseStudy;