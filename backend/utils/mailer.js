const nodemailer = require('nodemailer');

// En producción (Render) se usa la API HTTP de Brevo, porque el plan gratuito de Render
// bloquea los puertos SMTP. En local, si no existe BREVO_API_KEY, se usa Gmail con Nodemailer.
const usarBrevo = () => Boolean(process.env.BREVO_API_KEY);

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const enviarPorBrevo = async ({ to, subject, html, attachments }) => {
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': process.env.BREVO_API_KEY,
      'content-type': 'application/json',
      accept: 'application/json'
    },
    body: JSON.stringify({
      sender: { name: 'Vetcare', email: process.env.EMAIL_USER },
      to: [{ email: to }],
      subject,
      htmlContent: html,
      ...(attachments && { attachment: attachments })
    })
  });
  if (!res.ok) {
    throw new Error(`Brevo respondió ${res.status}: ${await res.text()}`);
  }
};

const enviarCorreo = async ({ to, subject, html, attachments }) => {
  if (usarBrevo()) {
    return enviarPorBrevo({
      to,
      subject,
      html,
      attachments: attachments && attachments.map(a => ({
        name: a.filename,
        content: a.content.toString('base64')
      }))
    });
  }
  return transporter.sendMail({
    from: `"Vetcare" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
    attachments
  });
};

const enviarCorreoValidacion = async (correo, token) => {
  // La app usa HashRouter, por eso el enlace lleva /#/
  const urlVerificacion = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/#/verificar/${token}`;

  try {
    await enviarCorreo({
      to: correo,
      subject: 'Valida tu cuenta de Vetcare',
      html: `
        <h2>¡Bienvenido a Vetcare!</h2>
        <p>Gracias por registrarte. Para poder iniciar sesión y acceder a todas las funcionalidades, necesitas verificar tu correo electrónico.</p>
        <p>Por favor, haz clic en el siguiente enlace para activar tu cuenta:</p>
        <a href="${urlVerificacion}" style="padding: 10px 20px; background-color: #4CAF50; color: white; text-decoration: none; border-radius: 5px; display: inline-block; margin-top: 10px;">Verificar mi cuenta</a>
        <p style="margin-top: 20px; font-size: 0.9em; color: #555;">Si el botón no funciona, copia y pega este enlace en tu navegador:</p>
        <p style="font-size: 0.8em; color: #777;">${urlVerificacion}</p>
      `
    });
    console.log(`Correo de validación enviado exitosamente a ${correo}`);
  } catch (error) {
    console.error(`Error al enviar correo a ${correo}:`, error);
  }
};

const enviarCorreoRecuperacion = async (correo, token) => {
  // La app usa HashRouter, por eso el enlace lleva /#/
  const urlRecuperacion = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/#/restablecer/${token}`;

  try {
    await enviarCorreo({
      to: correo,
      subject: 'Recupera tu contraseña de Vetcare',
      html: `
        <h2>Recuperación de contraseña</h2>
        <p>Recibimos una solicitud para restablecer la contraseña de tu cuenta de Vetcare.</p>
        <p>Si fuiste tú, haz clic en el siguiente enlace para crear una nueva contraseña. El enlace es válido durante 1 hora:</p>
        <a href="${urlRecuperacion}" style="padding: 10px 20px; background-color: #4CAF50; color: white; text-decoration: none; border-radius: 5px; display: inline-block; margin-top: 10px;">Restablecer mi contraseña</a>
        <p style="margin-top: 20px; font-size: 0.9em; color: #555;">Si el botón no funciona, copia y pega este enlace en tu navegador:</p>
        <p style="font-size: 0.8em; color: #777;">${urlRecuperacion}</p>
        <p style="margin-top: 20px; font-size: 0.85em; color: #777;">Si tú no solicitaste este cambio, puedes ignorar este correo; tu contraseña seguirá siendo la misma.</p>
      `
    });
    console.log(`Correo de recuperación enviado exitosamente a ${correo}`);
  } catch (error) {
    console.error(`Error al enviar correo de recuperación a ${correo}:`, error);
  }
};

const enviarRecetaPDF = async (correo, nombreCliente, nombreMascota, pdfBuffer) => {
  try {
    await enviarCorreo({
      to: correo,
      subject: `Receta Médica - ${nombreMascota}`,
      html: `
        <h2>Hola, ${nombreCliente}.</h2>
        <p>Esperamos que <strong>${nombreMascota}</strong> se recupere pronto.</p>
        <p>Adjunto a este correo encontrarás el desglose de la consulta y la receta médica correspondiente.</p>
        <br/>
        <p>Saludos cordiales,</p>
        <p><strong>El equipo de Vetcare</strong></p>
      `,
      attachments: [
        {
          filename: `Receta_${nombreMascota.replace(/\s+/g, '_')}.pdf`,
          content: pdfBuffer,
          contentType: 'application/pdf'
        }
      ]
    });
    console.log(`Receta PDF enviada exitosamente a ${correo}`);
  } catch (error) {
    console.error(`Error al enviar receta PDF a ${correo}:`, error);
  }
};

module.exports = {
  enviarCorreoValidacion,
  enviarCorreoRecuperacion,
  enviarRecetaPDF
};