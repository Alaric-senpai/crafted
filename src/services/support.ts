import { databases, APPWRITE_CONFIG } from '@/lib/appwrite'
import { SupportTicket } from '@/types'
import { ID, Query } from 'node-appwrite'

export class SupportService {
  // Create new support ticket
  async createSupportTicket(ticketData: Omit<SupportTicket, '$id' | '$createdAt' | '$updatedAt'>) {
    try {
      return await databases.createDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.supportTickets,
        ID.unique(),
        ticketData
      )
    } catch (error) {
      throw error
    }
  }

  // Update support ticket
  async updateSupportTicket(ticketId: string, ticketData: Partial<SupportTicket>) {
    try {
      // If status is being changed to resolved, set resolvedAt timestamp
      if (ticketData.status === 'resolved' && !ticketData.resolvedAt) {
        ticketData.resolvedAt = new Date().toISOString()
      }
      
      // If response is being added, set responseAt timestamp
      if (ticketData.response && !ticketData.responseAt) {
        ticketData.responseAt = new Date().toISOString()
      }
      
      return await databases.updateDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.supportTickets,
        ticketId,
        ticketData
      )
    } catch (error) {
      throw error
    }
  }

  // Delete support ticket
  async deleteSupportTicket(ticketId: string) {
    try {
      return await databases.deleteDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.supportTickets,
        ticketId
      )
    } catch (error) {
      throw error
    }
  }

  // Get support ticket by ID
  async getSupportTicket(ticketId: string): Promise<SupportTicket | null> {
    try {
      const ticket = await databases.getDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.supportTickets,
        ticketId
      )
      return ticket as SupportTicket
    } catch (error) {
      return null
    }
  }

  // Get user support tickets
  async getUserSupportTickets(
    userId: string,
    limit = 10,
    offset = 0
  ): Promise<{ tickets: SupportTicket[], total: number }> {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.supportTickets,
        [
          Query.equal('userId', userId),
          Query.orderDesc('$createdAt'),
          Query.limit(limit),
          Query.offset(offset),
        ]
      )
      
      return {
        tickets: result.documents as any[] as SupportTicket[],
        total: result.total,
      }
    } catch (error) {
      throw error
    }
  }

  // Get all support tickets (admin)
  async getAllSupportTickets(
    status?: string,
    category?: string,
    priority?: string,
    limit = 20,
    offset = 0
  ): Promise<{ tickets: SupportTicket[], total: number }> {
    try {
      const queries = [
        Query.orderDesc('$createdAt'),
        Query.limit(limit),
        Query.offset(offset),
      ]
      
      if (status) {
        queries.push(Query.equal('status', status))
      }
      
      if (category) {
        queries.push(Query.equal('category', category))
      }
      
      if (priority) {
        queries.push(Query.equal('priority', priority))
      }
      
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.supportTickets,
        queries
      )
      
      return {
        tickets: result.documents as SupportTicket[],
        total: result.total,
      }
    } catch (error) {
      throw error
    }
  }

  // Get support ticket statistics
  async getSupportStats() {
    try {
      const [open, inProgress, resolved, closed] = await Promise.all([
        databases.listDocuments(
          APPWRITE_CONFIG.databaseId,
          APPWRITE_CONFIG.collections.supportTickets,
          [Query.equal('status', 'open')]
        ),
        databases.listDocuments(
          APPWRITE_CONFIG.databaseId,
          APPWRITE_CONFIG.collections.supportTickets,
          [Query.equal('status', 'in_progress')]
        ),
        databases.listDocuments(
          APPWRITE_CONFIG.databaseId,
          APPWRITE_CONFIG.collections.supportTickets,
          [Query.equal('status', 'resolved')]
        ),
        databases.listDocuments(
          APPWRITE_CONFIG.databaseId,
          APPWRITE_CONFIG.collections.supportTickets,
          [Query.equal('status', 'closed')]
        ),
      ])
      
      return {
        open: open.total,
        inProgress: inProgress.total,
        resolved: resolved.total,
        closed: closed.total,
        total: open.total + inProgress.total + resolved.total + closed.total,
      }
    } catch (error) {
      return {
        open: 0,
        inProgress: 0,
        resolved: 0,
        closed: 0,
        total: 0,
      }
    }
  }

  // Submit contact form (simplified support ticket)
  async submitContactForm(contactData: {
    name: string
    email: string
    subject: string
    message: string
    userId?: string
  }) {
    try {
      return await this.createSupportTicket({
        userId: contactData.userId || 'anonymous',
        email: contactData.email,
        name: contactData.name,
        subject: contactData.subject,
        message: contactData.message,
        category: 'general',
        priority: 'medium',
        status: 'open',
      })
    } catch (error) {
      throw error
    }
  }
}

export const supportService = new SupportService()
