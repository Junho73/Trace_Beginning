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
  },
  {
    "id": "v11",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "Smartphones have become so *ubiquitous* that even remote villages now rely on them for banking.",
    "choices": [
      "pervasive",
      "scarce",
      "reluctant",
      "obsolete"
    ],
    "answer": 0,
    "explanation": "ubiquitous는 ‘어디에나 있는, 널리 퍼진’이라는 뜻으로 pervasive와 가장 가까워요."
  },
  {
    "id": "v12",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "Planting coastal mangroves can help *mitigate* the destructive force of seasonal typhoons.",
    "choices": [
      "alleviate",
      "provoke",
      "imitate",
      "disregard"
    ],
    "answer": 0,
    "explanation": "mitigate는 ‘완화하다, 경감하다’라는 뜻이라 alleviate와 의미가 같아요."
  },
  {
    "id": "v13",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "Online fame often proves *ephemeral*, fading within days as audiences move on to new trends.",
    "choices": [
      "fleeting",
      "abundant",
      "elaborate",
      "rigid"
    ],
    "answer": 0,
    "explanation": "ephemeral은 ‘일시적인, 덧없이 사라지는’이라는 뜻으로 fleeting과 가까워요."
  },
  {
    "id": "v14",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "Although no formal pact was signed, the neighbors reached a *tacit* agreement to keep noise down after midnight.",
    "choices": [
      "unspoken",
      "reckless",
      "formal",
      "frequent"
    ],
    "answer": 0,
    "explanation": "tacit은 ‘암묵적인, 말로 하지 않은’이라는 뜻이므로 unspoken이 정답이에요."
  },
  {
    "id": "v15",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "The central bank raised interest rates to *bolster* investor confidence in the weakening currency.",
    "choices": [
      "reinforce",
      "delay",
      "conceal",
      "abolish"
    ],
    "answer": 0,
    "explanation": "bolster는 ‘강화하다, 북돋우다’라는 뜻으로 reinforce와 의미가 통해요."
  },
  {
    "id": "v16",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "The anthology brings together essays from *disparate* disciplines, ranging from astrophysics to medieval poetry.",
    "choices": [
      "dissimilar",
      "uniform",
      "urgent",
      "modest"
    ],
    "answer": 0,
    "explanation": "disparate는 ‘이질적인, 현저히 다른’이라는 뜻으로 dissimilar와 가까워요."
  },
  {
    "id": "v17",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "To *placate* frustrated commuters, the transit authority offered partial refunds for the delayed trains.",
    "choices": [
      "appease",
      "confront",
      "mislead",
      "abandon"
    ],
    "answer": 0,
    "explanation": "placate는 화난 사람을 ‘달래다, 진정시키다’라는 뜻이라 appease가 가장 적절해요."
  },
  {
    "id": "v18",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "The lecture was full of *esoteric* terminology that only specialists in quantum optics could follow.",
    "choices": [
      "obscure",
      "familiar",
      "ordinary",
      "cheerful"
    ],
    "answer": 0,
    "explanation": "esoteric은 ‘소수만 이해할 수 있는, 난해한’이라는 뜻으로 obscure와 가까워요."
  },
  {
    "id": "v19",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "Newly uncovered laboratory records *vindicated* the chemist, proving she had never falsified her measurements.",
    "choices": [
      "exonerated",
      "accused",
      "postponed",
      "imitated"
    ],
    "answer": 0,
    "explanation": "vindicate는 혐의나 의심에서 ‘결백을 입증하다, 정당화하다’라는 뜻으로 exonerate와 가장 가까워요."
  },
  {
    "id": "v20",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "Having already made up his mind, the manager gave the proposal only a *perfunctory* glance before rejecting it.",
    "choices": [
      "cursory",
      "thorough",
      "sincere",
      "gradual"
    ],
    "answer": 0,
    "explanation": "perfunctory는 ‘형식적인, 대충 하는’이라는 뜻으로 cursory(피상적인, 대강의)와 의미가 맞닿아요."
  },
  {
    "id": "v21",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "The panel highlighted the most *salient* findings of the five-year survey during its opening session.",
    "choices": [
      "prominent",
      "hidden",
      "outdated",
      "peculiar"
    ],
    "answer": 0,
    "explanation": "salient는 ‘두드러진, 핵심적인’이라는 뜻으로 prominent가 정답이에요."
  },
  {
    "id": "v22",
    "subject": "vocabulary",
    "instruction": "밑줄 친 단어와 의미가 가장 가까운 것을 고르세요.",
    "prompt": "Negotiations collapsed because both factions remained *intransigent* regarding the disputed border.",
    "choices": [
      "uncompromising",
      "adaptable",
      "courteous",
      "indifferent"
    ],
    "answer": 0,
    "explanation": "intransigent는 ‘비타협적인, 완고한’이라는 뜻으로 uncompromising과 같아요."
  },
  {
    "id": "g13",
    "subject": "grammar",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "The sidewalk is soaked and puddles are everywhere; it ___ heavily while we were asleep.",
    "choices": [
      "must have rained",
      "should rain",
      "had to rain",
      "must rain"
    ],
    "answer": 0,
    "explanation": "현재 보이는 단서로 과거 사실에 대해 강하게 추측할 때는 must have + 과거분사를 써요."
  },
  {
    "id": "g14",
    "subject": "grammar",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "The committee proposed a framework ___ regional hospitals can share diagnostic data securely.",
    "choices": [
      "through which",
      "which",
      "that",
      "whom"
    ],
    "answer": 0,
    "explanation": "빈칸 뒤에 주어, 동사, 목적어를 갖춘 완전한 절이 이어지므로 전치사 + 관계대명사 구조인 through which가 필요해요."
  },
  {
    "id": "g15",
    "subject": "grammar",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "The number of applicants seeking scholarships for the autumn semester ___ sharply over the past three years.",
    "choices": [
      "has risen",
      "have risen",
      "are rising",
      "were risen"
    ],
    "answer": 0,
    "explanation": "‘The number of + 복수명사’는 단수 취급하고, over the past three years와 어울리도록 현재완료 단수형 has risen을 써요."
  },
  {
    "id": "g16",
    "subject": "grammar",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "With the deadline rapidly ___, the design team canceled all nonessential meetings.",
    "choices": [
      "approaching",
      "approached",
      "approach",
      "to approach"
    ],
    "answer": 0,
    "explanation": "부대상황을 나타내는 ‘with + 목적어 + 분사’ 구문에서 deadline은 스스로 다가오는 능동 관계이므로 현재분사 approaching이 맞아요."
  },
  {
    "id": "g17",
    "subject": "grammar",
    "instruction": "밑줄 친 부분 중 어법상 어색한 것을 고르세요.",
    "prompt": "The internship requires candidates *to analyze* market trends, *drafting* concise summaries, and *present* findings to *senior* executives.",
    "choices": [
      "drafting",
      "to analyze",
      "present",
      "senior"
    ],
    "answer": 0,
    "explanation": "require + 목적어 + to부정사에 걸리는 병렬 구조이므로 analyze, draft, present가 나란히 와야 해서 drafting을 draft로 고쳐야 해요."
  },
  {
    "id": "g18",
    "subject": "grammar",
    "instruction": "밑줄 친 부분 중 어법상 어색한 것을 고르세요.",
    "prompt": "During the briefing, the director *discussed about* the budget cuts *that* the board *had approved* the *previous* week.",
    "choices": [
      "discussed about",
      "that",
      "had approved",
      "previous"
    ],
    "answer": 0,
    "explanation": "discuss는 목적어를 바로 취하는 타동사이므로 전치사 about을 쓰지 않고 discussed로 써야 해요."
  },
  {
    "id": "g19",
    "subject": "grammar",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "___ surprised the archaeologists most was the precision of the stone carvings beneath the ruins.",
    "choices": [
      "What",
      "That",
      "Which",
      "Where"
    ],
    "answer": 0,
    "explanation": "문장 전체의 주어 역할과 surprised의 주어 역할을 동시에 하면서 ‘~한 것’이라는 뜻이 되므로 선행사를 포함한 관계대명사 What이 맞아요."
  },
  {
    "id": "g20",
    "subject": "grammar",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "The battery life of the revised model is considerably longer than ___ of the earlier version.",
    "choices": [
      "that",
      "those",
      "it",
      "one"
    ],
    "answer": 0,
    "explanation": "비교 대상인 단수 명사구 the battery life를 대신하면서 뒤에 of구 수식을 받을 수 있는 대명사는 that이에요."
  },
  {
    "id": "g21",
    "subject": "grammar",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "No sooner had the ferry left the harbor ___ a dense fog settled over the bay.",
    "choices": [
      "than",
      "when",
      "then",
      "that"
    ],
    "answer": 0,
    "explanation": "‘~하자마자 곧 …하다’라는 뜻의 구문은 ‘No sooner had + 주어 + 과거분사 + than + 주어 + 과거동사’로 짝지어 써요."
  },
  {
    "id": "l11",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "The newly released memo failed to clarify the policy; on the contrary, it ___ confusion among department heads.",
    "choices": [
      "compounded",
      "resolved",
      "anticipated",
      "dismissed"
    ],
    "answer": 0,
    "explanation": "정책을 명확히 하지 못했고 반대로 혼란을 더 키웠다는 흐름이에요. compound는 ‘가중시키다, 악화시키다’라는 뜻이에요."
  },
  {
    "id": "l12",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "Because the volcanic island lies far from any major shipping lane, its ecosystem has remained largely ___ by human activity.",
    "choices": [
      "untouched",
      "compromised",
      "depleted",
      "saturated"
    ],
    "answer": 0,
    "explanation": "주요 항로에서 멀리 떨어져 있다는 원인 때문에 인간 활동의 영향을 거의 받지 않았다는 untouched가 자연스러워요."
  },
  {
    "id": "l13",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "Though once dismissed as a ___ pastime, competitive video gaming now draws stadium crowds and major corporate sponsors.",
    "choices": [
      "trivial",
      "lucrative",
      "universal",
      "rigorous"
    ],
    "answer": 0,
    "explanation": "지금은 대형 관중과 스폰서를 끌어모은다는 내용과 대조되려면 과거에 ‘하찮은’ 취미로 무시당했다는 trivial이 들어가야 해요."
  },
  {
    "id": "l14",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "The biologist refused to draw sweeping conclusions from a single trial, insisting that the pattern might be purely ___.",
    "choices": [
      "coincidental",
      "deliberate",
      "inevitable",
      "chronic"
    ],
    "answer": 0,
    "explanation": "한 번의 실험만으로 성급한 결론을 내리지 않은 이유는 그 결과가 단순한 ‘우연’일 수 있기 때문이므로 coincidental이 맞아요."
  },
  {
    "id": "l15",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "Initially hesitant to embrace the reform, veteran teachers eventually became its most ___ advocates once student engagement soared.",
    "choices": [
      "ardent",
      "reluctant",
      "skeptical",
      "passive"
    ],
    "answer": 0,
    "explanation": "처음에는 망설였지만 학생 참여도가 급증하자 결국 가장 ‘열렬한’ 지지자가 되었다는 흐름이라 ardent가 알맞아요."
  },
  {
    "id": "l16",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "To keep the archival manuscripts from deteriorating, curators store them in vaults with strictly ___ humidity levels.",
    "choices": [
      "regulated",
      "erratic",
      "arbitrary",
      "excessive"
    ],
    "answer": 0,
    "explanation": "고문서의 훼손을 막기 위해 습도가 엄격하게 ‘조절되는’ 보관실에 둔다는 문맥이므로 regulated가 정답이에요."
  },
  {
    "id": "l17",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "Even as the company's revenue surged, rising raw-material prices ___ its profit margins throughout the year.",
    "choices": [
      "undercut",
      "widened",
      "doubled",
      "revived"
    ],
    "answer": 0,
    "explanation": "매출이 급증했는데도 원자재 가격 상승이 이익률을 ‘깎아내렸다’는 대조 흐름이라 undercut이 가장 적절해요."
  },
  {
    "id": "l18",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "The historian warned against viewing the treaty in isolation, arguing that it was ___ by decades of quiet diplomacy.",
    "choices": [
      "preceded",
      "erased",
      "isolated",
      "dismissed"
    ],
    "answer": 0,
    "explanation": "조약을 고립된 사건으로 보지 말아야 하는 이유는 그 조약에 앞서 수십 년간의 물밑 외교가 ‘선행되었기’ 때문이에요."
  },
  {
    "id": "l19",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "During the emergency drill, employees moved with ___ efficiency, evacuating all twelve floors in under four minutes.",
    "choices": [
      "exemplary",
      "sluggish",
      "negligent",
      "dubious"
    ],
    "answer": 0,
    "explanation": "12개 층을 4분도 안 되어 대피시켰다는 구체적 성과에 어울리는 표현은 ‘모범적인’이라는 뜻의 exemplary예요."
  },
  {
    "id": "l20",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "Critics praised the director's restraint; where lesser filmmakers might rely on loud spectacle, she conveys grief through ___ glances and long silences.",
    "choices": [
      "subtle",
      "theatrical",
      "blatant",
      "boisterous"
    ],
    "answer": 0,
    "explanation": "감독의 절제미를 칭찬하며 요란한 볼거리와 대조하고 있으므로 ‘미묘한’ 눈빛을 뜻하는 subtle이 들어가야 해요."
  },
  {
    "id": "l21",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "The new privacy legislation imposes stiff penalties on firms that fail to ___ user data against unauthorized access.",
    "choices": [
      "safeguard",
      "disclose",
      "monetize",
      "duplicate"
    ],
    "answer": 0,
    "explanation": "무단 접근으로부터 사용자 데이터를 ‘보호하지’ 못한 기업에 강한 처벌을 부과한다는 내용이므로 safeguard가 맞아요."
  },
  {
    "id": "l22",
    "subject": "logic",
    "instruction": "빈칸에 들어갈 가장 적절한 표현을 고르세요.",
    "prompt": "His apology sounded sincere enough, yet his refusal to change any of his policies suggested that his remorse was merely ___.",
    "choices": [
      "performative",
      "genuine",
      "enduring",
      "spontaneous"
    ],
    "answer": 0,
    "explanation": "말로는 진심 같아 보였지만 정책을 전혀 바꾸지 않았다는 역접 흐름이므로 그의 후회가 ‘겉치레에 불과한’ 것이었다는 performative가 정답이에요."
  },
  {
    "id": "r13",
    "subject": "reading",
    "instruction": "다음 글을 읽고 물음에 답하세요.",
    "passage": "For centuries, sailors could estimate their latitude by measuring the angle of the sun or familiar stars above the horizon, yet determining longitude remained dangerously unreliable. Knowing how far east or west a vessel had traveled required comparing local noon with the exact time at a fixed home port, a difference of four minutes for every degree of longitude. Early pendulum clocks, accurate on dry land, lost their rhythm on pitching decks and reacted unpredictably to shifts in temperature and humidity. In the eighteenth century, a self-taught English carpenter named John Harrison spent decades designing marine chronometers that replaced fragile pendulums with spring-driven balances compensated for thermal expansion. His compact fourth model, completed in 1759, drifted by barely five seconds during a transatlantic voyage, finally turning long-distance ocean navigation into a calculable science.",
    "prompt": "Why did early pendulum clocks fail to solve the problem of determining longitude at sea?",
    "choices": [
      "Their timekeeping was disrupted by ship motion as well as changes in temperature and humidity.",
      "They could measure only local noon and could not display hours after sunset.",
      "They drifted by five seconds each hour even when placed on stable land.",
      "Their spring-driven balances expanded rapidly in cold northern oceans."
    ],
    "answer": 0,
    "explanation": "본문에서 초기 진자시계는 흔들리는 갑판 위에서 박자를 잃고 온도와 습도 변화에도 예측하기 어렵게 반응했다고 직접 설명해요."
  },
  {
    "id": "r14",
    "subject": "reading",
    "instruction": "다음 글을 읽고 물음에 답하세요.",
    "passage": "When a small, isolated language disappears, humanity loses more than an unusual grammar or a collection of folk tales. Languages frequently encode decades of localized observation—specific terms for medicinal barks, seasonal wind patterns, or subtle shifts in soil fertility that outsiders have never cataloged. Linguists note that once speakers shift entirely to a dominant national tongue, these specialized vocabularies rarely survive the transition. Even when translations are attempted, literal equivalents tend to strip away the ecological context embedded in the original phrasing. Consequently, the loss of linguistic diversity is closely tied to the ___ of practical environmental knowledge. Documenting threatened languages before their final fluent speakers pass away therefore serves not only cultural preservation but also scientific inquiry into sustainable ways of living within fragile habitats.",
    "prompt": "Which choice best fits the blank in the passage?",
    "choices": [
      "erosion",
      "expansion",
      "standardization",
      "celebration"
    ],
    "answer": 0,
    "explanation": "소수 언어가 사라지면 그 안에 담긴 생태적 어휘와 맥락도 함께 유실된다고 했으므로 ‘약화, 침식’을 뜻하는 erosion이 가장 알맞아요."
  },
  {
    "id": "r16",
    "subject": "reading",
    "instruction": "다음 글을 읽고 물음에 답하세요.",
    "passage": "Long before mechanical air conditioning reshaped modern skylines, builders across arid climates relied on passive design to keep interiors habitable. Thick stone or earthen walls absorbed intense midday heat slowly and released it after nightfall, flattening extreme temperature swings indoors. Narrow courtyards shaded neighboring facades from direct sun while encouraging cooler air to settle near ground level. High vents and wind towers exploited natural pressure differences, drawing warm stale air upward and pulling breezes across damp basins or shaded gardens. Today, as electricity demand for cooling climbs sharply in warming cities, architects are revisiting these regional techniques rather than dismissing them as relics. Paired with modern insulation and glazed windows, centuries-old strategies can trim a building's energy footprint substantially without sacrificing everyday comfort.",
    "prompt": "What is the primary focus of the passage?",
    "choices": [
      "Traditional passive cooling methods remain relevant for reducing modern building energy use.",
      "Air conditioning systems were originally invented in arid regions using wind towers.",
      "Modern insulation has made courtyards and thick walls unnecessary in hot climates.",
      "Historic earthen architecture cannot provide comfortable temperatures during hot afternoons."
    ],
    "answer": 0,
    "explanation": "과거 건조 기후의 자연 냉방 기법들을 소개한 뒤, 오늘날에도 현대식 단열 기술과 결합해 에너지 사용을 줄이는 데 유용하다고 강조하는 글이에요."
  },
  {
    "id": "r17",
    "subject": "reading",
    "instruction": "다음 글을 읽고 물음에 답하세요.",
    "passage": "Stone monuments and royal tombs once dominated archaeological narratives, creating the impression that ancient history consisted largely of wars and rulers. In recent decades, however, microscopic chemical analysis has elevated a far humbler artifact: unglazed pottery shards discarded in ordinary household trash heaps. Because clay absorbs fats, oils, and resins during cooking or storage, traces of ancient liquids remain trapped inside vessel walls for millennia. By extracting these residues, researchers have reconstructed the diets of common laborers, traced olive oil shipments across maritime routes, and discovered fermented beverages previously unmentioned in written records. Unlike official inscriptions carved to glorify monarchs, kitchen waste preserves accidental honesty. Such findings reveal that everyday commerce and culinary habits linked distant communities far earlier and more intricately than surviving texts alone would suggest.",
    "prompt": "What does the author imply about written historical records compared with pottery residues?",
    "choices": [
      "Written records often provide a narrower or more biased view of past societies than everyday artifacts do.",
      "Written records accurately document every major trade route and beverage recipe of ancient times.",
      "Pottery shards are useful only when paired with royal inscriptions found inside the same tomb.",
      "Archaeologists now regard written inscriptions as entirely fabricated and unworthy of study."
    ],
    "answer": 0,
    "explanation": "군주를 미화하는 공식 비문과 달리 주방 쓰레기 속 도자기 잔여물은 우연한 진실을 보존해 문자 기록이 놓친 일상 교류까지 보여 준다고 시사해요."
  },
  {
    "id": "r20",
    "subject": "reading",
    "instruction": "다음 글을 읽고 물음에 답하세요.",
    "passage": "During the sudden shift to remote work, enthusiasts predicted the permanent collapse of downtown offices, while skeptics warned that productivity and teamwork would quickly unravel. Several years of observation suggest a far less dramatic reality. For focused tasks such as drafting reports or writing code, many employees report higher output and welcome the hours saved from daily commuting. At the same time, informal mentoring, spontaneous problem-solving, and onboarding newcomers often suffer when colleagues interact solely through scheduled video calls. Consequently, a growing number of organizations have moved away from rigid all-or-nothing mandates toward hybrid schedules tailored to specific teams. Treating remote work as either an unqualified triumph or an unavoidable failure overlooks the practical trade-offs that shape how modern workplaces actually function.",
    "prompt": "Which pair of adjectives best describes the author's tone in the passage?",
    "choices": [
      "Balanced and measured",
      "Alarmist and urgent",
      "Mocking and dismissive",
      "Passionate and persuasive"
    ],
    "answer": 0,
    "explanation": "원격근무의 장점과 한계를 모두 짚고 극단적인 평가를 경계하면서 절충안을 설명하고 있으므로 균형 잡히고 절제된 어조예요."
  },
  {
    "id": "r22",
    "subject": "reading",
    "instruction": "다음 글을 읽고 물음에 답하세요.",
    "passage": "When fur trappers removed beavers from vast stretches of North America centuries ago, few people anticipated how thoroughly the landscape would change. Beavers fell saplings and weave branches with mud to build dams across narrow streams, slowing rushing water into broad ponds and wetlands. These flooded basins act like giant sponges, trapping sediment, storing snowmelt through dry summers, and raising surrounding water tables. Because wetland vegetation resists fire better than parched grasses do, beaver-built meadows frequently remain green pockets even after nearby forests burn. Without those dams, streams carve deeper channels, drain surrounding soil, and carry away nutrients far more rapidly. Recognizing this cascading influence, conservation agencies now occasionally relocate beavers to degraded watersheds—treating the rodents not as nuisances to clear away, but as low-cost hydraulic engineers.",
    "prompt": "What can be inferred about regions where beavers have been eliminated?",
    "choices": [
      "They are likely to retain less soil moisture and face greater vulnerability during droughts and wildfires.",
      "They quickly develop broader ponds because streams no longer carry sediment away.",
      "They experience fewer floods because deeper stream channels automatically absorb excess snowmelt.",
      "They recover completely without human intervention once surrounding forests are replanted."
    ],
    "answer": 0,
    "explanation": "비버 댐이 사라지면 토양이 말라 가고 영양분이 빠르게 유실되며 습지 초원이 주던 방화 효과도 약해지므로, 가뭄과 산불에 더 취약해질 것이라고 추론할 수 있어요."
  }
];
