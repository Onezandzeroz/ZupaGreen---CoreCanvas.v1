import { NextRequest, NextResponse } from 'next/server';
import { 
  getTemplates, 
  getTemplateDefinition,
  getTemplateExample
} from '@/lib/content-generator';

// GET - List all templates or get specific template with field definitions
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const template = searchParams.get('template');
    
    // If specific template requested - return with field definitions
    if (template) {
      const definition = await getTemplateDefinition(template);
      if (!definition) {
        return NextResponse.json(
          { success: false, error: 'Template not found: ' + template },
          { status: 404 }
        );
      }
      
      // Also get the example file if available
      const exampleFile = await getTemplateExample(template);
      
      return NextResponse.json({
        success: true,
        data: {
          type: 'json',
          template: template,
          content: definition.rawContent,
          fields: definition.fields,
          exampleFile: exampleFile ? {
            content: exampleFile.content,
            path: exampleFile.path
          } : null
        }
      });
    }
    
    // Get all templates
    const templates = await getTemplates();
    
    return NextResponse.json({
      success: true,
      data: {
        json: templates
      }
    });
  } catch (error) {
    console.error('Error getting templates:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to get templates' },
      { status: 500 }
    );
  }
}
