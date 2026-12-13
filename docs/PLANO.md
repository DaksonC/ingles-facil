# Plano: Inglês Fácil para Dev

> Plataforma web local, divertida e animada, para um engenheiro de software treinar inglês **60 minutos por dia, todos os dias**, cobrindo leitura, escrita, escuta e fala.
> Status: **v0.1 (MVP) implementado**. Veja o README para rodar.

---

## 1. Diagnóstico e meta

**Ponto de partida.** 6 meses de estudo, mas ainda sem conseguir formar frases. Esse é o perfil clássico de "falso iniciante": já reconhece muitas palavras, mas praticou pouco a **produção** (montar frases sozinho, em voz alta e por escrito). O problema não é falta de vocabulário, é falta de **padrões de frase automatizados**.

**O que muda na abordagem:**

| Em vez de... | A plataforma faz... |
| --- | --- |
| Decorar palavras soltas | Treinar **frases e "chunks"** prontos (`I'm working on...`, `Could you take a look at...`) |
| Estudar regra de gramática | Usar **um padrão por dia**, repetido em todas as habilidades |
| Só ler/ouvir (input) | **Produção obrigatória** todos os dias: escrever e falar |
| Revisar quando lembrar | **Repetição espaçada (FSRS)** automática |
| Conteúdo genérico | Contexto **dev**: standup, PR, issue, docs, entrevistas, reuniões |

**Meta realista para 6 meses (~180 h).** Chegar a um **B1 sólido** (CEFR) com fala funcional em situações de trabalho, e leitura técnica perto de **B2**. Na prática:

- Ler documentação, issues e artigos técnicos sem traduzir tudo.
- Escrever commits, PRs, issues e mensagens no Slack com clareza.
- Entender um vídeo/talk técnico com legenda em inglês, e conversas lentas sem legenda.
- Fazer um standup, explicar o que um código faz e passar por uma entrevista de comportamento simples.

"Falar bem" como um nativo em 6 meses não é realista para ninguém; o plano mira em **comunicação confiante no contexto de trabalho**, que é o que destrava oportunidades.

**Como medir.** Teste de nivelamento no dia 1 e um **checkpoint mensal** com as mesmas tarefas: gravar 2 min de fala sobre um tema, escrever ~150 palavras, um ditado e um texto de leitura com perguntas. A plataforma guarda as gravações e textos para comparar mês a mês.

---

## 2. Currículo de 6 meses

Cada mês tem 4 semanas. Cada semana tem um **tema dev**, um **padrão gramatical-alvo** e um **pacote de ~40 frases/chunks**. Os 7 dias da semana seguem o mesmo tema, e o domingo é revisão + "boss fight".

### Mês 1 — Fundação: "Hello, World"
Objetivo: montar frases simples sem travar.

| Semana | Tema dev | Padrão-alvo |
| --- | --- | --- |
| 1 | Me apresentar como dev | `to be`, `I am / I work as / I work with` |
| 2 | Minha rotina e minha stack | Present simple (afirmativa, negativa, pergunta com `do/does`) |
| 3 | O que estou fazendo agora | Present continuous (`I'm fixing...`), `there is / there are` |
| 4 | Pedir e oferecer ajuda | `can / can't`, `could you...?`, imperativos (`run`, `install`) |

### Mês 2 — Contar o que aconteceu: "Daily Standup"
Objetivo: falar sobre ontem, hoje e amanhã.

| Semana | Tema dev | Padrão-alvo |
| --- | --- | --- |
| 5 | Yesterday I... | Past simple regular |
| 6 | Bugs e incidentes | Past simple irregular (`found`, `broke`, `took`) |
| 7 | Planos da sprint | `going to` vs `will` |
| 8 | Standup completo | Revisão: passado + presente + futuro numa fala de 1 min |

### Mês 3 — Conectar ideias: "Read the Docs"
Objetivo: frases maiores e leitura técnica.

| Semana | Tema dev | Padrão-alvo |
| --- | --- | --- |
| 9 | Ler README e docs | Conectores (`because`, `so`, `but`, `although`, `however`) |
| 10 | Comparar tecnologias | Comparativo e superlativo (`faster than`, `the most reliable`) |
| 11 | Dar e pedir opinião | Modais: `should`, `must`, `have to`, `might` |
| 12 | Escrever uma issue | Estrutura: contexto → passos → esperado → atual |

### Mês 4 — Discussão técnica: "Code Review"
Objetivo: explicar código e argumentar com educação.

| Semana | Tema dev | Padrão-alvo |
| --- | --- | --- |
| 13 | Experiência profissional | Present perfect (`I have worked with...`, `I've never used...`) |
| 14 | Explicar como algo funciona | Voz passiva (`the request is sent...`, `it was deployed...`) |
| 15 | Comentários de PR | Linguagem diplomática (`What do you think about...?`, `Nit:`) |
| 16 | Trade-offs | Condicionais 0 e 1 (`If the cache misses, we...`) |

### Mês 5 — Fluência: "Meetings & Talks"
Objetivo: entender e participar de reuniões e conteúdo real.

| Semana | Tema dev | Padrão-alvo |
| --- | --- | --- |
| 17 | Reuniões e alinhamentos | Phrasal verbs de trabalho (`set up`, `roll back`, `follow up`) |
| 18 | Hipóteses e arquitetura | Condicional 2 (`If we had more time, we would...`) |
| 19 | Repassar o que alguém disse | Discurso indireto (`She said that...`) |
| 20 | Assistir a uma talk | Escuta de conteúdo autêntico + resumo falado |

### Mês 6 — Autonomia: "Job Interview"
Objetivo: aplicar tudo em situações reais.

| Semana | Tema dev | Padrão-alvo |
| --- | --- | --- |
| 21 | Entrevista comportamental | Método STAR, passado + present perfect |
| 22 | System design falado | Explicar, perguntar, justificar decisões |
| 23 | Apresentar um projeto | Estrutura de apresentação de 3 min |
| 24 | Prova final | Checkpoint completo + comparação com o dia 1 |

Total de conteúdo estimado: **24 temas, ~1.000 frases/chunks, ~1.500 palavras ativas** (as mais frequentes do inglês geral + vocabulário técnico).

---

## 3. A sessão diária de 60 minutos

A sessão é um **"pipeline de deploy"**: 7 estágios. Cada estágio concluído fica verde; completar todos faz o **deploy do dia** (animação de pipeline passando e confete).

| Min | Estágio | Habilidade | O que acontece |
| --- | --- | --- | --- |
| 0–7 | **`git pull`** — Revisão | Memória | Flashcards com repetição espaçada (FSRS). O cartão é uma **frase**, não uma palavra: ouvir → entender → dizer em voz alta. |
| 7–15 | **`read`** — Leitura | Leitura | Texto curto do tema (README, changelog, post, e-mail). Toque numa palavra para ver tradução e ouvir. 3–5 perguntas de compreensão. |
| 15–23 | **`listen`** — Escuta | Escuta | Áudio do texto/diálogo do dia com velocidade ajustável (0,75x → 1,25x). Ditado de frases e "preencha a lacuna". |
| 23–33 | **`build`** — Sentence Builder | Gramática ativa | O coração do método. Montar frases com blocos arrastáveis, depois traduzir PT→EN digitando, sempre com o padrão do dia. Começa fácil e vai tirando os blocos de apoio. |
| 33–43 | **`write`** — Escrita | Escrita | Uma tarefa curta e real: mensagem de standup, commit, comentário de PR, e-mail. Checagem automática (padrão usado? palavras-alvo?) e, se ligado, correção por IA. |
| 43–55 | **`speak`** — Fala | Fala e pronúncia | (a) **Shadowing**: ouvir e repetir junto. (b) Ler em voz alta com nota de pronúncia (reconhecimento de fala compara o que você disse com o texto). (c) **Role-play**: responder a 3 perguntas faladas do "colega" sobre o tema. |
| 55–60 | **`deploy`** — Recap | Tudo | Mini-desafio misto de 5 questões + **diário falado**: grave 1 frase sobre o seu dia. Mostra XP ganho e o que entra na revisão de amanhã. |

**Regras da sessão:**
- Os tempos são guias; a sessão avança por conclusão de estágio, com um timer visível.
- Dá para pausar e retomar no mesmo dia (útil para dividir em 2×30 min).
- **Domingo** é diferente: revisão da semana + **Boss Fight** (veja abaixo) e menos conteúdo novo.
- Dia com pouco tempo? **Modo hotfix** (15 min): só revisão + fala. Mantém o streak.

---

## 4. Gamificação e animações

O tema visual é a **carreira de um dev**, com um mascote **pato de borracha** (rubber duck debugging), que fala só em inglês e reage às suas respostas.

**Progressão**
- **XP** por estágio concluído, com bônus por acerto de primeira e por falar em voz alta.
- **Níveis de carreira**: Intern → Junior → Mid → Senior → Staff → Principal. Cada mês do currículo corresponde a uma "promoção", com animação de cerimônia.
- **Gráfico de contribuições** estilo GitHub: cada dia estudado vira um quadrado verde, mais escuro quanto mais XP.

**Constância**
- **Streak** de dias seguidos, com **"rollback"** (1 congelamento por semana) para não perder tudo num dia ruim.
- **Modo hotfix** de 15 min conta para o streak.

**Desafios**
- **Boss Fight semanal** (domingo): um "Tech Lead" faz perguntas faladas e por escrito sobre o tema da semana. Ele tem barra de vida; cada resposta certa causa dano.
- **Conquistas** (achievements) com nomes dev: `First Commit` (1º dia), `No Bugs` (sessão sem erros), `Merge Conflict Resolved` (acertar um cartão que você errou 3 vezes), `On-call Hero` (30 dias de streak), `Open Source Speaker` (100 frases faladas).

**Animações e sensação**
- Pipeline de deploy animado na sessão; confete no deploy do dia.
- Blocos do Sentence Builder com física leve (arrastar, encaixar, tremer quando errado).
- Mascote animado (alegre, pensativo, comemorando).
- Sons curtos de acerto/erro (desligáveis) e onda de áudio ao gravar a voz.
- Modo escuro por padrão, com cara de IDE/terminal.

---

## 5. Stack técnica sugerida

Tudo roda **localmente no navegador**, sem servidor obrigatório.

| Camada | Escolha | Por quê |
| --- | --- | --- |
| Base | **Vite + React + TypeScript** | Rápido, ecossistema enorme de animação e componentes, tipagem para o conteúdo |
| Estilo | **Tailwind CSS** | Produtividade e consistência visual |
| Animação | **Motion** (ex-Framer Motion) + `canvas-confetti`; **Lottie** para o mascote | Animações declarativas e fluidas |
| Estado | **Zustand** | Simples e leve |
| Persistência | **IndexedDB via Dexie** | Guarda progresso, cartões, gravações de áudio. Exportar/importar backup em JSON |
| Repetição espaçada | **`ts-fsrs`** (algoritmo FSRS, o mesmo do Anki moderno) | Melhor que SM-2 para agendar revisões |
| Voz (falar) | **Web Speech API – `speechSynthesis`** | TTS nativo e grátis, várias vozes e velocidade ajustável |
| Voz (ouvir você) | **Web Speech API – `SpeechRecognition`** | Funciona bem em **Chrome/Edge**. Versões recentes do Chrome já suportam reconhecimento **no próprio dispositivo** (`processLocally`), sem enviar áudio para a nuvem. Firefox ainda não suporta |
| Nota de pronúncia | Comparação palavra a palavra (transcrição × texto-alvo) com distância de Levenshtein | Simples, explicável e mostra exatamente qual palavra saiu errada |
| Conteúdo | **JSON versionado no repo**, validado com **Zod** | "Currículo como código": cada lição é um arquivo revisável em PR |
| Testes | **Vitest** + **Playwright** | Unidade (FSRS, nota de pronúncia) e fluxo da sessão |
| Offline | **PWA** (`vite-plugin-pwa`) | Instala como app e funciona sem internet |

**IA opcional — decidido: offline primeiro, IA depois.** O MVP é 100% grátis e local; o AI Coach entra como opcional na v0.5. A camada fica atrás de uma interface, desligada por padrão:
- **Opção offline**: Whisper rodando no navegador (`transformers.js`) para transcrição mais precisa; sem custo, mais pesado.
- **Opção API paga** (ex.: Claude): corrigir a escrita explicando o erro em PT, conversar no role-play e gerar exercícios extras. Custo estimado baixo para uso pessoal (alguns dólares por mês), com a chave guardada só no `.env` local.

### Estrutura de pastas proposta

```
ingles-facil/
├─ content/                 # currículo como código
│  ├─ schema.ts             # schemas Zod
│  └─ m01/w01.json ...      # lições (um arquivo por semana)
├─ src/
│  ├─ app/                  # rotas e layout
│  ├─ features/
│  │  ├─ session/           # pipeline da sessão diária
│  │  ├─ review/            # SRS (FSRS)
│  │  ├─ reading/ listening/ builder/ writing/ speaking/
│  │  ├─ gamification/      # XP, níveis, streak, conquistas, boss
│  │  └─ progress/          # heatmap, checkpoints, gravações
│  ├─ lib/speech/           # wrappers de TTS e STT
│  ├─ lib/db/               # Dexie
│  └─ ui/                   # componentes e animações
├─ docs/PLANO.md
└─ tests/
```

### Formato de uma lição (exemplo)

```json
{
  "id": "m01-w02-d1",
  "theme": "Minha rotina e minha stack",
  "pattern": "present-simple-affirmative",
  "chunks": [
    { "en": "I work with React and Node.", "pt": "Eu trabalho com React e Node." },
    { "en": "We deploy every Friday.", "pt": "Nós fazemos deploy toda sexta." }
  ],
  "reading": { "text": "...", "questions": [] },
  "listening": { "dictation": ["..."] },
  "builder": [{ "pt": "Eu uso TypeScript no trabalho.", "answer": "I use TypeScript at work." }],
  "writing": { "prompt": "Write 3 sentences about your stack.", "mustUse": ["I work with", "I use"] },
  "speaking": { "shadowing": ["..."], "roleplay": ["What do you do?", "What's your stack?"] }
}
```

---

## 6. Conteúdo: quem escreve as ~170 lições?

Este é o maior trabalho do projeto. Proposta:
1. Gerar o conteúdo **em lotes por semana**, com IA, seguindo o schema.
2. Validar automaticamente (Zod + testes: cada lição tem todos os estágios, frases têm tradução, padrão-alvo aparece).
3. Abrir **um PR por semana de conteúdo**, para você revisar antes de estudar.
4. Gerar conteúdo **à frente do seu ritmo** (sempre 2 semanas prontas).

---

## 7. MVP (v0.1)

Objetivo: começar a estudar o quanto antes, com o núcleo do método funcionando.

**Entra no MVP**
- Tela inicial com streak, XP, nível e o botão "Start today's deploy".
- Sessão diária completa com os 7 estágios (versões simples de cada um).
- Sentence Builder com blocos arrastáveis e tradução digitada.
- TTS para tudo; reconhecimento de fala com nota por palavra (Chrome/Edge).
- Revisão espaçada com FSRS.
- Persistência local (IndexedDB) + exportar/importar backup.
- Conteúdo das **semanas 1 e 2 do Mês 1** (14 dias).
- Teste de nivelamento curto.

**Fica para depois**: boss fight, conquistas, mascote em Lottie, IA, PWA, checkpoints mensais.

**Critério de pronto**: você consegue fazer 14 sessões seguidas de ~60 min sem precisar de outra ferramenta.

---

## 8. Roadmap

| Versão | Entrega | Foco |
| --- | --- | --- |
| **v0.1** | MVP (acima) | Estudar desde a semana 1 |
| **v0.2** | Mês 1 completo, heatmap, níveis, conquistas, mascote | Diversão e constância |
| **v0.3** | Boss Fight semanal, modo hotfix, checkpoint mensal com gravações | Medir progresso |
| **v0.4** | Conteúdo dos Meses 2–3, PWA offline | Escala de conteúdo |
| **v0.5** | AI Coach opcional (correção de escrita, role-play conversacional) | Feedback de verdade |
| **v0.6** | Conteúdo dos Meses 4–6, modo entrevista | Autonomia |
| **v1.0** | Prova final, comparação dia 1 × dia 180, polimento | Fechamento do ciclo |

O conteúdo sempre anda **pelo menos 2 semanas à frente** de onde você está estudando.

### Fluxo de versionamento
- `main` sempre funcionando; cada feature ou semana de conteúdo num branch com PR.
- Commits em inglês, no padrão Conventional Commits (`feat:`, `fix:`, `content:`), e isso já vira treino de escrita.
- Tags por versão (`v0.1.0`, ...).

---

## 9. Perguntas em aberto

1. **Stack**: React + TypeScript está bom, ou prefere outra (Vue, Svelte, Angular)?
2. ~~**IA**~~ — decidido: offline primeiro; AI Coach opcional com API na v0.5.
3. **Navegador e sistema**: você usa Chrome ou Edge? (O reconhecimento de fala depende disso.)
4. **Seu contexto dev**: qual sua área e stack (front, back, mobile, dados...)? E o objetivo principal: vaga internacional, trabalho remoto, reuniões, ler docs?
5. **Nível atual**: o que você já estudou nesses 6 meses (curso, app, livro)? O que trava mais: entender, falar ou montar a frase?
6. **Rotina**: 60 min seguidos ou divididos? Estuda também no fim de semana?
7. **Conteúdo**: tudo bem eu gerar as lições com IA e você revisar por PR?
