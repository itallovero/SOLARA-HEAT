# HANDOFF — SOLARA HEAT

| Campo | Valor |
|---|---|
| **Nome do jogo** | SOLARA HEAT |
| **Cidade / universo** | Porto Solara (fictícia, costeira, tropical) |
| **Versão final** | **v1.0.0** (tag git `v1.0.0`) |
| **Repositório** | `itallovero/claude-gta`, branch `claude/vibrant-goodall-1cpzji` |
| **Variáveis de ambiente** | **Nenhuma** |
| **Serviços externos / chaves** | **Nenhum** |
| **Custo adicional** | R$ 0,00 |

## 1. Estrutura de diretórios

```
claude-gta/
├── index.html                 # Ponto de entrada (DOM do HUD/menus + <canvas>)
├── package.json               # Dependências e scripts
├── package-lock.json
├── vite.config.js             # Build Vite (base relativa './', saída dist/)
├── vercel.json                # Configuração de deploy Vercel
├── LICENSE                    # MIT
├── README.md                  # Visão geral, controles, funcionalidades
├── HANDOFF.md                 # Este arquivo
├── docs/
│   ├── TEST_REPORT.md         # Relatório de testes
│   └── screenshots/           # Capturas reais do jogo (geradas pelos testes)
├── scripts/
│   ├── smoke-test.mjs         # Teste automatizado de ponta a ponta (Playwright)
│   ├── mission-test.mjs       # Playthrough automatizado das 6 missões
│   └── systems-test.mjs       # Combate, explosões, prisão, morte, água, lojas, conversa
├── release/
│   └── solara-heat-v1.0.0.zip # Pacote exportável completo (fonte + dist)
└── src/
    ├── main.js                # Boot: checa WebGL2, cria Game + UI
    ├── core/
    │   ├── Game.js            # Orquestrador: renderer, pós-processamento, loop, eventos, save/load
    │   ├── Input.js           # Teclado + mouse (pointer lock)
    │   ├── Settings.js        # Configurações e save (localStorage)
    │   └── util.js            # Matemática, PRNG determinístico
    ├── world/
    │   ├── CityLayout.js      # Dados da cidade: grade, bairros, POIs, colecionáveis, rampas
    │   ├── CityBuilder.js     # Geração procedural 3D: prédios, ruas, props, costa, marcos, árvores
    │   ├── GeoBuilder.js      # Acumulador de geometria com atributos de fachada
    │   ├── Materials.js       # Shaders: fachada procedural, asfalto, chão, folhagem com vento
    │   ├── Textures.js        # Texturas procedurais em canvas (calçada, grama, areia, letreiros…)
    │   ├── Environment.js     # Céu, sol/lua, dia/noite, clima, chuva, neblina, env-map PMREM
    │   └── Collision.js       # Hash espacial de AABBs, raycast, linha de visão
    ├── actors/
    │   ├── Humans.js          # Humanos articulados instanciados + animação procedural
    │   ├── Player.js          # Controle a pé/dirigindo, armas, câmera 3ª pessoa
    │   └── Peds.js            # Pedestres, pânico, fuga, policiais e gangues (IA)
    ├── vehicles/
    │   ├── VehicleModels.js   # Modelos procedurais de carros + rodas instanciadas
    │   ├── Vehicle.js         # Física arcade, dano, explosão
    │   ├── Roads.js           # Grafo viário, faixas, semáforos
    │   └── Traffic.js         # Trânsito, estacionados, colisões, IA de perseguição
    ├── systems/
    │   ├── Combat.js          # Armas hitscan, corpo a corpo, explosões, traçantes
    │   ├── Police.js          # Nível de procurado, resposta, perseguição, prisão
    │   ├── Missions.js        # História (6 missões async), trabalhos, colecionáveis, drift, saltos, propriedades
    │   ├── Markers.js         # Marcadores 3D de objetivos
    │   └── Particles.js       # Partículas (fumaça, fogo, faíscas, chuva de confete…)
    ├── audio/
    │   ├── AudioEngine.js     # Motor de áudio Web Audio (motores, SFX 3D, ambiente, sirenes)
    │   └── Radio.js           # 3 rádios com música generativa + locutor (speechSynthesis)
    └── ui/
        ├── HUD.js             # HUD, minimapa com GPS, diálogos, telas de missão
        ├── UI.js              # Menus, pausa, mapa, configurações, lojas, esconderijo, final
        └── styles.css         # Identidade visual
```

## 2. Arquitetura

O jogo é **JavaScript (ES2020, módulos ES) + Three.js r187 (WebGL2)** e é empacotado pelo Vite. Não há framework de UI: o HUD e os menus são DOM/CSS sobre o `<canvas>`.

1. **Geração do mundo** (`CityLayout` → `CityBuilder`). A partir de um mapa de bairros 10×10 e de um PRNG com semente fixa, o gerador cria a cidade de forma determinística: as mesmas sementes sempre dão a mesma cidade.
   - Todas as fachadas, telhados, props, neons e marcos usam **um único material** (`Materials.createBuildingMaterial`). Esse material desenha janelas, vitrines, vidro, chapa ondulada e luzes noturnas a partir de atributos por vértice (`aFacade`, `aFuv`).
   - A geometria é agrupada em *chunks* de 100 m, com uma chamada de desenho por chunk e *frustum culling* por chunk.
2. **Colisão** (`Collision.js`).
   - AABBs estáticos ficam num hash espacial; jogador e pedestres são cilindros, carros são 3 círculos ao longo do comprimento.
   - Raycast em grade serve para câmera, tiros e linha de visão.
   - A altura do chão é analítica (`groundH`): meio-fio, praia, píer e rampas.
3. **Entidades**.
   - `HumanSystem` desenha **todos** os humanos com 14 `InstancedMesh`, e cada parte é animada proceduralmente.
   - `Vehicle` usa um modelo de bicicleta com aderência lateral, limite de aceleração lateral, freio de mão para drift, suspensão por seguimento de altura com lançamento em rampas, e dano.
4. **IA**.
   - O trânsito é cinemático e segue polilinhas de faixas com curvas Bézier, respeitando semáforos e a distância do carro da frente. Ao sofrer perturbação, o carro passa para a física.
   - Viaturas usam `makePursuitDriver`: rota Manhattan pela grade e perseguição direta quando há linha de visão.
   - Pedestres funcionam como máquinas de estado: `walk`, `idle`, `flee`, `wander`, `down`, `fight`, `combat` e `guard`.
5. **Missões**. Cada missão é uma função `async` que usa um `MissionCtx` com `until()`, `wait()`, `dialog()`, `failIf()`, `timer()` e `marker()`. A falha aborta todas as esperas pendentes.
6. **Render**:
   1. `EffectComposer`, com MSAA 4x em HalfFloat;
   2. `UnrealBloomPass`;
   3. `GradeShader` próprio (grade neon-noir, vinheta, aberração, grão);
   4. `OutputPass` (ACES + sRGB).
   A resolução é dinâmica.
7. **Áudio**: Web Audio puro, todo sintetizado, com mixagem por barramentos (sfx, música, ambiente, ui).

## 3. Dependências e versões

| Pacote | Versão | Tipo | Licença |
|---|---|---|---|
| three | 0.187.0 | runtime | MIT |
| vite | 8.4.2 | dev/build | MIT |
| playwright | (pré-instalado no ambiente; só para testes, não é dependência do projeto) | teste | Apache-2.0 |

Node.js recomendado: ≥ 20 (testado com 22.23.5).

## 4. Comandos

| Ação | Comando |
|---|---|
| Instalação | `npm install` |
| Desenvolvimento | `npm run dev` (http://localhost:5173) |
| Build | `npm run build` |
| **Diretório de saída do build** | **`dist/`** |
| Pré-visualização do build | `npm run preview` (http://localhost:4173) |
| Teste de fumaça | `npm run test:smoke` (requer build + Playwright/Chromium) |
| Teste de missões | `npm run test:missions` (requer build + Playwright/Chromium) |
| Teste de sistemas | `npm run test:systems` (requer build + Playwright/Chromium) |

O `dist/` é um site estático, sem backend. Ele precisa ser servido por HTTP, porque usa módulos ES; abrir via `file://` não funciona.

## 5. Publicação na Vercel

Já está configurado em `vercel.json`:

```json
{ "buildCommand": "npm run build", "outputDirectory": "dist", "framework": "vite" }
```

Passos:
1. Importe o repositório na Vercel (*Add New → Project*).
2. Framework: **Vite**. Build: `npm run build`. Output: `dist`.
3. Nenhuma variável de ambiente é necessária.
4. Faça o deploy.

Netlify, GitHub Pages, Cloudflare Pages ou qualquer hospedagem estática também servem: publique a pasta `dist/`. O `base: './'` no Vite permite servir o jogo em subdiretórios.

## 6. Transferência para outro repositório GitHub

Opção A: a partir deste repositório.

```bash
git clone https://github.com/itallovero/claude-gta.git
```

```bash
cd claude-gta
```

```bash
git checkout v1.0.0
```

```bash
git remote set-url origin https://github.com/<novo-dono>/<novo-repo>.git
```

```bash
git push origin HEAD:main --tags
```

Opção B: a partir do ZIP.

```bash
unzip release/solara-heat-v1.0.0.zip -d solara-heat
```

```bash
cd solara-heat
```

```bash
git init
```

```bash
git add -A
```

```bash
git commit -m "SOLARA HEAT v1.0.0"
```

```bash
git remote add origin https://github.com/<novo-dono>/<novo-repo>.git
```

```bash
git push -u origin main
```

## 7. Inventário de assets

| Asset | Origem | Arquivo |
|---|---|---|
| Prédios, ruas, calçadas, props, marcos, terreno, água | Gerados por código em tempo real | `src/world/*.js` |
| Texturas (calçada, calçadão de ondas, grama, areia, concreto, madeira, normal maps, brilho, fumaça, folhas) | Desenhadas proceduralmente em `<canvas>` | `src/world/Textures.js` |
| Letreiros neon e outdoors de marcas fictícias | Canvas procedural | `src/world/Textures.js`, `CityBuilder.js` |
| 8 modelos de veículos e rodas | Perfis extrudados por código | `src/vehicles/VehicleModels.js` |
| Personagens (humanos articulados) | Primitivas paramétricas por código | `src/actors/Humans.js` |
| Céu, nuvens, estrelas, chuva | Shaders GLSL | `src/world/Environment.js` |
| Todos os efeitos sonoros | Síntese Web Audio | `src/audio/AudioEngine.js` |
| Músicas das 3 rádios | Composição generativa em tempo real | `src/audio/Radio.js` |
| Voz do locutor | `speechSynthesis` do navegador (opcional) | `src/audio/Radio.js` |
| Ícone (favicon) | SVG inline | `index.html` |

**Nenhum arquivo binário de terceiros está incluído.** Não há modelos glTF, imagens, sons ou fontes externas. As fontes tipográficas são as do sistema operacional, como Impact e Trebuchet MS, com *fallback* para fontes genéricas.

## 8. Limitações conhecidas

- **Desempenho em GPU real não medido.** O ambiente de desenvolvimento não tinha GPU. Em SwiftShader (CPU), a cena típica tem cerca de 170 draw calls e cerca de 0,5–1,5 M triângulos. Há presets e resolução dinâmica para hardware fraco.
- **Sem interiores exploráveis.** Lojas, oficina e esconderijo abrem painéis de interface.
- **Trânsito cinemático.** Os carros só viram física quando são perturbados. Pedestres não usam pathfinding geral: seguem a malha de calçadas e, quando fogem, desviam por reflexo.
- **Câmera por mouse não testada automaticamente.** Ela exige *pointer lock*, que não existe em navegadores headless.
- **Sem suporte a gamepad ou toque.** O jogo foi feito para teclado e mouse.
- **Voz do locutor depende do navegador.** Ela só toca quando o navegador oferece vozes `speechSynthesis`.
- **Fontes de exibição dependem do sistema.** Em sistemas sem Impact, os títulos usam a fonte padrão.
- **Salvamento é local**, no `localStorage` do navegador e por domínio.

## 9. Registro de intervenções humanas

| Momento | Intervenção | Duração |
|---|---|---|
| Início | Envio do prompt oficial do desafio | — |
| Durante o desenvolvimento | **Nenhuma** | 0 min |

Todas as decisões de design, arte, código, testes e correções foram tomadas autonomamente. Um agente auxiliar nativo (subagente do Claude Code, no mesmo ambiente autorizado) escreveu `src/audio/AudioEngine.js` e `src/audio/Radio.js` a partir de uma especificação de interface. O restante foi escrito pelo agente principal.
