import type { Locale } from '../i18n/helpers.ts';

export const brand = {
  name: 'Falafel Digital',
  logoText: 'falafel.digital',
  slogan: {
    es: 'Diseño web y presencia local, con claridad desde el inicio.',
    pt: 'Criação de sites e presença local, com clareza desde o início.',
    en: 'Web design and local visibility, with clarity from the start.',
  },
  email: {
    es: '[EMAIL: correo de contacto de la empresa]',
    pt: '[E-MAIL: endereço de contato da empresa]',
    en: '[EMAIL: company contact email address]',
  },
  phone: {
    es: '[TELÉFONO: número de contacto de la empresa]',
    pt: '[TELEFONE: número de contato da empresa]',
    en: '[PHONE: company contact number]',
  },
  whatsapp: {
    es: '[WHATSAPP: número internacional sin espacios ni símbolos]',
    pt: '[WHATSAPP: número internacional sem espaços ou símbolos]',
    en: '[WHATSAPP: international number without spaces or symbols]',
  },
  social: {
    instagram: '[URL DE INSTAGRAM: perfil de la empresa]',
    facebook: '[URL DE FACEBOOK: página de la empresa]',
    linkedin: '[URL DE LINKEDIN: perfil de la empresa]',
  },
} as const;

export function getWhatsAppUrl(locale: Locale): string | undefined {
  const number = brand.whatsapp[locale];

  if (!/^\+?[1-9]\d{7,14}$/.test(number)) {
    return undefined;
  }

  return `https://wa.me/${number.replace(/\D/g, '')}`;
}
