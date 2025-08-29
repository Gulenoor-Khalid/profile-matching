
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    console.log('Notify signup function called');
    
    const requestBody = await req.text();
    console.log('Raw request body:', requestBody);
    
    if (!requestBody) {
      console.log('Empty request body received');
      return new Response(
        JSON.stringify({ success: true, message: 'Empty request processed' }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200 
        }
      );
    }

    const { type, data } = JSON.parse(requestBody);
    console.log('Parsed data:', { type, data });
    
    const emailContent = type === 'student' 
      ? `New Student Sign-up:
         Name: ${data?.name || 'N/A'}
         Email: ${data?.email || 'N/A'}
         Education Level: ${data?.education_level || 'Not specified'}
         Signed up at: ${new Date().toLocaleString()}`
      : `New Employer Sign-up:
         Company: ${data?.company || 'N/A'}
         Email: ${data?.email || 'N/A'}
         Field Hiring: ${data?.field_hiring || 'Not specified'}
         Hiring Needs: ${data?.hiring_needs || 'Not specified'}
         Signed up at: ${new Date().toLocaleString()}`;

    console.log('New sign-up notification:', emailContent);
    
    // For now, we'll log the notification
    // In production, you'd integrate with an email service like SendGrid or Resend
    
    return new Response(
      JSON.stringify({ success: true, message: 'Notification sent' }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    );
  } catch (error) {
    console.error('Error in notify-signup function:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to send notification', details: error.message }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    );
  }
});
