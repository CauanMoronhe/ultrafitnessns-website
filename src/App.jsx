import { useEffect, useState } from 'react'
import GaleriaCarrossel from './components/GaleriaCarrossel.jsx'
import ModalLegal from './components/ModalLegal.jsx'
import {
  buildWhatsAppUrl,
  GOOGLE_MAPS_DIRECTIONS_URL,
  GOOGLE_MAPS_EMBED_URL,
  INSTAGRAM_URL,
  PLANOS,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from './data/academia.js'
import './App.css'

function App() {
  const [menuAberto, setMenuAberto] = useState(false)
  const [modalLegalAtivo, setModalLegalAtivo] = useState(null)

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

  const fecharMenu = () => setMenuAberto(false)

  return (
    <>
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      {/* Cabeçalho e Navbar */}
      <header>
        <nav
          className="navbar navbar-expand-lg navbar-dark navbar-ultra fixed-top"
          aria-label="Navegação principal"
        >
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
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    referrerPolicy="no-referrer"
                    aria-label="Comece agora falando no WhatsApp da academia (abre em nova aba)"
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
      <main id="conteudo-principal">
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
                Av. Europa, 825
              </span>
            </div>

            <p className="planos-nota-legal text-center mb-0">
              Valores e condições de pagamento confirmados no ato da matrícula na academia. Este
              site tem caráter informativo e não realiza cobranças online.
            </p>
          </div>
        </section>

        {/* Seção de Estrutura: Carrossel de Imagens da Academia */}
        <GaleriaCarrossel />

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
                      href={buildWhatsAppUrl(
                        `Olá! Tenho interesse no plano ${plano.nome} da Academia Ultra Fitness NS.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                      aria-label={`Quero o plano ${plano.nome} pelo WhatsApp (abre em nova aba)`}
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

            <p className="planos-nota-legal text-center mb-0">
              Valores e condições de pagamento confirmados no ato da matrícula na academia. Este
              site tem caráter informativo e não realiza cobranças online.
            </p>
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
                perto? Fale conosco pelo WhatsApp ou pelo nosso Instagram.
              </p>

              <div className="contato-acoes">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  aria-label={`Iniciar conversa no WhatsApp ${WHATSAPP_DISPLAY} da Academia Ultra Fitness NS (abre em nova aba)`}
                  className="btn btn-whatsapp d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                  >
                    <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
                  </svg>
                  <span>WhatsApp {WHATSAPP_DISPLAY}</span>
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  aria-label="Abrir perfil oficial @ultrafitnessns no Instagram (abre em nova aba)"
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
              </div>

              <p className="contato-nota">
                Atendimento direto pelo WhatsApp ({WHATSAPP_DISPLAY}) ou Direct no Instagram para
                matrículas, planos e visitas.
              </p>
            </div>

            <p className="planos-nota-legal text-center mb-0">
              Valores e condições de pagamento confirmados no ato da matrícula na academia. Este
              site tem caráter informativo e não realiza cobranças online.
            </p>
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
                        <span className="fw-semibold">Segunda a Sexta</span>{' '}
                        <span className="horario-valor text-end">03:45h às 22:00h</span>
                      </div>
                      <div className="horario-linha">
                        <span className="fw-semibold">Sábado</span>{' '}
                        <span className="horario-valor text-end">
                          08:00h às 12:00h
                          <br />
                          14:00h às 18:00h
                        </span>
                      </div>
                      <div className="horario-linha">
                        <span className="fw-semibold">Domingo</span>{' '}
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
                      Av. Europa, 825
                      <br />
                      Nova Serrana - MG
                    </p>
                    <a
                      href={GOOGLE_MAPS_DIRECTIONS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                      aria-label="Abrir rota para a Academia Ultra Fitness NS no Google Maps (abre em nova aba)"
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
              <div className="col-12 col-lg-7 d-flex flex-column">
                <div className="ratio ratio-16x9 flex-grow-1 shadow-sm mapa-container">
                  <iframe
                    title="Mapa de localização da Academia Ultra Fitness NS na Av. Europa, 825 em Nova Serrana - MG"
                    src={GOOGLE_MAPS_EMBED_URL}
                    className="mapa-iframe"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    // oxlint-disable-next-line react/iframe-missing-sandbox -- Iframe cross-origin do Google Maps exige allow-scripts e allow-same-origin sem acesso ao DOM pai
                    sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                    allowFullScreen
                  ></iframe>
                </div>
                <p className="mapa-aviso-terceiro mb-0">
                  Mapa interativo fornecido pelo Google Maps (serviço externo).
                </p>
              </div>
            </div>

            <p className="planos-nota-legal text-center mb-0">
              Valores e condições de pagamento confirmados no ato da matrícula na academia. Este
              site tem caráter informativo e não realiza cobranças online.
            </p>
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

          <div className="rodape-copy d-flex flex-column flex-md-row align-items-center justify-content-between gap-2">
            <p className="mb-0">
              © 2026 <strong className="text-white">ACADEMIA ULTRA FITNESS NS</strong> — Av. Europa,
              825, Nova Serrana - MG. Todos os direitos reservados.
            </p>
            <div className="rodape-legal-acoes">
              <button
                type="button"
                className="rodape-legal-btn"
                onClick={() => setModalLegalAtivo('privacidade')}
              >
                Aviso de Privacidade (LGPD)
              </button>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                className="rodape-legal-btn"
                onClick={() => setModalLegalAtivo('termos')}
              >
                Termos de Uso
              </button>
            </div>
          </div>
        </div>
      </footer>

      <ModalLegal tipo={modalLegalAtivo} onFechar={() => setModalLegalAtivo(null)} />
    </>
  )
}

export default App
