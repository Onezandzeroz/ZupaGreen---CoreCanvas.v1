import { NextRequest, NextResponse } from 'next/server';
import { 
  getNewsPosts, 
  getTestimonials, 
  getCaseStudies, 
  getTeamMembers,
  getLeadership,
  checkContentAvailability,
  getContentStats
} from '@/lib/content-reader';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ type: string }> }
) {
  try {
    const { type } = await params;
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined;
    const featured = searchParams.get('featured') === 'true';
    
    let data;
    
    switch (type) {
      case 'news':
        data = await getNewsPosts(limit);
        break;
      case 'testimonials':
        data = await getTestimonials(limit, featured);
        break;
      case 'case-studies':
        data = await getCaseStudies(limit, featured);
        break;
      case 'team':
        data = await getTeamMembers(limit, false, searchParams.get('nonLeaders') === 'true');
        break;
      case 'leadership':
        data = await getLeadership(limit);
        break;
      case 'stats':
        data = await getContentStats();
        break;
      case 'status':
        data = await checkContentAvailability();
        break;
      default:
        return NextResponse.json(
          { success: false, error: `Unknown content type: ${type}` },
          { status: 400 }
        );
    }
    
    return NextResponse.json({
      success: true,
      data,
      meta: {
        type,
        count: Array.isArray(data) ? data.length : 1,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Content API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch content' },
      { status: 500 }
    );
  }
}
