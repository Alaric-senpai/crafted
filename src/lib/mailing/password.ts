import PasswordResetEmail from "@/components/emails/PasswordResetEmail";
import ResendeMailer, {  emailConfig } from "./config";

export const sendPasswordResetEmail = async ( to: string, resetLink: string) => {
    try {
        const { data, error } = await ResendeMailer.emails.send({
            from: emailConfig.from.accounts!,
            to,
            subject: "Reset Your Crafted Password",
            react: PasswordResetEmail({name:to, resetToken:resetLink }),
        });

        if (error) {
            console.error("Error sending password reset email:", error);
            return { success: false, error: "Failed to send password reset email" };
        }

        return { success: true, id: data.id };
    } catch (error) {
        console.error("Error sending password reset email:", error);
        return { success: false, error: "Failed to send password reset email" };
    }
};
