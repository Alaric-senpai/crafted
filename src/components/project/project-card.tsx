'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ExternalLink, Github, Heart, Eye, Star, ArrowRight,  } from 'lucide-react'
import Link from 'next/link'
import { FaGithub } from 'react-icons/fa'

type Props = {
    project: any
}

const ProjectCard = ({project}:Props) => {
  return (
      <Card className="group glass border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden h-full">
          {/* Project Image */}
          <div className="relative aspect-video overflow-hidden">
              <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Overlay content */}
              <div className="absolute top-4 left-4 flex gap-2">
                  {project.featured && (
                      <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-600 border-yellow-500/30">
                          <Star className="mr-1 h-3 w-3" />
                          Featured
                      </Badge>
                  )}
                  <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">
                      {project.category}
                  </Badge>
              </div>

              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex gap-2">
                      <Button size="sm" variant="secondary" className="glass" asChild>
                          <Link href={project.githubUrl}>
                              <FaGithub className="h-4 w-4" />
                          </Link>
                      </Button>
                      <Button size="sm" variant="secondary" className="glass" asChild>
                          <Link href={project.liveUrl}>
                              <ExternalLink className="h-4 w-4" />
                          </Link>
                      </Button>
                  </div>
              </div>
          </div>

          <CardContent className="p-6">
              {/* User info */}
              <div className="flex items-center space-x-3 mb-4">
                  <Avatar className="h-10 w-10 ring-2 ring-primary/20">
                      <AvatarImage src={project.user.avatar} alt={project.user.name} />
                      <AvatarFallback className="bg-primary/10 text-primary">
                          {project.user.name[0]}
                      </AvatarFallback>
                  </Avatar>
                  <div>
                      <p className="font-semibold text-sm">{project.user.name}</p>
                      <p className="text-xs text-muted-foreground">@{project.user.handle}</p>
                  </div>
              </div>

              {/* Project details */}
              <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-1">
                  {project.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 line-clamp-2 leading-relaxed">
                  {project.description}
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-1 mb-4">
                  {project.techStack.slice(0, 3).map((tech:any) => (
                      <Badge
                          key={tech}
                          variant="outline"
                          className="text-xs bg-muted/50 hover:bg-primary/10 transition-colors"
                      >
                          {tech}
                      </Badge>
                  ))}
                  {project.techStack.length > 3 && (
                      <Badge variant="outline" className="text-xs bg-muted/50">
                          +{project.techStack.length - 3}
                      </Badge>
                  )}
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                          <Heart className="h-4 w-4 text-red-500" />
                          <span>{project.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                          <Eye className="h-4 w-4 text-blue-500" />
                          <span>{project.views.toLocaleString()}</span>
                      </div>
                  </div>
                  <Button
                      variant="ghost"
                      size="sm"
                      className="text-primary hover:text-primary/80 p-0 h-auto"
                      asChild
                  >
                      <Link href={`u/@${project.user.handle}`}>
                          View Profile
                          <ArrowRight className="ml-1 h-3 w-3" />
                      </Link>
                  </Button>
              </div>
          </CardContent>
      </Card>
  )
}

export default ProjectCard
