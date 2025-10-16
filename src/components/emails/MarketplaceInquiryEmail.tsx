import React from 'react'
import { Html, Head, Preview, Body, Container, Section, Heading, Text, Button } from '@react-email/components'

interface Props {
    authorName: string
    customerName: string
    templateTitle: string
    message?: string
}

export default function MarketplaceInquiryEmail({ authorName, customerName, templateTitle, message }: Props) {
    return (
        <Html>
            <Head />
            <Preview>New marketplace inquiry</Preview>
            <Body>
                <Container style={{ padding: 20 }}>
                    <Section style={{ background: '#2563eb', color: '#fff', padding: 30, borderRadius: '8px 8px 0 0', textAlign: 'center' }}>
                        <Heading style={{ margin: 0 }}>💬 New Marketplace Inquiry</Heading>
                        <Text style={{ marginTop: 8 }}>Someone is interested in your template!</Text>
                    </Section>

                    <Section style={{ background: '#f9f9f9', padding: 30, borderRadius: '0 0 8px 8px' }}>
                        <Heading style={{ fontSize: 18 }}>Hi {authorName}!</Heading>
                        <Text>Great news! You have a new inquiry about your template on the Crafted marketplace.</Text>

                        <Text style={{ marginTop: 12 }}><strong>Template:</strong> {templateTitle}</Text>
                        <Text><strong>From:</strong> {customerName}</Text>
                        {message ? <Text style={{ fontStyle: 'italic' }}>&quot;{message}&quot;</Text> : null}

                        <Button href="https://crafted.dev/dashboard/marketplace/inquiries" style={{ background: '#2563eb', color: '#fff', padding: '12px 24px', borderRadius: 6, textDecoration: 'none' }}>View in Dashboard</Button>
                    </Section>
                </Container>
            </Body>
        </Html>
    )
}
