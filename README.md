# ☀ SOLARA HEAT

**SOLARA HEAT** é um jogo 3D de mundo aberto que roda direto no navegador. Ele se passa em **Porto Solara**, uma metrópole costeira tropical e fictícia com visual *synthwave* de pôr do sol. Você é **Kai Duarte**, ex-piloto de fuga que volta à cidade depois de cinco anos. Ao lado de **Dona Ilha**, dona do Bar Maré Alta, ele enfrenta o sindicato **Os Corvos**, comandado por **Vítor Corvo**.

Tudo é original: cidade, personagens, marcas, rádios e história. **Não há nenhum asset externo.** Geometria, texturas, músicas e efeitos sonoros são gerados por código em tempo real.

![menu](docs/screenshots/01-menu.jpg)

| | |
|---|---|
| ![Entardecer](docs/screenshots/10-sunset-drive.jpg) | ![Centro](docs/screenshots/11-downtown-day.jpg) |
| ![Praça do Sol](docs/screenshots/12-plaza.jpg) | ![Píer e Roda Solar](docs/screenshots/13-pier-dusk.jpg) |
| ![Chuva noturna](docs/screenshots/16-rain.jpg) | ![Porto Ferro](docs/screenshots/15-docks.jpg) |

## Como jogar

```bash
npm install
npm run dev        # servidor de desenvolvimento → http://localhost:5173
```

```bash
npm run build      # build de produção → dist/
npm run preview    # serve dist/ → http://localhost:4173
```

Requisitos para jogar: um navegador moderno com **WebGL2** (Chrome, Edge ou Firefox atualizados). Nada para instalar, sem conta e sem chave.

### Controles

| Ação | Tecla |
|---|---|
| Mover / acelerar / frear-ré / virar | **W A S D** |
| Correr (a pé) / Nitro (carro, se instalado) | **Shift** |
| Andar devagar | **Alt** ou **C** |
| Pular / Freio de mão (drift) | **Espaço** |
| Entrar / sair de veículo (puxa o motorista!) | **F** |
| Interagir / iniciar missão / comprar / falar com pedestres | **E** |
| Mirar / atirar ou socar | **Botão direito / Botão esquerdo** |
| Trocar arma | **Roda do mouse / 1-4** |
| Recarregar · próxima rádio (no carro) | **R** |
| Rádio anterior | **Q** |
| Buzina · sirene (viatura) | **H** · **G** |
| Olhar para trás (carro) | **C** |
| Mapa (clique define waypoint) | **M** |
| Pausa / menu | **Esc** ou **P** |
| Modo foto (congela o tempo) | **F2** |
| Pular diálogo | **Espaço / Enter** |

## Funcionalidades

**Mundo aberto**
- Uma cidade de cerca de 1,1 × 1,1 km gerada proceduralmente (grade de 10×10 quarteirões), mais praia, cais, píer e serra, num mundo de 1,5 × 1,5 km.
- **8 bairros com identidade própria**:
  - **Distrito Solar**: arranha-céus de vidro e a Torre Solara, com 268 m.
  - **Centro Velho**: comércio, letreiros neon, toldos e outdoors.
  - **Jardim Aurora**: casas, cercas, piscinas e árvores.
  - **Vila Ferrugem**: galpões, chaminés e tanques.
  - **Porto Ferro**: contêineres, guindastes e cais.
  - **Orla Dourada**: hotéis art déco e calçadão de ondas.
  - **Parque das Palmas**: lago, coreto e trilhas.
  - **Praça do Sol**: chafariz e escultura solar.
- **Marcos**: Roda Solar (roda-gigante giratória no píer), farol com feixe rotativo, torre de rádio na serra, guindastes com luzes piscando.
- Ruas com faixas, sinalização pintada, faixas de pedestre, desgaste e poças na chuva. Também há postes, semáforos funcionando, hidrantes, lixeiras, pontos de ônibus, bancos e mais de 1.500 árvores instanciadas que balançam com o vento (palmeiras, pinheiros e copas).
- Colisões contra todos os prédios e objetos, usando um hash espacial de AABBs.

**Gráficos**
- Um shader de fachada procedural: janelas, vitrines com interior, painéis de vidro, chapas onduladas e sujeira. Cada pedaço de 100 m da cidade é desenhado numa única chamada de desenho.
- **Ciclo dia/noite** completo (1 dia = 24 min) com céu procedural: sol, lua, estrelas e nuvens. Janelas e neons acendem à noite.
- **Clima dinâmico**: sol, nublado, chuva, tempestade com relâmpagos e neblina. Na chuva o asfalto fica molhado, com poças reflexivas.
- Iluminação PBR com env-map (PMREM) regenerado a partir do céu, sombras dinâmicas e faróis (spotlight).
- Pós-processamento: bloom, color grading neon-noir, vinheta, aberração cromática, grão de filme e MSAA.

**Personagens**
- Humanos articulados com 16 partes e animação procedural: caminhada, corrida, pulo, queda, direção, nado, mira, soco e queda ao ser derrubado.
- Todos os humanos são desenhados com *GPU instancing* (cerca de 14 chamadas de desenho para a população inteira).
- Câmera em 3ª pessoa com colisão, mira sobre o ombro, FOV dinâmico e tremor de câmera.

**Veículos**
- 8 modelos procedurais com caixas de roda reais: Fusca Turbo, Corvo Sedan, Raio GT, Bravo V8, Kombi Maré, Tatu 4x4, Táxi Solara e Viatura.
- Física arcade:
  - modelo de bicicleta com limite de aderência lateral;
  - **drift com freio de mão** e contra-esterço;
  - transferência de peso visual e rolagem de carroceria;
  - saltos em rampas e impacto na aterrissagem.
- Dano progressivo: fumaça, fogo e explosão. Carros caem na água e afundam. Colisões carro-carro com impulso por massa.
- Velocímetro, marchas, nitro, buzina e faróis à noite.

**Cidade viva**
- **Trânsito autônomo** que segue faixas, obedece semáforos, mantém distância, faz conversões curvas e buzina para você.
- Carros atingidos saem do trilho e passam para a física. O motorista se recompõe e segue dirigindo.
- **Pedestres** que andam nas calçadas, atravessam nas faixas, param para conversar (acenam) e entram em pânico com tiros, batidas, explosões e armas apontadas. Alguns revidam no soco. Você pode puxar conversa com **E**.
- Densidade varia com o horário.

**Polícia (fictícia)**
- 5 níveis de procurado. Crimes precisam de testemunhas: civis ou policiais com linha de visão.
- A resposta cresce com o nível: policiais a pé, viaturas que perseguem pela malha viária (rota + abalroamento), tiros a partir das viaturas nos níveis altos e prisão.
- **Fuga**: saia do círculo de busca no minimapa e fique fora da vista. A Oficina Neon (pintura) também apaga o rastro.
- Ao ser **detido** ou **apagar**, você paga uma taxa e volta pela delegacia ou pelo hospital.

**Missões e progressão**
- História com **6 missões**, cada uma de um estilo:
  - tutorial de direção;
  - entrega com tempo e perseguidores;
  - roubo de carro, fuga da polícia e entrega;
  - corrida de rua com 3 pilotos de IA;
  - invasão a um galpão com tiroteio;
  - perseguição ao chefe, com barra de vida, seguida de fuga.
- Diálogos cinematográficos com *letterbox* e telas de missão concluída ou falhada.
- **Atividades extras**:
  - entregas Solara Express (repetíveis, com cronômetro);
  - racha da Orla (repetível);
  - **24 Selos do Sol** colecionáveis, com recompensas em 12 e 24;
  - **6 saltos únicos**;
  - **pontuação de drift** que vira dinheiro;
  - **4 propriedades** à venda, que rendem dinheiro todo dia.
- **Economia e lojas**:
  - *Arsenal Tropical*: armas fictícias, munição, colete e kit médico;
  - *Oficina Neon*: motor, suspensão, blindagem, nitro, pintura e reparo;
  - Hospital.
- **Esconderijo**: salvar, dormir e escolher o clima. **Garagem**: guarde qualquer carro com seus upgrades.
- **Salvamento** em `localStorage`.

**Áudio 100% procedural (Web Audio)**
- Motor sintetizado por tipo de carro (V8 grave, esportivo agudo, diesel), com marchas e pneus cantando.
- Também sintetizados: vento, sirenes posicionais 3D, tiros, explosões, passos, impactos, portas e interface.
- Ambiente por bairro e horário: zumbido urbano, ondas e gaivotas, pássaros, grilos, chuva e trovões.
- **3 estações de rádio com música generativa original**, que nunca repete igual: *Solara FM 98.1* (synthwave), *Rádio Maré 89.5* (bossa/lo-fi) e *Pulso 101.3* (tropical house).
- Locutor por síntese de voz pt-BR, quando o navegador oferece, com anúncios de marcas fictícias.

**Diferenciais originais**
- **Rádios generativas com locutor**: músicas compostas em tempo real por algoritmo e vinhetas.
- **Ticker de notícias** que reage ao que você faz (explosões, nível de procurado, missões).
- **Modo foto** (F2) e **minimapa com GPS** que traça a rota pela malha viária até o objetivo ou waypoint.
- **Códigos secretos**: experimente digitar algumas palavras em português durante o jogo… (dica: o sol é grande).

## Arquitetura

Veja [HANDOFF.md](HANDOFF.md) para a árvore de diretórios, as dependências, a arquitetura, o deploy e o inventário de assets. O relatório de testes está em [docs/TEST_REPORT.md](docs/TEST_REPORT.md).

## Testes automatizados

```bash
npm run build
npm run test:smoke      # boot, menu, andar, dirigir, tráfego, polícia, noite/chuva, salvar+recarregar
npm run test:missions   # joga a história inteira (6 missões) com um "piloto automático" de teste
npm run test:systems    # combate, explosões, prisão, morte, água, lojas, conversa com pedestres
```

Os testes usam o Chromium headless do Playwright (WebGL por software).

## Créditos e licenças

- Código, arte procedural, música procedural e design: criados autonomamente pela IA Claude (Anthropic) para o desafio VERO BATTLE.
- [three.js](https://threejs.org) r187, licença MIT.
- [Vite](https://vitejs.dev), licença MIT (somente para build).
- Nenhuma imagem, modelo, som ou fonte de terceiros está incluído. As fontes usadas são as do sistema.
- Licença do projeto: MIT (veja [LICENSE](LICENSE)).

*Qualquer semelhança com cidades, pessoas ou marcas reais é coincidência. Toda violência é fictícia e não gráfica.*
