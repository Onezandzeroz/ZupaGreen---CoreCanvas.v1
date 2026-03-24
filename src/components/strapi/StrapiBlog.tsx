// src/components/strapi/StrapiBlog.tsx
import React, { useState, useEffect } from 'react';
import { getPosts, StrapiPost } from '@/lib/strapi';
import Link from 'next/link';
import Image from 'next/image';
import './StrapiBlog.css';

const StrapiBlog = () => {
  const [posts, setPosts] = useState<StrapiPost[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await getPosts();
        setPosts(response.data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <div className="strapi-loading">Loading...</div>;
  if (error) return <div className="strapi-error">Error: {error}</div>;

  return (
    <div className="strapi-blog-container">
      <div className="strapi-posts-grid">
        {posts.map(post => (
          <div key={post.id} className="strapi-post-card">
            {post.image && (
              <div className="strapi-post-image-container">
                <Image 
                  src={`${process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337'}${post.image.data.attributes.url}`} 
                  alt={post.image.data.attributes.alternativeText || post.title}
                  width={400}
                  height={200}
                  className="strapi-post-image"
                />
              </div>
            )}
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <Link href={`/blog/${post.slug}`} className="strapi-read-more">
              Read More
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StrapiBlog;