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
  Calendar, 
  User,
  AlertTriangle,
  Tag,
  Clock,
  Share2,
  Linkedin,
  Facebook,
  Twitter
} from 'lucide-react';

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
  category?: string;
}

export default function NewsArticlePage() {
  const params = useParams();
  const slug = params?.slug as string;
  
  const [article, setArticle] = useState<NewsPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticle = async () => {
      if (!slug) return;
      
      try {
        const response = await fetch(`/api/news/${slug}`);
        const data = await response.json();
        
        if (data.success && data.data) {
          setArticle(data.data);
        } else {
          setError('Artiklen blev ikke fundet.');
        }
      } catch (err) {
        console.error('Error fetching article:', err);
        setError('Kunne ikke indlæse artiklen.');
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Indlæser artikel...</p>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Artikel ikke fundet</h1>
          <p className="text-muted-foreground mb-4">{error || 'Den ønskede artikel kunne ikke findes.'}</p>
          <Link href="/resources/blog">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Tilbage til blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const readingTime = Math.max(1, Math.ceil(article.content.replace(/<[^>]*>/g, '').split(/\s+/).length / 200));

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <nav className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-primary hover:underline">Forside</Link>
            <span className="text-muted-foreground">/</span>
            <Link href="/resources" className="text-primary hover:underline">Ressourcer</Link>
            <span className="text-muted-foreground">/</span>
            <Link href="/resources/blog" className="text-primary hover:underline">Blog & Guides</Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-muted-foreground line-clamp-1">{article.title}</span>
          </div>
        </div>
      </nav>

      {/* Large Hero Image Section */}
      <section className="relative w-full h-[300px] md:h-[400px] lg:h-[450px] bg-gradient-to-br from-slate-100 to-slate-200">
        {article.image ? (
          <img 
            src={article.image} 
            alt={article.title}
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
                {article.category && (
                  <Badge className="bg-primary text-primary-foreground">
                    {article.category}
                  </Badge>
                )}
                {article.featured && (
                  <Badge className="bg-yellow-500 text-yellow-900">
                    Fremhævet
                  </Badge>
                )}
              </div>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-4 drop-shadow-lg">
                {article.title}
              </h1>
              <div className="flex flex-wrap gap-4 text-sm text-white/90">
                <span className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {article.author}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {new Date(article.publishedTime).toLocaleDateString('da-DK', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {readingTime} min læsning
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
            
            {/* Excerpt */}
            {article.excerpt && (
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed font-medium">
                {article.excerpt}
              </p>
            )}

            {/* Content */}
            {article.content && (
              <div 
                className="prose prose-lg max-w-none mb-8 prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-primary"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            )}

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-3">
                  <Tag className="h-4 w-4 text-primary" />
                  <h2 className="font-semibold">Tags</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag, idx) => (
                    <Badge key={idx} variant="secondary" className="text-sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Share Section */}
            <Card className="bg-muted/30 mb-8">
              <CardContent className="p-4">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <Share2 className="h-5 w-5 text-primary" />
                    <span className="font-medium">Del denne artikel</span>
                  </div>
                  <div className="flex gap-2">
                    <a 
                      href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}&title=${encodeURIComponent(article.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-[#0077b5] text-white rounded-full hover:bg-[#0077b5]/90 transition-colors"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a 
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-[#1877f2] text-white rounded-full hover:bg-[#1877f2]/90 transition-colors"
                    >
                      <Facebook className="h-5 w-5" />
                    </a>
                    <a 
                      href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}&text=${encodeURIComponent(article.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-[#1da1f2] text-white rounded-full hover:bg-[#1da1f2]/90 transition-colors"
                    >
                      <Twitter className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Back Button */}
            <Separator className="my-6" />
            <div className="flex items-center justify-between flex-wrap gap-4">
              <Link href="/resources/blog">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Tilbage til blog
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Kontakt os
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related CTA Section */}
      <section className="py-12 bg-gradient-to-r from-[#276084] to-[#1e4a66] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">
              Har du spørgsmål til artiklen?
            </h2>
            <p className="text-lg mb-6 text-white/90">
              Kontakt os for at høre mere om hvordan vi kan hjælpe med dit ventilationsprojekt.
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
