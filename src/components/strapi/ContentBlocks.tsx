// src/components/strapi/ContentBlocks.tsx
'use client';

import { useEffect, useState } from 'react';
import { getPosts, getCaseStudies, StrapiPost, StrapiCaseStudy } from '@/lib/strapi';
import Link from 'next/link';
import { StrapiImage } from './StrapiImage';

// Placeholder content for when API is not available
const placeholderPosts = [
  {
    id: 1,
    title: "Kommer snart: Ny ventilationsteknologi",
    slug: "kommer-snart-ny-ventilationsteknologi",
    excerpt: "Vi arbejder på at introducere den nyeste ventilationsteknologi på det danske marked.",
    image: null,
    publishedTime: new Date().toISOString(),
    author: "Deber Ventilation",
    content: ""
  },
  {
    id: 2,
    title: "Energibesparelse med moderne ventilation",
    slug: "energibesparelse-med-moderne-ventilation",
    excerpt: "Lær hvordan moderne ventilationsanlæg kan reducere dit energiforbrug markant.",
    image: null,
    publishedTime: new Date().toISOString(),
    author: "Deber Ventilation",
    content: ""
  },
  {
    id: 3,
    title: "Indeklima i kontormiljøer",
    slug: "indeklima-i-kontormiljoer",
    excerpt: "Optimalt indeklima er afgørende for produktivitet og trivsel på arbejdspladsen.",
    image: null,
    publishedTime: new Date().toISOString(),
    author: "Deber Ventilation",
    content: ""
  }
];

const placeholderCaseStudies = [
  {
    id: 1,
    title: "Kontorventilation i København",
    description: "Komplet ventilationsløsning til nyt kontorbyggeri i København.",
    slug: "kontorventilation-i-kobenhavn",
    year: new Date().toISOString().split('T')[0],
    type: "Kontor",
    category: "commercial",
    image: null,
    technologies: ["Balanceret ventilation", "Automatik"]
  },
  {
    id: 2,
    title: "Industriventilation i Aarhus",
    description: "Specialiseret industriventilation til produktionsfacilitet i Aarhus.",
    slug: "industriventilation-i-aarhus",
    year: new Date().toISOString().split('T')[0],
    type: "Industri",
    category: "industrial",
    image: null,
    technologies: ["Procesventilation", "Filtrering"]
  }
];

export const LatestPostsBlock = () => {
  const [posts, setPosts] = useState<StrapiPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [usingPlaceholder, setUsingPlaceholder] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        console.log('Fetching posts from:', process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337/api');
        const response = await getPosts();
        console.log('Posts response:', response);
        setPosts(response.data.slice(0, 3));
        setUsingPlaceholder(false);
      } catch (err: any) {
        console.error('Error fetching posts:', err);
        setError(err.message);
        // Use placeholder content when API is not available
        setPosts(placeholderPosts as any);
        setUsingPlaceholder(true);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <div className="text-center py-8">Indlæser nyheder...</div>;
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {posts.map(post => (
        <div key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden tech-card">
          <div className="h-48 overflow-hidden">
            <StrapiImage 
              image={post.image}
              fallbackAlt={post.title}
              width={400}
              height={200}
              className="w-full h-full"
              fallbackText="Billede kommer snart"
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2 tech-heading">{post.title}</h3>
            <p className="text-gray-600 mb-4 tech-text">{post.excerpt}</p>
            {usingPlaceholder ? (
              <span className="text-gray-500 italic">Kommer snart</span>
            ) : (
              <Link href={`/blog/${post.slug}`} className="text-blue-600 hover:underline">
                Læs mere
              </Link>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export const FeaturedCaseStudiesBlock = () => {
  const [caseStudies, setCaseStudies] = useState<StrapiCaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [usingPlaceholder, setUsingPlaceholder] = useState(false);

  useEffect(() => {
    const fetchCaseStudies = async () => {
      try {
        console.log('Fetching case studies from:', process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337/api');
        const response = await getCaseStudies();
        console.log('Case studies response:', response);
        setCaseStudies(response.data.slice(0, 2));
        setUsingPlaceholder(false);
      } catch (err: any) {
        console.error('Error fetching case studies:', err);
        setError(err.message);
        // Use placeholder content when API is not available
        setCaseStudies(placeholderCaseStudies as any);
        setUsingPlaceholder(true);
      } finally {
        setLoading(false);
      }
    };

    fetchCaseStudies();
  }, []);

  if (loading) return <div className="text-center py-8">Indlæser projekter...</div>;
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {caseStudies.map(study => (
        <div key={study.id} className="bg-white rounded-lg shadow-md overflow-hidden tech-card">
          <div className="h-64 overflow-hidden">
            <StrapiImage 
              image={study.image}
              fallbackAlt={study.title}
              width={600}
              height={300}
              className="w-full h-full"
              fallbackText="Billede kommer snart"
            />
          </div>
          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-semibold tech-heading">{study.title}</h3>
              <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                {study.year}
              </span>
            </div>
            <p className="text-gray-600 mb-4 tech-text">{study.description}</p>
            {usingPlaceholder ? (
              <span className="text-gray-500 italic">Kommer snart</span>
            ) : (
              <Link href={`/case-studies/${study.slug}`} className="text-blue-600 hover:underline">
                Se projekt
              </Link>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};