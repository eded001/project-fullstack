# Alterações desfeitas — feature de distribuição

Este documento registra o que foi revertido no repositório e **como chegar novamente
até essas alterações** por meio do Git.

## Resumo

As alterações não commitadas que implementavam o painel de **distrpibuição de
exemplares** (estilo jornal "A Verdade") foram desfeitas da branch `main`.

Antes de desfazer, todo o trabalho foi preservado em uma branch de backup:

| Item             | Valor                                      |
| ---------------- | ------------------------------------------ |
| Branch de backup | `backup/feature-distribuicao`              |
| Commit           | `488d449120bd7caef3af656d7820792fc6f6b48c` |
| Commit base      | `2c3bce7` (`main`)                         |

Nada foi perdido: a branch de backup contém exatamente o estado que estava na
árvore de trabalho antes do revert.

## O que foi desfeito

### Arquivos modificados

- `frontend/app/globals.css` — tokens de fontes e cores da marca.
- `frontend/app/layout.tsx` — novas fontes, `SiteHeader` e estrutura de layout.
- `frontend/app/page.tsx` — removido (substituído por `page.mdx`).
- `frontend/next.config.ts` — suporte a MDX (`next/mdx`) e `pageExtensions`.
- `frontend/package.json` / `frontend/package-lock.json` — dependências de MDX e
  `lucide-react`.

### Arquivos novos

- `frontend/app/page.mdx` — página inicial renderizada a partir de MDX.
- `frontend/app/distribuicao.ts` — tipos `Pessoa`, `Distribuicao`, `StatusChave`
  e a constante `PRECO_UNITARIO = 3`.
- `frontend/app/distribuicao/[id]/page.tsx` — rota de detalhe da distribuição.
- `frontend/app/components/site-header.tsx` — cabeçalho do jornal.
- `frontend/app/components/distribuicao/*` — componentes do painel.
- `frontend/content/distribuicoes.mdx` — dados iniciais das distribuições.
- `frontend/content/distribuicoes.ts` — reexporta os dados do MDX já tipados.
- `frontend/mdx-components.tsx` — mapeamento de componentes MDX.

## Como chegar até as alterações (backup)

### 1. Listar o backup

```bash
git log --oneline --decorate -2 backup/feature-distribuicao
git show --stat backup/feature-distribuicao
```

### 2. Ver o diff completo em relação à `main`

```bash
git diff main backup/feature-distribuicao
```

### 3. Inspecionar um arquivo específico sem trocar de branch

```bash
git show backup/feature-distribuicao:frontend/app/page.mdx
git show backup/feature-distribuicao:frontend/app/components/distribuicao/visao-geral.tsx
```

### 4. Abrir a versão com a feature (somente leitura/navegação)

```bash
git switch backup/feature-distribuicao
# ... navegue no código ...
git switch main
```

### 5. Retomar o trabalho em uma branch nova

```bash
git switch -c feature/distribuicao backup/feature-distribuicao
```

### 6. Trazer tudo de volta para a `main`

```bash
git switch main
git merge --no-ff backup/feature-distribuicao
```

### 7. Recuperar apenas alguns arquivos

```bash
git checkout backup/feature-distribuicao -- frontend/app/page.mdx
git checkout backup/feature-distribuicao -- frontend/app/components
git checkout backup/feature-distribuicao -- frontend/content
```

> Depois de restaurar, rode `npm install` dentro de `frontend/` para instalar as
> dependências de MDX e `lucide-react`.

## Como a feature estava organizada

### Rotas

- `/` → `frontend/app/page.mdx`, que importa `HomeDistribuicoes` e os dados de
  `frontend/content/distribuicoes.ts`.
- `/distribuicao/[id]` → `frontend/app/distribuicao/[id]/page.tsx`, que carrega
  `DetalheDistribuicaoClient` com o `id` da URL.

### Dados e estado

- Os dados iniciais ficam em `frontend/content/distribuicoes.mdx` (array
  `distribuicoes`).
- `frontend/app/distribuicao.ts` define os tipos e o preço unitário.
- `use-distribuicoes.ts` mantém o estado no cliente e persiste em
  `localStorage`, usando a chave
  `system-jav:distribuicoes:<hash-dos-dados-iniciais>`.
- `utils.ts` concentra `resumir`, `agrupar`, `formatarMoeda`, `novoId` e
  `criarChaveDeArmazenamento`.
- O botão **Restaurar MDX** remove o estado do `localStorage` e volta aos dados
  iniciais.

### Componentes principais

| Componente                        | Função                                                |
| --------------------------------- | ----------------------------------------------------- |
| `site-header.tsx`                 | Cabeçalho/navegação do jornal                         |
| `home-distribuicoes.tsx`          | Estado da tela inicial e navegação                    |
| `visao-geral.tsx`                 | Painel geral, cards e formulário de nova distribuição |
| `card-distribuicao.tsx`           | Card com totais e barras de status                    |
| `insights-gerais.tsx`             | Indicadores agregados de todas as distribuições       |
| `detalhe-distribuicao-client.tsx` | Estado da tela de detalhe                             |
| `detalhe-distribuicao.tsx`        | Composição da tela de detalhe                         |
| `painel-insights.tsx`             | Indicadores e progresso por distribuidor              |
| `lista-distribuicao.tsx`          | Agrupamento das pessoas por distribuidor              |
| `grupo-distribuidor.tsx`          | Card de um distribuidor                               |
| `pessoa-item.tsx`                 | Linha da pessoa com botões entregue/pago/repassado    |
| `adicionar-pessoa-form.tsx`       | Formulário de nova pessoa                             |
| `nova-distribuicao-form.tsx`      | Formulário de nova distribuição                       |
| `indicadores.tsx`                 | Blocos de indicador e barra de progresso              |
| `rodape.tsx`                      | Legenda e botão "Restaurar MDX"                       |

### Estilo

- `frontend/app/layout.tsx` carrega as fontes Geist, Courier Prime, Playfair
  Display, Oswald, IBM Plex Mono, Special Elite e Archivo Black.
- `frontend/app/globals.css` define os tokens `--font-*` e as cores
  `--color-brand-*` usadas pelos componentes.
- `frontend/next.config.ts` habilita MDX via `@next/mdx` e adiciona `md`, `mdx`
  às `pageExtensions`.

## Observações

- A branch `main` está limpa em relação ao commit `2c3bce7`.
- Continuam **não rastreados** na raiz (não faziam parte do revert):
  `.next/`, `node_modules/`, `package.json` e `package-lock.json`. Se quiser
  removê-los, confirme antes, pois podem ser instalações/scripts locais.
- Para apagar o backup definitivamente (após ter certeza):

  ```bash
  git branch -D backup/feature-distribuicao
  ```
