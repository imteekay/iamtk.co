/** Physical colors of the bookcase and books (cover artwork, not UI chrome). */
export const materials = {
  light: `
    --steel: linear-gradient(90deg, #a9a69d, #fdfdf8 45%, #d5d3cb 75%, #a3a097);
    --board: linear-gradient(180deg, #fbfbf6 0 35%, #dcdbd4 55%, #a5a298);
    --niche: #f4f3ef;
    --niche-shade: rgb(60 50 30 / 17%);
  `,
  dark: `
    --steel: linear-gradient(90deg, #232321, #6a6a64 45%, #3d3d3a 75%, #1c1c1a);
    --board: linear-gradient(180deg, #73736c 0 35%, #44443f 55%, #20201e);
    --niche: #2a2a27;
    --niche-shade: rgb(0 0 0 / 45%);
  `,
  shared: `
    --page: #f3ead3;
    --ink-on-page: #2b2620;
    --page-edge: #c9ba98;
    --shade: rgb(0 0 0 / 34%);
    --shade-soft: rgb(0 0 0 / 14%);
    --gloss: rgb(255 255 255 / 20%);
  `,
};
