import * as React from 'react'
import { render } from '@react-email/components'
import { supabaseAdmin } from '@/integrations/supabase/client.server'
import { TEMPLATES } from '@/lib/email-templates/registry'

const SITE_NAME = 'Mayor Creative'
const SENDER_DOMAIN = 'notify.mayorcreative.com'
const FROM_DOMAIN = 'mayorcreative.com'

interface EnqueueArgs {
  templateName: string
  recipientEmail: string
  idempotencyKey?: string
  templateData?: Record<string, any>
}

/**
 * Render a registered email template and enqueue it for delivery via the
 * shared queue dispatcher. Intended for trusted server-side triggers
 * (e.g. public contact form) that have no authenticated user. Uses the
 * service-role client and never throws — failures are logged and returned.
 */
export async function enqueueTransactionalEmail({
  templateName,
  recipientEmail,
  idempotencyKey,
  templateData = {},
}: EnqueueArgs): Promise<{ success: boolean; reason?: string }> {
  const template = TEMPLATES[templateName]
  if (!template) {
    console.error('Template not found in registry', { templateName })
    return { success: false, reason: 'template_not_found' }
  }

  const recipient = (template.to || recipientEmail || '').toLowerCase()
  if (!recipient) return { success: false, reason: 'no_recipient' }

  const messageId = crypto.randomUUID()

  try {
    // Skip suppressed recipients
    const { data: suppressed } = await supabaseAdmin
      .from('suppressed_emails')
      .select('id')
      .eq('email', recipient)
      .maybeSingle()

    if (suppressed) {
      await supabaseAdmin.from('email_send_log').insert({
        message_id: messageId,
        template_name: templateName,
        recipient_email: recipient,
        status: 'suppressed',
      })
      return { success: false, reason: 'email_suppressed' }
    }

    const element = React.createElement(template.component, templateData)
    const html = await render(element)
    const text = await render(element, { plainText: true })

    const subject =
      typeof template.subject === 'function'
        ? template.subject(templateData)
        : template.subject

    await supabaseAdmin.from('email_send_log').insert({
      message_id: messageId,
      template_name: templateName,
      recipient_email: recipient,
      status: 'pending',
    })

    const { error: enqueueError } = await supabaseAdmin.rpc('enqueue_email', {
      queue_name: 'transactional_emails',
      payload: {
        message_id: messageId,
        to: recipient,
        from: `${SITE_NAME} <noreply@${FROM_DOMAIN}>`,
        sender_domain: SENDER_DOMAIN,
        subject,
        html,
        text,
        purpose: 'transactional',
        label: templateName,
        idempotency_key: idempotencyKey || messageId,
        queued_at: new Date().toISOString(),
      },
    })

    if (enqueueError) {
      console.error('Failed to enqueue email', enqueueError)
      await supabaseAdmin.from('email_send_log').insert({
        message_id: messageId,
        template_name: templateName,
        recipient_email: recipient,
        status: 'failed',
        error_message: 'Failed to enqueue email',
      })
      return { success: false, reason: 'enqueue_failed' }
    }

    return { success: true }
  } catch (err) {
    console.error('enqueueTransactionalEmail error', err)
    return { success: false, reason: 'error' }
  }
}
