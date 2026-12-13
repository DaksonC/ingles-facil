# Inglês Fácil para Dev 🦆

Plataforma local, divertida e animada para um engenheiro de software treinar inglês **1 hora por dia** (leitura, escrita, escuta e fala).
Cada dia é um **"deploy"**: um pipeline de 7 estágios que fica verde conforme você avança.

O plano completo está em [`docs/PLANO.md`](docs/PLANO.md).

## Como rodar

Requisitos: Node.js 20+ e **Chrome ou Edge** (o reconhecimento de fala usa a Web Speech API, que o Firefox ainda não tem).

```bash
npm install
npm run dev        # abre em http://localhost:5173
```

Outros comandos:

```bash
npm test           # testes (Vitest)
npm run build      # checa tipos e gera dist/
npm run preview    # serve o build
```

Na primeira vez o navegador vai pedir permissão para o microfone. O progresso fica salvo no próprio navegador (IndexedDB); use **⚙️ → Exportar JSON** de vez em quando como backup.

## A sessão diária (~60 min)

| Estágio | Habilidade | O que faz |
| --- | --- | --- |
| `git pull` | Memória | Revisão espaçada (FSRS) de frases: ouvir, falar, avaliar |
| `read` | Leitura | Texto dev curto, toque nas palavras para ouvir/traduzir, perguntas |
| `listen` | Escuta | Ditado com velocidade ajustável e correção palavra a palavra |
| `build` | Gramática ativa | Padrão do dia + montar frases com blocos e depois digitando |
| `write` | Escrita | Texto curto real com checks automáticos (palavras e expressões obrigatórias) |
| `speak` | Fala | Shadowing com nota de pronúncia + role-play com o pato |
| `deploy` | Tudo | Quiz rápido + diário falado, e confete 🎉 |

## Estrutura

```
content/            # currículo como código (JSON validado com Zod)
  schema.ts
  index.ts          # ordem das lições — adicione novas semanas aqui
  m01/w01.json ...
src/
  features/         # session, review, reading, listening, builder, writing, speaking, recap, gamification, progress, placement, settings
  lib/              # db (Dexie), speech (TTS/STT), srs (ts-fsrs), text (diff de palavras)
  ui/               # componentes e mascote
tests/              # Vitest, incluindo validação de todo o conteúdo
```

## Adicionar conteúdo

1. Crie `content/mXX/wYY.json` seguindo `content/schema.ts`.
2. Importe e adicione em `content/index.ts`.
3. Rode `npm test`: o teste de conteúdo garante ids em ordem, exemplos que cumprem os requisitos e glossário presente no texto.
