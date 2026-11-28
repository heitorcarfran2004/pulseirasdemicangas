# pulseiras-quiz: Quiz + TSL de Pulseiras de Miçanga no Tear

É uma cópia da estrutura do quiz de Brincos de Miçanga (`funis/micangasdajuh-quiz`), montada em 24/11/2026. Mantém as mesmas telas, o mesmo CSS e o mesmo JS. As cores puxam para o rosa antigo do entregável (#B07085), junto com o petróleo e o dourado.

- **Local:** `node servidor.cjs` → http://localhost:4182
- **Deploy:** repo `heitorcarfran2004/pulseirasdemicangas` (público) → projeto Vercel `pulseirasdemicangas` → https://pulseirasdemicangas.vercel.app (27/11). Subir com `node scripts/publicar-site.cjs funis/pulseiras-quiz "msg"`.

## Telas (na ordem)

0. **Abertura.** Usa a UGC da avatar com 4 braceletes no braço.
1. **Perguntas 1 a 7:** experiência no tear, a trava ("não é para mim": as 5 objeções da seção 7 do estudo), o objetivo, o desenho com foto (6 recortes reais), o tempo, o orçamento e o jeito de aprender.
2. **Nome.**
3. **Carregando.**
4. **"Precisa de dom? NÃO".** Traz "não se desenha, se conta" e "o pedacinho que se repete" (o mecanismo interno é *O Módulo que se Repete*, mas o nome não aparece no texto). A imagem é o recorte real do gráfico + a faixa inteira do Projeto 14. O cabeçalho da própria página do guia diz "MÓDULO DE REPETIÇÃO"; isso é do entregável e ficou.
5. **"O material é caro? NÃO".** Compara R$ 12 de custo com R$ 60 a R$ 240 de preço de venda. Tem um carrossel com 8 prints de venda, a conta do custo, os prints de material e a nota sobre a miçanga japonesa original e o tear.
6. **Depoimentos.** Fica **escondida** enquanto o array estiver vazio (ver abaixo).
7. **Resultado + TSL**, com plano único de R$ 27,00 (Coleção Completa com os 5 bônus) e a oferta logo depois do produto e dos bônus (24/11).

## O que trocar antes de subir

Tudo fica no objeto `CONFIG`, no topo do `<head>`:

| O quê | Onde | Hoje |
|---|---|---|
| Checkout R$ 27,00 (plano único) | `CONFIG.CHECKOUT` | `#TROCAR-CHECKOUT` |
| Back redirect (/promo) | `CONFIG.PROMO_URL` | `#TROCAR-PROMO`. Enquanto começar com `#`, fica desligado. Na OFERTA.md a promo é R$ 8,90, e a página ainda não existe. |
| Pixel UTMify | comentário `TROCAR-UTMIFY` no `<head>` | vazio. **Não** reaproveitar o dos brincos. |
| CashFlow | comentário `TROCAR-CASHFLOW` no `<head>` | vazio |

Os botões de checkout têm `data-checkout="CHECKOUT"`. O script troca o `href` pelo valor do CONFIG e desliga o back redirect no clique.

## Depoimentos (quando chegarem)

1. Pôr cada print em `assets/depoimentos/dep-01.webp` (560 px) e em `assets/depoimentos-sm/dep-01.webp` (340 px).
2. No script do fim do `index.html`, preencher `var DEPOIMENTOS = ['dep-01', 'dep-02', ...];`.

A tela entra no fluxo sozinha, com o carrossel de 4,2 s, as setas e as bolinhas. O botão da tela de custo volta a dizer "QUERO VER QUEM JÁ ESTÁ FAZENDO". Esse caminho foi testado com 2 imagens de teste, que já foram apagadas.

**Nunca usar depoimento de brinco nem inventar.**

## Pendências

- **⚠️ BÔNUS (5) = PROPOSTA. AINDA NÃO EXISTEM.** Foram adaptados dos bônus dos brincos, porque a OFERTA.md não define bônus. **Precisam ser PRODUZIDOS ou TROCADOS pelos reais antes de subir.** O aviso também está num comentário no HTML, logo acima da lista. A pendência vale para os 5 cartões, para o cartão "Bônus: Como Precificar e Vender" da seção de vender e para "Os 5 bônus (R$ 197)" do plano:
  - Tabela de Cores da Miçanguinha (R$ 37);
  - Guia do Tear para Iniciantes (R$ 47);
  - Grades em Branco (R$ 27);
  - Como Precificar e Vender (R$ 57);
  - Lista de Compras da Iniciante (R$ 29).

  Eles somam R$ 197. Os cartões usam emoji, porque não há imagem dos bônus.
- **Pesquisa de público:** revisada em 24/11/2026 com `equipe/publico/pulseiras-miyuki/ESTUDO.md`, sem mudar estrutura nem visual.
  - **Vocabulário (seção 10):** nos textos visíveis, "módulo" virou "o pedacinho que se repete" e o card ficou com o título "Igual refrão de música". Usam-se "miçanguinha", "gráfico", "tear" e "fileira". Miyuki e Delica só aparecem na nota de custo, como "a japonesa original, mais cara". "11/0" saiu de todo texto visível.
  - **P2 e objeções (seção 7):** usam as palavras delas, nesta ordem: não tenho paciência / é dom → miçanga é coisa barata, ninguém paga → o material é caro e não acho na minha cidade → só aprendo vendo, o gráfico sozinho eu não entendo → acho de graça no Pinterest. As objeções da TSL seguem a mesma ordem, mais "não tenho tear". Os textos de resposta da tela do mecanismo (`TRAVA`) foram reescritos.
  - **FAQ (seção 6):** só as perguntas reais (tear, linha, número da miçanga, como finalizo, quantas miçanguinhas compro, repito quantas vezes, posso vender), mais "Como recebo?" e "E se eu não gostar?". As respostas foram conferidas nas páginas do Entregável:
    - a p1 lista linha para tear (cor e metros), agulha, tear (nº de fios), ponteiras, fecho lagosta, argolas, correntinha e cola, e diz "compre 10% a mais";
    - a p2 tem passo 7 (emenda sem nó e arremate), passo 8 (fecho com ponteira, cola e alicate), dica de acabamento e o erro comum "use só miçanga cilíndrica do mesmo tamanho".
    - **Não prometido**, porque o guia não tem: alfabeto ou pulseira com nome, tear caseiro, tipo de linha (nylon ou poliamida).
  - **Preço (seção 5):** nenhum texto ancora em "pulseira de miçanga" genérica. Os cards de preço dizem "Bracelete de tear", e o texto mostra o trabalho: 1.900 miçanguinhas uma a uma, de 3 a 6 h (o tempo é dado nosso, do `projetos.json`), e "não é pulseirinha de elástico".
  - **Ainda dá para olhar:** os desenhos da P4 (o público pede onça, coração e flor, olho grego e indígena; a P4 já tem oncinha, floral e olho grego). O guia não tem nome nem letra, que são ~240 pedidos.
- **Medidores do resultado** (92% etc.): são iguais aos dos brincos, gamificação do quiz, sem dado por trás.

## Números da tela de custo (pesquisa de 24/11/2026, Chrome 9222)

Shopee: busca e anúncio pedem login/captcha, então não deu para tirar print. Os preços da Shopee abaixo vieram do Google Shopping. Elo7: **encerrou as atividades** (o site só mostra o aviso). Os prints são do **Mercado Livre**.

**Venda (pulseira larga de miçanga, prints em `assets/provas*`):**

| Print | Anúncio | Preço |
|---|---|---|
| venda-01 | Indígena Boho Miyuki (3 vendidos) | R$ 240 |
| venda-02 | Bracelete Inspiração Guatemala (+25 vendidos) | R$ 100 |
| venda-03 | Bracelete Trabalhada Exclusiva (preto e dourado) | R$ 89 |
| venda-04 | Bracelete Largo Exclusiva | R$ 119 |
| venda-05 | Bracelete Arte Indígena 5 cm (+50 vendidos) | R$ 59,90 |
| venda-06 | Trabalhada no Tear Exclusiva (dourada) | R$ 99 |
| venda-07 | Arte Kaxinawa | R$ 124 |
| venda-08 | Indígena Rosa Boho-chic | R$ 240 |

Na Shopee (Google Shopping), as pulseiras "de tear" que aparecem são quase todas finas e simples, de R$ 10 a R$ 24. A exceção é uma "Feita à Mão no Tear, vidro japonês", a R$ 79. Por isso a tela usa os braceletes largos do ML.

**Material (para 1 pulseira de ~1.900 miçangas):**

- **Relação miçanga/grama:**
  - o anúncio do ML "Miyuki Delica Cilindro" diz "2000 unidades/garrafa, 10 g/garrafa", ou seja, **200 por grama**;
  - o outro anúncio diz "7,2 g (1440 miçangas)", o que dá o mesmo;
  - logo, 1.900 miçangas ≈ 9,5 g, ou ~10,5 g com 10% de sobra.
- **Cilíndrica comum** (ML, kit 80 g em 8 cores, 11/0, R$ 56,86): R$ 0,71/g, ou seja, **R$ 7,50 a 9** (10 a 13 g, porque a genérica pode pesar mais).
- **Ponteira de pressão 30 mm** (ML, 100 un., R$ 60,69): 2 × R$ 0,61 = **R$ 1,20**.
- **Linha** (Nyline 0,12 mm, 10 × 128 m, R$ 127,36 na Amazon via Google Shopping): R$ 0,10/m × ~20 m = **R$ 2**.
- **Fecho lagosta** (Shopee via Google, 100 un., R$ 14,96) + **correntinha** (Shopee, ~100 un., R$ 20,99) + argolas = **~R$ 0,60**.
- **Total ≈ R$ 12 por pulseira.**
- **Japonesa original** (Delica):
  - os preços do tubo de 10 g são R$ 36,78 (Shopee, via Google) e R$ 49,10 (ML);
  - o material fica em **~R$ 45 por pulseira**. A tela diz isso com honestidade.
- **Tear:** é compra única. Um tear de MDF sai a partir de R$ 14,50 no ML (vários de R$ 31 a R$ 39).

## Imagens

São geradas por `node _imagens.cjs`, com ffmpeg, em webp de 2 tamanhos como no quiz de brincos.

- **Hero e cenas:** UGC da avatar.
  - `Organicas/20-carona-braco-janela.jpg` (hero);
  - `Organicas/01-provador-espelho.jpg` ("onde você comprou?");
  - `11-feira-banca.jpg` (vender);
  - `24-tear-na-mao-perto.jpg` (como funciona).
- **Pergunta 4:** recortes de `Downloads/.../Referencias/`. Os pares foto → projeto são:
  - chevron → 14;
  - oncinha → 36;
  - olho grego → 33;
  - losangos vinho → 7;
  - greca roxa → 27;
  - floral rosa → 42.
- **Páginas do guia:** `Entregável/Projeto-NNN-p1/p2.png`, dos projetos 14 (p1 e p2), 36, 33, 2, 24, 42, 46, 89, 59 e 1.
- **Prints originais (390 px @2x):** `_fontes/prints/`.

`_fontes`, `_imagens.cjs`, `_conferencia` e `servidor.cjs` estão no `.vercelignore`.

## Mudanças de 24/11

- **Pergunta 5 nova (fica depois das positivas, para a objeção não aparecer cedo): "Você já tem um tear de miçanga?"**, com o subtítulo "Não se preocupe: isso não vai ser um problema". Quem responde "ainda não" ou "nem sei" vê a tela "Não tem tear? Sem problema", que apresenta o bônus **Monte seu Tear em Casa**. Quem já tem pula essa tela, pelo atributo `data-se="tear:nao,naosei"`.
  - ⚠️ O bônus do tear ainda precisa ser produzido.
- **A tela de custo virou duas:**
  - "O material é caro? Também NÃO" mostra só o custo, os materiais e o tear;
  - "Alguém paga por pulseira de miçanga? Por essa, SIM" mostra os prints de venda e a conta.
- **Plano único** de R$ 27,00, com tudo incluso. A Essencial saiu.
- **TSL reordenada:** resultado → produto → bônus → oferta → garantia. Depois vêm o reforço (dores, mecanismo, desejo, objeções, vender) com um 2º botão de compra, o FAQ e o P.S.

## Mudanças de 27/11: TSL V3 "Plano personalizado"

Adaptada da TSL que está no ar nos brincos (`funis/micangasdajuh-quiz`, V3 aprovada em 26/11).

- **Ordem:** vaga confirmada → plano passo a passo → o que vem pronto + carrossel → 5 bônus → preço (plano único R$ 27,00) → garantia → FAQ (7) → preço de novo.
- **O plano (Hoje, Dia 1, Primeiras sessões, Depois)** é montado com o nome, a pulseira escolhida, o orçamento, o tempo e o objetivo. Quem não tem tear vê no Dia 1: "Você monta o seu tear com o bônus Monte seu Tear em Casa".
- **Saiu:** o cartão "Seu perfil" com os medidores (nos brincos ele pediu para tirar) e todo o reforço de baixo (dores, mecanismo, desejo, objeções, vender, P.S.), porque o quiz já mostra isso.
- **Backup da TSL anterior:** `scratchpad/pulseiras-tsl/index-antes-v3.html` (temporário).
