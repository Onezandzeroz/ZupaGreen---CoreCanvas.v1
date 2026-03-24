'use client';

import { useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';

interface SearchParamsHandlerProps {
  setFieldValue: (field: string, value: string, validate?: boolean) => void;
  setShowScrollIndicator: (show: boolean) => void;
}

export function SearchParamsHandler({ setFieldValue, setShowScrollIndicator }: SearchParamsHandlerProps) {
  const searchParams = useSearchParams();
  const hasInitialized = useRef(false);

  useEffect(() => {
    // Skip if we've already initialized
    if (hasInitialized.current) return;

    // Ensure we're on the client side before accessing window
    if (typeof window === 'undefined') {
      return;
    }

    // Check if user came from navigation bar (direct navigation)
    const isFromNavigation = !document.referrer ||
      document.referrer.includes(window.location.hostname) &&
      !document.referrer.includes('#contact-form');

    // Safely get service parameter
    let serviceParam = null;
    try {
      serviceParam = searchParams.get('service');

      // Fallback: parse from URL directly if searchParams doesn't work
      if (!serviceParam) {
        const urlParams = new URLSearchParams(window.location.search);
        serviceParam = urlParams.get('service');
      }
    } catch (error) {
      console.warn('Failed to get service parameter:', error);
    }

    // Set the service field if we have a valid parameter
    if (serviceParam && typeof serviceParam === 'string') {
      try {
        const decodedService = decodeURIComponent(serviceParam);
        setFieldValue('service', decodedService, false); // Don't validate on initial set
      } catch (error) {
        console.warn('Failed to decode service parameter:', error);
        setFieldValue('service', serviceParam, false); // Don't validate on initial set
      }
    }

    // Handle scrolling to contact form
    const scrollToForm = () => {
      try {
        const element = document.getElementById('contact-form');
        if (element) {
          // Check if we should scroll to form (from links, not navigation)
          const hash = window.location.hash;
          const shouldScrollToForm = !isFromNavigation || hash === '#contact-form';

          if (shouldScrollToForm) {
            setTimeout(() => {
              // Calculate position 25vh above center of form
              const elementRect = element.getBoundingClientRect();
              const elementCenter = elementRect.top + (elementRect.height / 2);
              const vh25 = window.innerHeight * 0.25; // 25vh in pixels
              const scrollPosition = window.pageYOffset + elementCenter - vh25 - (window.innerHeight / 2);

              window.scrollTo({
                top: scrollPosition,
                behavior: 'smooth'
              });
            }, 300);
          }
        }
      } catch (error) {
        console.warn('Failed to scroll to form:', error);
      }
    };

    // Determine if we should scroll to form
    const hash = window.location.hash;
    const shouldScrollToForm = !isFromNavigation || hash === '#contact-form';

    // Show scroll indicator if user came from a link (not direct navigation)
    // This will guide them to the emergency contacts section
    const showIndicator = !isFromNavigation;

    console.log('Scroll indicator logic:', {
      isFromNavigation,
      hash,
      shouldScrollToForm,
      showIndicator
    });

    if (showIndicator) {
      console.log('Showing scroll indicator');
      setShowScrollIndicator(true); // Show the scroll indicator

      if (shouldScrollToForm) {
        scrollToForm();
      }

      // Hide the indicator after 10 seconds if not clicked
      setTimeout(() => {
        setShowScrollIndicator(false);
        console.log('Hiding scroll indicator after 10 seconds');
      }, 10000);
    } else {
      console.log('Not showing scroll indicator');
    }

    // Mark as initialized
    hasInitialized.current = true;
  }, [searchParams, setFieldValue, setShowScrollIndicator]);

  return null;
}
