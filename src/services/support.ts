"use server"

import { APPWRITE_CONFIG } from '@/lib/appwrite'
import { CreateClientSession } from '@/lib/clients'
import { SupportTicket } from '@/types'
import { ID, Query } from 'node-appwrite'
import { withRetry } from '@/lib/helpers'

export async function createSupportTicket(ticketData: Omit<SupportTicket, '$id' | '$createdAt' | '$updatedAt'>) {
  try {
    const { databases } = await CreateClientSession()
    return await withRetry(() => databases.createDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.supportTickets,
      ID.unique(),
      ticketData
    ), 3, 1000, 'createSupportTicket')
  } catch (error) {
    throw error
  }
}

export async function updateSupportTicket(ticketId: string, ticketData: Partial<SupportTicket>) {
  try {
    const { databases } = await CreateClientSession()

    if (ticketData.status === 'resolved' && !ticketData.resolvedAt) {
      ticketData.resolvedAt = new Date().toISOString()
    }

    if (ticketData.response && !ticketData.responseAt) {
      ticketData.responseAt = new Date().toISOString()
    }

    return await withRetry(() => databases.updateDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.supportTickets,
      ticketId,
      ticketData
    ), 3, 1000, 'updateSupportTicket')
  } catch (error) {
    throw error
  }
}

export async function deleteSupportTicket(ticketId: string) {
  try {
    const { databases } = await CreateClientSession()

    return await withRetry(() => databases.deleteDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.supportTickets,
      ticketId
    ), 3, 1000, 'deleteSupportTicket')
  } catch (error) {
    throw error
  }
}

export async function getSupportTicket(ticketId: string): Promise<SupportTicket | null> {
  try {
    const { databases } = await CreateClientSession()

    const ticket = await withRetry(() => databases.getDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.supportTickets,
      ticketId
    ), 3, 1000, 'getSupportTicket')
    return ticket as any as SupportTicket
  } catch (error) {
    return null
  }
}

export async function getUserSupportTickets(userId: string, limit = 10, offset = 0): Promise<{ tickets: SupportTicket[], total: number }> {
  try {
    const { databases } = await CreateClientSession()

    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.supportTickets,
      [
        Query.equal('userId', userId),
        Query.orderDesc('$createdAt'),
        Query.limit(limit),
        Query.offset(offset),
      ]
    ), 3, 1000, 'getUserSupportTickets')

    return {
      tickets: result.documents as any[] as SupportTicket[],
      total: result.total,
    }
  } catch (error) {
    throw error
  }
}

export async function getAllSupportTickets(status?: string, category?: string, priority?: string, limit = 20, offset = 0): Promise<{ tickets: SupportTicket[], total: number }> {
  try {
    const { databases } = await CreateClientSession()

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

    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.supportTickets,
      queries
    ), 3, 1000, 'getAllSupportTickets')

    return {
      tickets: result.documents as SupportTicket[],
      total: result.total,
    }
  } catch (error) {
    throw error
  }
}

export async function getSupportStats() {
  try {
    const { databases } = await CreateClientSession()

    const [open, inProgress, resolved, closed] = await Promise.all([
      withRetry(() => databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.supportTickets,
        [Query.equal('status', 'open')]
      ), 3, 1000, 'getSupportStats_open'),
      withRetry(() => databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.supportTickets,
        [Query.equal('status', 'in_progress')]
      ), 3, 1000, 'getSupportStats_inProgress'),
      withRetry(() => databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.supportTickets,
        [Query.equal('status', 'resolved')]
      ), 3, 1000, 'getSupportStats_resolved'),
      withRetry(() => databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.supportTickets,
        [Query.equal('status', 'closed')]
      ), 3, 1000, 'getSupportStats_closed'),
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

export async function submitContactForm(contactData: { name: string; email: string; subject: string; message: string; userId?: string }) {
  try {
    return await createSupportTicket({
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

