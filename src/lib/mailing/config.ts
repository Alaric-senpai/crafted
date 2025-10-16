import { Resend } from "resend";

export interface EmailConfig {
    apiKey: string;
    from: {
        accounts: string;
        marketplace: string;
        support: string;
        notifications: string;
        security: string;
    };
}

const baseSender = 'devcharles.me';

export const emailConfig: EmailConfig = {
    apiKey: process.env.RESEND_API_KEY || 'dummy-key',
    from: {
        accounts: `accounts@${baseSender}`,
        marketplace: `marketplace@${baseSender}`,
        support: `support@${baseSender}`,
        notifications: `notifications@${baseSender}`,
        security: `security@${baseSender}`,
    },
};


const ResendeMailer = new Resend(emailConfig.apiKey);

export default ResendeMailer;
