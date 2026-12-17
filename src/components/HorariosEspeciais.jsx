import {
  HORARIOS_ESPECIAIS_ATIVOS,
  HORARIOS_FIM_DE_ANO,
  INSTAGRAM_URL,
  TELEFONE_DISPLAY,
  TELEFONE_URL,
} from '../data/academia.js'

function IconeMes({ tipo }) {
  if (tipo === 'relogio') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        fill="currentColor"
        viewBox="0 0 16 16"
        aria-hidden="true"
      >
        <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z" />
        <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0" />
      </svg>
    )
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      fill="currentColor"
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4z" />
    </svg>
  )
}

function HorariosEspeciais() {
  if (!HORARIOS_ESPECIAIS_ATIVOS) return null

  return (
    <section
      id="horarios-especiais"
      className="secao-horarios-especiais py-5"
      aria-labelledby="titulo-horarios-especiais"
    >
      <div className="container py-5">
        <div className="text-center mb-5">
          <span className="secao-etiqueta">Comunicado Temporário</span>
          <h2 id="titulo-horarios-especiais" className="secao-titulo">
            Horários Especiais <span className="texto-laranja">de Fim de Ano</span>
          </h2>
          <p className="secao-subtitulo-escuro">
            Programe seus treinos para o período de festas. Após o período estipulado, a partir de{' '}
            <strong className="text-white">11/01</strong>, os horários retornam ao funcionamento
            normal.
          </p>
        </div>

        <div className="row g-4 align-items-stretch justify-content-center">
          {HORARIOS_FIM_DE_ANO.map((bloco) => (
            <div key={bloco.id} className="col-12 col-lg-6">
              <article
                className="especial-card h-100"
                aria-labelledby={`especial-mes-${bloco.id}`}
              >
                <div className="especial-card-topo">
                  <span className="especial-icone" aria-hidden="true">
                    <IconeMes tipo={bloco.icone} />
                  </span>
                  <h3 id={`especial-mes-${bloco.id}`} className="especial-mes-titulo mb-0">
                    {bloco.mes}
                  </h3>
                </div>

                <ul className="especial-lista">
                  {bloco.itens.map((item) => (
                    <li
                      key={item.id}
                      className={`especial-linha${item.fechada ? ' especial-linha-fechada' : ''}${item.retornoNormal ? ' especial-linha-retorno' : ''}`}
                    >
                      <div className="especial-data-bloco">
                        <span className="especial-data">{item.data}</span>
                        {item.subtitulo && (
                          <span className="especial-subtitulo"> {item.subtitulo}</span>
                        )}
                      </div>{' '}
                      <div className="especial-horarios-bloco">
                        {item.fechada ? (
                          <span className="especial-badge-fechada">FECHADA</span>
                        ) : (
                          item.horarios.map((faixa) => (
                            <span key={faixa} className="especial-horario">
                              {faixa}
                            </span>
                          ))
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>

        <div className="especial-aviso-retorno text-center">
          <p className="mb-2">
            <strong className="text-white">Retorno ao horário normal em 11/01:</strong> Segunda a
            Sexta das 04:00h às 22:00h, Sábado das 08:00h às 12:00h e das 14:00h às 18:00h, e
            Domingo das 08:00h às 12:00h.
          </p>
          <p className="especial-aviso-contato mb-0">
            Dúvidas? Ligue para{' '}
            <a
              href={TELEFONE_URL}
              className="especial-aviso-link"
              aria-label={`Ligar para a Academia Ultra Fitness NS no telefone ${TELEFONE_DISPLAY}`}
            >
              {TELEFONE_DISPLAY}
            </a>{' '}
            ou envie mensagem no{' '}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="especial-aviso-link"
              aria-label="Abrir perfil oficial @ultrafitnessns no Instagram (abre em nova aba)"
            >
              Instagram @ultrafitnessns
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  )
}

export default HorariosEspeciais
