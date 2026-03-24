import { NextResponse } from 'next/server';
import { getContentStats, checkContentAvailability } from '@/lib/content-reader';

export async function GET() {
  try {
    const [stats, status] = await Promise.all([
      getContentStats(),
      checkContentAvailability()
    ]);
    
    return NextResponse.json({
      success: true,
      data: {
        status,
        stats,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Content status API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to check content status' },
      { status: 500 }
    );
  }
}
