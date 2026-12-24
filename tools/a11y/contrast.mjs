#!/usr/bin/env node
// 色の組み合わせのコントラスト比を WCAG 2.2 の式で計算し、基準に足りないものがあれば失敗する。
// 依存ライブラリなし（Node.js 18 以上）。
//
// 使い方: node contrast.mjs <colors.json>
// colors.json の形は common_a11y/template/a11y/contrast.json を見る。

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// 用途ごとの最低のコントラスト比（WCAG 2.2 AA）
export const THRESHOLDS = {
  text: 4.5, // 1.4.3 ふつうの文字
  "large-text": 3, // 1.4.3 大きい文字（18pt=24px 以上、または太字 14pt≒18.66px 以上）
  ui: 3, // 1.4.11 ボタンの枠・アイコン・フォーカスの線など
};

// "#rgb" "#rgba" "#rrggbb" "#rrggbbaa" を [r, g, b, a]（r,g,b は 0〜255、a は 0〜1）にする
export function parseHex(hex) {
  const m = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(String(hex).trim());
  if (!m) throw new Error(`色の書き方が違います: ${hex}（#rrggbb の形で書く）`);
  let h = m[1];
  if (h.length <= 4) h = [...h].map((c) => c + c).join("");
  const n = (i) => parseInt(h.slice(i, i + 2), 16);
  return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1];
}

// 半透明の前景色を、不透明な背景色の上に重ねた色にする
export function composite(fg, bg) {
  const a = fg[3];
  return [0, 1, 2].map((i) => fg[i] * a + bg[i] * (1 - a)).concat(1);
}

// WCAG 2.2 の相対輝度
export function luminance([r, g, b]) {
  const ch = (v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
}

export function contrastRatio(fgHex, bgHex) {
  const bg = parseHex(bgHex);
  if (bg[3] !== 1) throw new Error(`背景色は不透明にしてください: ${bgHex}`);
  const fg = composite(parseHex(fgHex), bg);
  const [hi, lo] = [luminance(fg), luminance(bg)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// 1 組ずつ調べて結果を返す。比は小数 2 桁に切り捨ててから比べる（4.499 を 4.5 と見なさない）
export function checkPairs(pairs) {
  return pairs.map((p) => {
    const use = p.use ?? "text";
    const base = THRESHOLDS[use];
    if (base === undefined) throw new Error(`use が違います: ${use}（text / large-text / ui）`);
    const min = p.min ?? base;
    // min は基準を厳しくするためのもの。ゆるめると AA に足りない色が合格になるので止める
    if (typeof min !== "number" || !(min >= base))
      throw new Error(`min は ${base} 以上の数にしてください: ${p.name ?? p.fg}（min: ${min}）`);
    const ratio = Math.floor(contrastRatio(p.fg, p.bg) * 100) / 100;
    return {
      name: p.name ?? `${p.fg} on ${p.bg}`,
      use,
      ratio,
      min,
      ok: ratio >= min,
    };
  });
}

function main(argv) {
  const file = argv[2];
  if (!file) {
    console.error("使い方: node contrast.mjs <colors.json>");
    return 2;
  }
  const { pairs } = JSON.parse(readFileSync(file, "utf8"));
  if (!Array.isArray(pairs) || pairs.length === 0) {
    console.error("pairs がありません");
    return 2;
  }
  const results = checkPairs(pairs);
  for (const r of results) {
    console.log(
      `${r.ok ? "OK  " : "NG  "} ${r.ratio.toFixed(2)} (>= ${r.min})  ${r.use}  ${r.name}`,
    );
  }
  const ng = results.filter((r) => !r.ok).length;
  console.log(
    ng === 0 ? `すべて基準を満たしています（${results.length} 組）` : `${ng} 組が基準に足りません`,
  );
  return ng === 0 ? 0 : 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv);
}
