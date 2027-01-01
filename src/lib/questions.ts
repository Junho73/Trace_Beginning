import type { Question } from "./types.ts";

// Written for TRACE. Nothing here is copied or adapted from a past paper.
// choices[0] is the correct one; the order is shuffled whenever a set is made.
export const QUESTION_BANK: Question[] = [
  {
    "id": "v01",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "The witness gave a *candid* account of what had happened.",
    "choices": [
      "frank",
      "vague",
      "lengthy",
      "hostile"
    ],
    "answer": 0,
    "explanation": "candid는 ‘솔직한’이라는 뜻으로 frank와 가까워요."
  },
  {
    "id": "v02",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "The drought *exacerbated* the region's food shortage.",
    "choices": [
      "worsened",
      "relieved",
      "predicted",
      "concealed"
    ],
    "answer": 0,
    "explanation": "exacerbate는 ‘악화시키다’라는 뜻으로 worsen과 가까워요."
  },
  {
    "id": "v03",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "His argument was *cogent* enough to change the jury's mind.",
    "choices": [
      "convincing",
      "emotional",
      "confusing",
      "brief"
    ],
    "answer": 0,
    "explanation": "cogent는 ‘설득력 있는’이라는 뜻이에요. 배심원의 마음을 바꿨다는 말이 단서예요."
  },
  {
    "id": "v04",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "The company adopted a *prudent* approach to expansion.",
    "choices": [
      "cautious",
      "rapid",
      "costly",
      "traditional"
    ],
    "answer": 0,
    "explanation": "prudent는 ‘신중한’이라는 뜻으로 cautious와 가까워요."
  },
  {
    "id": "v05",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "The side effects of the drug are *negligible*.",
    "choices": [
      "insignificant",
      "severe",
      "unknown",
      "permanent"
    ],
    "answer": 0,
    "explanation": "negligible은 ‘무시해도 될 만큼 작은’이라는 뜻이에요."
  },
  {
    "id": "v06",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "Critics were quick to *refute* the author's claim.",
    "choices": [
      "disprove",
      "repeat",
      "support",
      "publish"
    ],
    "answer": 0,
    "explanation": "refute는 ‘반박하다, 틀렸음을 밝히다’라는 뜻으로 disprove와 가까워요."
  },
  {
    "id": "v07",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "The two accounts of the accident are *compatible* with each other.",
    "choices": [
      "consistent",
      "contradictory",
      "unrelated",
      "identical"
    ],
    "answer": 0,
    "explanation": "compatible은 ‘서로 모순되지 않는’이라는 뜻이에요. 완전히 똑같다는 identical과는 달라요."
  },
  {
    "id": "v08",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "Public interest in the scandal began to *wane* after a month.",
    "choices": [
      "diminish",
      "spread",
      "return",
      "intensify"
    ],
    "answer": 0,
    "explanation": "wane은 ‘줄어들다, 약해지다’라는 뜻으로 diminish와 가까워요."
  },
  {
    "id": "v09",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "The instructions were so *ambiguous* that few people followed them correctly.",
    "choices": [
      "unclear",
      "strict",
      "detailed",
      "outdated"
    ],
    "answer": 0,
    "explanation": "ambiguous는 ‘여러 뜻으로 읽히는, 모호한’이라는 뜻이에요."
  },
  {
    "id": "v10",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "She is known for her *meticulous* attention to detail.",
    "choices": [
      "thorough",
      "occasional",
      "natural",
      "reluctant"
    ],
    "answer": 0,
    "explanation": "meticulous는 ‘꼼꼼한’이라는 뜻으로 thorough와 가까워요."
  },
  {
    "id": "g01",
    "subject": "grammar",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "Only after the storm had passed ___ the extent of the damage.",
    "choices": [
      "did residents realize",
      "residents realized",
      "residents did realize",
      "had residents realize"
    ],
    "answer": 0,
    "explanation": "Only가 이끄는 부사절이 문두에 오면 주절이 도치돼 did + 주어 + 동사원형이 와요."
  },
  {
    "id": "g02",
    "subject": "grammar",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "If the committee had reviewed the data earlier, the error ___ much sooner.",
    "choices": [
      "would have been found",
      "will have been found",
      "had been found",
      "was found"
    ],
    "answer": 0,
    "explanation": "가정법 과거완료에서는 If절에 had p.p., 주절에 would have p.p.를 써요."
  },
  {
    "id": "g03",
    "subject": "grammar",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "The report ___ by the auditors last week contained several inconsistencies.",
    "choices": [
      "submitted",
      "submitting",
      "was submitted",
      "submits"
    ],
    "answer": 0,
    "explanation": "보고서가 제출된 것이므로 수동 의미의 과거분사가 명사를 꾸며요. 본동사는 contained예요."
  },
  {
    "id": "g04",
    "subject": "grammar",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "Neither the director nor the actors ___ satisfied with the final scene.",
    "choices": [
      "were",
      "was",
      "is",
      "has been"
    ],
    "answer": 0,
    "explanation": "neither A nor B는 동사와 가까운 B에 수를 맞춰요. the actors가 복수라서 were가 맞아요."
  },
  {
    "id": "g05",
    "subject": "grammar",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "The new policy is aimed at ___ unnecessary paperwork.",
    "choices": [
      "reducing",
      "reduce",
      "to reduce",
      "be reduced"
    ],
    "answer": 0,
    "explanation": "전치사 at 뒤에는 동명사가 와요."
  },
  {
    "id": "g06",
    "subject": "grammar",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "The scientist insisted that the sample ___ again before publication.",
    "choices": [
      "be tested",
      "is testing",
      "to be tested",
      "testing"
    ],
    "answer": 0,
    "explanation": "‘~해야 한다’는 뜻의 insist that절에는 (should) + 동사원형을 써요. 표본은 검사받는 대상이라 수동이에요."
  },
  {
    "id": "g07",
    "subject": "grammar",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "She is one of the few economists ___ predicted the crisis accurately.",
    "choices": [
      "who",
      "whom",
      "whose",
      "which"
    ],
    "answer": 0,
    "explanation": "선행사가 사람이고 뒤에 동사 predicted가 바로 오므로 주격 관계대명사 who가 필요해요."
  },
  {
    "id": "g08",
    "subject": "grammar",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "___ in plain language, the manual was easy for beginners to follow.",
    "choices": [
      "Written",
      "Writing",
      "Having written",
      "To write"
    ],
    "answer": 0,
    "explanation": "주절의 주어 the manual은 쓰인 것이므로 수동 분사구문 Written이 맞아요."
  },
  {
    "id": "g09",
    "subject": "grammar",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "The more carefully you read the contract, ___ you are to miss a hidden clause.",
    "choices": [
      "the less likely",
      "less likely",
      "the least likely",
      "the less likelihood"
    ],
    "answer": 0,
    "explanation": "‘the 비교급, the 비교급’ 구문이에요. be likely to의 형용사 likely가 필요해요."
  },
  {
    "id": "g10",
    "subject": "grammar",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "The museum, ___ collection includes rare maps, will reopen in spring.",
    "choices": [
      "whose",
      "which",
      "that",
      "of that"
    ],
    "answer": 0,
    "explanation": "‘박물관의 소장품’이라는 소유 관계이므로 whose가 맞아요."
  },
  {
    "id": "l01",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "The evidence was inconclusive, so the researchers ___ judgment.",
    "choices": [
      "suspended",
      "hastened",
      "reversed",
      "publicized"
    ],
    "answer": 0,
    "explanation": "증거가 결정적이지 않으니 판단을 미뤘다는 흐름이에요. suspend judgment는 ‘판단을 보류하다’라는 뜻이에요."
  },
  {
    "id": "l02",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "Although the novel was ___ by critics, it sold poorly and soon went out of print.",
    "choices": [
      "praised",
      "ignored",
      "condemned",
      "overlooked"
    ],
    "answer": 0,
    "explanation": "Although가 있으니 ‘안 팔렸다’와 반대되는 긍정적 평가가 와야 해요."
  },
  {
    "id": "l03",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "Far from being ___, the new tax rules are so complex that even accountants struggle with them.",
    "choices": [
      "straightforward",
      "intricate",
      "obscure",
      "controversial"
    ],
    "answer": 0,
    "explanation": "Far from은 ‘전혀 ~이 아닌’이라는 뜻이라 complex의 반대말이 필요해요."
  },
  {
    "id": "l04",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "Because the medicine can cause drowsiness, patients are advised to ___ driving after taking it.",
    "choices": [
      "avoid",
      "resume",
      "practice",
      "continue"
    ],
    "answer": 0,
    "explanation": "졸릴 수 있다는 이유가 있으니 운전을 피하라는 조언이 자연스러워요."
  },
  {
    "id": "l05",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "The speaker's tone was calm, but his trembling hands ___ his anxiety.",
    "choices": [
      "betrayed",
      "concealed",
      "relieved",
      "denied"
    ],
    "answer": 0,
    "explanation": "but 뒤에는 차분한 말투와 대비되는 내용이 와요. 여기서 betray는 ‘(감정을) 드러내다’라는 뜻이에요."
  },
  {
    "id": "l06",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "Renewable energy was once considered a ___ option, but falling costs have made it the mainstream choice.",
    "choices": [
      "marginal",
      "dominant",
      "conventional",
      "popular"
    ],
    "answer": 0,
    "explanation": "지금은 주류(mainstream)가 됐다는 말과 대비돼야 하므로 ‘주변적인’ marginal이 맞아요."
  },
  {
    "id": "l07",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "The two leaders disagreed on nearly every issue; their only point of ___ was the need for better schools.",
    "choices": [
      "consensus",
      "contention",
      "conflict",
      "departure"
    ],
    "answer": 0,
    "explanation": "거의 모든 사안에서 의견이 달랐으니 유일하게 일치한 지점이 와야 해요."
  },
  {
    "id": "l08",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "The species was thought to be ___ until a small group was discovered on a remote island.",
    "choices": [
      "extinct",
      "abundant",
      "domesticated",
      "harmful"
    ],
    "answer": 0,
    "explanation": "작은 무리가 발견되기 전까지의 생각이므로 ‘멸종한’ extinct가 맞아요."
  },
  {
    "id": "l09",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "Rather than solving the problem, the hasty repair merely ___ it, and the pipe burst again within days.",
    "choices": [
      "masked",
      "eliminated",
      "diagnosed",
      "prevented"
    ],
    "answer": 0,
    "explanation": "해결하지 못하고 다시 터졌으니 문제를 ‘가리기만 했다’는 masked가 맞아요."
  },
  {
    "id": "l10",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "Her success was not a matter of luck; it was the ___ of years of disciplined work.",
    "choices": [
      "culmination",
      "cause",
      "absence",
      "interruption"
    ],
    "answer": 0,
    "explanation": "운이 아니라 오랜 노력이 쌓인 결과라는 흐름이에요. culmination은 ‘정점, 결실’이라는 뜻이에요."
  },
  {
    "id": "r01",
    "subject": "reading",
    "instruction": "다음 글을 읽고 물음에 답하세요.",
    "passage": "Trees in cities do more than decorate streets. Their shade lowers surface temperatures, their roots absorb rainwater that would otherwise flood drains, and their leaves trap dust. Yet many cities treat them as ornaments, planting them without planning for long-term care.",
    "prompt": "What is the main point of the passage?",
    "choices": [
      "City trees provide practical benefits that are often undervalued.",
      "Cities should stop planting trees because they are expensive to maintain.",
      "Urban flooding is caused mainly by damaged tree roots.",
      "Decorative trees are more useful than trees in forests."
    ],
    "answer": 0,
    "explanation": "가로수의 실용적 기능을 나열한 뒤 Yet으로 ‘장식으로만 여긴다’고 지적하는 글이에요."
  },
  {
    "id": "r02",
    "subject": "reading",
    "instruction": "다음 글을 읽고 물음에 답하세요.",
    "passage": "During sleep, the brain does not simply shut down. Experiments show that people who sleep after learning a list of words recall more of them than people who stay awake for the same number of hours. Researchers believe that sleep helps move new information into long-term storage.",
    "prompt": "According to the passage, what did the experiments show?",
    "choices": [
      "Sleeping after learning improved recall.",
      "Staying awake helped people learn more words.",
      "Sleep erased newly learned words.",
      "Only long word lists were remembered."
    ],
    "answer": 0,
    "explanation": "두 번째 문장에서 학습 뒤에 잔 사람들이 단어를 더 많이 떠올렸다고 말해요."
  },
  {
    "id": "r03",
    "subject": "reading",
    "instruction": "다음 글을 읽고 물음에 답하세요.",
    "passage": "Before standard containers were introduced, dockworkers loaded cargo piece by piece, and a ship could spend more time in port than at sea. A metal box of uniform size changed this. Because the same box could move from truck to train to ship without being opened, loading times fell from days to hours and shipping costs dropped sharply.",
    "prompt": "Why did loading times fall?",
    "choices": [
      "Cargo could be transferred in uniform boxes without being unpacked.",
      "Ships became smaller and faster.",
      "More dockworkers were hired at each port.",
      "Goods were no longer carried by train."
    ],
    "answer": 0,
    "explanation": "Because절에 이유가 있어요. 같은 상자를 열지 않고 트럭, 기차, 배로 옮길 수 있었기 때문이에요."
  },
  {
    "id": "r04",
    "subject": "reading",
    "instruction": "다음 글을 읽고 물음에 답하세요.",
    "passage": "Mina read the rejection letter twice, folded it neatly, and pinned it above her desk beside the four others. Then she opened her laptop and began a new application.",
    "prompt": "What can be inferred about Mina?",
    "choices": [
      "She is determined to keep trying.",
      "She has decided to give up.",
      "She was surprised to be accepted.",
      "She does not understand the letter."
    ],
    "answer": 0,
    "explanation": "다섯 번째 거절 편지를 받고도 바로 새 지원서를 쓰기 시작했으니 포기하지 않았다고 추론할 수 있어요."
  },
  {
    "id": "r05",
    "subject": "reading",
    "instruction": "다음 글을 읽고 물음에 답하세요.",
    "passage": "When a honeybee finds flowers, it returns to the hive and performs a “waggle dance.” The angle of the dance indicates the direction of the food relative to the sun, while the length of the waggle indicates the distance. Other bees that follow the dance can then fly to the flowers without having visited them before.",
    "prompt": "Which statement is true according to the passage?",
    "choices": [
      "The length of the waggle conveys how far away the food is.",
      "The dance shows how many flowers were found.",
      "Bees can perform the dance only at night.",
      "Bees must visit the flowers before understanding the dance."
    ],
    "answer": 0,
    "explanation": "the length of the waggle indicates the distance와 같은 내용이에요. 춤의 각도는 방향을 알려 줘요."
  },
  {
    "id": "r06",
    "subject": "reading",
    "instruction": "다음 글을 읽고 물음에 답하세요.",
    "passage": "Choice is usually regarded as a benefit. But when shoppers face dozens of nearly identical products, many feel tired, delay their decisions, or leave with nothing. In such cases, having more options can make choosing ___.",
    "prompt": "Which word best completes the passage?",
    "choices": [
      "harder",
      "faster",
      "unnecessary",
      "more enjoyable"
    ],
    "answer": 0,
    "explanation": "선택지가 많을수록 지치고 결정을 미룬다고 했으니 고르기가 더 어려워진다는 결론이 맞아요."
  },
  {
    "id": "r07",
    "subject": "reading",
    "instruction": "다음 글을 읽고 물음에 답하세요.",
    "passage": "Dear residents, the water supply in Building C will be shut off from 9 a.m. to 1 p.m. on Thursday while a damaged pipe is replaced. Please store enough water in advance. We apologize for the inconvenience.",
    "prompt": "What is the purpose of the notice?",
    "choices": [
      "To notify residents of a temporary water outage",
      "To ask residents to pay for a repair",
      "To invite residents to a meeting",
      "To complain about water quality"
    ],
    "answer": 0,
    "explanation": "목요일 오전 9시부터 오후 1시까지 물이 끊긴다고 미리 알리는 글이에요."
  },
  {
    "id": "r08",
    "subject": "reading",
    "instruction": "다음 글을 읽고 물음에 답하세요.",
    "passage": "For centuries, maps reflected the interests of those who drew them. Rulers enlarged their own territories, and merchants filled coastlines with ports while leaving inland areas blank. A map, in other words, is never just a picture of the land; it also shows what its maker considered important.",
    "prompt": "What is the best title for the passage?",
    "choices": [
      "Maps as Reflections of Their Makers",
      "How to Draw an Accurate Map",
      "The Decline of Merchant Ports",
      "Why Rulers Stopped Using Maps"
    ],
    "answer": 0,
    "explanation": "첫 문장과 마지막 문장이 모두 ‘지도에는 만든 사람의 관심이 담긴다’는 주제를 말해요."
  },
  {
    "id": "r09",
    "subject": "reading",
    "instruction": "다음 글을 읽고 물음에 답하세요.",
    "passage": "Antibiotics kill bacteria but have no effect on viruses. When patients take them for a cold, which is caused by a virus, they gain no benefit. Worse, bacteria already in the body may develop resistance, making future infections harder to treat.",
    "prompt": "Why is taking antibiotics for a cold a problem?",
    "choices": [
      "It does not cure the cold and may encourage resistant bacteria.",
      "It turns the virus into bacteria.",
      "It makes the cold spread more quickly to others.",
      "It prevents the body from catching future infections."
    ],
    "answer": 0,
    "explanation": "바이러스에는 효과가 없고(no benefit), 세균이 내성을 가질 수 있다는(resistance) 두 가지가 근거예요."
  },
  {
    "id": "r10",
    "subject": "reading",
    "instruction": "다음 글을 읽고 물음에 답하세요.",
    "passage": "Early critics predicted that recorded music would put live performers out of work. ___, recordings introduced audiences to artists they had never heard, and many people began buying concert tickets to see them in person.",
    "prompt": "Which word best completes the passage?",
    "choices": [
      "Instead",
      "For example",
      "Similarly",
      "Therefore"
    ],
    "answer": 0,
    "explanation": "비평가들의 예측과 반대되는 결과가 이어지므로 Instead가 맞아요."
  }
];
