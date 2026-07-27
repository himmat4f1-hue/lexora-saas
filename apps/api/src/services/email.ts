import sgMail from '@sendgrid/mail';

const sendgridApiKey = process.env.SENDGRID_API_KEY;
const fromEmail = process.env.SENDGRID_FROM_EMAIL || 'noreply@lexora.com';

if (sendgridApiKey) {
  sgMail.setApiKey(sendgridApiKey);
}

export const sendVerificationEmail = async (email: string, code: string) => {
  try {
    if (!sendgridApiKey) {
      console.log('SendGrid not configured, skipping email');
      return;
    }

    await sgMail.send({
      to: email,
      from: fromEmail,
      subject: 'Verify your Lexora account',
      html: `<p>Your verification code is: ${code}</p>`
    });
  } catch (error) {
    console.error('Failed to send verification email:', error);
  }
};

export const sendPasswordResetEmail = async (email: string, resetLink: string) => {
  try {
    if (!sendgridApiKey) return;

    await sgMail.send({
      to: email,
      from: fromEmail,
      subject: 'Reset your Lexora password',
      html: `<p><a href="${resetLink}">Click here to reset your password</a></p>`
    });
  } catch (error) {
    console.error('Failed to send password reset email:', error);
  }
};

export const sendPaymentSuccessEmail = async (email: string, amount: number) => {
  try {
    if (!sendgridApiKey) return;

    await sgMail.send({
      to: email,
      from: fromEmail,
      subject: 'Payment Successful',
      html: `<p>Your payment of ₹${amount} was successful</p>`
    });
  } catch (error) {
    console.error('Failed to send payment email:', error);
  }
};
