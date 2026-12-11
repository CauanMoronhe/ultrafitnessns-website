import { useCallback, useEffect, useRef, useState } from 'react'
import { FOTOS_ESTRUTURA } from '../data/academia.js'

function GaleriaCarrossel() {
  const [slideAtivo, setSlideAtivo] = useState(0)
  const [pausado, setPausado] = useState(false)
  const [fotoAmpliada, setFotoAmpliada] = useState(null)
  const trilhaRef = useRef(null)
  const botaoFecharLightboxRef = useRef(null)

  const irParaSlide = useCallback((indice) => {
    const total = FOTOS_ESTRUTURA.length
    const alvo = ((indice % total) + total) % total
    setSlideAtivo(alvo)

    const trilha = trilhaRef.current
    if (!trilha) return

    const cartao = trilha.children[alvo]
    if (cartao) {
      trilha.scrollTo({
        left: cartao.offsetLeft - trilha.offsetLeft,
        behavior: 'smooth',
      })
    }
  }, [])

  const proximoSlide = useCallback(() => {
    const trilha = trilhaRef.current
    if (trilha && trilha.scrollLeft + trilha.clientWidth >= trilha.scrollWidth - 8) {
      irParaSlide(0)
      return
    }
    irParaSlide(slideAtivo + 1)
  }, [irParaSlide, slideAtivo])

  const slideAnterior = useCallback(() => {
    const trilha = trilhaRef.current
    if (trilha && trilha.scrollLeft <= 8) {
      trilha.scrollTo({ left: trilha.scrollWidth, behavior: 'smooth' })
      return
    }
    irParaSlide(slideAtivo - 1)
  }, [irParaSlide, slideAtivo])

  const sincronizarScrollCarrossel = useCallback(() => {
    const trilha = trilhaRef.current
    if (!trilha || trilha.children.length === 0) return

    const scrollAtual = trilha.scrollLeft + trilha.offsetLeft
    let indiceMaisProximo = 0
    let menorDistancia = Number.POSITIVE_INFINITY

    for (let i = 0; i < trilha.children.length; i += 1) {
      const distancia = Math.abs(trilha.children[i].offsetLeft - scrollAtual)
      if (distancia < menorDistancia) {
        menorDistancia = distancia
        indiceMaisProximo = i
      }
    }

    setSlideAtivo(indiceMaisProximo)
  }, [])

  useEffect(() => {
    if (pausado || fotoAmpliada !== null) return

    const prefereMovimentoReduzido = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    )?.matches
    if (prefereMovimentoReduzido) return

    const timer = window.setInterval(() => {
      proximoSlide()
    }, 5500)

    return () => window.clearInterval(timer)
  }, [pausado, fotoAmpliada, proximoSlide])

  useEffect(() => {
    if (fotoAmpliada === null) return

    const elementoAnterior = document.activeElement
    botaoFecharLightboxRef.current?.focus()

    const gerenciarTecladoLightbox = (event) => {
      if (event.key === 'Escape') {
        setFotoAmpliada(null)
      } else if (event.key === 'ArrowRight') {
        setFotoAmpliada((atual) =>
          atual === null ? null : (atual + 1) % FOTOS_ESTRUTURA.length,
        )
      } else if (event.key === 'ArrowLeft') {
        setFotoAmpliada((atual) =>
          atual === null
            ? null
            : (atual - 1 + FOTOS_ESTRUTURA.length) % FOTOS_ESTRUTURA.length,
        )
      }
    }

    window.addEventListener('keydown', gerenciarTecladoLightbox)
    return () => {
      window.removeEventListener('keydown', gerenciarTecladoLightbox)
      if (elementoAnterior instanceof HTMLElement) {
        elementoAnterior.focus()
      }
    }
  }, [fotoAmpliada])

  const fotoLightboxAtual = fotoAmpliada !== null ? FOTOS_ESTRUTURA[fotoAmpliada] : null

  return (
    <>
      <section id="estrutura" className="secao-estrutura py-5">
        <div className="container py-5">
          <div className="text-center mb-5">
            <span className="secao-etiqueta secao-etiqueta-clara">Nossa Estrutura</span>
            <h2 className="secao-titulo">Conheça a Academia</h2>
            <p className="secao-subtitulo-claro">
              Dois andares equipados com aparelhos modernos, área de cardio completa e espaço
              planejado para o seu melhor desempenho.
            </p>
          </div>

          <div
            className="carrossel-wrapper"
            role="region"
            aria-roledescription="carrossel"
            aria-label="Galeria de fotos da Academia Ultra Fitness NS"
            onMouseEnter={() => setPausado(true)}
            onMouseLeave={() => setPausado(false)}
            onFocus={() => setPausado(true)}
            onBlur={() => setPausado(false)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') {
                event.preventDefault()
                proximoSlide()
              } else if (event.key === 'ArrowLeft') {
                event.preventDefault()
                slideAnterior()
              }
            }}
          >
            <button
              type="button"
              className="carrossel-seta carrossel-seta-esq"
              onClick={slideAnterior}
              aria-label="Ver foto anterior"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                fill="currentColor"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0"
                />
              </svg>
            </button>

            <div
              ref={trilhaRef}
              className="carrossel-trilha"
              onScroll={sincronizarScrollCarrossel}
            >
              {FOTOS_ESTRUTURA.map((foto, indice) => (
                <article key={foto.id} className="galeria-slide">
                  <button
                    type="button"
                    className="galeria-card"
                    onClick={() => setFotoAmpliada(indice)}
                    aria-label={`Ampliar foto: ${foto.titulo}`}
                  >
                    <img
                      src={foto.src}
                      alt={foto.alt}
                      loading="lazy"
                      decoding="async"
                      className="galeria-imagem"
                    />
                    <div className="galeria-gradiente" aria-hidden="true"></div>
                    <div className="galeria-legenda">
                      <span className="galeria-categoria">{foto.categoria}</span>
                      <h3 className="galeria-titulo">{foto.titulo}</h3>
                      <p className="galeria-descricao">{foto.descricao}</p>
                    </div>
                  </button>
                </article>
              ))}
            </div>

            <button
              type="button"
              className="carrossel-seta carrossel-seta-dir"
              onClick={proximoSlide}
              aria-label="Ver próxima foto"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                fill="currentColor"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"
                />
              </svg>
            </button>
          </div>

          <div className="carrossel-rodape">
            <div className="carrossel-controles-mobile">
              <button
                type="button"
                className="carrossel-btn-mini"
                onClick={slideAnterior}
                aria-label="Foto anterior"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0"
                  />
                </svg>
              </button>
              <span className="carrossel-contador" aria-live="polite" aria-atomic="true">
                {String(slideAtivo + 1).padStart(2, '0')} /{' '}
                {String(FOTOS_ESTRUTURA.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="carrossel-btn-mini"
                onClick={proximoSlide}
                aria-label="Próxima foto"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"
                  />
                </svg>
              </button>
            </div>

            <div className="carrossel-indicadores" role="group" aria-label="Selecionar foto">
              {FOTOS_ESTRUTURA.map((foto, indice) => (
                <button
                  key={foto.id}
                  type="button"
                  aria-current={indice === slideAtivo ? 'true' : undefined}
                  aria-label={`Ir para foto ${indice + 1}: ${foto.titulo}`}
                  className={`carrossel-ponto ${indice === slideAtivo ? 'ativo' : ''}`}
                  onClick={() => irParaSlide(indice)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {fotoLightboxAtual && (
        <div
          className="galeria-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${fotoLightboxAtual.titulo}`}
          onClick={() => setFotoAmpliada(null)}
        >
          <div className="galeria-lightbox-conteudo" onClick={(event) => event.stopPropagation()}>
            <button
              ref={botaoFecharLightboxRef}
              type="button"
              className="galeria-lightbox-fechar"
              onClick={() => setFotoAmpliada(null)}
              aria-label="Fechar visualização ampliada"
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

            <img
              src={fotoLightboxAtual.src}
              alt={fotoLightboxAtual.alt}
              className="galeria-lightbox-img"
            />

            <div className="galeria-lightbox-barra">
              <div>
                <span className="galeria-categoria">{fotoLightboxAtual.categoria}</span>
                <h3 className="galeria-lightbox-titulo">{fotoLightboxAtual.titulo}</h3>
                <p className="galeria-lightbox-desc">{fotoLightboxAtual.descricao}</p>
              </div>

              <div className="galeria-lightbox-nav">
                <button
                  type="button"
                  className="carrossel-btn-mini"
                  onClick={() =>
                    setFotoAmpliada(
                      (atual) => (atual - 1 + FOTOS_ESTRUTURA.length) % FOTOS_ESTRUTURA.length,
                    )
                  }
                  aria-label="Foto anterior"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0"
                    />
                  </svg>
                </button>
                <span className="carrossel-contador carrossel-contador-claro">
                  {String(fotoAmpliada + 1).padStart(2, '0')} /{' '}
                  {String(FOTOS_ESTRUTURA.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  className="carrossel-btn-mini"
                  onClick={() =>
                    setFotoAmpliada((atual) => (atual + 1) % FOTOS_ESTRUTURA.length)
                  }
                  aria-label="Próxima foto"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default GaleriaCarrossel
