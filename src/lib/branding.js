export const WHATSAPP_NUMBER = '5511974475770'
export const WHATSAPP_DISPLAY = '(11) 97447-5770'

// Espelha as cores do tailwind.config.js; usadas onde classes não alcançam (canvas).
export const C = {
  ink: '#05070B',
  accent: '#2F6BFF',
  accentRgb: '47,107,255',
  signal: '#22E1FF',
  signalRgb: '34,225,255',
}

export function buildWhatsAppLink({ nome, empresa, whatsapp, segmento }) {
  const linhas = [
    'Olá! Vim pelo site da Vireon soluções de tecnologia e marketing e quero agendar um Diagnóstico Estratégico.',
    '',
    `Nome: ${nome || '-'}`,
    `Empresa: ${empresa || '-'}`,
    `WhatsApp: ${whatsapp || '-'}`,
    `Segmento / Maior desafio: ${segmento || '-'}`,
  ]

  const text = encodeURIComponent(linhas.join('\n'))
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`
}
