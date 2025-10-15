'use client'

import { useState } from 'react'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  MapPin, 
  Link as LinkIcon, 
  Mail, 
  Github, 
  Twitter, 
  Linkedin,
  ExternalLink,
  Heart,
  Eye,
  Star,
  Calendar,
  Code,
  Briefcase,
  Users,
  Trophy,
  ArrowRight,
  Share,
  MessageCircle,
  Loader2
} from 'lucide-react'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { useUser, useUserStats } from '@/lib/hooks/use-users'
import { useUserProjects } from '@/lib/hooks/use-projects'

interface PageProps {
  params: { handle: string }
}

export default function UserProfilePage({ params }: PageProps) {
  const [activeTab, setActiveTab] = useState('projects')

  // Use hooks to fetch real data
  const { user, loading: userLoading } = useUser(params.handle)
  const { stats, loading: statsLoading } = useUserStats(user?.$id || '')
  const { projects, loading: projectsLoading, total: totalProjects } = useUserProjects(user?.$id || '')

  const loading = userLoading || statsLoading

  // Format date helper
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'long', 
      year: 'numeric' 
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <div className="container py-16">
            <div className="flex items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="ml-2 text-muted-foreground">Loading profile...</span>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!user) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Profile Header */}
        <section className="relative overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-purple-500/10" />
          <div className="absolute inset-0 bg-grid opacity-20" />
          
          <div className="container relative py-16">
            <div className="mx-auto max-w-4xl">
              <div className="glass rounded-3xl p-8 lg:p-12">
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                  {/* Avatar and Basic Info */}
                  <div className="flex-shrink-0 text-center lg:text-left">
                    <Avatar className="h-32 w-32 mx-auto lg:mx-0 ring-4 ring-primary/20 shadow-xl">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                        {user.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="mt-4 lg:hidden">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <h1 className="text-3xl font-bold">{user.name}</h1>
                        {user.isVerified && (
                          <Star className="h-6 w-6 text-blue-500 fill-blue-500" />
                        )}
                      </div>
                      <p className="text-lg text-muted-foreground">@{user.handle}</p>
                    </div>
                  </div>
                  
                  {/* Profile Details */}
                  <div className="flex-1 min-w-0">
                    <div className="hidden lg:block mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <h1 className="text-4xl font-bold">{user.name}</h1>
                        {user.isVerified && (
                          <Star className="h-8 w-8 text-blue-500 fill-blue-500" />
                        )}
                      </div>
                      <p className="text-xl text-muted-foreground">@{user.handle}</p>
                    </div>
                    
                    {user.bio && (
                      <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                        {user.bio}
                      </p>
                    )}
                    
                    {/* Meta Information */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      {user.location && (
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{user.location}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Joined {formatDate(user.$createdAt)}</span>
                      </div>
                      {user.website && (
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <LinkIcon className="h-4 w-4" />
                          <a href={user.website} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                            {user.website.replace('https://', '')}
                          </a>
                        </div>
                      )}
                      {user.email && (
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Mail className="h-4 w-4" />
                          <a href={`mailto:${user.email}`} className="hover:text-primary transition-colors">
                            {user.email}
                          </a>
                        </div>
                      )}
                    </div>
                    
                    {/* Social Links */}
                    <div className="flex gap-3 mb-6">
                      {user.github && (
                        <Button size="sm" variant="outline" asChild>
                          <a href={`https://github.com/${user.github}`} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4 mr-2" />
                            GitHub
                          </a>
                        </Button>
                      )}
                      {user.twitter && (
                        <Button size="sm" variant="outline" asChild>
                          <a href={`https://twitter.com/${user.twitter}`} target="_blank" rel="noopener noreferrer">
                            <Twitter className="h-4 w-4 mr-2" />
                            Twitter
                          </a>
                        </Button>
                      )}
                      {user.linkedin && (
                        <Button size="sm" variant="outline" asChild>
                          <a href={`https://linkedin.com/in/${user.linkedin}`} target="_blank" rel="noopener noreferrer">
                            <Linkedin className="h-4 w-4 mr-2" />
                            LinkedIn
                          </a>
                        </Button>
                      )}
                    </div>
                    
                    {/* Skills */}
                    {user.skills && user.skills.length > 0 && (
                      <div className="mb-6">
                        <h3 className="text-sm font-medium text-muted-foreground mb-3">Skills & Technologies</h3>
                        <div className="flex flex-wrap gap-2">
                          {user.skills.map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-sm">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="section border-b bg-muted/30">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">
                  {statsLoading ? '...' : stats?.projectsCount || 0}
                </div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">
                  {statsLoading ? '...' : stats?.likesCount || 0}
                </div>
                <div className="text-sm text-muted-foreground">Likes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">
                  {statsLoading ? '...' : stats?.viewsCount || 0}
                </div>
                <div className="text-sm text-muted-foreground">Views</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">
                  {statsLoading ? '...' : stats?.followersCount || 0}
                </div>
                <div className="text-sm text-muted-foreground">Followers</div>
              </div>
            </div>
          </div>
        </section>

        {/* Content Tabs */}
        <section className="section">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="projects">Projects</TabsTrigger>
                  <TabsTrigger value="about">About</TabsTrigger>
                  <TabsTrigger value="activity">Activity</TabsTrigger>
                </TabsList>

                <TabsContent value="projects" className="mt-8">
                  {projectsLoading ? (
                    <div className="flex items-center justify-center py-12">
                      <Loader2 className="h-6 w-6 animate-spin text-primary" />
                      <span className="ml-2 text-muted-foreground">Loading projects...</span>
                    </div>
                  ) : projects.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                        <Code className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">No projects yet</h3>
                      <p className="text-muted-foreground">
                        {user.name} hasn't shared any projects yet.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {projects.map((project) => (
                        <Card key={project.$id} className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300">
                          <div className="relative">
                            {project.featured && (
                              <Badge className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground">
                                <Star className="mr-1 h-3 w-3 fill-current" />
                                Featured
                              </Badge>
                            )}
                            
                            <div className="aspect-video relative overflow-hidden bg-muted">
                              {project.images && project.images.length > 0 ? (
                                <img
                                  src={project.images[0]}
                                  alt={project.title}
                                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                              ) : (
                                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center">
                                  <span className="text-2xl font-bold text-muted-foreground">
                                    {project.title[0]}
                                  </span>
                                </div>
                              )}
                              
                              {/* Overlay Actions */}
                              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="flex gap-2">
                                  {project.liveUrl && (
                                    <Button size="sm" variant="secondary" asChild>
                                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                        <ExternalLink className="h-4 w-4 mr-1" />
                                        Live
                                      </a>
                                    </Button>
                                  )}
                                  {project.githubUrl && (
                                    <Button size="sm" variant="secondary" asChild>
                                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                        <Github className="h-4 w-4 mr-1" />
                                        Code
                                      </a>
                                    </Button>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>

                          <CardContent className="p-6">
                            <h3 className="font-semibold text-lg mb-2 line-clamp-1">
                              {project.title}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                              {project.description}
                            </p>

                            {/* Tech Stack */}
                            <div className="flex flex-wrap gap-1 mb-4">
                              {project.techStack.slice(0, 4).map((tech) => (
                                <Badge key={tech} variant="secondary" className="text-xs">
                                  {tech}
                                </Badge>
                              ))}
                              {project.techStack.length > 4 && (
                                <Badge variant="outline" className="text-xs">
                                  +{project.techStack.length - 4}
                                </Badge>
                              )}
                            </div>

                            {/* Stats */}
                            <div className="flex items-center justify-between pt-4 border-t">
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <div className="flex items-center gap-1">
                                  <Heart className="h-4 w-4" />
                                  <span>{project.likesCount}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Eye className="h-4 w-4" />
                                  <span>{project.viewsCount}</span>
                                </div>
                              </div>
                              
                              <span className="text-xs text-muted-foreground">
                                {formatDate(project.$createdAt)}
                              </span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="about" className="mt-8">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-4">About {user.name}</h3>
                      
                      {user.bio ? (
                        <div className="space-y-4">
                          <p className="text-muted-foreground leading-relaxed">
                            {user.bio}
                          </p>
                          
                          {user.skills && user.skills.length > 0 && (
                            <div>
                              <h4 className="font-medium mb-2">Skills & Technologies</h4>
                              <div className="flex flex-wrap gap-2">
                                {user.skills.map((skill) => (
                                  <Badge key={skill} variant="outline">
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          <div className="pt-4 border-t">
                            <h4 className="font-medium mb-2">Connect</h4>
                            <div className="flex gap-2">
                              {user.github && (
                                <Button size="sm" variant="outline" asChild>
                                  <a href={`https://github.com/${user.github}`} target="_blank" rel="noopener noreferrer">
                                    <Github className="h-4 w-4 mr-2" />
                                    GitHub
                                  </a>
                                </Button>
                              )}
                              {user.twitter && (
                                <Button size="sm" variant="outline" asChild>
                                  <a href={`https://twitter.com/${user.twitter}`} target="_blank" rel="noopener noreferrer">
                                    <Twitter className="h-4 w-4 mr-2" />
                                    Twitter
                                  </a>
                                </Button>
                              )}
                              {user.linkedin && (
                                <Button size="sm" variant="outline" asChild>
                                  <a href={`https://linkedin.com/in/${user.linkedin}`} target="_blank" rel="noopener noreferrer">
                                    <Linkedin className="h-4 w-4 mr-2" />
                                    LinkedIn
                                  </a>
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <p className="text-muted-foreground">
                          No additional information available.
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="activity" className="mt-8">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
                      <div className="text-center py-8">
                        <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                          <MessageCircle className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <p className="text-muted-foreground">
                          Activity feed coming soon...
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}
