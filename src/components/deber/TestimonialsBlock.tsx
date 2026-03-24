'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Building, Calendar, Quote } from 'lucide-react';

interface Testimonial {
  id: string | number;
  name: string;
  company: string;
  content: string;
  rating: number;
  year: string;
  industry?: string;
  image: string | null;
  featured: boolean;
  order: number;
}

// Placeholder testimonials
const placeholderTestimonials: Testimonial[] = [
  {
    id: 1,
    name: "Hotel Haraldskær",
    company: "Hotel & Erhverv",
    content: "Deber Ventilation har leveret en professionel løsning der perfekt imødekommer vores komplekse ventilationsbehov på hotellet.",
    rating: 5,
    year: "2023",
    industry: "Hotel & Hospitality",
    image: null,
    featured: true,
    order: 1
  },
  {
    id: 2,
    name: "Region Syddanmark",
    company: "Sygehus",
    content: "Deber Ventilation har demonstreret høj ekspertise i kompleks sygehusventilation med strenge krav til luftkvalitet.",
    rating: 5,
    year: "2025",
    industry: "Sundhedsvæsen",
    image: null,
    featured: true,
    order: 2
  },
  {
    id: 3,
    name: "Chr. Hansen (Novonesis)",
    company: "Laboratorium",
    content: "En teknisk avanceret løsning der sikrer både sikkerhed og effektivitet i vores laboratorier.",
    rating: 5,
    year: "2025",
    industry: "Biotech",
    image: null,
    featured: true,
    order: 3
  }
];

export function TestimonialsBlock() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(placeholderTestimonials);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await fetch('/api/content/testimonials?featured=true&limit=3');
        const data = await response.json();
        if (data.success && data.data && data.data.length > 0) {
          setTestimonials(data.data);
        }
      } catch (error) {
        console.error('Error fetching testimonials:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  if (loading) {
    return <div className="text-center py-8">Indlæser kundeudtalelser...</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {testimonials.map((testimonial) => (
        <Card key={testimonial.id} className="text-center hover:shadow-lg transition-shadow bg-white">
          <CardHeader>
            {/* Company Logo/Image */}
            {testimonial.image && (
              <div className="mb-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-16 h-16 mx-auto object-contain rounded-lg"
                />
              </div>
            )}
            
            {/* Star Rating */}
            <div className="flex justify-center mb-3">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`h-5 w-5 ${
                    i < testimonial.rating 
                      ? 'text-yellow-400 fill-current' 
                      : 'text-gray-300'
                  }`} 
                />
              ))}
            </div>
            
            <CardTitle className="text-lg">{testimonial.name}</CardTitle>
            <CardDescription className="text-primary font-medium">
              {testimonial.company}
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            {/* Quote */}
            <div className="mb-4 relative">
              <Quote className="h-6 w-6 text-primary/20 absolute -top-2 -left-2" />
              <p className="italic text-muted-foreground pl-4">"{testimonial.content}"</p>
            </div>
            
            {/* Year and Industry Badges */}
            <div className="flex justify-center flex-wrap gap-2">
              <Badge variant="outline" className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {testimonial.year}
              </Badge>
              {testimonial.industry && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Building className="h-3 w-3" />
                  {testimonial.industry}
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
