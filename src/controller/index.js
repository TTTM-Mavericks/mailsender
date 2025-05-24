const MailSenderService = require('../service/MailSenderService');

const EmailController = {
    async sendEmail(req, res) {
        try {
            const { to, subject, text } = req.body;

            // Validate required fields
            if (!to || !subject || !text) {
                return res.status(400).json({
                    success: false,
                    message: 'Missing required fields: to, subject, or text'
                });
            }

            // Format the text content if it contains HTML-like tags
            let formattedText = text;
            if (text.includes('<') && text.includes('>')) {
                // Replace custom tags with proper HTML
                formattedText = text
                    .replace(/<title>(.*?)<\/title>/g, '<h1 style="color: #2c3e50; font-size: 24px;">$1</h1>')
                    .replace(/<subtitle>(.*?)<\/subtitle>/g, '<h2 style="color: #34495e; font-size: 20px;">$1</h2>')
                    .replace(/<highlight>(.*?)<\/highlight>/g, '<span style="background-color: #fff3cd; padding: 2px 5px; border-radius: 3px;">$1</span>')
                    .replace(/<important>(.*?)<\/important>/g, '<strong style="color: #dc3545;">$1</strong>')
                    .replace(/<link>(.*?)<\/link>/g, '<a href="$1" style="color: #007bff; text-decoration: none;">$1</a>')
                    .replace(/<list>(.*?)<\/list>/g, '<ul style="margin: 10px 0;">$1</ul>')
                    .replace(/<item>(.*?)<\/item>/g, '<li style="margin: 5px 0;">$1</li>');
            }

            // Send email using the MailSenderService
            await MailSenderService.sendEmail(to, subject, formattedText);

            return res.status(200).json({
                success: true,
                message: 'Email sent successfully'
            });
        } catch (error) {
            console.error('Error in sendEmail controller:', error);
            return res.status(500).json({
                success: false,
                message: 'Failed to send email',
                error: error.message
            });
        }
    }
};

module.exports = EmailController; 