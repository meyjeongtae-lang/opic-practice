// OPIc 연습 문제와 답안. 설문: 가족과 거주, 영화·공원·해변·카페, 음악·요리, 조깅·걷기, 집 휴가·국내/해외여행. 난이도 5 기준.
// 새 세트를 넣을 때: OPIC_SETS 끝에 세트를 추가하고(id: set2, set3 …), OPIC_QS 끝에 그 세트 문제 15개를 추가한다.
// 문제 id는 세트마다 겹치지 않게 's2-01'처럼 쓴다(set1만 예전 이름 q01~q15 유지 — 연습 기록이 id로 저장됨).
// a/aKo의 문단은 빈 줄(\n\n)로 나눈다.
window.OPIC_SETS = [
  { id: 'set1', title: '모의고사 1', date: '12/9', sub: '집 · 영화 · 재활용 · 카페 · 해변' }
];

window.OPIC_QS = [
{
  id: 'q01', set: 'set1', num: 1, group: '자기소개', kind: '자기소개',
  q: `Let's start the interview now. Tell me a little bit about yourself.`,
  qKo: `인터뷰를 시작하겠습니다. 자기소개를 해 주세요.`,
  tip: `이름, 사는 곳·가족, 요즘 하는 일, 취미. 40초~1분이면 충분합니다.`,
  a: `Hi, my name is Jeongtae. I live with my parents and my cat. These days, I'm preparing to get a job in the semiconductor industry, so I'm pretty busy studying. But when I have free time, I like to watch movies, go for a walk, or meet my girlfriend. Oh, and I also collect Pokémon cards. It's kind of a funny hobby for an adult, but I really enjoy it. Anyway, that's a little bit about me.`,
  aKo: `안녕하세요, 제 이름은 정태입니다. 부모님, 고양이와 함께 살아요. 요즘은 반도체 업계 취업을 준비하고 있어서 공부하느라 꽤 바빠요. 그래도 시간이 나면 영화를 보거나, 산책을 하거나, 여자친구를 만나요. 아, 그리고 포켓몬 카드도 모아요. 어른 취미로는 좀 웃기지만 정말 좋아해요. 아무튼 이게 저에 대한 간단한 소개예요.`
},
{
  id: 'q02', set: 'set1', num: 2, group: '콤보 1 · 집', kind: '묘사',
  q: `You indicated that you live with your family. Describe your home. What does it look like? How many rooms are there? Which room do you like the most, and why?`,
  qKo: `가족과 함께 산다고 하셨습니다. 집을 묘사해 주세요. 어떻게 생겼나요? 방은 몇 개인가요? 가장 좋아하는 방은 어디이고, 왜 좋아하나요?`,
  tip: `묻는 것 4개: 모습, 방 개수, 좋아하는 방, 이유.`,
  a: `Well, my home is pretty big. There are six rooms in total. There's my bedroom, a workout room, a study room, my parents' bedroom, a dressing room, and… my dad's "liquor room." I'll explain that one later, haha.

Anyway, my favorite room is the study room. But to be honest, it's not because I love studying. It's because of my cat. My cat loves that room more than any other room in the house, so she's always there. She sleeps on the chair or lies next to me while I study. So whenever I go into that room, I can be with my cat. That's why the study room is my favorite place in my home.`,
  aKo: `음, 우리 집은 꽤 커요. 방이 모두 6개예요. 제 침실, 운동방, 공부방, 부모님 침실, 옷방, 그리고… 아빠의 "술방"이 있어요. 그건 나중에 설명할게요.

아무튼 제가 가장 좋아하는 방은 공부방이에요. 그런데 솔직히 공부를 좋아해서가 아니에요. 고양이 때문이에요. 고양이가 집에서 그 방을 제일 좋아해서 항상 거기 있어요. 의자에서 자거나 제가 공부할 때 옆에 누워 있어요. 그래서 그 방에 들어가면 고양이와 함께 있을 수 있어요. 그래서 공부방이 우리 집에서 제가 제일 좋아하는 곳이에요.`
},
{
  id: 'q03', set: 'set1', num: 3, group: '콤보 1 · 집', kind: '습관',
  q: `What do you usually do at home on weekends? Also, who does the housework in your family, and what kind of housework do you do?`,
  qKo: `주말에 집에서 보통 무엇을 하나요? 그리고 가족 중 누가 집안일을 하고, 당신은 어떤 집안일을 하나요?`,
  tip: `묻는 것 3개: 주말에 하는 일, 집안일 담당, 내가 하는 집안일.`,
  a: `On weekends, I usually spend one day resting at home and the other day going on a date with my girlfriend. When I stay home, I just relax, watch movies, or play with my cat.

As for housework, everyone in my family has their own job. My mom usually cooks, does the laundry, and cleans the bathroom. My dad takes care of the trash and the recycling, and he also cleans my parents' bedroom. And me? I usually do the dishes, clean the area around my room, and take care of the cat, like feeding her and cleaning her litter box. Actually, I think we share the housework pretty well, so nobody complains too much.`,
  aKo: `주말에는 보통 하루는 집에서 쉬고, 하루는 여자친구와 데이트를 해요. 집에 있을 때는 그냥 쉬거나, 영화를 보거나, 고양이랑 놀아요.

집안일은 가족마다 맡은 일이 있어요. 엄마는 보통 요리, 빨래, 화장실 청소를 해요. 아빠는 쓰레기와 분리수거를 맡고, 부모님 방 청소도 해요. 저는요? 보통 설거지를 하고, 제 방 주변을 청소하고, 고양이 밥 주기나 화장실 치우기 같은 고양이 돌보는 일을 해요. 사실 우리는 집안일을 꽤 잘 나눠서 하는 것 같아서, 아무도 크게 불평하지 않아요.`
},
{
  id: 'q04', set: 'set1', num: 4, group: '콤보 1 · 집', kind: '과거 경험',
  q: `Have there been any changes in your home since you moved in? Tell me about them in detail, from beginning to end.`,
  qKo: `이사 온 뒤로 집에 바뀐 것이 있나요? 처음부터 끝까지 자세히 말해 주세요.`,
  tip: `과거형으로. 처음 상태 → 바뀐 것들(first, after that, also, finally) → 지금 느낌.`,
  a: `Actually, a lot has changed since we moved in. When we first moved in, three of the six rooms were just storage rooms. They were full of boxes, and we didn't really use them.

So first, my dad turned one of them into a "liquor room." He loves picking herbs in the mountains, and he makes homemade liquor with them. He put all the bottles in that room, and now there are about a hundred bottles in there!

After that, I turned another storage room into a workout room. I thought it was a waste to use it just for storage, so I bought some exercise equipment and set it up.

Also, the boiler didn't work well when we moved in, so we replaced it. It cost about three million won. And finally, we adopted a cat, so we put a cat tower and scratchers all over the house. So now, our home feels much more alive than before.`,
  aKo: `사실 이사 온 뒤로 많은 게 바뀌었어요. 처음 이사 왔을 때 방 6개 중 3개는 그냥 창고였어요. 상자로 가득 차 있었고 거의 쓰지 않았어요.

그래서 먼저 아빠가 그중 하나를 "술방"으로 바꿨어요. 아빠는 산에서 약초 캐는 걸 좋아하는데, 그걸로 담금주를 만들어요. 그 병들을 전부 그 방에 뒀는데, 지금은 병이 100개쯤 있어요!

그다음에 제가 다른 창고를 운동방으로 바꿨어요. 창고로만 쓰기엔 아까운 것 같아서 운동기구를 몇 개 사서 꾸몄어요.

그리고 이사 왔을 때 보일러가 잘 안 돼서 바꿨어요. 300만 원 정도 들었어요. 마지막으로 고양이를 데려와서 캣타워랑 스크래처를 집 곳곳에 놓았어요. 그래서 지금은 집이 예전보다 훨씬 생기 있게 느껴져요.`
},
{
  id: 'q05', set: 'set1', num: 5, group: '콤보 2 · 영화', kind: '묘사',
  q: `You indicated that you enjoy watching movies. What kinds of movies do you like? Who is your favorite actor or actress, and why?`,
  qKo: `영화 보는 것을 좋아한다고 하셨습니다. 어떤 종류의 영화를 좋아하나요? 좋아하는 배우는 누구이고, 왜 좋아하나요?`,
  tip: `묻는 것 3개: 좋아하는 장르, 좋아하는 배우, 이유.`,
  a: `I like spectacular movies, like action or sci-fi movies. You know, movies with huge explosions, amazing graphics, and really loud sound. When I watch those movies in a theater, I can forget about my real life for a while, and I love that feeling.

My favorite movie series is Pirates of the Caribbean, and my favorite actor is Johnny Depp, who plays Captain Jack Sparrow. His acting is so charming. Jack Sparrow always walks like he's dancing or a little drunk, and he looks kind of clumsy and silly. But at the most important moment, he always solves the problem in a clever way. That's what makes him so funny and cool at the same time. I think nobody else could play that character like him.`,
  aKo: `저는 액션이나 SF 같은 스펙터클한 영화를 좋아해요. 그러니까 큰 폭발, 멋진 그래픽, 정말 큰 사운드가 있는 영화요. 그런 영화를 극장에서 보면 잠시 현실을 잊을 수 있는데, 그 느낌이 정말 좋아요.

제가 가장 좋아하는 영화 시리즈는 캐리비안의 해적이고, 가장 좋아하는 배우는 잭 스패로 선장을 연기한 조니 뎁이에요. 그의 연기는 정말 매력적이에요. 잭 스패로는 항상 춤추듯이, 또는 살짝 술 취한 것처럼 걷고, 좀 어설프고 우스꽝스러워 보여요. 그런데 가장 중요한 순간에는 항상 영리하게 문제를 해결해요. 그래서 웃기면서도 멋있어요. 그 캐릭터는 그 사람 말고는 아무도 그렇게 연기하지 못할 것 같아요.`
},
{
  id: 'q06', set: 'set1', num: 6, group: '콤보 2 · 영화', kind: '습관',
  q: `What do you typically do before and after you watch a movie? Who do you usually go with?`,
  qKo: `영화를 보기 전과 본 뒤에 보통 무엇을 하나요? 보통 누구와 같이 가나요?`,
  tip: `묻는 것 3개: 보기 전, 본 뒤, 같이 가는 사람.`,
  a: `I usually go to the movies with my friends or my girlfriend. Before the movie, we normally grab something to eat near the theater, because watching a movie on an empty stomach is the worst.

But the part I enjoy most is after the movie. I always like to talk about the movie with the person I watched it with. I share how I felt and what I thought while I was watching it. Then I ask my friend what they thought, and what they think about my opinion. Sometimes we totally disagree, and that makes the conversation even more fun. To me, talking about the movie afterward is just as important as watching it.`,
  aKo: `저는 보통 친구들이나 여자친구와 영화를 보러 가요. 영화 보기 전에는 보통 극장 근처에서 간단히 뭘 먹어요. 배고픈 상태로 영화 보는 건 최악이거든요.

그런데 제가 가장 좋아하는 건 영화를 본 다음이에요. 같이 본 사람과 영화 이야기를 꼭 해요. 보면서 어떤 감정이 들었는지, 무슨 생각을 했는지 이야기해요. 그다음에 친구는 어떻게 생각했는지, 제 생각에 대해서는 어떻게 생각하는지 물어봐요. 가끔은 생각이 완전히 달라서 대화가 더 재밌어져요. 저한테는 영화 본 뒤에 이야기하는 게 영화를 보는 것만큼 중요해요.`
},
{
  id: 'q07', set: 'set1', num: 7, group: '콤보 2 · 영화', kind: '과거 경험',
  q: `Tell me about a memorable movie you saw recently. When did you see it, who did you see it with, and why was it so memorable?`,
  qKo: `최근에 본 기억에 남는 영화를 말해 주세요. 언제, 누구와 봤고, 왜 기억에 남나요?`,
  tip: `과거형으로. 7번이 끝나면 난이도 재조정 → "비슷하게".`,
  a: `Recently, I saw a documentary called You Can See Everything. I watched it with one of my best friends from high school. We've been friends for about ten years.

The documentary is about Elizabeth Holmes. She started a company called Theranos and became famous for a huge fraud. The film shows her daily life about a month before she went to prison.

Before watching it, I just thought of her as a liar. But the movie broke some of my stereotypes. Also, she and her partner were really unusual. They kept saying things like "We never lie to each other," "We trust each other 100 percent," and "We never fight." Honestly, as a viewer, I thought, "That doesn't make sense." But as I kept watching, I started to understand, "Oh, that's just how they live." That was really fresh and interesting.

After the movie, my friend and I talked about it for about an hour and a half. That discussion was as fun as the movie itself.`,
  aKo: `최근에 You Can See Everything이라는 다큐멘터리를 봤어요. 고등학교 때부터 10년쯤 된 친한 친구와 같이 봤어요.

이 다큐멘터리는 엘리자베스 홈즈에 관한 거예요. 테라노스라는 회사를 세우고 큰 사기로 유명해진 사람이에요. 이 영화는 그 사람이 감옥에 들어가기 약 한 달 전의 일상을 보여 줘요.

보기 전에는 그냥 거짓말쟁이라고만 생각했어요. 그런데 영화가 제 편견을 어느 정도 깨 줬어요. 그리고 그 사람과 파트너는 정말 특이했어요. "우리는 서로 거짓말하지 않는다", "서로를 100% 믿는다", "절대 싸우지 않는다" 같은 말을 계속했어요. 솔직히 관객으로서는 "말도 안 돼"라고 생각했어요. 그런데 계속 보다 보니 "아, 저 사람들은 저렇게 사는구나" 하고 이해가 되기 시작했어요. 그게 정말 신선하고 재밌었어요.

영화가 끝나고 친구와 한 시간 반 정도 이야기했어요. 그 토론도 영화만큼 재밌었어요.`
},
{
  id: 'q08', set: 'set1', num: 8, group: '콤보 3 · 재활용 (돌발)', kind: '묘사',
  q: `I'd like to know about recycling in your country. What kinds of things do people recycle, and how do they do it?`,
  qKo: `당신 나라의 재활용에 대해 알고 싶습니다. 사람들은 어떤 것을 재활용하고, 어떻게 하나요?`,
  tip: `묻는 것 2개: 재활용하는 것들, 하는 방법.`,
  a: `I think Korea is pretty good at recycling. People separate their trash into several categories, like plastic, paper, cans, glass, plastic bags, and Styrofoam. I've also heard that paper cups should be separated from regular paper, but to be honest, I'm not 100 percent sure about that.

In my apartment complex, there's a recycling area with big bins, and it's always open. So we can take our recycling out anytime we want, as long as we sort it properly. I think that's really convenient. Compared to some other countries, recycling is a normal part of everyday life in Korea.`,
  aKo: `한국은 재활용을 꽤 잘하는 편인 것 같아요. 사람들은 쓰레기를 플라스틱, 종이, 캔, 유리, 비닐, 스티로폼처럼 여러 종류로 나눠요. 종이컵은 일반 종이와 따로 분리해야 한다는 말도 들었는데, 솔직히 그건 확실하지 않아요.

우리 아파트 단지에는 큰 수거함이 있는 분리수거장이 있고 항상 열려 있어요. 그래서 제대로 분류만 하면 언제든지 내놓을 수 있어요. 정말 편리한 것 같아요. 다른 나라들과 비교하면, 한국에서는 재활용이 일상의 평범한 일부예요.`
},
{
  id: 'q09', set: 'set1', num: 9, group: '콤보 3 · 재활용 (돌발)', kind: '습관',
  q: `Describe how you recycle at home. What do you do, step by step?`,
  qKo: `집에서 어떻게 재활용하는지 설명해 주세요. 순서대로 무엇을 하나요?`,
  tip: `순서 표현: first, then, after that, finally.`,
  a: `At home, I usually recycle in a certain order. First, I separate the glass bottles and cans. Glass can break easily, and cans are easy to find, so I take care of them first.

Then, I sort the plastic, like water bottles and food containers, and put them in the plastic bin. After that, I separate the plastic bags.

Finally, I throw away the general trash. I always do the general trash last, because it's everything that's left after recycling. It doesn't take very long, maybe ten minutes, and it actually feels good when everything is clean and sorted.`,
  aKo: `집에서는 보통 정해진 순서대로 재활용해요. 먼저 유리병과 캔을 분리해요. 유리는 깨지기 쉽고 캔은 눈에 잘 띄어서 먼저 처리해요.

그다음에 생수병이나 음식 용기 같은 플라스틱을 분류해서 플라스틱 수거함에 넣어요. 그 후에 비닐을 분리해요.

마지막으로 일반 쓰레기를 버려요. 재활용하고 남은 것들이 일반 쓰레기라서 항상 마지막에 해요. 오래 걸리지 않아요, 10분 정도요. 그리고 다 깨끗하게 분류되면 사실 기분이 좋아요.`
},
{
  id: 'q10', set: 'set1', num: 10, group: '콤보 3 · 재활용 (돌발)', kind: '과거 경험',
  q: `Tell me about a memorable experience related to recycling. What happened?`,
  qKo: `재활용과 관련해서 기억에 남는 경험을 말해 주세요. 무슨 일이 있었나요?`,
  tip: `과거형으로. 배경 → 사건 → 내가 한 일 → 결과와 느낌.`,
  a: `I have a funny memory about recycling. About fifteen years ago, someone left an old chair in the recycling area of my apartment. I was walking by, and I just sat on it for fun. But surprisingly, it was really comfortable!

So I thought, "It's such a waste to throw this away." I took it home, cleaned it carefully, and started using it. And guess what? I'm still using that chair today, fifteen years later. It's still in great condition.

Well, I know you're not really supposed to take things from the recycling area. But I think it was a good kind of recycling, because the chair got a second life.`,
  aKo: `재활용과 관련해서 재밌는 기억이 있어요. 15년쯤 전에 누가 우리 아파트 분리수거장에 낡은 의자를 내놨어요. 지나가다가 그냥 재미로 앉아 봤어요. 그런데 놀랍게도 정말 편했어요!

그래서 "이걸 버리기엔 너무 아깝다"고 생각했어요. 집에 가져와서 꼼꼼히 닦고 쓰기 시작했어요. 그런데요, 15년이 지난 지금도 그 의자를 쓰고 있어요. 아직 상태도 아주 좋아요.

음, 원래 분리수거장 물건을 가져오면 안 된다는 건 알아요. 그래도 그 의자가 두 번째 삶을 얻었으니까 좋은 재활용이었다고 생각해요.`
},
{
  id: 'q11', set: 'set1', num: 11, group: '롤플레이 · 카페', kind: '질문하기',
  q: `I'd like to give you a situation and ask you to act it out. A new café has opened near your house. Call the café and ask three or four questions about it.`,
  qKo: `상황을 드릴 테니 연기해 주세요. 집 근처에 새 카페가 생겼습니다. 카페에 전화해서 질문을 3~4개 하세요.`,
  tip: `틀: 인사·용건 → First / Second / Also / One last thing → 감사 인사.`,
  a: `Hi, I'm calling because I heard a new café opened in my neighborhood, and I'd like to ask a few questions.

First, what time do you open and close? I'd like to know if I can stop by in the evening.

Second, what's the most popular drink or dessert there? I'd like to try something special on my first visit.

Also, is there a quiet place to sit? I'm going to study there for a few hours, so I'd like to know if there are enough seats and power outlets.

Oh, and one last thing. Is there a parking lot nearby?

Okay, thank you so much for your help. I'll visit soon!`,
  aKo: `안녕하세요, 동네에 새 카페가 생겼다고 들어서 몇 가지 여쭤보려고 전화했어요.

먼저, 몇 시에 열고 몇 시에 닫나요? 저녁에 들를 수 있는지 알고 싶어요.

두 번째로, 가장 인기 있는 음료나 디저트가 뭔가요? 처음 가는 거라 특별한 걸 먹어 보고 싶어요.

그리고 조용히 앉을 자리가 있나요? 거기서 몇 시간 공부하려고 해서, 자리와 콘센트가 충분한지 알고 싶어요.

아, 마지막으로 하나만요. 근처에 주차장이 있나요?

네, 도와주셔서 정말 감사해요. 곧 갈게요!`
},
{
  id: 'q12', set: 'set1', num: 12, group: '롤플레이 · 카페', kind: '문제 해결',
  q: `I'm sorry, but there is a problem you need to resolve. You ordered at the café, but you realized you left your wallet at home. Explain the situation to the staff and offer two or three alternatives.`,
  qKo: `해결해야 할 문제가 생겼습니다. 카페에서 주문했는데 지갑을 집에 두고 온 것을 알았습니다. 직원에게 상황을 설명하고 대안을 2~3개 제시하세요.`,
  tip: `틀: 사과·상황 설명 → First, can I ~? → If that doesn't work, ~ → Or, ~ → 다시 사과. 대안은 꼭 2개 이상.`,
  a: `Excuse me, I'm so sorry, but I think there's a problem. I just ordered two drinks, but I realized I left my wallet at home. I'm really embarrassed.

Let me suggest a few options. First, can I pay with my phone? I have a mobile payment app, so if you accept that, there's no problem at all.

If that doesn't work, my house is only about ten minutes away. I can leave my phone or ID here, go home, get my wallet, and come back right away.

Or, if neither of those works, I'm really sorry, but could you cancel my order? I'll come back later and order again.

Which option works best for you? Again, I'm really sorry for the trouble.`,
  aKo: `실례합니다, 정말 죄송한데 문제가 생긴 것 같아요. 방금 음료 두 잔을 주문했는데 지갑을 집에 두고 온 걸 알았어요. 정말 민망하네요.

몇 가지 방법을 말씀드릴게요. 먼저, 휴대폰으로 결제해도 될까요? 모바일 결제 앱이 있어서 그게 되면 전혀 문제없어요.

그게 안 되면, 집이 10분 거리밖에 안 돼요. 휴대폰이나 신분증을 여기 맡기고 집에 가서 지갑을 가져와서 바로 돌아올게요.

아니면 둘 다 안 되면, 정말 죄송하지만 주문을 취소해 주실 수 있을까요? 나중에 다시 와서 주문할게요.

어떤 방법이 제일 괜찮으세요? 다시 한번 번거롭게 해서 정말 죄송해요.`
},
{
  id: 'q13', set: 'set1', num: 13, group: '롤플레이 · 카페', kind: '관련 경험',
  q: `That's the end of the situation. Have you ever had a similar experience where you forgot something important? Tell me what happened and how you dealt with it.`,
  qKo: `상황은 여기까지입니다. 중요한 것을 깜빡했던 비슷한 경험이 있나요? 무슨 일이 있었고 어떻게 해결했는지 말해 주세요.`,
  tip: `과거형으로. 이 이야기는 "물건 잃어버린 경험", "교통수단 경험", "곤란했던 경험"에도 돌려 씁니다.`,
  a: `Yes, I have a really memorable experience like that. As I mentioned, I love Pokémon cards. A few years ago, I went to Yongsan to buy some Pokémon card boxes. I bought about five boxes, and they cost about two hundred thousand won.

But on the way home, I left the bag on the bus! I realized it right after I got off. I had left things on the bus a few times before, and I never got them back, even when I called the lost and found center. So I thought, "If I don't get it back right now, I'll never see it again."

So I quickly caught a taxi and said, "Please follow that bus!" It was just like a chase scene in a movie. The taxi driver was amazing, and we finally caught up with the bus. I got on and found my bag right where I had left it. I was so relieved. Since then, I always check my seat before I get off.`,
  aKo: `네, 그런 일로 정말 기억에 남는 경험이 있어요. 말씀드렸듯이 저는 포켓몬 카드를 좋아해요. 몇 년 전에 포켓몬 카드 박스를 사러 용산에 갔어요. 5박스쯤 샀는데 20만 원 정도였어요.

그런데 집에 오는 길에 그 가방을 버스에 두고 내렸어요! 내리자마자 알았어요. 전에도 버스에 물건을 몇 번 두고 내렸는데, 분실물 센터에 전화해도 한 번도 찾은 적이 없었어요. 그래서 "지금 못 찾으면 다시는 못 찾겠다"고 생각했어요.

그래서 재빨리 택시를 잡고 "저 버스 따라가 주세요!"라고 했어요. 정말 영화 속 추격 장면 같았어요. 택시 기사님이 대단하셔서 결국 버스를 따라잡았어요. 버스에 올라가서 두고 내린 자리에서 가방을 찾았어요. 정말 안심됐어요. 그 뒤로는 내리기 전에 항상 자리를 확인해요.`
},
{
  id: 'q14', set: 'set1', num: 14, group: '고난도 · 해변', kind: '비교',
  q: `How have beaches, or the way people spend time at beaches, changed compared to when you were young?`,
  qKo: `어렸을 때와 비교해서 해변이나 사람들이 해변에서 시간을 보내는 방식은 어떻게 달라졌나요?`,
  tip: `틀: In the past, ~. But these days, ~. The biggest difference is ~. (과거형 + 현재형)`,
  a: `When I was a kid, I always went into the water at the beach. I ran around in the sea, played with a tube, and swam for hours. For me, going to the beach meant getting completely wet.

But these days, people don't really go into the water that much. Most people just sit on the sand and relax, or they only put their feet in the water. And unless it's the middle of summer, many people don't go in at all.

I think one of the reasons is safety. Because the water is getting warmer, there are a lot more jellyfish near the beach these days, and that can be dangerous. So compared to the past, I think people enjoy the beach more by looking at it than by swimming in it.`,
  aKo: `어렸을 때는 해변에 가면 항상 물에 들어갔어요. 바다에서 뛰어다니고, 튜브 타고 놀고, 몇 시간씩 수영했어요. 저한테 해변에 간다는 건 완전히 젖는다는 뜻이었어요.

그런데 요즘 사람들은 물에 잘 안 들어가요. 대부분은 모래 위에 앉아서 쉬거나 발만 담가요. 그리고 한여름이 아니면 아예 안 들어가는 사람도 많아요.

이유 중 하나는 안전인 것 같아요. 수온이 올라가면서 요즘 해변 근처에 해파리가 훨씬 많아졌고, 위험할 수 있어요. 그래서 예전과 비교하면, 요즘 사람들은 해변을 수영하기보다 바라보면서 즐기는 것 같아요.`
},
{
  id: 'q15', set: 'set1', num: 15, group: '고난도 · 해변', kind: '이슈',
  q: `What are some environmental problems related to beaches these days? What are people doing to solve them, and what do you think about it?`,
  qKo: `요즘 해변과 관련된 환경 문제는 무엇인가요? 사람들은 그 문제를 해결하려고 무엇을 하고 있고, 당신은 어떻게 생각하나요?`,
  tip: `틀: 문제 → 사람들이 하는 노력 → 내 생각.`,
  a: `I think trash is the biggest environmental problem at beaches. In the past, fireworks were a big part of the problem. A lot of people set off fireworks on the beach at night, and they left the used fireworks behind. But these days, people have to pay a fine if they set off fireworks on many beaches, so there's a lot less trash from fireworks.

However, there's still a lot of other trash, like plastic bottles, glass bottles, and food waste. Some local governments and volunteers clean the beaches regularly, but people keep leaving trash behind.

Personally, I think it's almost impossible to get rid of beach trash completely. But I believe it's better than before, and if everyone just takes their own trash home, it can get even better.`,
  aKo: `해변의 가장 큰 환경 문제는 쓰레기라고 생각해요. 예전에는 폭죽이 큰 문제였어요. 밤에 해변에서 폭죽을 터뜨리는 사람이 많았고, 다 쓴 폭죽을 그냥 두고 갔어요. 그런데 요즘은 많은 해변에서 폭죽을 터뜨리면 벌금을 내야 해서, 폭죽 쓰레기가 많이 줄었어요.

하지만 플라스틱병, 유리병, 음식물 쓰레기 같은 다른 쓰레기는 여전히 많아요. 지자체나 자원봉사자들이 정기적으로 해변을 청소하지만, 사람들이 계속 쓰레기를 두고 가요.

개인적으로는 해변 쓰레기를 완전히 없애는 건 거의 불가능하다고 생각해요. 그래도 예전보다는 나아졌다고 믿고, 모두가 자기 쓰레기만 집에 가져가도 더 좋아질 수 있다고 생각해요.`
}
];
