'use client';

import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';

export default function CMSRedirectPage() {
  useEffect(() => {
    // Redirect to CMS with the correct port transformation
    window.location.href = '/?XTransformPort=3006';
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background">
      <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
      <h1 className="text-xl font-semibold mb-2">Redirecting to Content Studio CMS...</h1>
      <p className="text-muted-foreground">
        If you are not redirected automatically,{' '}
        <a href="/?XTransformPort=3006" className="text-primary underline">
          click here
        </a>
      </p>
    </div>
  );
}
