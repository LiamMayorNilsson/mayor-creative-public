import React from 'react'
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props {
  name?: string
  email?: string
  phone?: string
  message?: string
}

const Email = ({ name, email, phone, message }: Props) => (
  <Html lang="sv" dir="ltr">
    <Head />
    <Preview>
      {`Nytt kontaktmeddelande från ${name || 'en besökare'}`}
    </Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={header}>
          <Text style={brand}>Mayor Creative</Text>
          <Heading style={heading}>Nytt kontaktmeddelande</Heading>
        </Section>

        <Section style={card}>
          <Text style={label}>Namn</Text>
          <Text style={value}>{name || '—'}</Text>

          <Text style={label}>E-post</Text>
          <Text style={value}>{email || '—'}</Text>

          <Text style={label}>Telefon</Text>
          <Text style={value}>{phone || '—'}</Text>

          <Hr style={hr} />

          <Text style={label}>Meddelande</Text>
          <Text style={messageStyle}>{message || '—'}</Text>
        </Section>

        <Text style={footer}>
          Skickat via kontaktformuläret på mayorcreative.com
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (data: Record<string, any>) =>
    `Nytt kontaktmeddelande från ${data?.name || 'en besökare'}`,
  displayName: 'Kontaktmeddelande',
  previewData: {
    name: 'Anna Andersson',
    email: 'anna@exempel.se',
    phone: '070-123 45 67',
    message: 'Hej! Vi vill bygga en ny hemsida och behöver hjälp med SEO.',
  },
} satisfies TemplateEntry

const main = {
  backgroundColor: '#ffffff',
  fontFamily:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif",
}

const container = {
  margin: '0 auto',
  padding: '32px 20px',
  maxWidth: '560px',
}

const header = {
  paddingBottom: '8px',
}

const brand = {
  color: '#b8860b',
  fontSize: '14px',
  fontWeight: 700,
  letterSpacing: '1px',
  textTransform: 'uppercase' as const,
  margin: '0 0 4px',
}

const heading = {
  color: '#1a1a1a',
  fontSize: '24px',
  fontWeight: 700,
  margin: '0',
}

const card = {
  backgroundColor: '#faf8f3',
  border: '1px solid #ece4d3',
  borderRadius: '12px',
  padding: '24px',
  marginTop: '20px',
}

const label = {
  color: '#8a7d63',
  fontSize: '12px',
  fontWeight: 600,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.5px',
  margin: '0 0 2px',
}

const value = {
  color: '#1a1a1a',
  fontSize: '16px',
  margin: '0 0 16px',
}

const messageStyle = {
  color: '#1a1a1a',
  fontSize: '16px',
  lineHeight: '1.6',
  whiteSpace: 'pre-wrap' as const,
  margin: '0',
}

const hr = {
  borderColor: '#ece4d3',
  margin: '8px 0 16px',
}

const footer = {
  color: '#9a9a9a',
  fontSize: '12px',
  textAlign: 'center' as const,
  marginTop: '24px',
}
