import WelcomeEmail from "@/components/emails/WelcomeEmail";
import ResendeMailer, { emailConfig } from "./config";

export const sendWelcomeEmail = async (to: string, name: string) => {

    try {

        const { data, error } = await ResendeMailer.emails.send({
            from: emailConfig.from.accounts!,
            to,
            subject: "Welcome to Crafted!",
            react: WelcomeEmail({ name }),

        })

        if (error) {
            console.error('Error sending welcome email:', error);
            return {
                success: false,
                error: 'Failed to send welcome email',
            }
        }

        return {
            success: true,
            id:data.id,
        }



    } catch (error) {
        return {
            success: false,
            error: 'Failed to send welcome email',
        }
    }

    // Implementation for sending a welcome email
};