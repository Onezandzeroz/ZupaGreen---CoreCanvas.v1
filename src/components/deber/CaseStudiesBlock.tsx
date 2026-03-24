'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface CaseStudy {
  id: string | number;
  title: string;
  slug: string;
  description?: string;
  year: string;
  type?: string;
  category: string;
  client?: string;
  location?: string;
  totalentreprenor?: string;
  projektering?: string;
  image: string | null;
  featured: boolean;
  order: number;
}

// Placeholder case studies
const placeholderCaseStudies: CaseStudy[] = [
  {
    id: 1,
    title: "Hotel Haraldskær Ventilation",
    slug: "hotel-haraldskaer-ventilation",
    description: "Komplet ventilationsløsning til historisk hotel med fokus på energioptimering.",
    year: "2023",
    type: "Hotel",
    category: "commercial",
    client: "Hotel Haraldskær",
    location: "Vejen",
    image: null,
    featured: true,
    order: 1
  },
  {
    id: 2,
    title: "Industriventilation DEME Offshore",
    slug: "industriventilation-deme-offshore",
    description: "Specialiseret industriventilation til offshore facilitet med strenge sikkerhedskrav.",
    year: "2024",
    type: "Industri",
    category: "industrial",
    client: "DEME Offshore",
    location: "Fredericia",
    image: null,
    featured: true,
    order: 2
  }
];

export function CaseStudiesBlock() {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>(placeholderCaseStudies);
  const [loading, setLoading] = useState(true);
  const [usingPlaceholder, setUsingPlaceholder] = useState(true);

  useEffect(() => {
    const fetchCaseStudies = async () => {
      try {
        const response = await fetch('/api/content/case-studies?featured=true&limit=2');
        const data = await response.json();
        if (data.success && data.data && data.data.length > 0) {
          setCaseStudies(data.data);
          setUsingPlaceholder(false);
        }
      } catch (error) {
        console.error('Error fetching case studies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCaseStudies();
  }, []);

  if (loading) {
    return <div className="text-center py-8">Indlæser projekter...</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {caseStudies.map((study) => (
        <Card key={study.id || study.slug || study.title} className="bg-white shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group">
          {/* Image Section */}
          <div className="h-48 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center overflow-hidden relative">
            {study.image ? (
              <img 
                src={study.image} 
                alt={study.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <span className="text-slate-400 text-sm">Billede kommer snart</span>
            )}
            {/* Category Badge */}
            <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
              {study.type || study.category}
            </Badge>
          </div>
          
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start gap-2">
              <CardTitle className="text-lg">{study.title}</CardTitle>
              <Badge variant="outline" className="shrink-0 text-xs">
                {study.year}
              </Badge>
            </div>
          </CardHeader>
          
          <CardContent className="pt-0">
            {/* Description */}
            {study.description && (
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {study.description}
              </p>
            )}
            
            {/* Project Details Grid */}
            <div className="text-xs text-muted-foreground mb-4 space-y-1.5">
              {/* Kunde | Location */}
              {(study.client || study.location) && (
                <div className="flex items-center gap-1">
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
            
            {/* Link */}
            {usingPlaceholder ? (
              <span className="text-slate-500 italic text-sm">Kommer snart</span>
            ) : (
              <Link 
                href={`/about/cases/${study.slug}`} 
                className="inline-flex items-center text-primary hover:underline text-sm font-medium"
              >
                Læs mere <ArrowRight className="ml-1 h-3 w-3" />
              </Link>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
