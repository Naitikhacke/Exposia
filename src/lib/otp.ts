import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendOTP(email: string, otp: string) {
    if (!process.env.RESEND_API_KEY) {
        // Fallback for local testing if API key is not present.
        console.log("=========================================");
        console.log(`[LOCAL DEV] OTP for ${email} is: ${otp}`);
        console.log("=========================================");
        return { success: true };
    }

    try {
        const { data, error } = await resend.emails.send({
            from: 'Exposia <onboarding@resend.dev>', // Usually from 'onboarding@resend.dev' on free tier unless a domain is verified
            to: [email],
            subject: 'Your Exposia Verification Code',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2>Welcome to Exposia!</h2>
                    <p>Your verification code is:</p>
                    <div style="background-color: #f4f4f5; padding: 24px; text-align: center; border-radius: 8px; margin: 24px 0;">
                        <span style="font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #18181b;">${otp}</span>
                    </div>
                    <p>This code will expire in 10 minutes.</p>
                    <p>If you didn't request this code, you can safely ignore this email.</p>
                </div>
            `,
        });

        if (error) {
            console.error('Error sending OTP:', error);
            return { success: false, error };
        }

        return { success: true, data };
    } catch (error) {
        console.error('Exception sending OTP:', error);
        return { success: false, error };
    }
}

export function generateOTP(): string {
    // Generate a 6-digit number
    return Math.floor(100000 + Math.random() * 900000).toString();
}
