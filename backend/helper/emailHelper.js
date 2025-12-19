const sgMail = require('@sendgrid/mail');

// Only set API key if it exists and is valid
if (process.env.SENDGRID_API_KEY && process.env.SENDGRID_API_KEY.startsWith('SG.')) {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

exports.sendMsg = async (to, subject, html) => {
    try {
        const msg = {
            to: to,
            from: 'no-reply@playzelo.com',
            subject: subject,
            html: html
        };
        console.log("msg==>", msg);
        
        // Check if SendGrid is configured
        if (!process.env.SENDGRID_API_KEY || !process.env.SENDGRID_API_KEY.startsWith('SG.')) {
            console.log('⚠️ SendGrid not configured. Email not sent (dev mode).');
            return { status: true };
        }
        
        const response = await sgMail.send(msg);
        console.log("res===>", response);
        console.log('Email Successfully Sent!');
        return { status: true };
    }
    catch (err) {
        console.error({ title: 'emailHelper => sendMsg', message: err.message });
        console.error('Full error:', err);
        return { status: false };
    }
};

exports.authenticationEmail = (code) => {
    return `${code}`;
}
