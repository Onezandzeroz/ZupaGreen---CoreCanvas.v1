'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { 
  FileText, 
  Code, 
  FileJson, 
  Upload, 
  Trash2, 
  Copy, 
  Download, 
  Loader2,
  X,
  Image as ImageIcon,
  Video,
  Link,
  Plus,
  Eye,
  Save,
  Edit,
  Calendar,
  Hash,
  Type,
  AlignLeft,
  List,
  Users,
  Briefcase,
  Newspaper,
  MessageSquare,
  FolderOpen,
  Building2,
  Heart,
  Star,
  Settings,
  Package
} from 'lucide-react';
import { toast } from 'sonner';
import { ThemeToggle } from '@/components/theme-toggle';
import ReactMarkdown from 'react-markdown';

// Content types
type ContentType = 'json';

// Content item from API
interface ContentItem {
  name: string;
  path: string;
  type: string;
  contentType: 'news' | 'team' | 'case-studies' | 'testimonials';
  size: number;
  createdAt: string;
  modifiedAt: string;
  template?: string;
  image?: string;
}

// Attachment item from API
interface AttachmentItem {
  name: string;
  path: string;
  type: string;
  category: string;
  size: number;
  createdAt: string;
  modifiedAt: string;
  linkedContent?: string[];
}

// Template field from API
interface TemplateField {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'date' | 'select';
  required?: boolean;
  placeholder?: string;
  options?: string[];
  defaultValue?: string;
}

// Link item for content
interface LinkItem {
  id: string;
  url: string;
  title: string;
}

// Category configuration for attachments and content
const CATEGORY_CONFIG: Record<string, { label: string; icon: React.ReactNode; order: number }> = {
  'news': { 
    label: 'News', 
    icon: <Newspaper className="h-3.5 w-3.5" />,
    order: 1
  },
  'team': { 
    label: 'Team', 
    icon: <Users className="h-3.5 w-3.5" />,
    order: 2
  },
  'case-studies': { 
    label: 'Cases', 
    icon: <Briefcase className="h-3.5 w-3.5" />,
    order: 3
  },
  'testimonials': { 
    label: 'Testimonials', 
    icon: <MessageSquare className="h-3.5 w-3.5" />,
    order: 4
  },
  'general': { 
    label: 'General', 
    icon: <FolderOpen className="h-3.5 w-3.5" />,
    order: 5
  },
  'examples': { 
    label: 'Examples', 
    icon: <Star className="h-3.5 w-3.5" />,
    order: 6
  }
};

// Attachment Grid Component
function AttachmentGrid({ attachments, onDelete }: { attachments: AttachmentItem[]; onDelete: (filename: string) => void }) {
  // Group attachments by category
  const groupedAttachments = attachments.reduce((acc, item) => {
    const category = item.category || 'general';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(item);
    return acc;
  }, {} as Record<string, AttachmentItem[]>);

  // Sort categories by order (examples at the bottom)
  const sortedCategories = Object.keys(groupedAttachments).sort((a, b) => {
    const orderA = CATEGORY_CONFIG[a]?.order || 99;
    const orderB = CATEGORY_CONFIG[b]?.order || 99;
    return orderA - orderB;
  });

  return (
    <div className="divide-y divide-border/50">
      {sortedCategories.map((category, index) => {
        const config = CATEGORY_CONFIG[category] || { 
          label: category.charAt(0).toUpperCase() + category.slice(1), 
          icon: <FolderOpen className="h-3.5 w-3.5" />,
          order: 99
        };
        const items = groupedAttachments[category];

        return (
          <div key={category} className={`flex gap-4 ${index === 0 ? 'pt-0' : 'pt-4'} ${index < sortedCategories.length - 1 ? 'pb-4' : 'pb-0'}`}>
            {/* Category Label - Lean Sidebar */}
            <div className="w-28 flex-shrink-0 pt-1">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <span className="opacity-70">{config.icon}</span>
                <span className="text-xs font-medium uppercase tracking-wide">{config.label}</span>
              </div>
              <span className="text-[10px] text-muted-foreground/60 mt-0.5 block">
                {items.length} file{items.length !== 1 ? 's' : ''}
              </span>
            </div>

            {/* Attachments Row */}
            <div className="flex-1 flex flex-wrap gap-2">
              {items.map((item) => {
                const isImageFile = isImage(item.name);
                const isVideoFile = isVideo(item.name);

                return (
                  <div 
                    key={item.path} 
                    className="rounded border overflow-hidden group relative bg-card hover:border-primary/30 hover:shadow-sm transition-all"
                    style={{ width: 'calc(20% - 0.4rem)', minWidth: '100px', maxWidth: '140px' }}
                  >
                    {/* Preview - 3/4 size */}
                    <div className="aspect-[3/4] bg-muted flex items-center justify-center overflow-hidden">
                      {isImageFile ? (
                        <img 
                          src={item.path} 
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                      ) : isVideoFile ? (
                        <div className="flex flex-col items-center gap-0.5">
                          <Video className="h-6 w-6 text-red-500/70" />
                          <span className="text-[10px] text-muted-foreground">Video</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-0.5">
                          <FileText className="h-6 w-6 text-muted-foreground/70" />
                          <span className="text-[10px] text-muted-foreground">File</span>
                        </div>
                      )}
                    </div>
                    
                    {/* Info - Compact */}
                    <div className="px-1.5 py-1 border-t bg-card">
                      <p className="text-[10px] font-medium truncate" title={item.name}>{item.name}</p>
                      <p className="text-[9px] text-muted-foreground">{formatSize(item.size)}</p>
                    </div>

                    {/* Delete Button */}
                    <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="destructive"
                        size="sm"
                        className="h-5 w-5 p-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(item.name);
                        }}
                      >
                        <Trash2 className="h-2.5 w-2.5" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Content Grid Component - organized by category
function ContentGrid({ 
  contentList, 
  selectedContent,
  onSelect, 
  onEdit, 
  onDelete 
}: { 
  contentList: ContentItem[]; 
  selectedContent: string | null;
  onSelect: (item: ContentItem) => void;
  onEdit: (item: ContentItem) => void;
  onDelete: (item: ContentItem) => void;
}) {
  // Group content by contentType
  const groupedContent = contentList.reduce((acc, item) => {
    const category = item.contentType || 'general';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(item);
    return acc;
  }, {} as Record<string, ContentItem[]>);

  // Sort categories by order
  const sortedCategories = Object.keys(groupedContent).sort((a, b) => {
    const orderA = CATEGORY_CONFIG[a]?.order || 99;
    const orderB = CATEGORY_CONFIG[b]?.order || 99;
    return orderA - orderB;
  });

  return (
    <div className="divide-y divide-border/50">
      {sortedCategories.map((category, index) => {
        const config = CATEGORY_CONFIG[category] || { 
          label: category.charAt(0).toUpperCase() + category.slice(1), 
          icon: <FolderOpen className="h-3.5 w-3.5" />,
          order: 99
        };
        const items = groupedContent[category];

        return (
          <div key={category} className={`flex gap-4 ${index === 0 ? 'pt-0' : 'pt-4'} ${index < sortedCategories.length - 1 ? 'pb-4' : 'pb-0'}`}>
            {/* Category Label - Lean Sidebar */}
            <div className="w-28 flex-shrink-0 pt-1">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <span className="opacity-70">{config.icon}</span>
                <span className="text-xs font-medium uppercase tracking-wide">{config.label}</span>
              </div>
              <span className="text-[10px] text-muted-foreground/60 mt-0.5 block">
                {items.length} file{items.length !== 1 ? 's' : ''}
              </span>
            </div>

            {/* Content Items */}
            <div className="flex-1 flex flex-wrap gap-2">
              {items.map((item) => {
                const isSelected = selectedContent === item.name;
                const hasImage = item.image && isImage(item.image);
                
                return (
                  <div 
                    key={item.path} 
                    className={`rounded border overflow-hidden group relative bg-card hover:border-primary/30 hover:shadow-sm transition-all cursor-pointer ${
                      isSelected ? 'border-primary ring-1 ring-primary/30' : ''
                    }`}
                    onClick={() => onSelect(item)}
                    style={{ minWidth: '180px', maxWidth: '220px' }}
                  >
                    {/* Thumbnail or Icon Header */}
                    {hasImage ? (
                      <div className="h-16 bg-muted flex items-center justify-center overflow-hidden">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                      </div>
                    ) : (
                      <div className="h-10 px-3 py-2 border-b bg-muted/30 flex items-center gap-2">
                        <span className="opacity-70">{CONTENT_TYPE_ICONS[item.contentType] || <FileJson className="h-4 w-4" />}</span>
                        <p className="text-xs font-medium truncate flex-1" title={item.name}>{item.name.replace('.json', '')}</p>
                      </div>
                    )}
                    
                    {/* Info */}
                    <div className="px-3 py-2">
                      {hasImage && (
                        <p className="text-xs font-medium truncate mb-1" title={item.name}>{item.name.replace('.json', '')}</p>
                      )}
                      <p className="text-[10px] text-muted-foreground">
                        {formatSize(item.size)} • {item.template || 'unknown'}
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity flex gap-0.5">
                      <Button
                        variant="secondary"
                        size="sm"
                        className="h-5 w-5 p-0"
                        onClick={(e) => { e.stopPropagation(); onEdit(item); }}
                        title="Edit"
                      >
                        <Edit className="h-2.5 w-2.5" />
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="h-5 w-5 p-0"
                        onClick={(e) => { e.stopPropagation(); onDelete(item); }}
                        title="Delete"
                      >
                        <Trash2 className="h-2.5 w-2.5" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Template type display names
const TEMPLATE_DISPLAY_NAMES: Record<string, string> = {
  'news-post': '📰 News Post',
  'team-member': '👤 Team Member',
  'case-study': '📁 Case Study',
  'testimonial': '💬 Testimonial'
};

// Content type icons
const CONTENT_TYPE_ICONS: Record<string, React.ReactNode> = {
  'news': <Newspaper className="h-4 w-4" />,
  'team': <Users className="h-4 w-4" />,
  'case-studies': <Briefcase className="h-4 w-4" />,
  'testimonials': <MessageSquare className="h-4 w-4" />
};

// Field type to icon mapping
const getFieldIcon = (type: string) => {
  switch (type) {
    case 'text': return <Type className="h-4 w-4" />;
    case 'textarea': return <AlignLeft className="h-4 w-4" />;
    case 'number': return <Hash className="h-4 w-4" />;
    case 'date': return <Calendar className="h-4 w-4" />;
    case 'select': return <List className="h-4 w-4" />;
    default: return <FileText className="h-4 w-4" />;
  }
};

// Field type color mapping
const getFieldTypeColor = (type: string) => {
  switch (type) {
    case 'text': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
    case 'textarea': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
    case 'number': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
    case 'date': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
    case 'select': return 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400';
    default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
  }
};

// Format file size
const formatSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

// Check if file is image
const isImage = (name: string) => /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(name);

// Check if file is video
const isVideo = (name: string) => /\.(mp4|webm|mov|avi)$/i.test(name);

export default function ContentStudioCMS() {
  // State
  const [activeTab, setActiveTab] = useState('create');
  const [template, setTemplate] = useState<string>('news-post');
  const [templateFields, setTemplateFields] = useState<TemplateField[]>([]);
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});
  const [filename, setFilename] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [savedContent, setSavedContent] = useState('');
  const [savedContentData, setSavedContentData] = useState<Record<string, unknown> | null>(null);
  const [savedContentTemplate, setSavedContentTemplate] = useState<string | null>(null);
  
  // Attachment state
  const [selectedAttachments, setSelectedAttachments] = useState<string[]>([]);
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [newLinkTitle, setNewLinkTitle] = useState('');
  
  // Data from API
  const [contentList, setContentList] = useState<ContentItem[]>([]);
  const [attachments, setAttachments] = useState<AttachmentItem[]>([]);
  const [templates, setTemplates] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false); // Track if we're editing existing content
  
  // Preview state
  const [selectedContent, setSelectedContent] = useState<string | null>(null);
  const [previewContent, setPreviewContent] = useState<string>('');
  const [selectedContentTemplate, setSelectedContentTemplate] = useState<string | null>(null);
  const [selectedContentData, setSelectedContentData] = useState<Record<string, unknown> | null>(null);
  const [selectedContentType, setSelectedContentType] = useState<string | null>(null);
  const [createPreviewMode, setCreatePreviewMode] = useState<'code' | 'live'>('live');
  const [contentPreviewMode, setContentPreviewMode] = useState<'code' | 'live'>('live');
  const [selectedTemplateForPreview, setSelectedTemplateForPreview] = useState<string | null>(null);
  const [templatePreviewData, setTemplatePreviewData] = useState<{example: Record<string, unknown>; description: string} | null>(null);

  // Fetch templates
  const fetchTemplates = useCallback(async () => {
    try {
      const res = await fetch('/api/templates');
      const data = await res.json();
      if (data.success) {
        setTemplates(data.data.json || []);
      }
    } catch {
      toast.error('Failed to load templates');
    }
  }, []);

  // Fetch content list
  const fetchContentList = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/content');
      const data = await res.json();
      if (data.success) {
        setContentList(data.data);
      }
    } catch {
      toast.error('Failed to load content');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch attachments
  const fetchAttachments = useCallback(async () => {
    try {
      const res = await fetch('/api/upload');
      const data = await res.json();
      if (data.success) {
        setAttachments(data.data);
      }
    } catch {
      toast.error('Failed to load attachments');
    }
  }, []);

  // Initial load
  useEffect(() => {
    fetchTemplates();
    fetchContentList();
    fetchAttachments();
  }, [fetchTemplates, fetchContentList, fetchAttachments]);

  // Fetch template fields when template changes
  useEffect(() => {
    const fetchTemplateFields = async () => {
      if (template) {
        try {
          const res = await fetch(`/api/templates?template=${template}`);
          const data = await res.json();
          if (data.success && data.data.fields) {
            setTemplateFields(data.data.fields);
            // Only initialize field values with defaults if NOT editing existing content
            if (!isEditing) {
              const defaults: Record<string, string> = {};
              data.data.fields.forEach((field: TemplateField) => {
                defaults[field.name] = field.defaultValue || '';
              });
              setFieldValues(defaults);
            }
          }
        } catch {
          toast.error('Failed to load template fields');
        }
      }
    };
    fetchTemplateFields();
  }, [template, isEditing]);

  // Handle tab change
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    // Reset editing mode when switching away from create tab
    if (tab !== 'create') {
      setIsEditing(false);
    }
  };

  // Reset form for new content creation
  const handleNewContent = () => {
    setIsEditing(false);
    setFilename('');
    setSavedContent('');
    setSavedContentData(null);
    setSavedContentTemplate(null);
    setSelectedAttachments([]);
    setLinks([]);
    // Reset field values to defaults - will be populated by useEffect when template fields load
    if (templateFields.length > 0) {
      const defaults: Record<string, string> = {};
      templateFields.forEach((field) => {
        defaults[field.name] = field.defaultValue || '';
      });
      setFieldValues(defaults);
    }
  };

  // Calculate field completion progress
  const getCompletionProgress = () => {
    if (templateFields.length === 0) return 0;
    const filledFields = templateFields.filter(f => fieldValues[f.name]?.trim());
    return Math.round((filledFields.length / templateFields.length) * 100);
  };

  // Toggle attachment selection
  const toggleAttachment = (path: string) => {
    setSelectedAttachments(prev => {
      const isSelected = prev.includes(path);
      const newSelection = isSelected 
        ? prev.filter(p => p !== path)
        : [...prev, path];
      
      // Auto-populate image field when selecting an image attachment
      if (!isSelected) {
        const isImageFile = /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(path);
        if (isImageFile && templateFields.some(f => f.name === 'image')) {
          setFieldValues(prevValues => ({ ...prevValues, image: path }));
        }
      }
      
      return newSelection;
    });
  };

  // Add link
  const addLink = () => {
    if (!newLinkUrl.trim()) {
      toast.error('Please enter a URL');
      return;
    }
    
    setLinks(prev => [...prev, {
      id: Date.now().toString(),
      url: newLinkUrl,
      title: newLinkTitle || newLinkUrl
    }]);
    setNewLinkUrl('');
    setNewLinkTitle('');
    toast.success('Link added');
  };

  // Remove link
  const removeLink = (id: string) => {
    setLinks(prev => prev.filter(l => l.id !== id));
  };

  // Handle field value change
  const handleFieldChange = (fieldName: string, value: string) => {
    setFieldValues(prev => ({ ...prev, [fieldName]: value }));
  };

  // Save content
  const handleSave = async () => {
    const missingFields = templateFields.filter(f => f.required && !fieldValues[f.name]?.trim());
    if (missingFields.length > 0) {
      toast.error(`Please fill in: ${missingFields.map(f => f.label).join(', ')}`);
      return;
    }

    setIsSaving(true);
    try {
      const res = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contentType: 'json',
          template,
          fieldValues,
          filename: filename || undefined,
          attachments: selectedAttachments.length > 0 ? selectedAttachments : undefined,
          links: links.length > 0 ? links : undefined
        })
      });

      const data = await res.json();
      if (data.success) {
        setSavedContent(data.data.content);
        setSavedContentTemplate(template);
        try {
          setSavedContentData(JSON.parse(data.data.content));
        } catch {
          setSavedContentData(null);
        }
        
        toast.success(`Content saved as ${data.data.filename}`);
        fetchContentList();
        fetchAttachments();
        setFilename('');
        setIsEditing(false); // Reset editing mode after save
        const defaults: Record<string, string> = {};
        templateFields.forEach((field) => {
          defaults[field.name] = field.defaultValue || '';
        });
        setFieldValues(defaults);
        setSelectedAttachments([]);
        setLinks([]);
      } else {
        toast.error(data.error || 'Failed to save content');
      }
    } catch {
      toast.error('Failed to save content');
    } finally {
      setIsSaving(false);
    }
  };

  // View content
  const handleViewContent = async (item: ContentItem) => {
    try {
      const res = await fetch(`/api/content/${item.contentType}/${item.name}`);
      const content = await res.text();
      setSelectedContent(item.name);
      setPreviewContent(content);
      setSelectedContentTemplate(item.template || null);
      setSelectedContentType(item.contentType);
      
      try {
        const parsed = JSON.parse(content);
        setSelectedContentData(parsed);
      } catch {
        setSelectedContentData(null);
      }
    } catch {
      toast.error('Failed to load content');
    }
  };

  // Delete content
  const handleDeleteContent = async (item: ContentItem) => {
    if (!confirm(`Delete ${item.name}?`)) return;

    try {
      const res = await fetch(`/api/content/${item.contentType}/${item.name}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Content deleted');
        fetchContentList();
        if (selectedContent === item.name) {
          setSelectedContent(null);
          setPreviewContent('');
          setSelectedContentType(null);
        }
      }
    } catch {
      toast.error('Failed to delete content');
    }
  };

  // Edit content
  const handleEditContent = async (item: ContentItem) => {
    try {
      // Set editing mode BEFORE changing template to prevent field reset
      setIsEditing(true);
      
      const res = await fetch(`/api/content/${item.contentType}/${item.name}`);
      const content = await res.text();
      
      setSavedContent(content);
      setTemplate(item.template || 'news-post');
      setActiveTab('create');
      
      const filenameWithoutExt = item.name.replace('.json', '');
      setFilename(filenameWithoutExt);
      
      if (item.template) {
        setSavedContentTemplate(item.template);
        try {
          const jsonContent = JSON.parse(content);
          setSavedContentData(jsonContent);
          const parsedFieldValues: Record<string, string> = {};
          
          for (const [key, value] of Object.entries(jsonContent)) {
            if (Array.isArray(value)) {
              parsedFieldValues[key] = value.join(', ');
            } else if (typeof value === 'boolean') {
              parsedFieldValues[key] = value.toString();
            } else if (typeof value === 'number') {
              parsedFieldValues[key] = value.toString();
            } else {
              parsedFieldValues[key] = String(value || '');
            }
          }
          
          // Set field values directly (no need for setTimeout since isEditing is true)
          setFieldValues(parsedFieldValues);
        } catch {
          setSavedContentData(null);
        }
      }
      
      toast.success('Content loaded for editing');
    } catch {
      setIsEditing(false); // Reset on error
      toast.error('Failed to load content for editing');
    }
  };

  // Copy content
  const handleCopy = async (content: string) => {
    await navigator.clipboard.writeText(content);
    toast.success('Copied to clipboard');
  };

  // Download content
  const handleDownload = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Handle file upload
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.success) {
        toast.success(`File uploaded: ${data.data.filename}`);
        fetchAttachments();
        const uploadedPath = data.data.path;
        setSelectedAttachments(prev => [...prev, uploadedPath]);
        
        if (isImage(uploadedPath) && templateFields.some(f => f.name === 'image')) {
          setFieldValues(prevValues => ({ ...prevValues, image: uploadedPath }));
        }
      } else {
        toast.error(data.error || 'Failed to upload file');
      }
    } catch {
      toast.error('Failed to upload file');
    }

    e.target.value = '';
  };

  // Delete attachment
  const handleDeleteAttachment = async (filename: string) => {
    if (!confirm(`Delete ${filename}?`)) return;

    try {
      const res = await fetch(`/api/upload?filename=${filename}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Attachment deleted');
        fetchAttachments();
      }
    } catch {
      toast.error('Failed to delete attachment');
    }
  };

  // Handle template preview
  const handleTemplatePreview = async (templateName: string) => {
    setSelectedTemplateForPreview(templateName);
    
    try {
      const res = await fetch(`/api/templates?template=${templateName}`);
      const data = await res.json();
      if (data.success) {
        // Prefer the full example file if available (medium data richness)
        if (data.data.exampleFile) {
          try {
            const parsedExample = JSON.parse(data.data.exampleFile.content);
            const templateContent = data.data.content;
            let description = '';
            try {
              const templateParsed = JSON.parse(templateContent);
              description = templateParsed.description || '';
            } catch {
              description = 'Template example';
            }
            setTemplatePreviewData({
              example: parsedExample,
              description
            });
            return;
          } catch {
            // Fall through to use inline example
          }
        }
        
        // Fall back to inline example from template
        const content = data.data.content;
        try {
          const parsed = JSON.parse(content);
          setTemplatePreviewData({
            example: parsed.example || {},
            description: parsed.description || ''
          });
        } catch {
          setTemplatePreviewData({
            example: { rawContent: content },
            description: 'Template content'
          });
        }
      }
    } catch {
      toast.error('Failed to load template preview');
    }
  };

  // Render preview based on template type (Medium data richness)
  const renderPreview = (data: Record<string, unknown>, templateName: string) => {
    if (!data) return null;

    // Team member preview - Medium richness
    if (templateName === 'team-member') {
      const expertiseArr = Array.isArray(data.expertise) ? data.expertise : [];
      const certificationsArr = Array.isArray(data.certifications) ? data.certifications : [];
      const specialtiesArr = Array.isArray(data.specialties) ? data.specialties : [];
      
      return (
        <div className="p-5 bg-card rounded-lg space-y-4">
          <div className="flex items-start gap-4">
            {data.image && (
              <img 
                src={String(data.image)} 
                alt={String(data.name)} 
                className="w-28 h-28 rounded-full object-cover border-4 border-primary/20 shadow-md"
              />
            )}
            <div className="flex-1 space-y-1">
              <h4 className="font-bold text-xl">{String(data.name || 'Name')}</h4>
              <p className="text-primary font-semibold">{String(data.position || 'Position')}</p>
              {data.department && (
                <Badge variant="outline" className="mt-1">{String(data.department)}</Badge>
              )}
              {data.isLeader && (
                <Badge className="ml-2 bg-amber-500/10 text-amber-600 dark:text-amber-400">Leader</Badge>
              )}
            </div>
          </div>
          
          {data.bio && (
            <p className="text-sm text-muted-foreground leading-relaxed">{String(data.bio)}</p>
          )}
          
          <div className="grid grid-cols-2 gap-3 text-sm">
            {data.email && (
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">📧</span>
                <span className="truncate">{String(data.email)}</span>
              </div>
            )}
            {data.phone && (
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">📞</span>
                <span>{String(data.phone)}</span>
              </div>
            )}
            {data.experience && (
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">⏱️</span>
                <span>{String(data.experience)}</span>
              </div>
            )}
            {data.education && (
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">🎓</span>
                <span className="truncate">{String(data.education)}</span>
              </div>
            )}
          </div>
          
          {expertiseArr.length > 0 && (
            <div className="space-y-1">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Expertise</span>
              <div className="flex flex-wrap gap-1">
                {expertiseArr.map((skill: string, i: number) => (
                  <Badge key={i} variant="secondary" className="text-xs">{skill}</Badge>
                ))}
              </div>
            </div>
          )}
          
          {specialtiesArr.length > 0 && (
            <div className="space-y-1">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Specialties</span>
              <div className="flex flex-wrap gap-1">
                {specialtiesArr.map((spec: string, i: number) => (
                  <Badge key={i} variant="outline" className="text-xs">{spec}</Badge>
                ))}
              </div>
            </div>
          )}
          
          {certificationsArr.length > 0 && (
            <div className="space-y-1">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Certifications</span>
              <div className="flex flex-wrap gap-1">
                {certificationsArr.map((cert: string, i: number) => (
                  <Badge key={i} variant="outline" className="text-xs border-green-500/30 text-green-600 dark:text-green-400">{cert}</Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      );
    }

    // Case study preview - Medium richness
    if (templateName === 'case-study') {
      const technologiesArr = Array.isArray(data.technologies) ? data.technologies : [];
      
      return (
        <div className="p-5 bg-card rounded-lg space-y-4">
          {data.image && (
            <img 
              src={String(data.image)} 
              alt={String(data.title)} 
              className="w-full h-48 object-cover rounded-lg shadow-md"
            />
          )}
          
          <div className="space-y-2">
            <h4 className="font-bold text-xl">{String(data.title || 'Title')}</h4>
            <div className="flex flex-wrap gap-2">
              {data.category && <Badge variant="outline">{String(data.category)}</Badge>}
              {data.year && <Badge variant="secondary">{String(data.year)}</Badge>}
              {data.location && <Badge variant="outline" className="border-muted">{String(data.location)}</Badge>}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3 text-sm">
            {data.client && (
              <div>
                <span className="text-muted-foreground text-xs uppercase tracking-wide">Client</span>
                <p className="font-medium">{String(data.client)}</p>
              </div>
            )}
            {data.totalentreprenor && (
              <div>
                <span className="text-muted-foreground text-xs uppercase tracking-wide">Contractor</span>
                <p className="font-medium">{String(data.totalentreprenor)}</p>
              </div>
            )}
          </div>
          
          {data.challenge && (
            <div className="space-y-1">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Challenge</span>
              <p className="text-sm text-muted-foreground">{String(data.challenge)}</p>
            </div>
          )}
          
          {data.solution && (
            <div className="space-y-1">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Solution</span>
              <p className="text-sm text-muted-foreground">{String(data.solution)}</p>
            </div>
          )}
          
          {data.result && (
            <div className="space-y-1">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Result</span>
              <p className="text-sm text-muted-foreground">{String(data.result)}</p>
            </div>
          )}
          
          {technologiesArr.length > 0 && (
            <div className="space-y-1">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Technologies</span>
              <div className="flex flex-wrap gap-1">
                {technologiesArr.map((tech: string, i: number) => (
                  <Badge key={i} variant="secondary" className="text-xs">{tech}</Badge>
                ))}
              </div>
            </div>
          )}
          
          {data.testimonial && (
            <div className="mt-3 p-3 bg-muted/50 rounded-lg border-l-4 border-primary/50">
              <p className="text-sm italic text-muted-foreground">&quot;{String(data.testimonial)}&quot;</p>
            </div>
          )}
        </div>
      );
    }

    // News post preview - Medium richness
    if (templateName === 'news-post') {
      const tagsArr = Array.isArray(data.tags) ? data.tags : [];
      
      return (
        <div className="p-5 bg-card rounded-lg space-y-4">
          {data.image && (
            <img 
              src={String(data.image)} 
              alt={String(data.title)} 
              className="w-full h-44 object-cover rounded-lg shadow-md"
            />
          )}
          
          <div className="space-y-2">
            <h4 className="font-bold text-xl leading-tight">{String(data.title || 'Title')}</h4>
            {data.slug && (
              <p className="text-xs text-muted-foreground font-mono">/{String(data.slug)}</p>
            )}
          </div>
          
          {data.excerpt && (
            <p className="text-muted-foreground leading-relaxed">{String(data.excerpt)}</p>
          )}
          
          {data.content && (
            <div className="text-sm text-muted-foreground line-clamp-3">
              <ReactMarkdown>{String(data.content).replace(/<[^>]*>/g, '')}</ReactMarkdown>
            </div>
          )}
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <span>📅</span>
              <span>{data.publishedTime ? new Date(String(data.publishedTime)).toLocaleDateString('da-DK') : 'No date'}</span>
            </div>
            {data.author && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <span>✍️</span>
                <span>{String(data.author)}</span>
              </div>
            )}
          </div>
          
          {tagsArr.length > 0 && (
            <div className="space-y-1">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Tags</span>
              <div className="flex flex-wrap gap-1">
                {tagsArr.map((tag: string, i: number) => (
                  <Badge key={i} variant="secondary" className="text-xs">{tag}</Badge>
                ))}
              </div>
            </div>
          )}
          
          {data.featured && (
            <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400">⭐ Featured</Badge>
          )}
        </div>
      );
    }

    // Testimonial preview - Medium richness
    if (templateName === 'testimonial') {
      return (
        <div className="p-5 bg-card rounded-lg space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={`text-lg ${i < (Number(data.rating) || 5) ? 'text-yellow-500' : 'text-gray-300'}`}>★</span>
              ))}
            </div>
            {data.featured && (
              <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400">Featured</Badge>
            )}
          </div>
          
          <p className="italic text-base leading-relaxed">&quot;{String(data.content || 'Testimonial content')}&quot;</p>
          
          <div className="flex items-center gap-3 pt-2 border-t">
            {data.image && (
              <img src={String(data.image)} alt="" className="w-12 h-12 rounded-lg object-cover shadow-sm" />
            )}
            <div className="space-y-0.5">
              <p className="font-semibold">{String(data.name || 'Name')}</p>
              <p className="text-sm text-muted-foreground">{String(data.company || 'Company')}</p>
              {data.industry && (
                <Badge variant="outline" className="text-xs">{String(data.industry)}</Badge>
              )}
            </div>
          </div>
          
          <div className="text-sm text-muted-foreground">
            {data.year && <span>Year: {String(data.year)}</span>}
          </div>
        </div>
      );
    }

    // Default preview - show more fields
    return (
      <div className="p-4 bg-card rounded-lg space-y-3">
        {Object.entries(data).slice(0, 8).map(([key, value]) => (
          <div key={key} className="space-y-1">
            <span className="font-medium text-xs text-muted-foreground uppercase tracking-wide">{key}</span>
            <div className="text-sm">
              {Array.isArray(value) ? (
                <div className="flex flex-wrap gap-1">
                  {value.map((v: string, i: number) => (
                    <Badge key={i} variant="secondary" className="text-xs">{String(v)}</Badge>
                  ))}
                </div>
              ) : typeof value === 'boolean' ? (
                <Badge variant={value ? 'default' : 'outline'}>{value ? 'Yes' : 'No'}</Badge>
              ) : (
                <p className="truncate">{String(value)}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src="/logo.png" 
                alt="Deber Ventilation" 
                className="h-10 w-auto"
              />
              <div className="border-l pl-3 ml-1">
                <h1 className="text-xl font-bold text-primary">DeberVent CMS</h1>
                <p className="text-xs text-muted-foreground">Skabelonbaseret indholdsstyring</p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={handleTabChange}>
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="create">Create</TabsTrigger>
            <TabsTrigger value="content">Content ({contentList.length})</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="attachments">Attachments ({attachments.length})</TabsTrigger>
          </TabsList>

          {/* Create Tab */}
          <TabsContent value="create">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Input Form */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>{isEditing ? 'Edit Content' : 'Create Content'}</CardTitle>
                        <CardDescription>
                          {isEditing ? 'Modify the content fields below' : 'Select a template and fill in the fields'}
                        </CardDescription>
                      </div>
                      {isEditing && (
                        <Button variant="outline" size="sm" onClick={handleNewContent}>
                          <Plus className="h-4 w-4 mr-1" />
                          New
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Template Selection */}
                    <div className="space-y-2">
                      <Label>Template</Label>
                      <Select value={template} onValueChange={setTemplate}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {templates.map((t) => (
                            <SelectItem key={t} value={t}>
                              {TEMPLATE_DISPLAY_NAMES[t] || t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Filename */}
                    <div className="space-y-2">
                      <Label>Filename (optional)</Label>
                      <Input
                        placeholder="custom-filename (extension added automatically)"
                        value={filename}
                        onChange={(e) => setFilename(e.target.value)}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Template Fields */}
                <Card className="border-l-4 border-l-primary">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Template Fields</CardTitle>
                      <Badge variant="outline">
                        {templateFields.filter(f => fieldValues[f.name]?.trim()).length}/{templateFields.length} filled
                      </Badge>
                    </div>
                    <Progress value={getCompletionProgress()} className="h-2" />
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {templateFields.map((field) => (
                      <div key={field.name} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor={field.name} className="flex items-center gap-2">
                            {field.label}
                            {field.required && <span className="text-destructive">*</span>}
                          </Label>
                          <Badge variant="outline" className={`text-xs ${getFieldTypeColor(field.type)}`}>
                            {getFieldIcon(field.type)}
                            <span className="ml-1">{field.type}</span>
                          </Badge>
                        </div>
                        {field.type === 'text' && (
                          <Input
                            id={field.name}
                            placeholder={field.placeholder}
                            value={fieldValues[field.name] || ''}
                            onChange={(e) => handleFieldChange(field.name, e.target.value)}
                          />
                        )}
                        {field.type === 'textarea' && (
                          <Textarea
                            id={field.name}
                            placeholder={field.placeholder}
                            value={fieldValues[field.name] || ''}
                            onChange={(e) => handleFieldChange(field.name, e.target.value)}
                            rows={4}
                          />
                        )}
                        {field.type === 'number' && (
                          <Input
                            id={field.name}
                            type="number"
                            placeholder={field.placeholder}
                            value={fieldValues[field.name] || ''}
                            onChange={(e) => handleFieldChange(field.name, e.target.value)}
                          />
                        )}
                        {field.type === 'date' && (
                          <Input
                            id={field.name}
                            type="date"
                            value={fieldValues[field.name] || ''}
                            onChange={(e) => handleFieldChange(field.name, e.target.value)}
                          />
                        )}
                        {field.type === 'select' && field.options && (
                          <Select 
                            value={fieldValues[field.name] || ''} 
                            onValueChange={(v) => handleFieldChange(field.name, v)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
                            </SelectTrigger>
                            <SelectContent>
                              {field.options.map((opt) => (
                                <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Attachments */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Upload className="h-5 w-5" />
                      Attachments
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-2">
                      <input
                        type="file"
                        id="quick-upload"
                        className="hidden"
                        accept="image/*,video/*"
                        onChange={handleFileUpload}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => document.getElementById('quick-upload')?.click()}
                        className="flex-1"
                      >
                        <ImageIcon className="h-4 w-4 mr-2" />
                        Upload File
                      </Button>
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <Label className="text-sm">Select from Library</Label>
                      <ScrollArea className="h-[150px] rounded-md border">
                        {attachments.length === 0 ? (
                          <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                            No attachments uploaded yet
                          </div>
                        ) : (
                          <div className="p-2 space-y-1">
                            {attachments.map((item) => {
                              const isImageFile = isImage(item.name);
                              const isVideoFile = isVideo(item.name);
                              const isSelected = selectedAttachments.includes(item.path);
                              
                              return (
                                <div
                                  key={item.path}
                                  className={`flex items-center gap-2 p-2 rounded border cursor-pointer transition-colors ${
                                    isSelected ? 'bg-primary/10 border-primary' : 'hover:bg-muted'
                                  }`}
                                  onClick={() => toggleAttachment(item.path)}
                                >
                                  <Checkbox checked={isSelected} />
                                  <div className="w-8 h-8 rounded bg-muted flex items-center justify-center overflow-hidden flex-shrink-0">
                                    {isImageFile ? (
                                      <img src={item.path} alt={item.name} className="w-full h-full object-cover" />
                                    ) : isVideoFile ? (
                                      <Video className="h-4 w-4 text-red-500" />
                                    ) : (
                                      <FileText className="h-4 w-4 text-muted-foreground" />
                                    )}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm truncate">{item.name}</p>
                                    <p className="text-xs text-muted-foreground">{formatSize(item.size)}</p>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </ScrollArea>
                    </div>
                  </CardContent>
                </Card>

                <Button className="w-full" onClick={handleSave} disabled={isSaving}>
                  {isSaving ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Save Content
                    </>
                  )}
                </Button>
              </div>

              {/* Preview */}
              <Card className="lg:sticky lg:top-6 lg:self-start">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Preview</CardTitle>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center border rounded-lg p-1">
                        <Button
                          variant={createPreviewMode === 'code' ? 'secondary' : 'ghost'}
                          size="sm"
                          onClick={() => setCreatePreviewMode('code')}
                        >
                          <Code className="h-4 w-4" />
                        </Button>
                        <Button
                          variant={createPreviewMode === 'live' ? 'secondary' : 'ghost'}
                          size="sm"
                          onClick={() => setCreatePreviewMode('live')}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                      {savedContent && (
                        <>
                          <Button variant="outline" size="sm" onClick={() => handleCopy(savedContent)}>
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDownload(savedContent, 'content.json')}>
                            <Download className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[600px] rounded-md border bg-muted/30">
                    {savedContent ? (
                      createPreviewMode === 'code' ? (
                        <pre className="text-sm whitespace-pre-wrap font-mono p-4">{savedContent}</pre>
                      ) : savedContentData && savedContentTemplate ? (
                        <div className="p-4">
                          {renderPreview(savedContentData, savedContentTemplate)}
                        </div>
                      ) : (
                        <pre className="text-sm whitespace-pre-wrap font-mono p-4">{savedContent}</pre>
                      )
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                        <FileText className="h-12 w-12 mb-2 opacity-50" />
                        <p>No content saved yet</p>
                      </div>
                    )}
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Content Tab */}
          <TabsContent value="content">
            <Card>
              <CardHeader>
                <CardTitle>Saved Content</CardTitle>
                <CardDescription>
                  All content files organized by category
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  </div>
                ) : contentList.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                    <FileText className="h-12 w-12 mb-2 opacity-50" />
                    <p>No content saved yet</p>
                  </div>
                ) : (
                  <div className="grid lg:grid-cols-2 gap-4">
                    {/* Content Grid - Categorized */}
                    <ScrollArea className="h-[500px] rounded-md border">
                      <div className="p-4">
                        <ContentGrid 
                          contentList={contentList}
                          selectedContent={selectedContent}
                          onSelect={handleViewContent}
                          onEdit={handleEditContent}
                          onDelete={handleDeleteContent}
                        />
                      </div>
                    </ScrollArea>

                    {/* Content Preview */}
                    <div className="rounded-md border bg-muted/30">
                      <div className="flex items-center justify-between p-3 border-b">
                        <span className="text-sm font-medium">{selectedContent || 'Preview'}</span>
                        {previewContent && (
                          <div className="flex items-center gap-1">
                            <div className="flex items-center border rounded-md p-0.5">
                              <Button
                                variant={contentPreviewMode === 'code' ? 'secondary' : 'ghost'}
                                size="sm"
                                onClick={() => setContentPreviewMode('code')}
                              >
                                <Code className="h-3 w-3" />
                              </Button>
                              <Button
                                variant={contentPreviewMode === 'live' ? 'secondary' : 'ghost'}
                                size="sm"
                                onClick={() => setContentPreviewMode('live')}
                              >
                                <Eye className="h-3 w-3" />
                              </Button>
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => handleCopy(previewContent)}>
                              <Copy className="h-3 w-3" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleDownload(previewContent, selectedContent || 'content.json')}>
                              <Download className="h-3 w-3" />
                            </Button>
                          </div>
                        )}
                      </div>
                      <ScrollArea className="h-[440px]">
                        {previewContent ? (
                          contentPreviewMode === 'code' ? (
                            <pre className="text-sm whitespace-pre-wrap font-mono p-4">{previewContent}</pre>
                          ) : selectedContentData && selectedContentTemplate ? (
                            <div className="p-4">
                              {renderPreview(selectedContentData, selectedContentTemplate)}
                            </div>
                          ) : (
                            <pre className="text-sm whitespace-pre-wrap font-mono p-4">{previewContent}</pre>
                          )
                        ) : (
                          <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                            <FileText className="h-12 w-12 mb-2 opacity-50" />
                            <p>Select a file to preview</p>
                          </div>
                        )}
                      </ScrollArea>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Templates Tab */}
          <TabsContent value="templates">
            <Card>
              <CardHeader>
                <CardTitle>Templates</CardTitle>
                <CardDescription>
                  Available templates for content creation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  {templates.map((t) => (
                    <div
                      key={t}
                      className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                        selectedTemplateForPreview === t
                          ? 'bg-primary/10 border-primary'
                          : 'hover:bg-muted'
                      }`}
                      onClick={() => handleTemplatePreview(t)}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <FileJson className="h-5 w-5" />
                        <p className="font-medium">{TEMPLATE_DISPLAY_NAMES[t] || t}</p>
                      </div>
                      <p className="text-xs text-muted-foreground">Click to preview</p>
                    </div>
                  ))}
                </div>
                
                <Separator className="my-6" />
                
                {/* Template Preview */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Template Preview</h3>
                  {selectedTemplateForPreview && templatePreviewData ? (
                    <div className="space-y-4">
                      <p className="text-sm text-muted-foreground">{templatePreviewData.description}</p>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="rounded-lg border bg-muted/30 p-4">
                          <p className="text-xs font-medium text-muted-foreground mb-2">Example JSON:</p>
                          <pre className="text-sm whitespace-pre-wrap font-mono bg-background rounded-md p-4 border overflow-auto max-h-96">
                            {JSON.stringify(templatePreviewData.example, null, 2)}
                          </pre>
                        </div>
                        <div className="rounded-lg border p-4">
                          <p className="text-xs font-medium text-muted-foreground mb-3">Live Preview:</p>
                          {renderPreview(templatePreviewData.example, selectedTemplateForPreview)}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                      <Eye className="h-12 w-12 mb-2 opacity-50" />
                      <p>Select a template above to see a preview</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Attachments Tab */}
          <TabsContent value="attachments">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Attachments</CardTitle>
                    <CardDescription>Uploaded images and files organized by category</CardDescription>
                  </div>
                  <div>
                    <input
                      type="file"
                      id="attachment-upload"
                      className="hidden"
                      accept="image/*,video/*,.pdf"
                      onChange={handleFileUpload}
                    />
                    <Button onClick={() => document.getElementById('attachment-upload')?.click()}>
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {attachments.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                    <Upload className="h-12 w-12 mb-2 opacity-50" />
                    <p>No attachments uploaded yet</p>
                  </div>
                ) : (
                  <AttachmentGrid attachments={attachments} onDelete={handleDeleteAttachment} />
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Heart className="h-4 w-4 text-red-500" />
              <span>Udviklet for <span className="font-semibold text-foreground">Deber Ventilation</span> af <span className="font-semibold text-primary">AlphaAi Consult</span></span>
            </div>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Deber Ventilation
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
