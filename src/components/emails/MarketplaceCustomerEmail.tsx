import React from 'react'
import { Html, Head, Preview, Body, Container, Section, Heading, Text, Button } from '@react-email/components'

interface Props {
    customerName: string
    templateTitle: string
    authorName: string
}

export default function MarketplaceCustomerEmail({ customerName, templateTitle, authorName }: Props) {
    return (
        <Html>
            <Head />
            <Preview>Inquiry Sent Successfully</Preview>
            <Body>
                <Container style={{ padding: 20 }}>
                    <Section style={{ background: '#059669', color: '#fff', padding: 30, borderRadius: '8px 8px 0 0', textAlign: 'center' }}>
                        <Heading style={{ margin: 0 }}>✅ Inquiry Sent!</Heading>
                        <Text style={{ marginTop: 8 }}>We've forwarded your message to the creator</Text>
                    </Section>

                    <Section style={{ background: '#f9f9f9', padding: 30, borderRadius: '0 0 8px 8px' }}>
                        <Heading style={{ fontSize: 18 }}>Hi {customerName}!</Heading>
                        <Text>Your inquiry about "{templateTitle}" has been successfully sent to {authorName}.</Text>

                        <Text style={{ marginTop: 12 }}>What happens next?</Text>
                        <ul>
                            <li>The creator will receive your message and contact details</li>
                            <li>They typically respond within 24-48 hours</li>
                            <li>You'll receive their response directly via email</li>
                            <li>You can track the conversation in your dashboard</li>
                        </ul>

                        <Button href="https://crafted.dev/dashboard/marketplace/inquiries" style={{ background: '#059669', color: '#fff', padding: '12px 24px', borderRadius: 6, textDecoration: 'none' }}>View in Dashboard</Button>
                    </Section>
                </Container>
            </Body>
        </Html>
    )
}
