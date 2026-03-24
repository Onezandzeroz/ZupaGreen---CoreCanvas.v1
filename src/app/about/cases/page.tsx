'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  ArrowRight, 
  Trophy
} from 'lucide-react';

interface CaseStudy {
  id: string | number;
  title: string;
  slug: string;
  description?: string;
  content?: string;
  year: string;
  type?: string;
  category: string;
  client?: string;
  location?: string;
  totalentreprenor?: string;
  projektering?: string;
  anlaeg?: string;
  challenge?: string;
  solution?: string;
  result?: string;
  image: string | null;
  images: string[];
  technologies: string[];
  testimonial?: string;
  featured: boolean;
  order: number;
}

export default function CasesPage() {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCaseStudies = async () => {
      try {
        const response = await fetch('/api/content/case-studies');
        const data = await response.json();
        if (data.success && data.data && data.data.length > 0) {
          setCaseStudies(data.data);
        }
      } catch (error) {
        console.error('Error fetching case studies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCaseStudies();
  }, []);

  // Get short description - use description field or truncate challenge
  const getShortDescription = (study: CaseStudy): string => {
    if (study.description) {
      return study.description.length > 150 
        ? study.description.substring(0, 150) + '...'
        : study.description;
    }
    if (study.challenge) {
      return study.challenge.length > 150 
        ? study.challenge.substring(0, 150) + '...'
        : study.challenge;
    }
    return 'Se detaljer om dette ventilationsprojekt.';
  };

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <nav className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-primary hover:underline">Forside</Link>
            <span className="text-muted-foreground">/</span>
            <Link href="/about" className="text-primary hover:underline">Om Os</Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-muted-foreground">Vores Projekter</span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#276084] to-[#1e4a66] text-white py-11 lg:py-[60px]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-4">
              <Trophy className="h-12 w-12 text-white/80" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Vores Projekter
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Gennem årene har vi gennemført adskillige spændende projekter for både private 
              og erhvervskunder. Her viser vi et udvalg af vores seneste referencer.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies Grid - 2 Columns */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-8">Indlæser projekter...</div>
          ) : caseStudies.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              Ingen projekter fundet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {caseStudies.map((study) => (
                <Card key={study.id || study.slug || study.title} className="overflow-hidden hover:shadow-lg transition-shadow group">
                  {/* Image Section */}
                  <div className="h-48 bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
                    {study.image ? (
                      <img 
                        src={study.image} 
                        alt={study.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <span className="text-slate-400 text-sm">Billede kommer snart</span>
                      </div>
                    )}
                    {/* Featured Badge */}
                    {study.featured && (
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-yellow-500 text-yellow-900">
                          Fremhævet
                        </Badge>
                      </div>
                    )}
                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-primary text-primary-foreground">
                        {study.type || study.category}
                      </Badge>
                    </div>
                  </div>
                  
                  {/* Content Section */}
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xl line-clamp-2">{study.title}</CardTitle>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    {/* Project Details Grid */}
                    <div className="text-sm text-muted-foreground mb-4 space-y-1.5">
                      {/* Kunde | Location */}
                      {(study.client || study.location) && (
                        <div className="flex items-center gap-1 flex-wrap">
                          {study.client && (
                            <>
                              <span className="font-semibold text-foreground">Kunde:</span>
                              <span>{study.client}</span>
                            </>
                          )}
                          {study.client && study.location && (
                            <span className="mx-2 text-border">|</span>
                          )}
                          {study.location && (
                            <>
                              <span className="font-semibold text-foreground">Location:</span>
                              <span>{study.location}</span>
                            </>
                          )}
                        </div>
                      )}
                      {/* Totalentreprenør */}
                      {study.totalentreprenor && (
                        <div className="flex items-center gap-1">
                          <span className="font-semibold text-foreground">Totalentreprenør:</span>
                          <span>{study.totalentreprenor}</span>
                        </div>
                      )}
                      {/* Projektering */}
                      {study.projektering && (
                        <div className="flex items-center gap-1">
                          <span className="font-semibold text-foreground">Projektering:</span>
                          <span>{study.projektering}</span>
                        </div>
                      )}
                    </div>
                    
                    <CardDescription className="text-sm mb-4 line-clamp-3">
                      {getShortDescription(study)}
                    </CardDescription>
                    
                    {/* Technologies Preview */}
                    {study.technologies && study.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {study.technologies.slice(0, 3).map((tech, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                        {study.technologies.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{study.technologies.length - 3}
                          </Badge>
                        )}
                      </div>
                    )}
                    
                    {/* Read More Link */}
                    <Link 
                      href={`/about/cases/${study.slug || study.id}`}
                      className="inline-flex items-center text-primary hover:underline font-medium text-sm"
                    >
                      Læs fuld case <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#276084] to-[#1e4a66] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              Har du et projekt til os?
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Vi er altid klar til at tage nye udfordringer op. 
              Kontakt os for en uforpligtende snak om dit ventilationsprojekt.
            </p>
            <Link href="/contact">
              <Button size="lg" className="text-lg px-8 py-3 bg-white text-[#3b5370] hover:bg-[#3b5370] hover:text-white">
                Kontakt os i dag
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
