const sgMail = require('@sendgrid/mail');

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

async function sendNewsletterEmail(recipientEmails, pdfBase64) {
  return sgMail.send({
//     from: process.env.SENDGRID_FROM_EMAIL,
//     to: recipientEmails,
//     subject: 'AI Newsletter',
//     html: '<p>Please find the attached newsletter.</p>',
//     attachments: [{
//       content: pdfBase64,
//       filename: 'newsletter.pdf',
//       type: 'application/pdf',
//       disposition: 'attachment',
//     }],
//   });
}

module.exports = { sendNewsletterEmail };
