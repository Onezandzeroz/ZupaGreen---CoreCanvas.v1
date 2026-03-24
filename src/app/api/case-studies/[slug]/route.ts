import { NextRequest, NextResponse } from 'next/server';
import { getCaseStudyBySlug } from '@/lib/content-reader';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const caseStudy = await getCaseStudyBySlug(slug);
    
    if (!caseStudy) {
      return NextResponse.json(
        { success: false, error: 'Case study not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: caseStudy
    });
  } catch (error) {
    console.error('Case study API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch case study' },
      { status: 500 }
    );
  }
}
