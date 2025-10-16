import React from 'react'
import { Html, Head, Preview, Body, Container, Section, Heading, Text, Button } from '@react-email/components'

interface Props {
    userName: string
    ticketId: string
    subject: string
}

export default function SupportTicketEmail({ userName, ticketId, subject }: Props) {
    return (
        <Html>
            <Head />
            <Preview>Support ticket received</Preview>
            <Body>
                <Container style={{ padding: 20 }}>
                    <Section style={{ background: '#7c3aed', color: '#fff', padding: 30, borderRadius: '8px 8px 0 0', textAlign: 'center' }}>
                        <Heading style={{ margin: 0 }}>🎫 Support Ticket Received</Heading>
                        <Text style={{ marginTop: 8 }}>We're here to help!</Text>
                    </Section>

                    <Section style={{ background: '#f9f9f9', padding: 30, borderRadius: '0 0 8px 8px' }}>
                        <Heading style={{ fontSize: 18 }}>Hi {userName}!</Heading>
                        <Text>We've received your support request and our team is on it!</Text>

                        <Text style={{ marginTop: 12 }}><strong>Ticket ID:</strong> #{ticketId}</Text>
                        <Text><strong>Subject:</strong> {subject}</Text>

                        <Button href={`https://crafted.dev/dashboard/support/tickets/${ticketId}`} style={{ background: '#7c3aed', color: '#fff', padding: '12px 24px', borderRadius: 6, textDecoration: 'none' }}>View Ticket</Button>
                    </Section>
                </Container>
            </Body>
        </Html>
    )
}
