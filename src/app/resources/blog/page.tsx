'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  User, 
  ArrowRight, 
  Tag, 
  Clock, 
  Linkedin, 
  Briefcase, 
  TrendingUp,
  BookOpen,
  Newspaper,
  ExternalLink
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

const placeholderPosts: NewsPost[] = [
  {
    id: 1,
    title: "Ny ventilationsteknologi introduceret",
    slug: "ny-ventilationsteknologi-introduceret",
    excerpt: "Vi introducerer den nyeste ventilationsteknologi på det danske marked for bedre indeklima og energibesparelse.",
    image: null,
    publishedTime: new Date().toISOString(),
    author: "Deber Ventilation",
    content: "",
    tags: ["teknologi", "innovation"],
    featured: true,
    category: "Branchenyheder"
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
    featured: false,
    category: "Guider"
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
    featured: false,
    category: "Faglige emner"
  }
];

// Job postings placeholder
const jobPlaceholders = [
  {
    title: "Servicetekniker søges",
    location: "Fredericia",
    type: "Fuldtid",
    description: "Vi søger en erfaren servicetekniker til vores team i Fredericia."
  },
  {
    title: "Ventilationsmontør",
    location: "Aarhus",
    type: "Fuldtid",
    description: "Er du montør med erfaring inden for ventilation? Så vil vi gerne høre fra dig."
  }
];

// Industry news placeholder
const industryNews = [
  {
    title: "Nye krav til energimærkning af bygninger",
    source: "Bygge & Anlæg",
    date: "2024",
    excerpt: "EU indfører skærpede krav til energimærkning som påvirker ventilationssektoren."
  },
  {
    title: "Bæredygtig ventilation i fokus",
    source: "Ventilation i Dag",
    date: "2024",
    excerpt: "Branchen fokuserer mere på bæredygtige løsninger og CO2-reduktion."
  }
];

export default function BlogPage() {
  const [posts, setPosts] = useState<NewsPost[]>(placeholderPosts);
  const [loading, setLoading] = useState(true);
  const [usingPlaceholder, setUsingPlaceholder] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'news' | 'guides' | 'jobs'>('all');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('/api/content/news');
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

  // Group posts by featured
  const featuredPosts = posts.filter(p => p.featured);
  const regularPosts = posts.filter(p => !p.featured);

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
            <span className="text-muted-foreground">Blog & Guides</span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#276084] to-[#1e4a66] text-white py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Blog & Guides
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Følg med i vores seneste nyheder, branchetrends, faglige guides og jobmuligheder.
            </p>
            
            {/* LinkedIn Link */}
            <a 
              href="https://dk.linkedin.com/company/deber-ventilation" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full transition-colors"
            >
              <Linkedin className="h-5 w-5" />
              Følg os på LinkedIn
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Quick Navigation Tabs */}
      <section className="bg-white border-b sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 py-4 overflow-x-auto">
            <Button 
              variant={activeTab === 'all' ? 'default' : 'ghost'} 
              size="sm"
              onClick={() => setActiveTab('all')}
              className={activeTab === 'all' ? 'bg-primary text-primary-foreground' : ''}
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Alle
            </Button>
            <Button 
              variant={activeTab === 'news' ? 'default' : 'ghost'} 
              size="sm"
              onClick={() => setActiveTab('news')}
              className={activeTab === 'news' ? 'bg-primary text-primary-foreground' : ''}
            >
              <Newspaper className="h-4 w-4 mr-2" />
              Branchenyheder
            </Button>
            <Button 
              variant={activeTab === 'guides' ? 'default' : 'ghost'} 
              size="sm"
              onClick={() => setActiveTab('guides')}
              className={activeTab === 'guides' ? 'bg-primary text-primary-foreground' : ''}
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              Faglige emner
            </Button>
            <Button 
              variant={activeTab === 'jobs' ? 'default' : 'ghost'} 
              size="sm"
              onClick={() => setActiveTab('jobs')}
              className={activeTab === 'jobs' ? 'bg-primary text-primary-foreground' : ''}
            >
              <Briefcase className="h-4 w-4 mr-2" />
              Jobmuligheder
            </Button>
          </div>
        </div>
      </section>

      {/* Job Opportunities Section */}
      {(activeTab === 'all' || activeTab === 'jobs') && (
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Jobmuligheder</h2>
                <p className="text-muted-foreground">Bliv en del af vores team</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {jobPlaceholders.map((job, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{job.title}</CardTitle>
                        <CardDescription className="flex items-center gap-4 mt-1">
                          <span>{job.location}</span>
                          <Badge variant="secondary">{job.type}</Badge>
                        </CardDescription>
                      </div>
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Åben</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{job.description}</p>
                    <Link href="/contact">
                      <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                        Søg stilling <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="mt-6 text-center">
              <a 
                href="https://dk.linkedin.com/company/deber-ventilation/jobs" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:underline"
              >
                Se alle ledige stillinger på LinkedIn
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Industry News Section */}
      {(activeTab === 'all' || activeTab === 'news') && (
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Newspaper className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Nyt i branchen</h2>
                <p className="text-muted-foreground">Seneste nyheder fra ventilationsbranchen</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {industryNews.map((news, index) => (
                <Card key={index} className="border-l-4 border-l-primary hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Badge variant="outline">{news.source}</Badge>
                      <span>{news.date}</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{news.title}</h3>
                    <p className="text-muted-foreground">{news.excerpt}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {loading ? (
        <div className="text-center py-16">Indlæser artikler...</div>
      ) : (
        <>
          {/* Featured Posts */}
          {(activeTab === 'all' || activeTab === 'guides') && featuredPosts.length > 0 && (
            <section className="py-12 bg-muted/50">
              <div className="container mx-auto px-4">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Faglige Artikler</h2>
                    <p className="text-muted-foreground">Guider og fagligt indhold om ventilation</p>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8">
                  {featuredPosts.map((post) => (
                    <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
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
                        <div className="flex items-center gap-2 mb-2">
                          {post.category && (
                            <Badge className="bg-primary text-primary-foreground">{post.category}</Badge>
                          )}
                          <Badge variant="secondary">Fremhævet</Badge>
                        </div>
                        <CardTitle className="text-xl">{post.title}</CardTitle>
                        <CardDescription className="text-base line-clamp-2">{post.excerpt}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(post.publishedTime).toLocaleDateString('da-DK', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            {post.author}
                          </span>
                        </div>
                        {post.tags && post.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {post.tags.map((tag, idx) => (
                              <Badge key={idx} variant="outline">{tag}</Badge>
                            ))}
                          </div>
                        )}
                        {!usingPlaceholder ? (
                          <Link href={`/resources/blog/${post.slug}`} className="inline-flex items-center text-primary hover:underline font-medium">
                            Læs artikel <ArrowRight className="ml-1 h-4 w-4" />
                          </Link>
                        ) : (
                          <span className="text-muted-foreground italic text-sm">Kommer snart</span>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* All Posts */}
          {(activeTab === 'all' || activeTab === 'guides') && (
            <section className="py-12 bg-white">
              <div className="container mx-auto px-4">
                <h2 className="text-2xl font-bold mb-8">Alle Artikler</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {(regularPosts.length > 0 ? regularPosts : posts).map((post) => (
                    <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                      <div className="h-40 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center overflow-hidden">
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
                      <CardHeader className="pb-2">
                        {post.category && (
                          <Badge variant="outline" className="w-fit text-xs mb-2">{post.category}</Badge>
                        )}
                        <CardTitle className="text-lg line-clamp-2">{post.title}</CardTitle>
                        <CardDescription className="line-clamp-2 text-sm">{post.excerpt}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(post.publishedTime).toLocaleDateString('da-DK')}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {post.author}
                          </span>
                        </div>
                        {post.tags && post.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-3">
                            {post.tags.slice(0, 2).map((tag, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">{tag}</Badge>
                            ))}
                          </div>
                        )}
                        {!usingPlaceholder ? (
                          <Link href={`/resources/blog/${post.slug}`} className="inline-flex items-center text-primary hover:underline text-sm font-medium">
                            Læs mere <ArrowRight className="ml-1 h-3 w-3" />
                          </Link>
                        ) : (
                          <span className="text-muted-foreground italic text-sm">Kommer snart</span>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {/* LinkedIn CTA Section */}
      <section className="py-12 bg-[#0077b5]/10 border-y border-[#0077b5]/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Linkedin className="h-12 w-12 text-[#0077b5] mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-3">Følg os på LinkedIn</h2>
            <p className="text-muted-foreground mb-6">
              Få de seneste opdateringer om virksomheden, projekter, branchenyheder og jobmuligheder direkte i dit feed.
            </p>
            <a 
              href="https://dk.linkedin.com/company/deber-ventilation" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0077b5] hover:bg-[#0077b5]/90 text-white px-6 py-3 rounded-full transition-colors font-medium"
            >
              <Linkedin className="h-5 w-5" />
              Følg Deber Ventilation
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#276084] to-[#1e4a66] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              Har du spørgsmål?
            </h2>
            <p className="text-xl mb-8 text-white/90">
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
