const nodemailer = require('nodemailer');

const MailSenderService = {
    async sendEmail(to, subject, text) {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        // Convert plain text to HTML format with basic styling
        const htmlContent = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 5px; background-color: #fff;">
                <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">${subject}</h2>
                <div style="color: #555; line-height: 1.6; margin: 20px 0;">
                    <p>${to}</p>
                    ${text.split('\n').map(line => `<p>${line}</p>`).join('')}
                </div>
                <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #777; font-size: 12px;">
                    This is an automated email sent via MailSender
                </div>
            </div>
        `;

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to:process.env.EMAIL_USER,
            subject,
            text,
            html: htmlContent
        };

        try {
            await transporter.sendMail(mailOptions);
            console.log('Email sent successfully');
        } catch (error) {
            console.error('Error sending email:', error);
            throw error;
        }
    }
};

module.exports = MailSenderService;
