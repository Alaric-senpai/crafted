"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { EmailService } from '@/lib/email'
import {
  Plus,
  MessageCircle,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Search,
  Filter,
  MoreHorizontal,
  Calendar,
  User,
  HelpCircle,
  Phone,
  Mail,
  ExternalLink,
} from 'lucide-react'
import { toast } from 'sonner'

interface SupportTicket {
  id: string
  title: string
  description: string
  status: 'open' | 'in-progress' | 'resolved' | 'closed'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  category: string
  createdAt: string
  updatedAt: string
  assignedTo?: string
  customerEmail: string
  customerName: string
  responses: TicketResponse[]
}

interface TicketResponse {
  id: string
  message: string
  author: string
  isStaff: boolean
  createdAt: string
  attachments?: string[]
}

interface NewTicket {
  title: string
  description: string
  priority: 'low' | 'medium' | 'high' | 'urgent'
  category: string
  customerEmail: string
  customerName: string
}

export default function SupportPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPriority, setFilterPriority] = useState('all')
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const [newTicket, setNewTicket] = useState<NewTicket>({
    title: '',
    description: '',
    priority: 'medium',
    category: 'general',
    customerEmail: 'john@example.com', // Default to current user
    customerName: 'John Doe', // Default to current user
  })

  const tickets: SupportTicket[] = [
    {
      id: 'TICK-001',
      title: 'Unable to publish template to marketplace',
      description: 'I am trying to publish my new React component template but keep getting an error message when I click submit.',
      status: 'open',
      priority: 'high',
      category: 'marketplace',
      createdAt: '2025-10-15T10:30:00Z',
      updatedAt: '2025-10-15T10:30:00Z',
      customerEmail: 'sarah@example.com',
      customerName: 'Sarah Chen',
      responses: []
    },
    {
      id: 'TICK-002',
      title: 'Billing question about pro subscription',
      description: 'I was charged twice for my pro subscription this month. Could you please help me understand why?',
      status: 'in-progress',
      priority: 'medium',
      category: 'billing',
      createdAt: '2025-10-14T14:20:00Z',
      updatedAt: '2025-10-15T09:15:00Z',
      assignedTo: 'Support Agent',
      customerEmail: 'mike@example.com',
      customerName: 'Mike Johnson',
      responses: [
        {
          id: 'resp-1',
          message: 'Hi Mike, thank you for contacting us. I can see there was indeed a duplicate charge. Let me investigate this for you and get back to you within 24 hours.',
          author: 'Support Agent',
          isStaff: true,
          createdAt: '2025-10-15T09:15:00Z'
        }
      ]
    },
    {
      id: 'TICK-003',
      title: 'Feature request: Dark mode for code editor',
      description: 'It would be great to have a dark mode option for the built-in code editor. The current light theme strains my eyes during long coding sessions.',
      status: 'resolved',
      priority: 'low',
      category: 'feature-request',
      createdAt: '2025-10-12T16:45:00Z',
      updatedAt: '2025-10-13T11:30:00Z',
      assignedTo: 'Product Team',
      customerEmail: 'alex@example.com',
      customerName: 'Alex Rivera',
      responses: [
        {
          id: 'resp-2',
          message: 'Great suggestion! Dark mode is indeed on our roadmap. We are planning to include it in the next major update.',
          author: 'Product Team',
          isStaff: true,
          createdAt: '2025-10-13T11:30:00Z'
        }
      ]
    },
  ]

  const categories = [
    { value: 'general', label: 'General Support' },
    { value: 'technical', label: 'Technical Issue' },
    { value: 'billing', label: 'Billing & Payments' },
    { value: 'marketplace', label: 'Marketplace' },
    { value: 'account', label: 'Account Management' },
    { value: 'feature-request', label: 'Feature Request' },
    { value: 'bug-report', label: 'Bug Report' },
  ]

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ticket.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ticket.id.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = filterStatus === 'all' || ticket.status === filterStatus
    const matchesPriority = filterPriority === 'all' || ticket.priority === filterPriority
    
    return matchesSearch && matchesStatus && matchesPriority
  })

  const handleCreateTicket = async () => {
    if (!newTicket.title.trim() || !newTicket.description.trim()) {
      toast.error('Please fill in all required fields')
      return
    }

    setIsSubmitting(true)
    
    try {
      // Generate ticket ID
      const ticketId = `TICK-${String(tickets.length + 1).padStart(3, '0')}`
      
      // Create ticket object
      const ticket: SupportTicket = {
        id: ticketId,
        title: newTicket.title,
        description: newTicket.description,
        status: 'open',
        priority: newTicket.priority,
        category: newTicket.category,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        customerEmail: newTicket.customerEmail,
        customerName: newTicket.customerName,
        responses: []
      }

      // Here you would normally save to your backend
      console.log('Creating support ticket:', ticket)
      
      // Send confirmation email
      try {
        await EmailService.sendSupportTicketConfirmation(
          newTicket.customerEmail,
          newTicket.customerName,
          ticketId,
          newTicket.title
        )
        
        toast.success('Support ticket created and confirmation email sent!')
      } catch (emailError) {
        console.error('Failed to send confirmation email:', emailError)
        toast.warning('Ticket created but email notification failed')
      }

      // Reset form
      setNewTicket({
        title: '',
        description: '',
        priority: 'medium',
        category: 'general',
        customerEmail: 'john@example.com',
        customerName: 'John Doe',
      })
      
      setIsCreateDialogOpen(false)
      
    } catch (error) {
      console.error('Error creating ticket:', error)
      toast.error('Failed to create support ticket')
    } finally {
      setIsSubmitting(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open': return <AlertCircle className="h-4 w-4" />
      case 'in-progress': return <Clock className="h-4 w-4" />
      case 'resolved': return <CheckCircle className="h-4 w-4" />
      case 'closed': return <XCircle className="h-4 w-4" />
      default: return <MessageCircle className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-red-500'
      case 'in-progress': return 'bg-yellow-500'
      case 'resolved': return 'bg-green-500'
      case 'closed': return 'bg-gray-500'
      default: return 'bg-gray-500'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-600'
      case 'high': return 'bg-orange-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  const stats = [
    { label: 'Open Tickets', value: tickets.filter(t => t.status === 'open').length, icon: AlertCircle },
    { label: 'In Progress', value: tickets.filter(t => t.status === 'in-progress').length, icon: Clock },
    { label: 'Resolved Today', value: tickets.filter(t => t.status === 'resolved').length, icon: CheckCircle },
    { label: 'Avg Response Time', value: '2.4h', icon: MessageCircle },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Support Center</h1>
          <p className="text-muted-foreground">
            Get help, report issues, and track your support requests
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <a href="/docs" target="_blank">
              <HelpCircle className="h-4 w-4 mr-2" />
              Knowledge Base
            </a>
          </Button>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Ticket
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create Support Ticket</DialogTitle>
                <DialogDescription>
                  Describe your issue and we'll help you resolve it as quickly as possible.
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="customerName">Your Name</Label>
                    <Input
                      id="customerName"
                      value={newTicket.customerName}
                      onChange={(e) => setNewTicket(prev => ({ ...prev, customerName: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="customerEmail">Email Address</Label>
                    <Input
                      id="customerEmail"
                      type="email"
                      value={newTicket.customerEmail}
                      onChange={(e) => setNewTicket(prev => ({ ...prev, customerEmail: e.target.value }))}
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="title">Subject *</Label>
                  <Input
                    id="title"
                    placeholder="Brief description of your issue"
                    value={newTicket.title}
                    onChange={(e) => setNewTicket(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>
                
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select value={newTicket.category} onValueChange={(value) => setNewTicket(prev => ({ ...prev, category: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.value} value={category.value}>
                            {category.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="priority">Priority</Label>
                    <Select value={newTicket.priority} onValueChange={(value: any) => setNewTicket(prev => ({ ...prev, priority: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Please provide detailed information about your issue, including any error messages or steps to reproduce the problem."
                    value={newTicket.description}
                    onChange={(e) => setNewTicket(prev => ({ ...prev, description: e.target.value }))}
                    rows={6}
                  />
                </div>
                
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateTicket} disabled={isSubmitting}>
                    {isSubmitting ? 'Creating...' : 'Create Ticket'}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Support Options */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              Knowledge Base
            </CardTitle>
            <CardDescription>
              Find answers to common questions and learn how to use our platform
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" asChild>
              <a href="/docs" target="_blank">
                Browse Articles
                <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Email Support
            </CardTitle>
            <CardDescription>
              Get personalized help from our support team via email
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" asChild>
              <a href="mailto:support@ccraftedd.com">
                support@ccraftedd.com
                <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Phone className="h-5 w-5" />
              Live Chat
            </CardTitle>
            <CardDescription>
              Chat with our team in real-time for immediate assistance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">
              Start Chat
              <MessageCircle className="h-4 w-4 ml-2" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Tickets */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Support Tickets</CardTitle>
              <CardDescription>Track and manage your support requests</CardDescription>
            </div>
            
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search tickets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={filterPriority} onValueChange={setFilterPriority}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="space-y-4">
            {filteredTickets.map((ticket) => (
              <div key={ticket.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-start gap-4 flex-1">
                  <div className="p-2 border rounded-lg">
                    {getStatusIcon(ticket.status)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium truncate">{ticket.title}</h3>
                      <Badge variant="outline" className="text-xs">
                        {ticket.id}
                      </Badge>
                      <Badge variant="secondary" className={`text-white ${getStatusColor(ticket.status)}`}>
                        {ticket.status.replace('-', ' ')}
                      </Badge>
                      <div className={`h-2 w-2 rounded-full ${getPriorityColor(ticket.priority)}`} />
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                      {ticket.description}
                    </p>
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {ticket.customerName}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(ticket.createdAt).toLocaleDateString()}
                      </span>
                      <span>
                        Category: {categories.find(c => c.value === ticket.category)?.label}
                      </span>
                      {ticket.assignedTo && (
                        <span>
                          Assigned to: {ticket.assignedTo}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    View Details
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
            
            {filteredTickets.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                {searchQuery || filterStatus !== 'all' || filterPriority !== 'all' 
                  ? 'No tickets match your search criteria.'
                  : 'No support tickets found. Create your first ticket to get started.'
                }
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
