import React from 'react'
import { Html, Head, Preview, Body, Container, Section, Heading, Text, Button } from '@react-email/components'

interface Props {
    name: string
    resetToken: string
}

export default function PasswordResetEmail({ name, resetToken }: Props) {
    const url = `https://crafted.dev/auth/reset-password?token=${resetToken}`
    return (
        <Html>
            <Head />
            <Preview>Reset Your Password</Preview>
            <Body>
                <Container style={{ padding: 20 }}>
                    <Section style={{ background: '#dc2626', color: '#fff', padding: 30, borderRadius: '8px 8px 0 0', textAlign: 'center' }}>
                        <Heading style={{ margin: 0 }}>🔐 Password Reset Request</Heading>
                        <Text style={{ marginTop: 8 }}>Secure your account</Text>
                    </Section>

                    <Section style={{ background: '#f9f9f9', padding: 30, borderRadius: '0 0 8px 8px' }}>
                        <Heading style={{ fontSize: 18 }}>Hi {name}!</Heading>
                        <Text>We received a request to reset the password for your Crafted account.</Text>

                        <Text style={{ marginTop: 12 }}>Click the button below to reset your password. This link will expire in 1 hour for security reasons.</Text>

                        <Button href={url} style={{ background: '#dc2626', color: '#fff', padding: '12px 24px', borderRadius: 6, textDecoration: 'none' }}>Reset Password</Button>

                        <Text style={{ marginTop: 12 }}>Alternatively, copy and paste this link into your browser:</Text>
                        <Text style={{ background: '#f3f4f6', padding: 10, borderRadius: 4, fontFamily: 'monospace', fontSize: 12 }}>{url}</Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    )
}
