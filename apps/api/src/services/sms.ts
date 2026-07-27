import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromPhone = process.env.TWILIO_PHONE_NUMBER;

let client: any = null;

if (accountSid && authToken) {
  client = twilio(accountSid, authToken);
}

export const sendOTPSMS = async (phoneNumber: string, otp: string) => {
  try {
    if (!client) {
      console.log('Twilio not configured, skipping SMS');
      return;
    }

    await client.messages.create({
      body: `Your OTP is: ${otp}`,
      from: fromPhone,
      to: phoneNumber
    });
  } catch (error) {
    console.error('Failed to send OTP SMS:', error);
  }
};

export const sendNotificationSMS = async (phoneNumber: string, message: string) => {
  try {
    if (!client) return;

    await client.messages.create({
      body: message,
      from: fromPhone,
      to: phoneNumber
    });
  } catch (error) {
    console.error('Failed to send notification SMS:', error);
  }
};

export const sendWhatsAppMessage = async (phoneNumber: string, message: string) => {
  try {
    if (!client) return;

    await client.messages.create({
      body: message,
      from: `whatsapp:${fromPhone}`,
      to: `whatsapp:${phoneNumber}`
    });
  } catch (error) {
    console.error('Failed to send WhatsApp message:', error);
  }
};
