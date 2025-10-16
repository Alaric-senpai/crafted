// import AccountDeletionEmail from "@/components/emails/AccountDeletionEmail";
// import { ResendeMailer, emailConfig } from "./config";

// export const sendAccountDeletionEmail = async (to: string, name: string) => {
//     try {
//         const { data, error } = await ResendeMailer.emails.send({
//             from: emailConfig.from.accounts!,
//             to,
//             subject: "Your Crafted Account Has Been Deleted",
//             react: AccountDeletionEmail({ name }),
//         });

//         if (error) throw new Error(error.message);
//         return { success: true, id: data.id };
//     } catch (error) {
//         console.error("Error sending account deletion email:", error);
//         return { success: false, error: "Failed to send account deletion email" };
//     }
// };
