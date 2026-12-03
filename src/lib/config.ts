/**
 * Parâmetros ajustáveis do fundo, do cursor e dos efeitos magnéticos.
 * Tudo que se mexe "na mão" para afinar a atmosfera fica aqui.
 */

export const backgroundConfig = {
  /**
   * Teto de luminância relativa (0–1) do fundo, aplicado no shader depois de TODAS as
   * camadas (gradiente, luz, linhas, grão e influência do cursor). Garante que o pior
   * caso do fundo atrás do texto continue escuro: com 0.055 o branco puro fica ~10:1.
   */
  luminanceCap: 0.055,

  /** Velocidade de avanço do tempo procedural (unidades de ruído por segundo). */
  speed: 0.028,

  grain: {
    /** Amplitude do grão (espaço sRGB, 0–1). ~0.012 ≈ ±3/255: sentido, não visto. */
    amplitude: 0.012,
    /** Taxa de renovação do grão (quadros por segundo); semente por quadro, sem sprite. */
    fps: 18,
    /** Quanto o ruído de baixa frequência modula a amplitude (0 = uniforme). */
    modulation: 0.55,
  },

  lines: {
    /** Número de curvas de nível por unidade do campo. */
    density: 26,
    /** Opacidade máxima da linha (espaço sRGB, aditiva, antes do teto). */
    alpha: 0.035,
    /** Espessura em pixels de tela. */
    widthPx: 1.1,
  },

  cursor: {
    /** Raio de influência como fração do menor lado da viewport. */
    radius: 0.22,
    /** Deslocamento máximo do campo (unidades de domínio). */
    strength: 0.2,
    /** Velocidade do cursor (viewport/s) que satura a influência. */
    velocityRef: 1.4,
    /** Constante de tempo (s) do retorno ao estado natural quando o cursor para. */
    decayTau: 0.7,
  },

  quality: {
    /** Níveis de resolução do canvas em relação ao tamanho CSS (já com o DPR limitado). */
    scales: [0.55, 0.45, 0.35, 0.28],
    octaves: [3, 3, 2, 2],
    dprCapDesktop: 1.5,
    dprCapMobile: 1,
    fpsDesktop: 30,
    fpsMobile: 24,
    /** Começa neste nível em telas pequenas. */
    mobileStartLevel: 1,
    /** Se o intervalo médio entre quadros passar disto (× o esperado), baixa a qualidade. */
    slowFactor: 1.45,
    /** Quadros consecutivos "lentos" necessários para baixar um nível. */
    slowFrames: 45,
  },
}

export const pointerConfig = {
  /** Constante de tempo (s) da posição suavizada; ≈ lerp 0.1 a 60 fps. */
  positionTau: 0.14,
  /** Constante de tempo (s) da velocidade suavizada. */
  velocityTau: 0.18,
}

export const magnetConfig = {
  /** Fração do vetor centro→cursor aplicada ao deslocamento. */
  strength: 0.2,
  /** Deslocamento máximo em px (teto duro: o clique continua preciso). */
  maxPx: 7,
  /** Alcance além da borda do elemento (px) em que o efeito começa. */
  range: 44,
  /** Constante de tempo (s) do easing do deslocamento. */
  tau: 0.13,
}
