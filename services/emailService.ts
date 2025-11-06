
import { ApplicationStatus, type EmailDetails } from '../types';
import { createGoogleCalendarLink } from './calendarService';

/**
 * Simulates sending an email to a user about their application status.
 * In a real-world application, this would use an email API (e.g., SendGrid, Nodemailer).
 * @param details - The details required to construct the email.
 * @returns A confirmation message for the admin.
 */
export const sendApplicationStatusEmail = (details: EmailDetails): string => {
  const { application, event, session, status } = details;
  
  let subject = '';
  let body = '';

  const sessionDate = session.date.toLocaleString('pt-BR', { dateStyle: 'full', timeStyle: 'short' });

  if (status === ApplicationStatus.CONFIRMED) {
    const calendarLink = createGoogleCalendarLink(application, event, session);
    subject = `Sua inscrição para ${event.title} foi confirmada!`;
    body = `
      Olá ${application.userName},

      Ótima notícia! Sua vaga para "${event.title}" em ${sessionDate} foi confirmada.
      Estamos ansiosos para ter você conosco.

      Você pode adicionar este evento ao seu calendário usando o link abaixo:
      ${calendarLink}

      Atenciosamente,
      Equipe Foto.Brand1 & Eventos
    `;
  } else if (status === ApplicationStatus.REJECTED) {
    subject = `Atualização sobre sua inscrição para ${event.title}`;
    body = `
      Olá ${application.userName},

      Agradecemos seu interesse em "${event.title}" em ${sessionDate}.
      Devido à alta demanda e capacidade limitada, infelizmente não podemos oferecer uma vaga para você neste momento.
      Nós o encorajamos a se inscrever em nossos eventos futuros.

      Atenciosamente,
      Equipe Foto.Brand1 & Eventos
    `;
  } else {
    // No email for pending status
    return "Nenhum email enviado para status pendente.";
  }

  // Simulate the email sending process
  console.log('--- SIMULANDO E-MAIL ---');
  console.log(`Para: ${application.userEmail}`);
  console.log(`Assunto: ${subject}`);
  console.log(`Corpo: ${body.trim().replace(/^ +/gm, '')}`);
  console.log('--- E-MAIL ENVIADO ---');

  const statusPt = {
    [ApplicationStatus.CONFIRMED]: 'confirmação',
    [ApplicationStatus.REJECTED]: 'rejeição',
  }[status];

  return `Um e-mail de ${statusPt} foi enviado para ${application.userEmail}.`;
};
