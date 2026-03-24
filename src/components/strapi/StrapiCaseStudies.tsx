// src/components/strapi/StrapiCaseStudies.tsx
import React, { useState, useEffect } from 'react';
import { getCaseStudies, StrapiCaseStudy } from '@/lib/strapi';
import Link from 'next/link';
import Image from 'next/image';
import './StrapiCaseStudies.css';

const StrapiCaseStudies = () => {
  const [caseStudies, setCaseStudies] = useState<StrapiCaseStudy[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCaseStudies = async () => {
      try {
        const response = await getCaseStudies();
        setCaseStudies(response.data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCaseStudies();
  }, []);

  if (loading) return <div className="strapi-loading">Loading...</div>;
  if (error) return <div className="strapi-error">Error: {error}</div>;

  return (
    <div className="strapi-case-studies-container">
      <div className="strapi-case-studies-grid">
        {caseStudies.map(study => (
          <div key={study.id} className="strapi-case-study-card">
            {study.image && (
              <div className="strapi-case-study-image-container">
                <Image 
                  src={`${process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337'}${study.image.data.attributes.url}`} 
                  alt={study.image.data.attributes.alternativeText || study.title}
                  width={400}
                  height={200}
                  className="strapi-case-study-image"
                />
              </div>
            )}
            <h3>{study.title}</h3>
            <h4>{study.year}</h4>
            <p>{study.description}</p>
            <Link href={`/case-studies/${study.slug}`} className="strapi-view-details">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StrapiCaseStudies;