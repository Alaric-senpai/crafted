import React from 'react'
import { Html, Head, Preview, Body, Container, Section, Heading, Text, Button } from '@react-email/components'

interface Props {
    name: string
}

export default function WelcomeEmail({ name }: Props) {
    return (
        <Html>
            <Head />
            <Preview>Welcome to Crafted!</Preview>
            <Body>
                <Container style={{ padding: 20 }}>
                    <Section style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff', padding: 30, borderRadius: '8px 8px 0 0', textAlign: 'center' }}>
                        <Heading style={{ margin: 0 }}>Welcome to Crafted!</Heading>
                        <Text style={{ marginTop: 8 }}>Your creative journey starts here</Text>
                    </Section>

                    <Section style={{ background: '#f9f9f9', padding: 30, borderRadius: '0 0 8px 8px' }}>
                        <Heading style={{ fontSize: 20 }}>Hi {name}! 👋</Heading>
                        <Text>We're thrilled to have you join the Crafted community! You're now part of a vibrant ecosystem where creativity meets innovation.</Text>

                        <Text style={{ marginTop: 12 }}>What's next?</Text>
                        <ul>
                            <li>🎨 Complete your profile to showcase your skills</li>
                            <li>🛒 Explore our marketplace for amazing templates and tools</li>
                            <li>🚀 Start your first project and bring your ideas to life</li>
                            <li>💬 Connect with other creators in our community</li>
                        </ul>

                        <Button href="https://crafted.dev/dashboard" style={{ background: '#667eea', color: '#fff', padding: '12px 24px', borderRadius: 6, textDecoration: 'none' }}>Get Started</Button>

                        <Text style={{ marginTop: 16 }}>If you have any questions, our support team is always here to help!</Text>
                        <Text>Happy creating!<br />The Crafted Team</Text>
                    </Section>

                    <Section style={{ textAlign: 'center', color: '#666', fontSize: 14, marginTop: 12 }}>
                        <Text>© 2025 Crafted. All rights reserved.</Text>
                        <Text>Need help? Contact us at support@crafted.dev</Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    )
}
