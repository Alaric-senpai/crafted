"use client"

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import TextEditor from '@/components/ui/text-editor'
import { EmailService } from '@/lib/email'
import {
  ArrowLeft,
  Save,
  Eye,
  Globe,
  Calendar,
  Tag,
  Image,
  Upload,
  FileText,
  Settings,
  Users,
} from 'lucide-react'
import Link from 'next/link'
import { toast } from 'sonner'

interface BlogPost {
  title: string
  slug: string
  excerpt: string
  content: string
  status: 'draft' | 'published' | 'scheduled'
  category: string
  tags: string[]
  featuredImage: string
  publishDate: string
  seoTitle: string
  seoDescription: string
  allowComments: boolean
  featured: boolean
}

export default function NewBlogPostPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('content')
  
  const [post, setPost] = useState<BlogPost>({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    status: 'draft',
    category: '',
    tags: [],
    featuredImage: '',
    publishDate: new Date().toISOString().split('T')[0],
    seoTitle: '',
    seoDescription: '',
    allowComments: true,
    featured: false,
  })

  const [newTag, setNewTag] = useState('')

  const categories = [
    'Technology',
    'Web Development',
    'Design',
    'React',
    'Next.js',
    'JavaScript',
    'TypeScript',
    'UI/UX',
    'Tools',
    'Tutorials',
  ]

  const handleTitleChange = (title: string) => {
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim()
    
    setPost(prev => ({
      ...prev,
      title,
      slug,
      seoTitle: title.length > 0 ? title : prev.seoTitle,
    }))
  }

  const handleAddTag = () => {
    if (newTag.trim() && !post.tags.includes(newTag.trim())) {
      setPost(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }))
      setNewTag('')
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setPost(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  const handleSave = async (publishNow = false) => {
    setIsLoading(true)
    
    try {
      // Validate required fields
      if (!post.title.trim()) {
        toast.error('Please enter a title for your blog post')
        return
      }

      if (!post.content.trim()) {
        toast.error('Please add some content to your blog post')
        return
      }

      const finalPost = {
        ...post,
        status: publishNow ? 'published' : post.status,
        excerpt: post.excerpt || post.content.substring(0, 160).replace(/<[^>]*>/g, '') + '...',
        seoDescription: post.seoDescription || post.excerpt || post.content.substring(0, 160).replace(/<[^>]*>/g, ''),
      }

      // Here you would normally save to your backend/database
      console.log('Saving blog post:', finalPost)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      if (publishNow) {
        // Send notification email about new blog post
        try {
          await EmailService.sendWelcomeEmail(
            'admin@ccraftedd.com',
            'Admin'
          )
        } catch (emailError) {
          console.error('Failed to send notification email:', emailError)
        }
        
        toast.success('Blog post published successfully!')
      } else {
        toast.success('Blog post saved as draft!')
      }

      // Redirect to blog posts list
      router.push('/dashboard/content/blog')
      
    } catch (error) {
      console.error('Error saving blog post:', error)
      toast.error('Failed to save blog post. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePreview = () => {
    // Open preview in new window/tab
    const previewData = {
      ...post,
      id: 'preview',
      publishDate: new Date().toISOString(),
      author: 'John Doe',
      authorAvatar: '/avatars/user.jpg',
    }
    
    // Store preview data in session storage
    sessionStorage.setItem('blogPreview', JSON.stringify(previewData))
    window.open('/dashboard/content/blog/preview', '_blank')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/content">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Content
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Create New Blog Post</h1>
            <p className="text-muted-foreground">
              Write and publish engaging content for your audience
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handlePreview} disabled={!post.title.trim()}>
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button 
            variant="outline" 
            onClick={() => handleSave(false)}
            disabled={isLoading}
          >
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          <Button 
            onClick={() => handleSave(true)}
            disabled={isLoading || !post.title.trim() || !post.content.trim()}
          >
            <Globe className="h-4 w-4 mr-2" />
            {isLoading ? 'Publishing...' : 'Publish'}
          </Button>
        </div>
      </div>

      {/* Main Editor */}
      <div className="grid gap-6 lg:grid-cols-4">
        {/* Main Content */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    placeholder="Enter your blog post title..."
                    value={post.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    className="text-lg font-medium"
                  />
                </div>
                
                <div>
                  <Label htmlFor="slug">URL Slug</Label>
                  <div className="flex items-center">
                    <span className="text-sm text-muted-foreground mr-2">
                      /blog/
                    </span>
                    <Input
                      id="slug"
                      placeholder="url-slug"
                      value={post.slug}
                      onChange={(e) => setPost(prev => ({ ...prev, slug: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList>
                  <TabsTrigger value="content">Content</TabsTrigger>
                  <TabsTrigger value="seo">SEO</TabsTrigger>
                  <TabsTrigger value="settings">Settings</TabsTrigger>
                </TabsList>

                <TabsContent value="content" className="space-y-6">
                  <div>
                    <Label htmlFor="excerpt">Excerpt</Label>
                    <Textarea
                      id="excerpt"
                      placeholder="Brief description of your blog post..."
                      value={post.excerpt}
                      onChange={(e) => setPost(prev => ({ ...prev, excerpt: e.target.value }))}
                      rows={3}
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Optional. If left empty, an excerpt will be generated from the content.
                    </p>
                  </div>

                  <div>
                    <Label>Content *</Label>
                    <div className="mt-2">
                      <TextEditor
                        value={post.content}
                        onChange={(content) => setPost(prev => ({ ...prev, content }))}
                        placeholder="Start writing your blog post..."
                        height="400px"
                      />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="seo" className="space-y-6">
                  <div>
                    <Label htmlFor="seoTitle">SEO Title</Label>
                    <Input
                      id="seoTitle"
                      placeholder="SEO optimized title..."
                      value={post.seoTitle}
                      onChange={(e) => setPost(prev => ({ ...prev, seoTitle: e.target.value }))}
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      {post.seoTitle.length}/60 characters
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="seoDescription">Meta Description</Label>
                    <Textarea
                      id="seoDescription"
                      placeholder="SEO meta description..."
                      value={post.seoDescription}
                      onChange={(e) => setPost(prev => ({ ...prev, seoDescription: e.target.value }))}
                      rows={3}
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      {post.seoDescription.length}/160 characters
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="settings" className="space-y-6">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="allowComments"
                      checked={post.allowComments}
                      onChange={(e) => setPost(prev => ({ ...prev, allowComments: e.target.checked }))}
                      className="rounded border-gray-300"
                    />
                    <Label htmlFor="allowComments" className="text-sm">
                      Allow comments on this post
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="featured"
                      checked={post.featured}
                      onChange={(e) => setPost(prev => ({ ...prev, featured: e.target.checked }))}
                      className="rounded border-gray-300"
                    />
                    <Label htmlFor="featured" className="text-sm">
                      Mark as featured post
                    </Label>
                  </div>

                  <div>
                    <Label htmlFor="publishDate">Publish Date</Label>
                    <Input
                      id="publishDate"
                      type="date"
                      value={post.publishDate}
                      onChange={(e) => setPost(prev => ({ ...prev, publishDate: e.target.value }))}
                    />
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Publication Status</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={post.status} onValueChange={(value: any) => setPost(prev => ({ ...prev, status: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Category */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Category</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={post.category} onValueChange={(value) => setPost(prev => ({ ...prev, category: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Tags */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Tags</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-2">
                <Input
                  placeholder="Add tag..."
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                />
                <Button size="sm" onClick={handleAddTag}>
                  <Tag className="h-4 w-4" />
                </Button>
              </div>
              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="cursor-pointer"
                      onClick={() => handleRemoveTag(tag)}
                    >
                      {tag} ×
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Featured Image */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Featured Image</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {post.featuredImage ? (
                  <div className="relative">
                    <img
                      src={post.featuredImage}
                      alt="Featured"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <Button
                      size="sm"
                      variant="destructive"
                      className="absolute top-2 right-2"
                      onClick={() => setPost(prev => ({ ...prev, featuredImage: '' }))}
                    >
                      Remove
                    </Button>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                    <Image className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground mb-2">
                      No featured image selected
                    </p>
                    <Button size="sm" variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Image
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Word Count:</span>
                <span>{post.content.replace(/<[^>]*>/g, '').split(/\s+/).filter(word => word.length > 0).length}</span>
              </div>
              <div className="flex justify-between">
                <span>Character Count:</span>
                <span>{post.content.replace(/<[^>]*>/g, '').length}</span>
              </div>
              <div className="flex justify-between">
                <span>Reading Time:</span>
                <span>~{Math.ceil(post.content.replace(/<[^>]*>/g, '').split(/\s+/).length / 200)} min</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
