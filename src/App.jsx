import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

const ALLOWED_EXTERNAL_HOSTS = Object.freeze(new Set(['www.instagram.com', 'www.google.com']))

function validateHttpsUrl(rawUrl, allowedPathPrefix) {
  const parsed = new URL(rawUrl)
  if (
    parsed.protocol !== 'https:' ||
    !ALLOWED_EXTERNAL_HOSTS.has(parsed.hostname) ||
    !parsed.pathname.startsWith(allowedPathPrefix)
  ) {
    throw new Error('URL externa não autorizada.')
  }
  return parsed.href
}

const INSTAGRAM_URL = validateHttpsUrl(
  'https://www.instagram.com/ultrafitnessns/',
  '/ultrafitnessns/',
)
const GOOGLE_MAPS_DIRECTIONS_URL = validateHttpsUrl(
  'https://www.google.com/maps/search/?api=1&query=Academia+Ultra+Fitness+Av.+Europa+285+Nova+Serrana+MG',
  '/maps/search/',
)
const GOOGLE_MAPS_EMBED_URL = validateHttpsUrl(
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3567.0207831013004!2d-44.980793899999995!3d-19.852586999999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa7570077b6a055%3A0x269abff57297f0e3!2sAcademia%20Ultra%20Fitness!5e1!3m2!1spt-BR!2sbr!4v1796835350914!5m2!1spt-BR!2sbr',
  '/maps/embed',
)

const PLANOS = Object.freeze(
  [
    {
      id: 1,
      nome: 'DIÁRIA',
      parcela: '',
      valor: '20',
      centavos: ',00',
      formaPagamento: 'Cartão ou Pix',
      dinheiro: 'R$ 20,00 no dinheiro',
      descricao: 'Acesso avulso para treinar um dia com toda a estrutura.',
    },
    {
      id: 3,
      nome: 'MENSAL 3X NA SEMANA',
      parcela: '',
      valor: '90',
      centavos: ',00',
      formaPagamento: 'Cartão ou Pix',
      dinheiro: 'R$ 80,00 no dinheiro',
      descricao: 'Ideal para quem treina até 3 dias por semana.',
    },
    {
      id: 2,
      nome: 'MENSAL TODOS OS DIAS',
      parcela: '',
      valor: '110',
      centavos: ',00',
      formaPagamento: 'Cartão ou Pix',
      dinheiro: 'R$ 100,00 no dinheiro',
      descricao: 'Acesso livre todos os dias da semana, sem restrições.',
    },
    {
      id: 4,
      nome: 'TRIMESTRAL',
      parcela: '3x',
      valor: '89',
      centavos: ',90',
      formaPagamento: 'No cartão',
      dinheiro: null,
      descricao: 'Plano de 3 meses com condição especial no cartão.',
    },
    {
      id: 5,
      nome: 'SEMESTRAL',
      parcela: '6x',
      valor: '99',
      centavos: ',90',
      formaPagamento: 'No cartão',
      dinheiro: null,
      descricao: 'Consistência e praticidade em 6 meses de treino.',
    },
    {
      id: 6,
      nome: 'ANUAL',
      parcela: '12x',
      valor: '89',
      centavos: ',90',
      formaPagamento: 'No cartão',
      dinheiro: null,
      descricao: 'Melhor custo-benefício para manter sua evolução o ano todo.',
      destaque: true,
      seloDestaque: 'Mais vantajoso',
    },
  ].map((plano) => Object.freeze(plano)),
)

const FOTOS_ESTRUTURA = Object.freeze(
  [
    {
      id: 'salao-principal',
      src: '/galeria/salao-principal.jpg',
      categoria: 'Musculação',
      titulo: 'Salão Principal',
      descricao: 'Amplo espaço de treino com equipamentos modernos e dois andares.',
      alt: 'Vista ampla do salão principal de musculação da Academia Ultra Fitness NS',
    },
    {
      id: 'area-cardio',
      src: '/galeria/area-cardio.jpg',
      categoria: 'Cardio',
      titulo: 'Área de Esteiras',
      descricao: 'Esteiras profissionais Movement no mezanino para seu treino aeróbico.',
      alt: 'Fileira de esteiras profissionais Movement na área de cardio',
    },
    {
      id: 'spinning',
      src: '/galeria/spinning.jpg',
      categoria: 'Aeróbico',
      titulo: 'Bikes de Spinning',
      descricao: 'Bikes de alta performance com vista panorâmica da academia.',
      alt: 'Bikes de spinning no mezanino da Academia Ultra Fitness NS',
    },
    {
      id: 'crossover-cabos',
      src: '/galeria/crossover-cabos.jpg',
      categoria: 'Polias e Cabos',
      titulo: 'Crossover e Espelhos',
      descricao: 'Estações de polias completas, espelhos amplos e área de pesos livres.',
      alt: 'Área de crossover, cabos e espelhos com halteres ao fundo',
    },
    {
      id: 'treino-inferiores',
      src: '/galeria/treino-inferiores.jpg',
      categoria: 'Inferiores',
      titulo: 'Máquinas de Pernas',
      descricao: 'Linha completa de aparelhos isolados e articulados para membros inferiores.',
      alt: 'Equipamentos para treino de pernas e inferiores na Academia Ultra Fitness NS',
    },
    {
      id: 'treino-superiores',
      src: '/galeria/treino-superiores.jpg',
      categoria: 'Superiores',
      titulo: 'Peitoral e Supino',
      descricao: 'Equipamentos biomecânicos para treinos seguros de superiores.',
      alt: 'Aparelhos de peck deck e bancos de supino da Academia Ultra Fitness NS',
    },
    {
      id: 'area-forca',
      src: '/galeria/area-forca.jpg',
      categoria: 'Força',
      titulo: 'Carga Livre e Leg Press',
      descricao: 'Equipamentos robustos de carga com anilhas para máxima evolução.',
      alt: 'Equipamentos de força, glúteo e leg press com anilhas',
    },
    {
      id: 'recepcao',
      src: '/galeria/recepcao.jpg',
      categoria: 'Atendimento',
      titulo: 'Recepção e Entrada',
      descricao: 'Ambiente acolhedor com controle de acesso e espaço de suplementos.',
      alt: 'Recepção moderna e entrada principal da Academia Ultra Fitness NS',
    },
  ].map((foto) => Object.freeze(foto)),
)

function App() {
  const [menuAberto, setMenuAberto] = useState(false)
  const [slideAtivo, setSlideAtivo] = useState(0)
  const [pausado, setPausado] = useState(false)
  const [fotoAmpliada, setFotoAmpliada] = useState(null)
  const trilhaRef = useRef(null)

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
    if (!menuAberto) return

    const fecharComEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuAberto(false)
      }
    }

    window.addEventListener('keydown', fecharComEscape)
    return () => window.removeEventListener('keydown', fecharComEscape)
  }, [menuAberto])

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
    return () => window.removeEventListener('keydown', gerenciarTecladoLightbox)
  }, [fotoAmpliada])

  const fecharMenu = () => setMenuAberto(false)
  const fotoLightboxAtual = fotoAmpliada !== null ? FOTOS_ESTRUTURA[fotoAmpliada] : null

  return (
    <>
      {/* Cabeçalho e Navbar */}
      <header>
        <nav className="navbar navbar-expand-lg navbar-dark navbar-ultra fixed-top">
          <div className="container">
            <a
              className="navbar-brand d-flex align-items-center gap-2"
              href="#inicio"
              onClick={fecharMenu}
            >
              <img
                src="/banner-logo.png"
                alt=""
                aria-hidden="true"
                width="42"
                height="42"
                className="navbar-logo-img"
              />
              <div>
                <span className="navbar-marca-sub">ACADEMIA</span>
                <span className="navbar-marca-principal">
                  ULTRA FITNESS <span className="texto-laranja">NS</span>
                </span>
              </div>
            </a>

            <button
              className="navbar-toggler"
              type="button"
              onClick={() => setMenuAberto((aberto) => !aberto)}
              aria-controls="navbarNav"
              aria-expanded={menuAberto}
              aria-label={menuAberto ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className={`collapse navbar-collapse ${menuAberto ? 'show' : ''}`} id="navbarNav">
              <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1 mt-3 mt-lg-0">
                <li className="nav-item">
                  <a className="nav-link" href="#estrutura" onClick={fecharMenu}>
                    Estrutura
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#planos" onClick={fecharMenu}>
                    Planos
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#contato" onClick={fecharMenu}>
                    Contato
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#localizacao" onClick={fecharMenu}>
                    Localização e Horários
                  </a>
                </li>
                <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    referrerPolicy="no-referrer"
                    className="btn btn-navbar-cta w-100"
                    onClick={fecharMenu}
                  >
                    Comece Agora
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>

      {/* Conteúdo Principal */}
      <main>
        {/* Seção Inicial: Banner com imagens lado a lado e cortes transversais */}
        <section id="inicio" className="banner-secao">
          <div className="banner-galeria" aria-hidden="true">
            <div className="banner-item">
              <img src="/banner-1.jpg" alt="" />
            </div>
            <div className="banner-item">
              <img src="/banner-2.jpg" alt="" />
            </div>
            <div className="banner-item">
              <img src="/banner-3.jpg" alt="" />
            </div>
          </div>

          <div className="banner-overlay" aria-hidden="true"></div>

          <div className="banner-conteudo text-center text-white">
            <span className="banner-tag">Nova Serrana • MG</span>

            <img
              src="/banner-logo.png"
              alt="Logo Academia Ultra Fitness NS"
              width="225"
              height="225"
              className="banner-logo"
            />

            <h1 className="banner-titulo">
              ULTRA FITNESS <span className="texto-laranja">NS</span>
            </h1>

            <p className="banner-subtitulo">
              Estrutura completa, equipamentos modernos e horários amplos pensados para impulsionar
              a sua rotina de treinos.
            </p>

            <div className="banner-acoes">
              <a href="#planos" className="btn btn-hero">
                Conhecer Planos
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
                    d="M8 1a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L7.5 13.293V1.5A.5.5 0 0 1 8 1"
                  />
                </svg>
              </a>
              <a href="#localizacao" className="btn btn-hero-secundario">
                Horários e Endereço
              </a>
            </div>

            <div className="banner-destaques">
              <span className="banner-destaque-item">
                <span className="banner-destaque-ponto" aria-hidden="true"></span>
                Abre a partir das 03:45h
              </span>
              <span className="banner-destaque-item">
                <span className="banner-destaque-ponto" aria-hidden="true"></span>
                Equipamentos Modernos
              </span>
              <span className="banner-destaque-item">
                <span className="banner-destaque-ponto" aria-hidden="true"></span>
                Av. Europa, 285
              </span>
            </div>
          </div>
        </section>

        {/* Seção de Estrutura: Carrossel de Imagens da Academia */}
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
                <span className="carrossel-contador">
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

              <div className="carrossel-indicadores" role="tablist" aria-label="Selecionar foto">
                {FOTOS_ESTRUTURA.map((foto, indice) => (
                  <button
                    key={foto.id}
                    type="button"
                    role="tab"
                    aria-selected={indice === slideAtivo}
                    aria-label={`Ir para foto ${indice + 1}: ${foto.titulo}`}
                    className={`carrossel-ponto ${indice === slideAtivo ? 'ativo' : ''}`}
                    onClick={() => irParaSlide(indice)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Seção de Planos */}
        <section id="planos" className="secao-planos py-5">
          <div className="container py-5">
            <div className="text-center mb-5">
              <span className="secao-etiqueta">Tabela de Valores</span>
              <h2 className="secao-titulo">Nossos Planos</h2>
              <p className="secao-subtitulo-escuro">
                Escolha a opção que melhor se encaixa nos seus objetivos e na sua rotina de treinos.
              </p>
            </div>

            <div className="row gy-5 gx-4 justify-content-center pt-2">
              {PLANOS.map((plano) => (
                <div key={plano.id} className="col-12 col-md-6 col-lg-4">
                  <article className={`plano-card ${plano.destaque ? 'plano-destaque' : ''}`}>
                    <span className="plano-badge">{plano.nome}</span>

                    {plano.seloDestaque && (
                      <span className="plano-selo-destaque">{plano.seloDestaque}</span>
                    )}

                    <div className="plano-preco">
                      <div className="plano-prefixo">
                        <span className="plano-moeda">R$</span>
                        {plano.parcela && <span className="plano-parcela">{plano.parcela}</span>}
                      </div>
                      <span className="plano-valor">{plano.valor}</span>
                      <span className="plano-centavos">{plano.centavos}</span>
                    </div>

                    <span className="plano-forma">{plano.formaPagamento}</span>

                    {plano.dinheiro ? (
                      <span className="plano-dinheiro">{plano.dinheiro}</span>
                    ) : (
                      <span className="plano-dinheiro plano-dinheiro-vazio">
                        Exclusivo no cartão
                      </span>
                    )}

                    <p className="plano-descricao">{plano.descricao}</p>

                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                      className="btn btn-plano w-100 mt-auto"
                    >
                      Quero este plano
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"
                        />
                      </svg>
                    </a>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Seção de Contato */}
        <section id="contato" className="secao-contato py-5">
          <div className="container py-4">
            <div className="contato-box text-center">
              <span className="secao-etiqueta secao-etiqueta-clara">Fale Conosco</span>
              <h2 className="secao-titulo mb-3">Entre em Contato</h2>
              <p className="secao-subtitulo-claro mb-4">
                Ficou com alguma dúvida sobre matrículas, planos ou quer conhecer a estrutura de
                perto? Mande uma mensagem no nosso Instagram.
              </p>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="btn btn-instagram d-inline-flex align-items-center justify-content-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
                </svg>
                <span>@ultrafitnessns</span>
              </a>

              <p className="contato-nota">
                Atendimento direto pelo Direct no Instagram para matrículas, planos e visitas.
              </p>
            </div>
          </div>
        </section>

        {/* Seção de Localização e Horários de Funcionamento */}
        <section id="localizacao" className="py-5 bg-white">
          <div className="container py-5">
            <div className="text-center mb-5">
              <span className="secao-etiqueta secao-etiqueta-clara">Venha nos visitar</span>
              <h2 className="secao-titulo">Localização e Horários</h2>
              <p className="secao-subtitulo-claro">
                Confira nossos horários de funcionamento e trace a melhor rota até a academia.
              </p>
            </div>

            <div className="row g-4 align-items-stretch">
              {/* Coluna Esquerda: Horários e Endereço */}
              <div className="col-12 col-lg-5">
                <div className="card-horarios h-100 p-4 p-md-5 shadow-sm d-flex flex-column justify-content-between gap-4">
                  <div>
                    <h3 className="card-horarios-titulo">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                      >
                        <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z" />
                        <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0" />
                      </svg>
                      Horário de Funcionamento
                    </h3>

                    <div>
                      <div className="horario-linha">
                        <span className="fw-semibold">Segunda a Sexta</span>
                        <span className="horario-valor text-end">03:45h às 22:00h</span>
                      </div>
                      <div className="horario-linha">
                        <span className="fw-semibold">Sábado</span>
                        <span className="horario-valor text-end">
                          08:00h às 12:00h
                          <br />
                          14:00h às 18:00h
                        </span>
                      </div>
                      <div className="horario-linha">
                        <span className="fw-semibold">Domingo</span>
                        <span className="horario-valor text-end">08:00h às 12:00h</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="card-horarios-titulo">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                      >
                        <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
                      </svg>
                      Endereço
                    </h3>
                    <p className="endereco-texto">
                      Av. Europa, 285
                      <br />
                      Nova Serrana - MG
                    </p>
                    <a
                      href={GOOGLE_MAPS_DIRECTIONS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                      className="btn btn-mapa-rota"
                    >
                      Abrir no Google Maps
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5"
                        />
                        <path
                          fillRule="evenodd"
                          d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0z"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Coluna Direita: Mapa do Google Maps */}
              <div className="col-12 col-lg-7">
                <div className="ratio ratio-16x9 h-100 shadow-sm mapa-container">
                  <iframe
                    title="Localização Ultra Fitness NS"
                    src={GOOGLE_MAPS_EMBED_URL}
                    className="mapa-iframe"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    // oxlint-disable-next-line react/iframe-missing-sandbox -- Iframe cross-origin do Google Maps exige allow-scripts e allow-same-origin sem acesso ao DOM pai
                    sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé */}
      <footer className="rodape-ultra py-4 text-center">
        <div className="container">
          <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
            <a
              href="#inicio"
              className="d-inline-flex align-items-center gap-2 text-decoration-none"
            >
              <img
                src="/banner-logo.png"
                alt=""
                aria-hidden="true"
                width="34"
                height="34"
                className="rodape-logo"
              />
              <span className="rodape-marca">
                ULTRA FITNESS <span className="texto-laranja">NS</span>
              </span>
            </a>

            <nav className="rodape-links" aria-label="Links do rodapé">
              <a href="#inicio" className="rodape-link">
                Início
              </a>
              <a href="#estrutura" className="rodape-link">
                Estrutura
              </a>
              <a href="#planos" className="rodape-link">
                Planos
              </a>
              <a href="#contato" className="rodape-link">
                Contato
              </a>
              <a href="#localizacao" className="rodape-link">
                Localização e Horários
              </a>
            </nav>
          </div>

          <p className="rodape-copy mb-0">
            © 2026 <strong className="text-white">ACADEMIA ULTRA FITNESS NS</strong> — Nova Serrana,
            MG. Todos os direitos reservados.
          </p>
        </div>
      </footer>
      {/* Modal Lightbox da Galeria */}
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

export default App
