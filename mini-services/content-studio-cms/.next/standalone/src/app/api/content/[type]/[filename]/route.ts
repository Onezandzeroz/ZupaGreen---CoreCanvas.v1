import { NextRequest, NextResponse } from 'next/server';
import { 
  readContentByType, 
  deleteContentByType 
} from '@/lib/content-generator';

// GET - Read specific content file by type
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ type: string; filename: string }> }
) {
  try {
    const { type, filename } = await params;
    
    const content = await readContentByType(type, filename);
    
    return new NextResponse(content, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('Error reading content:', error);
    return NextResponse.json(
      { success: false, error: 'Content not found' },
      { status: 404 }
    );
  }
}

// DELETE - Delete specific content file by type
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ type: string; filename: string }> }
) {
  try {
    const { type, filename } = await params;
    
    await deleteContentByType(type, filename);
    
    return NextResponse.json({
      success: true,
      message: 'Content deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting content:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete content' },
      { status: 500 }
    );
  }
}
