interface EmailConfig {
  apiKey: string;
  from: {
    accounts: string;
    marketplace: string;
    support: string;
    notifications: string;
    security: string;
  };
}

export const emailConfig: EmailConfig = {
  apiKey: process.env.RESEND_API_KEY || 'dummy-key',
  from: {
    accounts: 'accounts@ccraftedd.com',
    marketplace: 'marketplace@ccraftedd.com',
    support: 'support@ccraftedd.com',
    notifications: 'notifications@ccraftedd.com',
    security: 'security@ccraftedd.com',
  },
};

export interface EmailOptions {
  to: string | string[];
  subject: string;
  html?: string;
  text?: string;
  replyTo?: string;
  cc?: string[];
  bcc?: string[];
}

export class EmailService {
  private static baseUrl = 'https://api.resend.com/emails';

  private static async sendEmail(
    from: string,
    options: EmailOptions
  ): Promise<{ success: boolean; id?: string; error?: string }> {
    try {
      // In a real environment, this would make an actual API call to Resend
      // For now, we'll simulate the email sending
      console.log(`📧 [EMAIL SIMULATION] Sending email:`, {
        from,
        to: options.to,
        subject: options.subject,
        html: options.html ? 'HTML content included' : 'No HTML',
        text: options.text ? 'Text content included' : 'No text',
      });

      // Simulate API call
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${emailConfig.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          ...options,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        return { success: true, id: data.id };
      } else {
        return { success: false, error: 'Failed to send email' };
      }
    } catch (error) {
      console.error('Email sending error:', error);
      return { success: false, error: 'Email service error' };
    }
  }

  /**
   * Send welcome email to new users
   */
  static async sendWelcomeEmail(
    userEmail: string,
    userName: string
  ): Promise<{ success: boolean; error?: string }> {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Welcome to Crafted</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .button { display: inline-block; background: #667eea; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
            .footer { text-align: center; color: #666; font-size: 14px; margin-top: 20px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Welcome to Crafted!</h1>
              <p>Your creative journey starts here</p>
            </div>
            <div class="content">
              <h2>Hi ${userName}! 👋</h2>
              <p>We're thrilled to have you join the Crafted community! You're now part of a vibrant ecosystem where creativity meets innovation.</p>
              
              <h3>What's next?</h3>
              <ul>
                <li>🎨 Complete your profile to showcase your skills</li>
                <li>🛒 Explore our marketplace for amazing templates and tools</li>
                <li>🚀 Start your first project and bring your ideas to life</li>
                <li>💬 Connect with other creators in our community</li>
              </ul>
              
              <a href="https://crafted.dev/dashboard" class="button">Get Started</a>
              
              <p>If you have any questions, our support team is always here to help!</p>
              
              <p>Happy creating!<br>The Crafted Team</p>
            </div>
            <div class="footer">
              <p>© 2025 Crafted. All rights reserved.</p>
              <p>Need help? Contact us at support@ccraftedd.com</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const result = await this.sendEmail(emailConfig.from.accounts, {
      to: userEmail,
      subject: '🎉 Welcome to Crafted - Your Creative Journey Begins!',
      html,
      text: `Hi ${userName}! Welcome to Crafted! Your creative journey starts here. Complete your profile, explore our marketplace, and start creating amazing projects. Visit https://crafted.dev/dashboard to get started.`,
    });

    return result;
  }

  /**
   * Send marketplace inquiry email
   */
  static async sendMarketplaceInquiry(
    data: {
      customerEmail: string;
      customerName: string;
      templateId: string;
      templateTitle: string;
      authorEmail: string;
      authorName: string;
      message?: string;
    }
  ): Promise<{ success: boolean; error?: string }> {
    // Email to template author
    const authorHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>New Marketplace Inquiry</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #2563eb; color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .inquiry-box { background: white; padding: 20px; border-radius: 6px; border-left: 4px solid #2563eb; margin: 20px 0; }
            .button { display: inline-block; background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>💬 New Marketplace Inquiry</h1>
              <p>Someone is interested in your template!</p>
            </div>
            <div class="content">
              <h2>Hi ${data.authorName}!</h2>
              <p>Great news! You have a new inquiry about your template on the Crafted marketplace.</p>
              
              <div class="inquiry-box">
                <h3>📝 Inquiry Details</h3>
                <p><strong>Template:</strong> ${data.templateTitle}</p>
                <p><strong>From:</strong> ${data.customerName} (${data.customerEmail})</p>
                ${data.message ? `<p><strong>Message:</strong></p><p style="font-style: italic;">"${data.message}"</p>` : ''}
              </div>
              
              <p>You can respond directly to this inquiry by replying to this email or through your dashboard.</p>
              
              <a href="https://crafted.dev/dashboard/marketplace/inquiries" class="button">View in Dashboard</a>
              
              <p>Keep up the great work!<br>The Crafted Team</p>
            </div>
          </div>
        </body>
      </html>
    `;

    // Email to customer (confirmation)
    const customerHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Inquiry Sent Successfully</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #059669; color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .inquiry-box { background: white; padding: 20px; border-radius: 6px; border-left: 4px solid #059669; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>✅ Inquiry Sent!</h1>
              <p>We've forwarded your message to the creator</p>
            </div>
            <div class="content">
              <h2>Hi ${data.customerName}!</h2>
              <p>Your inquiry about "${data.templateTitle}" has been successfully sent to ${data.authorName}.</p>
              
              <div class="inquiry-box">
                <h3>📋 What happens next?</h3>
                <ul>
                  <li>The creator will receive your message and contact details</li>
                  <li>They typically respond within 24-48 hours</li>
                  <li>You'll receive their response directly via email</li>
                  <li>You can track the conversation in your dashboard</li>
                </ul>
              </div>
              
              <p>Thank you for using Crafted marketplace!</p>
              
              <p>Best regards,<br>The Crafted Team</p>
            </div>
          </div>
        </body>
      </html>
    `;

    // Send both emails
    const authorResult = await this.sendEmail(emailConfig.from.marketplace, {
      to: data.authorEmail,
      subject: `💬 New Inquiry: ${data.templateTitle}`,
      html: authorHtml,
      replyTo: data.customerEmail,
    });

    const customerResult = await this.sendEmail(emailConfig.from.marketplace, {
      to: data.customerEmail,
      subject: `✅ Inquiry Sent - ${data.templateTitle}`,
      html: customerHtml,
    });

    return {
      success: authorResult.success && customerResult.success,
      error: authorResult.error || customerResult.error,
    };
  }

  /**
   * Send support ticket confirmation
   */
  static async sendSupportTicketConfirmation(
    userEmail: string,
    userName: string,
    ticketId: string,
    subject: string
  ): Promise<{ success: boolean; error?: string }> {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Support Ticket Received</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #7c3aed; color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .ticket-box { background: white; padding: 20px; border-radius: 6px; border-left: 4px solid #7c3aed; margin: 20px 0; }
            .button { display: inline-block; background: #7c3aed; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🎫 Support Ticket Received</h1>
              <p>We're here to help!</p>
            </div>
            <div class="content">
              <h2>Hi ${userName}!</h2>
              <p>We've received your support request and our team is on it!</p>
              
              <div class="ticket-box">
                <h3>📋 Ticket Details</h3>
                <p><strong>Ticket ID:</strong> #${ticketId}</p>
                <p><strong>Subject:</strong> ${subject}</p>
                <p><strong>Status:</strong> Open</p>
                <p><strong>Priority:</strong> Normal</p>
              </div>
              
              <h3>⏰ What to expect:</h3>
              <ul>
                <li>Our support team will review your request within 2-4 hours</li>
                <li>We'll respond with an initial assessment and next steps</li>
                <li>Complex issues may require additional investigation time</li>
                <li>You'll receive updates via email and in your dashboard</li>
              </ul>
              
              <a href="https://crafted.dev/dashboard/support/tickets/${ticketId}" class="button">View Ticket</a>
              
              <p>Need urgent assistance? Reply to this email or contact us directly.</p>
              
              <p>Thank you for your patience!<br>The Crafted Support Team</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const result = await this.sendEmail(emailConfig.from.support, {
      to: userEmail,
      subject: `🎫 Support Ticket #${ticketId} - ${subject}`,
      html,
      text: `Hi ${userName}! We've received your support request (#${ticketId}: ${subject}). Our team will respond within 2-4 hours. Track progress at https://crafted.dev/dashboard/support/tickets/${ticketId}`,
    });

    return result;
  }

  /**
   * Send project collaboration invitation
   */
  static async sendCollaborationInvite(
    data: {
      inviterName: string;
      inviterEmail: string;
      inviteeEmail: string;
      projectTitle: string;
      projectId: string;
      role: string;
      message?: string;
    }
  ): Promise<{ success: boolean; error?: string }> {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Project Collaboration Invitation</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #0ea5e9; color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .invite-box { background: white; padding: 20px; border-radius: 6px; border-left: 4px solid #0ea5e9; margin: 20px 0; }
            .button { display: inline-block; background: #0ea5e9; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
            .decline-button { display: inline-block; background: #6b7280; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 10px 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🤝 You're Invited to Collaborate!</h1>
              <p>Join an exciting project on Crafted</p>
            </div>
            <div class="content">
              <h2>Hi there!</h2>
              <p>${data.inviterName} has invited you to collaborate on their project on Crafted.</p>
              
              <div class="invite-box">
                <h3>📂 Project Details</h3>
                <p><strong>Project:</strong> ${data.projectTitle}</p>
                <p><strong>Your Role:</strong> ${data.role}</p>
                <p><strong>Invited by:</strong> ${data.inviterName}</p>
                ${data.message ? `<p><strong>Personal Message:</strong></p><p style="font-style: italic;">"${data.message}"</p>` : ''}
              </div>
              
              <h3>✨ What collaboration includes:</h3>
              <ul>
                <li>Access to project files and resources</li>
                <li>Real-time collaboration tools</li>
                <li>Project communication channels</li>
                <li>Shared project timeline and milestones</li>
              </ul>
              
              <div style="text-align: center;">
                <a href="https://crafted.dev/projects/${data.projectId}/invite/accept" class="button">Accept Invitation</a>
                <a href="https://crafted.dev/projects/${data.projectId}/invite/decline" class="decline-button">Decline</a>
              </div>
              
              <p>This invitation will expire in 7 days. Don't have a Crafted account yet? No problem! You can sign up when you accept the invitation.</p>
              
              <p>Happy collaborating!<br>The Crafted Team</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const result = await this.sendEmail(emailConfig.from.notifications, {
      to: data.inviteeEmail,
      subject: `🤝 Collaboration Invitation: ${data.projectTitle}`,
      html,
      text: `${data.inviterName} has invited you to collaborate on "${data.projectTitle}" as a ${data.role}. Accept the invitation at https://crafted.dev/projects/${data.projectId}/invite/accept`,
      replyTo: data.inviterEmail,
    });

    return result;
  }

  /**
   * Send password reset email
   */
  static async sendPasswordReset(
    userEmail: string,
    userName: string,
    resetToken: string
  ): Promise<{ success: boolean; error?: string }> {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Reset Your Password</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #dc2626; color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .warning-box { background: #fef2f2; border: 1px solid #fecaca; padding: 20px; border-radius: 6px; margin: 20px 0; }
            .button { display: inline-block; background: #dc2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🔐 Password Reset Request</h1>
              <p>Secure your account</p>
            </div>
            <div class="content">
              <h2>Hi ${userName}!</h2>
              <p>We received a request to reset the password for your Crafted account.</p>
              
              <div class="warning-box">
                <h3>⚠️ Security Notice</h3>
                <p>If you didn't request this password reset, please ignore this email or contact our support team immediately.</p>
              </div>
              
              <p>Click the button below to reset your password. This link will expire in 1 hour for security reasons.</p>
              
              <a href="https://crafted.dev/auth/reset-password?token=${resetToken}" class="button">Reset Password</a>
              
              <p>Alternatively, you can copy and paste this link into your browser:</p>
              <p style="background: #f3f4f6; padding: 10px; border-radius: 4px; word-break: break-all; font-family: monospace; font-size: 12px;">
                https://crafted.dev/auth/reset-password?token=${resetToken}
              </p>
              
              <h3>🛡️ Security Tips:</h3>
              <ul>
                <li>Choose a strong, unique password</li>
                <li>Enable two-factor authentication</li>
                <li>Never share your password with others</li>
                <li>Use a password manager</li>
              </ul>
              
              <p>Stay secure!<br>The Crafted Security Team</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const result = await this.sendEmail(emailConfig.from.security, {
      to: userEmail,
      subject: '🔐 Reset Your Crafted Password',
      html,
      text: `Hi ${userName}! Reset your Crafted password using this link: https://crafted.dev/auth/reset-password?token=${resetToken} (expires in 1 hour). If you didn't request this, please ignore this email.`,
    });

    return result;
  }
}
