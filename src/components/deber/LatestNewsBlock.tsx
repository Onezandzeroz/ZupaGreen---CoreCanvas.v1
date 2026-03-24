'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, ArrowRight, Clock, Tag } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface NewsPost {
  id: string | number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string | null;
  publishedTime: string;
  author: string;
  tags: string[];
  featured: boolean;
}

// Placeholder content when API is not available
const placeholderPosts: NewsPost[] = [
  {
    id: 1,
    title: "Kommer snart: Ny ventilationsteknologi",
    slug: "kommer-snart-ny-ventilationsteknologi",
    excerpt: "Vi arbejder på at introducere den nyeste ventilationsteknologi på det danske marked.",
    image: null,
    publishedTime: new Date().toISOString(),
    author: "Deber Ventilation",
    content: "",
    tags: ["teknologi", "innovation"],
    featured: false
  },
  {
    id: 2,
    title: "Energibesparelse med moderne ventilation",
    slug: "energibesparelse-med-moderne-ventilation",
    excerpt: "Lær hvordan moderne ventilationsanlæg kan reducere dit energiforbrug markant.",
    image: null,
    publishedTime: new Date().toISOString(),
    author: "Deber Ventilation",
    content: "",
    tags: ["energi", "besparelse"],
    featured: false
  },
  {
    id: 3,
    title: "Indeklima i kontormiljøer",
    slug: "indeklima-i-kontormiljoer",
    excerpt: "Optimalt indeklima er afgørende for produktivitet og trivsel på arbejdspladsen.",
    image: null,
    publishedTime: new Date().toISOString(),
    author: "Deber Ventilation",
    content: "",
    tags: ["indeklima", "kontor"],
    featured: false
  }
];

export function LatestNewsBlock() {
  const [posts, setPosts] = useState<NewsPost[]>(placeholderPosts);
  const [loading, setLoading] = useState(true);
  const [usingPlaceholder, setUsingPlaceholder] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('/api/content/news?limit=3');
        const data = await response.json();
        if (data.success && data.data && data.data.length > 0) {
          setPosts(data.data);
          setUsingPlaceholder(false);
        }
      } catch (error) {
        console.error('Error fetching news:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return <div className="text-center py-8">Indlæser nyheder...</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {posts.map((post) => (
        <Card key={post.id} className="bg-white shadow-md overflow-hidden hover:shadow-lg transition-shadow group">
          {/* Image Section */}
          <div className="h-48 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center overflow-hidden">
            {post.image ? (
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <span className="text-slate-400 text-sm">Billede kommer snart</span>
            )}
          </div>
          
          <CardHeader>
            {/* Featured Badge */}
            {post.featured && (
              <Badge className="w-fit mb-2 bg-primary text-primary-foreground">
                Fremhævet
              </Badge>
            )}
            <CardTitle className="text-lg line-clamp-2">{post.title}</CardTitle>
            <CardDescription className="line-clamp-2">{post.excerpt}</CardDescription>
          </CardHeader>
          
          <CardContent>
            {/* Meta Information */}
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {new Date(post.publishedTime).toLocaleDateString('da-DK', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </span>
              <span className="flex items-center gap-1">
                <User className="h-4 w-4" />
                {post.author}
              </span>
            </div>
            
            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-4">
                {post.tags.slice(0, 3).map((tag, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    <Tag className="h-3 w-3 mr-1" />
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
            
            {/* Read More Link */}
            {usingPlaceholder ? (
              <span className="text-slate-500 italic text-sm">Kommer snart</span>
            ) : (
              <Link 
                href={`/resources/blog/${post.slug}`} 
                className="inline-flex items-center text-primary hover:underline font-medium"
              >
                Læs mere <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
