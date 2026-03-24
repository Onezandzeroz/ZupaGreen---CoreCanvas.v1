'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeft,
  MapPin, 
  Calendar, 
  Building, 
  AlertTriangle,
  Lightbulb,
  Trophy,
  Quote,
  Settings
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

export default function CaseStudyDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  
  const [caseStudy, setCaseStudy] = useState<CaseStudy | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCaseStudy = async () => {
      if (!slug) return;
      
      try {
        const response = await fetch(`/api/case-studies/${slug}`);
        const data = await response.json();
        
        if (data.success && data.data) {
          setCaseStudy(data.data);
        } else {
          setError('Projektet blev ikke fundet.');
        }
      } catch (err) {
        console.error('Error fetching case study:', err);
        setError('Kunne ikke indlæse projektet.');
      } finally {
        setLoading(false);
      }
    };

    fetchCaseStudy();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Indlæser projekt...</p>
        </div>
      </div>
    );
  }

  if (error || !caseStudy) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Projekt ikke fundet</h1>
          <p className="text-muted-foreground mb-4">{error || 'Det ønskede projekt kunne ikke findes.'}</p>
          <Link href="/about/cases">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Tilbage til projekter
            </Button>
          </Link>
        </div>
      </div>
    );
  }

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
            <Link href="/about/cases" className="text-primary hover:underline">Vores Projekter</Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-muted-foreground line-clamp-1">{caseStudy.title}</span>
          </div>
        </div>
      </nav>

      {/* Large Hero Image Section */}
      <section className="relative w-full h-[300px] md:h-[450px] lg:h-[500px] bg-gradient-to-br from-slate-100 to-slate-200">
        {caseStudy.image ? (
          <img 
            src={caseStudy.image} 
            alt={caseStudy.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <span className="text-slate-400 text-lg">Billede kommer snart</span>
          </div>
        )}
        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        
        {/* Title and Meta overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="container mx-auto">
            <div className="max-w-4xl">
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge className="bg-primary text-primary-foreground">
                  {caseStudy.type || caseStudy.category}
                </Badge>
                {caseStudy.featured && (
                  <Badge className="bg-yellow-500 text-yellow-900">
                    Fremhævet
                  </Badge>
                )}
              </div>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-4 drop-shadow-lg">
                {caseStudy.title}
              </h1>
              <div className="flex flex-wrap gap-4 text-sm text-white/90">
                {caseStudy.client && (
                  <span className="flex items-center gap-1">
                    <Building className="h-4 w-4" />
                    {caseStudy.client}
                  </span>
                )}
                {caseStudy.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {caseStudy.location}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {caseStudy.year}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            
            {/* Description */}
            {caseStudy.description && (
              <p className="text-lg text-muted-foreground mb-8">
                {caseStudy.description}
              </p>
            )}

            {/* Project Info Grid */}
            {(caseStudy.totalentreprenor || caseStudy.projektering || caseStudy.anlaeg) && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 p-4 bg-muted/30 rounded-lg">
                {caseStudy.totalentreprenor && (
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Totalentreprenør</p>
                    <p className="font-medium">{caseStudy.totalentreprenor}</p>
                  </div>
                )}
                {caseStudy.projektering && (
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Projektering</p>
                    <p className="font-medium">{caseStudy.projektering}</p>
                  </div>
                )}
                {caseStudy.anlaeg && (
                  <div className="md:col-span-1">
                    <p className="text-xs text-muted-foreground uppercase">Anlæg</p>
                    <p className="font-medium text-sm">{caseStudy.anlaeg}</p>
                  </div>
                )}
              </div>
            )}

            {/* Challenge / Solution / Result */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {caseStudy.challenge && (
                <Card className="border-orange-200 bg-orange-50/50">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-orange-600" />
                      <h2 className="font-semibold text-orange-800">Udfordring</h2>
                    </div>
                    <p className="text-sm text-orange-900">{caseStudy.challenge}</p>
                  </CardContent>
                </Card>
              )}
              {caseStudy.solution && (
                <Card className="border-blue-200 bg-blue-50/50">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb className="h-4 w-4 text-blue-600" />
                      <h2 className="font-semibold text-blue-800">Løsning</h2>
                    </div>
                    <p className="text-sm text-blue-900">{caseStudy.solution}</p>
                  </CardContent>
                </Card>
              )}
              {caseStudy.result && (
                <Card className="border-green-200 bg-green-50/50">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Trophy className="h-4 w-4 text-green-600" />
                      <h2 className="font-semibold text-green-800">Resultat</h2>
                    </div>
                    <p className="text-sm text-green-900">{caseStudy.result}</p>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Technologies */}
            {caseStudy.technologies && caseStudy.technologies.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-3">
                  <Settings className="h-4 w-4 text-primary" />
                  <h2 className="font-semibold">Teknologier & Kompetencer</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {caseStudy.technologies.map((tech, idx) => (
                    <Badge key={idx} variant="secondary" className="text-sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Testimonial */}
            {caseStudy.testimonial && (
              <div className="mb-8">
                <Card className="bg-primary/5 border-l-4 border-primary">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Quote className="h-5 w-5 text-primary shrink-0" />
                      <div>
                        <p className="italic text-muted-foreground mb-2">
                          &ldquo;{caseStudy.testimonial}&rdquo;
                        </p>
                        {caseStudy.client && (
                          <p className="text-sm font-medium text-primary">— {caseStudy.client}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Back Button */}
            <Separator className="my-6" />
            <Link href="/about/cases">
              <Button variant="outline" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Tilbage til projekter
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
