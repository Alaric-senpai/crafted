import React from 'react'
import { Html, Head, Preview, Body, Container, Section, Heading, Text, Button } from '@react-email/components'

interface Props {
    inviterName: string
    projectTitle: string
    projectId: string
    role: string
    message?: string
}

export default function CollaborationInviteEmail({ inviterName, projectTitle, projectId, role, message }: Props) {
    return (
        <Html>
            <Head />
            <Preview>You're invited to collaborate</Preview>
            <Body>
                <Container style={{ padding: 20 }}>
                    <Section style={{ background: '#0ea5e9', color: '#fff', padding: 30, borderRadius: '8px 8px 0 0', textAlign: 'center' }}>
                        <Heading style={{ margin: 0 }}>🤝 You're Invited to Collaborate!</Heading>
                        <Text style={{ marginTop: 8 }}>Join an exciting project on Crafted</Text>
                    </Section>

                    <Section style={{ background: '#f9f9f9', padding: 30, borderRadius: '0 0 8px 8px' }}>
                        <Heading style={{ fontSize: 18 }}>Hi there!</Heading>
                        <Text>{inviterName} has invited you to collaborate on their project on Crafted.</Text>

                        <Text style={{ marginTop: 12 }}><strong>Project:</strong> {projectTitle}</Text>
                        <Text><strong>Your Role:</strong> {role}</Text>
                        {message ? <Text style={{ fontStyle: 'italic' }}>&quot;{message}&quot;</Text> : null}

                        <div style={{ textAlign: 'center' }}>
                            <Button href={`https://crafted.dev/projects/${projectId}/invite/accept`} style={{ background: '#0ea5e9', color: '#fff', padding: '12px 24px', borderRadius: 6, textDecoration: 'none' }}>Accept Invitation</Button>
                            <Button href={`https://crafted.dev/projects/${projectId}/invite/decline`} style={{ background: '#6b7280', color: '#fff', padding: '12px 24px', borderRadius: 6, textDecoration: 'none', marginLeft: 10 }}>Decline</Button>
                        </div>
                    </Section>
                </Container>
            </Body>
        </Html>
    )
}
