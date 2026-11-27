// Gera as imagens do quiz (webp em 2 tamanhos, igual ao quiz de brincos).
//   node _imagens.cjs            (precisa do ffmpeg no PATH)
// Fontes: só imagens reais/nossas (UGC da avatar, recortes de pulseiras reais,
// páginas do guia e prints de anúncios reais). Nada de render dos desenhos.
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const D = 'C:/Users/thorz/Downloads/Pulseira de Miçanga Miuky';
const UGC = D + '/Imagens UGC', REF = D + '/Referencias', ENT = D + '/Entregável';
const A = path.join(__dirname, 'assets');
// prints dos anúncios (390 px de largura @2x), tirados pelo Chrome 9222 em 24/11/2026
const PRINTS = process.env.PRINTS || path.join(__dirname, '_fontes', 'prints');

function ff(entrada, filtro, saida, q = 78) {
  fs.mkdirSync(path.dirname(saida), { recursive: true });
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', entrada, '-vf', filtro, '-c:v', 'libwebp', '-quality', String(q), '-compression_level', '6', saida]);
  console.log(path.relative(__dirname, saida), fs.statSync(saida).size);
}

// 1. abertura: avatar com 4 braceletes no braço (orgânica "carona")
const hero = UGC + '/Organicas/20-carona-braco-janela.jpg';
for (const w of [720, 420]) ff(hero, `crop=iw:iw:0:(ih-iw)*0.60,scale=${w}:${w}`, `${A}/hero-quiz-${w}.webp`);

// 2. tela do mecanismo: o módulo de repetição + a faixa inteira, recortados da página real do projeto 14
const p14 = ENT + '/Projeto-014-p1.png';
ff(p14, 'crop=990:575:30:572,scale=900:-2', `${A}/modulo-900.webp`, 82);
ff(p14, 'crop=990:575:30:572,scale=500:-2', `${A}/modulo-500.webp`, 82);

// 3. pergunta do desenho: recortes de pulseiras reais (Referencias)
const DES = { chevron: 'chevron-preto-dourado', onca: 'oncinha-preto-dourado', olho: 'olho-grego-branco-dourado',
  losango: 'losangos-vinho-fundo-claro', greca: 'greca-roxo-dourado', floral: 'floral-rosa-fundo-preto' };
for (const [k, f] of Object.entries(DES)) ff(`${REF}/pulseira-${f}.png`, 'scale=255:450:force_original_aspect_ratio=increase,crop=255:450', `${A}/quiz/${k}.webp`, 80);

// 4. prints de venda (Mercado Livre) e de material: recorte do título até o preço
//    [arquivo, precoY em px CSS medido na página]
const VENDA = [['v4', 606], ['v6', 651], ['v3', 715], ['v1', 632], ['v7', 669], ['v2', 715], ['v8', 606], ['v5', 584]];
VENDA.forEach(([f, y], i) => {
  const fim = (y + 26) * 2, ini = Math.max(0, fim - 1300);
  const src = `${PRINTS}/${f}.png`;
  const n = String(i + 1).padStart(2, '0');
  ff(src, `crop=752:${fim - ini}:0:${ini},scale=520:-2`, `${A}/provas/venda-${n}.webp`);
  ff(src, `crop=752:${fim - ini}:0:${ini},scale=340:-2`, `${A}/provas-sm/venda-${n}.webp`);
});
[['m1', 624], ['m2', 605]].forEach(([f, y], i) => {
  const fim = (y + 26) * 2, ini = Math.max(0, fim - 1300);
  ff(`${PRINTS}/${f}.png`, `crop=752:${fim - ini}:0:${ini},scale=340:-2`, `${A}/provas-sm/material-0${i + 1}.webp`);
});

// 5. páginas do guia (amostras): as mais bonitas
const PAGS = ['014-p1', '014-p2', '036-p1', '033-p1', '002-p1', '024-p1', '042-p1', '046-p1', '089-p1', '059-p1', '001-p1'];
for (const p of PAGS) {
  ff(`${ENT}/Projeto-${p}.png`, 'scale=560:-2', `${A}/amostras/p${p}.webp`, 80);
  ff(`${ENT}/Projeto-${p}.png`, 'scale=320:-2', `${A}/amostras-sm/p${p}.webp`, 80);
}

// 6. cenas da avatar (UGC) para a TSL
const CENAS = {
  'onde-comprou': [UGC + '/Organicas/01-provador-espelho.jpg', 0.40],
  'feira': [UGC + '/11-feira-banca.jpg', 0.62],
  'tear': [UGC + '/24-tear-na-mao-perto.jpg', 0.62],
};
for (const [k, [f, pos]] of Object.entries(CENAS)) {
  ff(f, `crop=iw:iw*1.25:0:(ih-iw*1.25)*${pos},scale=720:900`, `${A}/cenas/${k}-720.webp`);
  ff(f, `crop=iw:iw*1.25:0:(ih-iw*1.25)*${pos},scale=420:525`, `${A}/cenas/${k}-420.webp`);
}
