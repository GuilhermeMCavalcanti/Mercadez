# Mercadez — Design System v2

**Personalidade:** profissional · aconchegante · fácil de usar.
**Âncora:** o amarelo `#FFA539` (`brand-400`), preservado da identidade original e agora
acompanhado de neutros quentes e cores semânticas. Fonte única de verdade: `src/index.css` (`@theme`).

## 1. Tokens

| Grupo | Tokens (utilitários Tailwind) | Uso |
|---|---|---|
| Marca | `brand-50 … brand-900` (`bg-brand-400`, `text-brand-700`) | **400** = preenchimento (header, CTA, destaque) · **700** = texto/ícone de destaque sobre claro |
| Superfícies | `canvas` `surface` `sunken` `inverse` | página · cartões/campos · blocos rebaixados/hover · rodapé |
| Texto | `strong` `body` `muted` `faint` | títulos/sobre amarelo · corpo · secundário · só decorativo |
| Bordas | `line` `line-strong` | divisores · contorno de controles |
| Semânticas | `success` `danger` `warning` `info` (+ `-soft`, `-ink`) | base = preenchimento/ícone · soft = fundo · ink = texto sobre o soft |
| Tipografia | `font-display` (Nunito) · `font-sans` (Nunito Sans) · `text-xs/sm/base/lg/xl/2xl/title/display` | corpo 16px, entrelinha 1.65 |
| Forma/elevação | `rounded-control` `rounded-card` `rounded-pill` · `shadow-soft/card/raised/pop` | |
| Layout | `max-w-page` (1200px) | |

### Regras de contraste (WCAG AA)
- Texto escuro (`strong`) sobre `brand-400` ≈ 8:1 ✔ (botões, header).
- `brand-700` sobre branco ≈ 5:1 ✔ (links e destaques).
- **Nunca** usar `brand-400` como cor de texto sobre fundo claro (≈ 2:1).
- `faint` só para placeholder/decoração — nunca texto essencial.
- Foco: anel `--focus-ring` (azul `info`), trocado para `brand-200` em fundos escuros.

## 2. Componentes base (`src/components/ui`)

| Componente | Catálogo / API |
|---|---|
| `Button` | `variant`: primary · secondary · outline · ghost · danger — `size`: sm(36) · md(44) · lg(48) — `isLoading` · `disabled` · `leftIcon/rightIcon` · `to`/`href` · `block` |
| `IconButton` | `label` obrigatório · `size` · `variant` ghost/outline |
| `Card` | `tone`: default · outlined · sunken · brand — `pad`: none/sm/md/lg — `lift` — `Card.Header/Title/Body/Footer` |
| `Input` / `Textarea` / `Field` / `TextField` | `Field` = label + dica + erro (`aria-describedby`); `TextField` = `Field` + `Input` (usado com `form.bind`) |
| `Badge` / `Tag` | `tone`: neutral · brand · success · danger · warning · info — `variant`: soft · solid — `size`: sm · md |
| `Notice` | success · error · warning · info · legal |
| `Panel` / `Widget` | seção de página de produto / cartão lateral |
| `Table` (+`THead` `Th` `Tr` `Td`) | rolagem horizontal embutida |
| `Stars` `Avatar` `Icon` `Spinner` | ícones SVG inline (sem emojis na interface) |
| `EmptyState` / `ErrorState` / `Skeleton` | estados vazio · erro (com "tentar novamente") · carregando |
| `PageHeading` `SectionHeading` `Container` `Page` | estrutura de página |

**Regra:** nada de `<button>` avulso, hex solto (`[#abc]`) ou `text-[Npx]`. Precisa de algo novo? Crie o token ou a variante.

## 3. Navegação global

- `Header` — **uma** barra sticky amarela. ≥ lg: Logo · `NavMenu` · busca (≥ xl) · conta · "Seja afiliado". < lg: ☰ · Logo · conta.
- `NavMenu` — mesma fonte de dados em duas apresentações (`bar` e `drawer`); `aria-current` na página atual.
- `MobileDrawer` — `role="dialog"`, `Esc` fecha, trava rolagem, devolve o foco.
- Dados em `config/navigation.js`; rotas em `config/routes.js`.

## 4. Estados padronizados

| Estado | Como |
|---|---|
| hover / active | definidos nas variantes de `Button`, `Card lift`, linhas de `Table` |
| focus-visible | regra global em `@layer base` (anel de 3px) |
| disabled | `opacity-55` + `cursor-not-allowed` (e `aria-disabled` em links) |
| loading | `Button isLoading` · `Skeleton` · `Spinner` |
| empty | `EmptyState` com ícone, explicação e ação |
| error | `ErrorState` (listas) · `Notice tone="error"` (formulários) · `aria-invalid` + `role="alert"` nos campos |

## 5. Mapa de pastas

```
src/
  index.css                tokens + base
  config/                  routes · navigation
  data/                    produtos (mock; trocar por API)
  services/                api + endpoints (⚠ ver TODO confirmar)
  hooks/                   useForm · useShare · usePageTitle
  context/                 AuthContext
  lib/                     cn · format · validators
  components/
    ui/                    primitivos (acima)
    layout/                Header · NavMenu · MobileDrawer · Footer · Layout · Logo · SearchBar · Breadcrumb · VLibras
    home/ produto/ listas/ perfil/   seções por domínio
  pages/                   uma por rota
```
