import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

// Technical keywords related to ventilation and technical subjects
const TECHNICAL_KEYWORDS = [
  'ventilation',
  'ventilationsanlæg',
  'indeklima',
  'luftkvalitet',
  'energioptimering',
  'varmegenvinding',
  'mekanisk ventilation',
  'naturlig ventilation',
  'affugtning',
  'befugtning',
  'industriventilation',
  'boligventilation',
  'komfortventilation',
  'filtrering',
  'luftskifte',
  'CO2',
  'fugt',
  'energi',
  'bæredygtighed',
  'teknisk',
  'installation',
  'service',
  'vedligehold',
  'projektering',
  'indregulering',
  'anlæg',
  'system',
  'løsning',
  'teknologi',
  'engineering',
  ' HVAC',
  'klima',
  'luft',
  'filter',
  'pumpe',
  'motor',
  'styring',
  'regulering',
  'måling',
  'overvågning',
  'effektivitet',
  'ydeevne',
  'kapacitet',
  'tryk',
  'flow',
  'temperatur',
  'luftfugtighed'
];

// Non-technical keywords to filter out (social content)
const NON_TECHNICAL_KEYWORDS = [
  'fodbold',
  'soccer',
  'sport',
  'hold',
  'kamp',
  'turnering',
  'mesterskab',
  'fest',
  'julefrokost',
  'sommerfest',
  'firmafest',
  'birthday',
  'fødselsdag',
  'team building',
  'social',
  'personale',
  'ansat',
  'ny medarbejder',
  'farvel',
  'velkommen',
  'gratulation',
  'tillykke',
  'celebration',
  'holiday',
  'weekend',
  'ferie',
  'fridag'
];

function isTechnicalContent(text: string): boolean {
  const lowerText = text.toLowerCase();

  // Check if it contains technical keywords
  const hasTechnicalKeywords = TECHNICAL_KEYWORDS.some(keyword =>
    lowerText.includes(keyword.toLowerCase())
  );

  // Check if it contains non-technical keywords (to filter out)
  const hasNonTechnicalKeywords = NON_TECHNICAL_KEYWORDS.some(keyword =>
    lowerText.includes(keyword.toLowerCase())
  );

  // Return true if it has technical keywords and no non-technical keywords
  return hasTechnicalKeywords && !hasNonTechnicalKeywords;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '6');

    // Create ZAI instance
    const zai = await ZAI.create();

    // Search for Deber Ventilation LinkedIn content
    const searchResult = await zai.functions.invoke("web_search", {
      query: "site:dk.linkedin.com/company/deber-ventilation ventilation teknisk",
      num: 20 // Get more results to have enough for filtering
    });

    if (!searchResult || !Array.isArray(searchResult)) {
      throw new Error('No search results found');
    }

    // Filter and transform the results
    const filteredPosts = searchResult
      .filter((result: { name: string; snippet: string }) => {
        // Filter for technical content only
        return isTechnicalContent(result.name + ' ' + result.snippet);
      })
      .slice(0, limit)
      .map((result: { name: string; snippet: string; date?: string; url?: string; host_name?: string }, index: number) => ({
        id: `linkedin-${index}`,
        title: result.name,
        excerpt: result.snippet,
        date: result.date || new Date().toISOString().split('T')[0],
        author: 'Deber Ventilation',
        category: 'LinkedIn',
        url: result.url,
        image: `/images/ventilation-${['installation', 'control', 'residential', 'industrial'][index % 4]}.jpg`, // Rotate through available images
        hostName: result.host_name
      }));

    return NextResponse.json({
      success: true,
      posts: filteredPosts,
      totalPosts: filteredPosts.length,
      source: 'LinkedIn'
    });

  } catch (error) {
    console.error('Error fetching LinkedIn posts:', error);

    // Return fallback data in case of error
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      posts: [],
      totalPosts: 0,
      source: 'Error'
    }, { status: 500 });
  }
}
