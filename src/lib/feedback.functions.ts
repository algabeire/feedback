import { createServerFn } from '@tanstack/react-start';
import { feedbackSchema } from './feedback-schema';

export const sendFeedback = createServerFn({ method: 'POST' })
  .inputValidator((data: unknown) => feedbackSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from('feedback_submissions').insert({
      id, name: data.name, email: data.email, message: data.message,
    });
    if (error) {
      console.error('Feedback could not be stored', error.code);
      return { ok: false };
    }
    if (!data.trap) {
      const { notifyOwner } = await import('@lovable.dev/email-js');
      const result = await notifyOwner({
        subject: 'New website feedback',
        text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
        replyTo: data.email,
      }, { apiKey: process.env['LOVABLE_API_KEY'], idempotencyKey: `feedback-${id}` });
      console.log('owner notification', JSON.stringify(result));
    }
    return { ok: true };
  });
