import type { AnswerKey } from "./types.ts";

// Import this only from server code: client components must not ship every answer key.
// "official" is copied from the university's own answer sheet. "trace" is our own solution: two AI models solved the
// paper separately and only matching answers, or ones settled by a further check, are kept. 0 means not confirmed.
export const ANSWER_KEYS: Record<string, AnswerKey | undefined> = {
  "dankook-2026": { source: "official", answers: "4433434311312412444222312323131241121431" },
  "konkuk-2026": { source: "trace", answers: "3143145331425212341551225413254532533543" },
  "kyunghee-2026": { source: "trace", answers: "1355231215433423434512335552244541435434" },
  "kwangwoon-2026": { source: "trace", answers: "3541212413553432143551231452325434121452" },
  "dongguk-2026": { source: "trace", answers: "5432354324542455331152141143110314223154" },
  "myongji-2026": { source: "trace", answers: "321422042424311343323121413114" },
  "uos-2026": { source: "trace", answers: "221134324241423122334140242434" },
  "sejong-2026": { source: "trace", answers: "242243314212221332114342441312344333431242243133323424243123" },
  "sookmyung-2026": { source: "trace", answers: "113242151542314535423534223143245" },
  "soongsil-2026": { source: "trace", answers: "33422414143113112323243232424134213113232124344132" },
  "ajou-2026": { source: "trace", answers: "44431452331241153352224253425543541115131533123324" },
  "inha-2026": { source: "trace", answers: "1225321452452435444135152534253242322151" },
  "cau-2026": { source: "trace", answers: "2213214343322231144143121322323144134421" },
  "hufs-2026": { source: "trace", answers: "22433314432143311432312234144222131234112341221441" },
  "hansung-2026": { source: "trace", answers: "11343314421232312214313234131442232314311244442224" },
  "hanyang-2026": { source: "trace", answers: "4121243432325451542354435312544152415432" },
  "hongik-2026": { source: "trace", answers: "4134234241213114113234121232434432421323" },
};
