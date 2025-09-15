import React from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { SectionTitle } from '@/components/ui/section-title';
import { SkillBadge } from '@/components/ui/skill-badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { Download, Mail, MapPin, Calendar, GraduationCap, Briefcase, Award, Languages } from 'lucide-react';

const CV = () => {
  const { t } = useLanguage();

  const experiences = [
    {
      title: 'Développeuse Full-Stack (Stage PFE)',
      company: 'Zine Capital Invest',
      period: 'Avril - Mai 2025',
      location: 'Casablanca',
      description: 'Développement d\'un site vitrine avec système de gestion des commandes. Création d\'une interface moderne et responsive.',
      technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript']
    }
  ];

  const education = [
    {
      degree: 'DTS Développement Digital',
      school: 'ISTA HH-1',
      period: '2023 - 2025',
      location: 'Casablanca',
      details: 'Formation complète en développement web full-stack, bases de données et gestion de projets.'
    },
    {
      degree: 'Baccalauréat Sciences Physiques',
      school: 'Lycée',
      period: '2022',
      location: 'Casablanca',
      details: 'Mention Bien - Formation scientifique solide avec spécialisation en physique.'
    }
  ];

  const technicalSkills = {
    'Frontend': ['HTML5', 'CSS3', 'JavaScript', 'React', 'Bootstrap'],
    'Backend': ['PHP', 'Laravel', 'Python', 'Node.js'],
    'Base de données': ['MySQL', 'MongoDB', 'SQL'],
    'Outils': ['Git', 'VS Code', 'Figma', 'Postman']
  };

  const languages = [
    { name: 'Arabe', level: 'Courant (Langue maternelle)' },
    { name: 'Français', level: 'Bon niveau (B2)' },
    { name: 'Anglais', level: 'Bases (A2)' }
  ];

  const achievements = [
    {
      title: 'Hackathon OFPPT 2024',
      description: 'Développement d\'un réseau social pour lauréats avec chat en temps réel',
      date: 'Mai 2024'
    },
    {
      title: 'Projet de Fin d\'Études',
      description: 'Site e-commerce complet avec gestion des commandes automatisée',
      date: '2025'
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-16">
        {/* Header */}
        <section className="py-20 bg-gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <SectionTitle
                title="Curriculum Vitae"
                subtitle="Mon parcours professionnel et mes compétences en développement web"
                centered
              />
              
              <div className="mt-8">
              <a href="/cv.pdf"
              download="CV.ABALYNISRINE.pdf"> 
              <Button 
               size="lg" 
               className="bg-gradient-primary hover:shadow-accent transition-all duration-300">
               <Download className="mr-2 h-5 w-5" />
                 Télécharger en PDF
              </Button>
              </a>
               </div>

            </div>
          </div>
        </section>

        {/* Personal Info */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="card-elegant mb-8">
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <h1 className="font-heading text-3xl font-bold text-foreground mb-2">
                        Nisrine Abaly
                      </h1>
                      <p className="text-xl text-accent mb-4">Développeuse Full-Stack</p>
                      <p className="text-muted-foreground leading-relaxed">
                        Passionnée par le développement web moderne, je crée des applications 
                        fiables et orientées utilisateur en combinant expertise technique et créativité.
                      </p>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Mail className="h-4 w-4 text-accent" />
                        <a href="mailto:nissrineabaly@gmail.com" className="text-muted-foreground hover:text-foreground">
                          nissrineabaly@gmail.com
                        </a>
                      </div>
                      <div className="flex items-center space-x-3">
                        <MapPin className="h-4 w-4 text-accent" />
                        <span className="text-muted-foreground">Casablanca, Maroc</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-success rounded-full animate-pulse-soft" />
                        <span className="text-sm text-muted-foreground">Disponible pour opportunités</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <h2 className="font-heading text-2xl font-bold text-foreground flex items-center mb-6">
                  <Briefcase className="h-6 w-6 mr-3 text-accent" />
                  Expérience Professionnelle
                </h2>
              </div>

              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <Card key={index} className="card-elegant">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg text-foreground">{exp.title}</h3>
                          <p className="text-accent font-medium">{exp.company}</p>
                        </div>
                        <div className="text-sm text-muted-foreground mt-2 md:mt-0 md:text-right">
                          <div className="flex items-center space-x-1 md:justify-end">
                            <Calendar className="h-3 w-3" />
                            <span>{exp.period}</span>
                          </div>
                          <div className="flex items-center space-x-1 md:justify-end mt-1">
                            <MapPin className="h-3 w-3" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {exp.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <SkillBadge key={tech} skill={tech} variant="accent" />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="py-12 section-gradient">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <h2 className="font-heading text-2xl font-bold text-foreground flex items-center mb-6">
                  <GraduationCap className="h-6 w-6 mr-3 text-accent" />
                  Formation
                </h2>
              </div>

              <div className="space-y-6">
                {education.map((edu, index) => (
                  <Card key={index} className="card-elegant">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg text-foreground">{edu.degree}</h3>
                          <p className="text-accent font-medium">{edu.school}</p>
                        </div>
                        <div className="text-sm text-muted-foreground mt-2 md:mt-0 md:text-right">
                          <div className="flex items-center space-x-1 md:justify-end">
                            <Calendar className="h-3 w-3" />
                            <span>{edu.period}</span>
                          </div>
                          <div className="flex items-center space-x-1 md:justify-end mt-1">
                            <MapPin className="h-3 w-3" />
                            <span>{edu.location}</span>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        {edu.details}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
                  Compétences Techniques
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {Object.entries(technicalSkills).map(([category, skills]) => (
                  <Card key={category} className="card-elegant">
                    <CardHeader>
                      <h3 className="font-semibold text-lg text-foreground">{category}</h3>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex flex-wrap gap-2">
                        {skills.map((skill) => (
                          <SkillBadge key={skill} skill={skill} variant="accent" />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Languages & Achievements */}
        <section className="py-12 section-gradient">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Languages */}
                <Card className="card-elegant">
                  <CardHeader>
                    <h2 className="font-heading text-xl font-bold text-foreground flex items-center">
                      <Languages className="h-5 w-5 mr-3 text-accent" />
                      Langues
                    </h2>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {languages.map((lang, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="font-medium text-foreground">{lang.name}</span>
                          <span className="text-sm text-muted-foreground">{lang.level}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Achievements */}
                <Card className="card-elegant">
                  <CardHeader>
                    <h2 className="font-heading text-xl font-bold text-foreground flex items-center">
                      <Award className="h-5 w-5 mr-3 text-accent" />
                      Réalisations
                    </h2>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {achievements.map((achievement, index) => (
                        <div key={index} className="border-l-2 border-accent/20 pl-4">
                          <div className="text-sm text-accent mb-1">{achievement.date}</div>
                          <h4 className="font-medium text-foreground">{achievement.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            {achievement.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-2xl mx-auto space-y-6">
              <h2 className="font-heading text-3xl font-bold text-foreground">
                Prête pour de nouveaux défis
              </h2>
              <p className="text-muted-foreground text-lg">
                Je recherche activement des opportunités en développement web full-stack. 
                Contactez-moi pour discuter de vos projets.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  asChild 
                  size="lg" 
                  className="bg-gradient-primary hover:shadow-accent transition-all duration-300"
                >
                  <a href="/contact">Me contacter</a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="/projects">Voir mes projets</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CV;