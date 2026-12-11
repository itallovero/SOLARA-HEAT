# Relatório de testes — SOLARA HEAT v1.0.0

Ambiente de teste: um contêiner Linux na nuvem, sem GPU. Usei o Chromium headless do Playwright (1.5x) com **WebGL por software (SwiftShader/ANGLE)**, Node 22 e Vite 8.4.2.

> **Limitação importante:** o contêiner não tem GPU. Todas as medições de FPS abaixo são de *renderização por software na CPU*, que é dezenas de vezes mais lenta que qualquer GPU dedicada ou integrada moderna. **Não medi FPS em hardware real** e não afirmo nenhum valor de 60 FPS. O jogo tem resolução dinâmica e presets (baixo/médio/alto/ultra) para se adaptar ao hardware.

## 1. Testes automatizados

### 1.1 `npm run test:smoke` (scripts/smoke-test.mjs)
Sobe o build de produção (`dist/`) num servidor HTTP local, abre no Chromium e verifica:

| # | Teste | Resultado | Observação medida |
|---|---|---|---|
| 1 | Carregamento + menu principal aparece | PASS | sem erros JS |
| 2 | Novo jogo inicia (missão 1 começa automaticamente) | PASS | diálogo cinematográfico exibido |
| 3 | Pular diálogo + andar com W | PASS | ~7,2 m percorridos em 1,5 s simulados |
| 4 | Entrar no carro (F) + acelerar | PASS | velocidade > 0 após 2,5 s (41 km/h; o carro sai da garagem e encontra obstáculos) |
| 5 | Cidade povoada (trânsito + pedestres) | PASS | 45 veículos (22 no trânsito em movimento), 31 pedestres |
| 6 | Nível de procurado → polícia responde | PASS | 2 estrelas → 2 viaturas em perseguição |
| 7 | Noite + chuva renderizam | PASS | captura em docs/screenshots/06-night-rain.jpg |
| 8 | Salvar → recarregar a página → Continuar | PASS | dinheiro e progresso restaurados (12345) |
| 9 | Amostra de desempenho | PASS | SwiftShader: cerca de 2–3 FPS. Passo principal: 176 draw calls e cerca de 544 mil triângulos |

Erros JS de página: **0**. O console mostra apenas avisos de desempenho do próprio driver de software ("GPU stall due to ReadPixels", gerados pelas capturas de tela).

### 1.2 `npm run test:missions` (scripts/mission-test.mjs)
Joga a **história inteira** com um "piloto automático" de teste, que só faz quatro coisas:
- teleporta para o objetivo ativo;
- pula os diálogos;
- elimina inimigos via `peds.damage`;
- limpa o nível de procurado.

Todo o resto roda na simulação real do jogo: scripts de missão, gatilhos, falhas, recompensas e salvamento.

| Missão | Resultado |
|---|---|
| m1 Volta pra Casa | PASS |
| m2 Entrega Quente | PASS |
| m3 Ferro-Velho | PASS |
| m4 Corrida da Orla (3 pilotos de IA) | PASS |
| m5 Bico de Corvo | PASS (este teste encontrou um bug real, já corrigido: o livro-caixa ficava dentro de um galpão gerado proceduralmente) |
| m6 Maré Alta | PASS |

Dinheiro ao fim da história: cerca de $31.900. Erros de página: **nenhum**.

### 1.3 `npm run test:systems` (scripts/systems-test.mjs)
| Sistema | Resultado medido |
|---|---|
| Tiro de pistola num pedestre (4 disparos) | o pedestre cai (vida 50 → −70, estado `down`); nível de procurado vai a 2 |
| Soco | o pedestre perde vida (50 → 36) e foge |
| Dano em carro | fogo e depois explosão; o carro vira `wreck` |
| Policial a pé com 1 estrela e jogador parado | **DETIDO**; volta na delegacia com nível de procurado zerado |
| Morte → hospital | volta com vida 100 |
| Carro na água | afunda (`wreck`); o jogador sai nadando |
| Painéis (Arsenal, Oficina, Esconderijo, Pausa: mapa, estatísticas, missões, configurações) | abrem e fecham sem erro |
| Conversa com pedestre (E) | o pedestre para, vira para o jogador e responde |
| Erros de página | **nenhum** |

### 1.4 Testes de física (script ad hoc durante o desenvolvimento)
Bravo V8 sem upgrades, com passo fixo de 1/60 s:
- **Aceleração:** 0→108 km/h em 3 s; velocidade máxima de cerca de 165 km/h.
- **Frenagem:** de cerca de 165 km/h até parar em 2,3 s (50 m).
- **Curva a 97 km/h:** 28°/s, sem derrapar (limite de aderência de cerca de 1,6 g).
- **Freio de mão a 80 km/h:** 76° de giro em 1 s, com derrapagem total (drift).
- **Rampa da praia a 100 km/h:** 1,03 s no ar, altura máxima de 3,5 m.
- **Batida em parede a 80 km/h:** o carro para encostado na parede, sem atravessar, e sofre dano.

### 1.5 Áudio (agente de áudio, Playwright headless)
- Todos os 16 sons de interface e 17 sons posicionais tocam sem erro.
- O limite de 24 vozes simultâneas funciona.
- Sirenes ficam limitadas a 4.
- As 3 rádios geram música, ficam niveladas (cerca de 0,17 RMS) e a troca de estação funciona.
- A pausa silencia o áudio.
- **Não verificado:** a qualidade musical "de ouvido", porque nenhum humano ouviu durante o experimento. A voz do locutor também não foi verificada, porque o Chromium headless não tem vozes de síntese.

## 2. Verificação visual
Inspecionei capturas reais (docs/screenshots) em várias situações: menu, dia, entardecer, noite, chuva, docas, píer, praça e centro. Problemas encontrados e corrigidos durante a inspeção:
- "Chiado" nas janelas acesas. A causa era uma semente interpolada como varying, amplificada pelo hash.
- Reflexo de nuvens com serrilhado no env map.
- Estrelas alongadas.
- Pneus escondidos dentro da carroceria. Agora há caixas de roda reais.
- Contêineres mostrando janelas. Agora usam um shader de chapa ondulada.
- Calçadão superexposto ao meio-dia.
- Roda-gigante vista de perfil.
- Vitrines noturnas brancas demais.

## 3. Build de produção
`npm run build` compila sem erros. Saída em `dist/`: cerca de 880 KB de JS (cerca de 250 KB gzip) e cerca de 17 KB de CSS. Não há assets binários.

## 4. Não testado / limitações dos testes
- FPS em GPU real (sem GPU no ambiente).
- Firefox e Safari: só usei Chromium.
- Jogabilidade "de mão" com teclado e mouse reais por um humano. As entradas foram simuladas pelo Playwright. *Pointer lock* não funciona em headless, então a câmera por mouse não foi exercitada automaticamente.
- Sessões longas (mais de 1 h) para detectar vazamento de memória.
