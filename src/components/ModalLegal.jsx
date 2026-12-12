import { useEffect, useRef } from 'react'
import { INSTAGRAM_URL, WHATSAPP_DISPLAY, WHATSAPP_URL } from '../data/academia.js'

const CONTEUDO_LEGAL = Object.freeze({
  privacidade: Object.freeze({
    titulo: 'Aviso de Privacidade (LGPD)',
    atualizacao: 'Atualizado em dezembro de 2026',
    secoes: [
      {
        subtitulo: '1. Coleta mínima (coleta zero direta)',
        texto:
          'Este website da Academia Ultra Fitness NS tem caráter exclusivamente informativo e institucional. Não possuímos formulários de cadastro, área de login, checkout online, cookies próprios de rastreamento, Google Analytics ou pixels de marketing.',
      },
      {
        subtitulo: '2. Interações com serviços de terceiros',
        texto:
          'Para conveniência do visitante, o site incorpora um mapa interativo do Google Maps e disponibiliza links externos para o WhatsApp oficial, perfil no Instagram e rotas no Google Maps. Ao visualizar o mapa ou clicar nesses links, o visitante passa a interagir com plataformas de terceiros (Google e Meta), sujeitas às suas próprias políticas de privacidade e cookies. A hospedagem estática (Vercel) pode registrar logs técnicos padrão de rede (como endereço IP e navegador) estritamente para segurança e entrega do site.',
      },
      {
        subtitulo: '3. Armazenamento, exclusão e direitos do titular (LGPD)',
        texto:
          'Como este website não armazena banco de dados de visitantes nem coleta dados pessoais diretamente, não há perfil ou histórico pessoal guardado pelo site. Para qualquer dúvida, solicitação de informação ou exercício de direitos previstos no Art. 18 da Lei Geral de Proteção de Dados (Lei nº 13.709/2018), entre em contato pelo WhatsApp (37) 99100-2326, pelo Instagram @ultrafitnessns ou presencialmente na Av. Europa, 825 — Nova Serrana, MG.',
      },
      {
        subtitulo: '4. Legislação aplicável',
        texto:
          'Este aviso segue as diretrizes da Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018) e do Marco Civil da Internet (Lei nº 12.965/2014).',
      },
    ],
  }),
  termos: Object.freeze({
    titulo: 'Termos de Uso',
    atualizacao: 'Atualizado em dezembro de 2026',
    secoes: [
      {
        subtitulo: '1. Finalidade do site',
        texto:
          'O website www.ultrafitnessns.com.br tem finalidade puramente informativa para apresentar a estrutura, os planos, os horários de funcionamento, o endereço e o canal oficial de contato da Academia Ultra Fitness NS (Av. Europa, 825 — Nova Serrana, MG).',
      },
      {
        subtitulo: '2. Planos, valores e contratação',
        texto:
          'Este site não realiza cobranças, vendas ou assinaturas online. Os valores, formas de pagamento, regras de matrícula, cancelamento ou eventual reembolso são confirmados e formalizados diretamente no atendimento da academia, em conformidade com o Código de Defesa do Consumidor (Lei nº 8.078/1990).',
      },
      {
        subtitulo: '3. Propriedade intelectual e imagens',
        texto:
          'A marca Academia Ultra Fitness NS, sua identidade visual, textos e fotografias da estrutura pertencem à academia e não podem ser reproduzidos comercialmente sem autorização prévia.',
      },
      {
        subtitulo: '4. Links externos e leis aplicáveis',
        texto:
          'Os links para WhatsApp, Instagram e Google Maps direcionam para ambientes externos independentes. O uso deste site é regido pelas leis brasileiras, incluindo o Marco Civil da Internet (Lei nº 12.965/2014), o Código de Defesa do Consumidor (Lei nº 8.078/1990) e a Lei Brasileira de Inclusão (Lei nº 13.146/2015).',
      },
    ],
  }),
})

function ModalLegal({ tipo, onFechar }) {
  const botaoFecharRef = useRef(null)

  useEffect(() => {
    if (!tipo) return

    const elementoAnterior = document.activeElement
    botaoFecharRef.current?.focus()

    const fecharComEscape = (event) => {
      if (event.key === 'Escape') {
        onFechar()
      }
    }

    window.addEventListener('keydown', fecharComEscape)
    return () => {
      window.removeEventListener('keydown', fecharComEscape)
      if (elementoAnterior instanceof HTMLElement) {
        elementoAnterior.focus()
      }
    }
  }, [tipo, onFechar])

  if (!tipo || !CONTEUDO_LEGAL[tipo]) return null

  const dados = CONTEUDO_LEGAL[tipo]

  return (
    <div
      className="modal-legal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-legal-titulo"
      onClick={onFechar}
    >
      <div className="modal-legal-card" onClick={(event) => event.stopPropagation()}>
        <div className="modal-legal-cabecalho">
          <div>
            <h2 id="modal-legal-titulo" className="modal-legal-titulo">
              {dados.titulo}
            </h2>
            <span className="modal-legal-data">{dados.atualizacao}</span>
          </div>
          <button
            ref={botaoFecharRef}
            type="button"
            className="modal-legal-fechar"
            onClick={onFechar}
            aria-label={`Fechar ${dados.titulo}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="currentColor"
              viewBox="0 0 16 16"
              aria-hidden="true"
            >
              <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
            </svg>
          </button>
        </div>

        <div className="modal-legal-corpo">
          {dados.secoes.map((secao) => (
            <div key={secao.subtitulo} className="modal-legal-bloco">
              <h3 className="modal-legal-subtitulo">{secao.subtitulo}</h3>
              <p className="modal-legal-texto">{secao.texto}</p>
            </div>
          ))}
        </div>

        <div className="modal-legal-rodape">
          <div className="modal-legal-canais">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="modal-legal-contato"
              aria-label={`Falar com a Academia Ultra Fitness NS pelo WhatsApp ${WHATSAPP_DISPLAY} (abre em nova aba)`}
            >
              WhatsApp: {WHATSAPP_DISPLAY}
            </a>
            <span aria-hidden="true">•</span>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="modal-legal-contato"
              aria-label="Falar com a Academia Ultra Fitness NS pelo Instagram (abre em nova aba)"
            >
              @ultrafitnessns
            </a>
          </div>
          <button type="button" className="btn btn-plano" onClick={onFechar}>
            Entendi
          </button>
        </div>
      </div>
    </div>
  )
}

export default ModalLegal
