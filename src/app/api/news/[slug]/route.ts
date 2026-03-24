import { NextRequest, NextResponse } from 'next/server';
import { getNewsPostBySlug } from '@/lib/content-reader';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const newsPost = await getNewsPostBySlug(slug);
    
    if (!newsPost) {
      return NextResponse.json(
        { success: false, error: 'News post not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: newsPost
    });
  } catch (error) {
    console.error('News API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch news post' },
      { status: 500 }
    );
  }
}
