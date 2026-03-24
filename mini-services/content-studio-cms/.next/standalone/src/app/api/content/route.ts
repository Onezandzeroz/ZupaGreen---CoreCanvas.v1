import { NextRequest, NextResponse } from 'next/server';
import { 
  listContent, 
  saveContent, 
  getTemplateDefinition,
  buildContentFromTemplate,
  type ContentType 
} from '@/lib/content-generator';

// GET - List all content
export async function GET(request: NextRequest) {
  try {
    const content = await listContent();
    
    return NextResponse.json({
      success: true,
      data: content
    });
  } catch (error) {
    console.error('Error listing content:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to list content' },
      { status: 500 }
    );
  }
}

// POST - Save new content
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      contentType, 
      template, 
      filename, 
      fieldValues,
      content: rawContent,
      attachments,
      links
    } = body;
    
    if (!contentType) {
      return NextResponse.json(
        { success: false, error: 'Missing required field: contentType' },
        { status: 400 }
      );
    }
    
    let finalContent: string;
    
    if (template && fieldValues) {
      // Build content from template and field values
      const templateDef = await getTemplateDefinition(template);
      if (!templateDef) {
        return NextResponse.json(
          { success: false, error: 'Template not found: ' + template },
          { status: 404 }
        );
      }
      finalContent = buildContentFromTemplate(templateDef.rawContent, fieldValues, attachments, links, 'json');
    } else if (rawContent) {
      finalContent = rawContent;
    } else {
      return NextResponse.json(
        { success: false, error: 'Either template+fieldValues or content is required' },
        { status: 400 }
      );
    }
    
    // Generate filename if not provided
    const timestamp = Date.now();
    const slugName = fieldValues?.title || fieldValues?.name || fieldValues?.slug;
    const slugifiedName = slugName 
      ? slugName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
      : null;
    
    let finalFilename = filename || slugifiedName || `content_${timestamp}`;
    
    // Add template prefix if applicable
    if (template && !finalFilename.startsWith(template.split('-')[0] + '-')) {
      const templatePrefix = template.split('-')[0] + '-';
      finalFilename = templatePrefix + finalFilename;
    }
    
    // Save the content
    const savedPath = await saveContent(
      finalContent, 
      'json', 
      finalFilename,
      attachments,
      links,
      template
    );
    
    return NextResponse.json({
      success: true,
      data: {
        content: finalContent,
        filename: `${finalFilename}.json`,
        path: savedPath,
        type: contentType,
        attachmentCount: attachments?.length || 0,
        linkCount: links?.length || 0,
        template
      }
    });
  } catch (error) {
    console.error('Content save error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to save content' },
      { status: 500 }
    );
  }
}
