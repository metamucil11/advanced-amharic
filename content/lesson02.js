/* Lesson 2 · Work, and a journey that goes wrong.
   New grammar: about to … when; could you, may; it would be better if.
   All sentences were written for this course. needsReview marks what a teacher should confirm. */
(function (K) {
  const { anim, w, mc, tf, tfl, ml, ty, sp, ask, items, order, gap, tap, still, table, aloud, frame, write, scene, note, role, interview, interpret, fill, change, gloss, over } = K;
  const A = K.aim;

  K.lesson({
    number: 2, rev: 1, part: "everyday",
    titleEs: "ሥራና ጉዞ", titleEn: "Work, and a journey that goes wrong",
    subtitle: "A last-minute trip for the office, and a bus that never seems to arrive. Telling what happened, asking for help, and giving advice.",
    goal: "By the end you can tell people what went wrong and when, ask for help politely at work and on the road, and give advice without giving orders.",
    goals: [
      ["I can say that something happened just as I was about to do something.", "ልወጣ ስል ስልክ ተደወለ።"],
      ["I can ask somebody to do something for me, politely.", "ልትረጂኝ ትችያለሽ?"],
      ["I can say that something may happen.", "መንገዱ ሊዘጋ ይችላል።"],
      ["I can give friendly advice, for and against.", "ማታ ባትጓዙ ይሻላል።"],
      ["I can explain at work why I am late.", "የአውቶቡሱ ጎማ ፈንድቶ ነው።"]
    ],
    known: {
      must: ["Have to", 8, "The “to” form with {አለብኝ}, {አለብን} and so on.", "ስልክ መደወል **አለብኝ**።", "I have to make a phone call."],
      let: ["Let me, let's", 9, "{ል-} for me, {እን-} for us.", "በአውቶቡስ **ልሂድ** ወይስ በመኪና?", "Shall I go by bus or by car?"],
      having: ["Having done", 10, "The first of two things that happened.", "የአውቶቡሱ ጎማ **ፈንድቶ** መንገድ ላይ ቆመናል።", "The bus's tyre has burst and we have stopped on the road."],
      respect: ["Speaking with respect", 0, "The “they” form for one person.", "ልወጣ ስል ነው **የጠሩኝ**።", "You called me just as I was leaving."],
      inside: ["A question inside a sentence", 0, "{እንደ-} in front of the verb.", "ሰነዶቹ የት **እንዳሉ** አላውቅም።", "I don't know where the documents are."]
    },
    uses: {
      vocabulary: { points: [], note: "No new grammar here. The sentences use what you know, so you can keep your mind on the words.", known: ["must", "having"] },
      story: { points: [1, 2, 3], note: "You will hear all three new points. Each conversation ends with a short overview of where they were.", known: ["respect", "inside", "let", "having"] },
      together: { points: [1, 2, 3], note: "“About to … when” starts the story of what went wrong. “Could you” gets you help. “It would be better if” is how friends advise you.", known: ["having", "respect"] }
    },
    words: [
      { title: "work and the road", what: "Start here. These are the words of the two stories.", decks: [
        { title: "At work", words: [
          w("የሥራ ባልደረባ", "a colleague", "noun"),
          w("አለቃ", "a boss, a supervisor", "noun"),
          w("ኃላፊ", "the person in charge", "noun", { note: "From the same root as {ኃላፊነት}, responsibility." }),
          w("ደመወዝ", "a salary", "noun"),
          w("ልምድ", "experience", "noun", { note: "Don't mix it up with {ልማድ}, a habit." }),
          w("ተቀጠረ", "to be hired", "verb", { example: ["ባለፈው ወር ተቀጠርኩ።", "I was hired last month."] }),
          w("ሥራ ለቀቀ", "to leave a job", "verb"),
          w("ፈቃድ", "permission; leave from work", "noun", { example: ["የሁለት ቀን ፈቃድ እፈልጋለሁ።", "I need two days' leave."] }),
          w("የጊዜ ገደብ", "a deadline", "noun"),
          w("ሰነድ", "a document", "noun"),
          w("ውል", "a contract", "noun"),
          w("ፈረመ", "to sign", "verb")
        ] },
        { title: "On the road", words: [
          w("መናኸሪያ", "a bus station", "noun"),
          w("ሾፌር", "a driver", "noun"),
          w("ተሳፋሪ", "a passenger", "noun"),
          w("ተሳፈረ", "to get on (a bus, a plane)", "verb"),
          w("ደረሰኝ", "a receipt", "noun"),
          w("አቅጣጫ", "a direction", "noun"),
          w("ቀጥታ", "straight on; directly", "adverb"),
          w("መስቀለኛ መንገድ", "a crossroads", "noun"),
          w("ታጠፈ", "to turn (left, right)", "verb"),
          w("ጎማ", "a tyre", "noun"),
          w("አረፈደ", "to be late (in the morning)", "verb"),
          w("ቸኮለ", "to be in a hurry", "verb", { example: ["አትቸኩዪ።", "Don't hurry. (to a woman)"] })
        ] }
      ] },
      { title: "trouble and help", decks: [
        { title: "What went wrong", words: [
          w("አጋጠመ", "to happen to somebody", "verb", { example: ["ምን አጋጠመሽ?", "What happened to you?"], note: "The person is the object: {አጋጠመኝ}, it happened to me." }),
          w("ጠፋ", "to get lost, to disappear", "verb", { example: ["ስልኬ ጠፋብኝ።", "I have lost my phone."] }),
          w("ፈነዳ", "to burst", "verb"),
          w("ተሰበረ", "to be broken, to break", "verb"),
          w("ተሰረቀ", "to be stolen", "verb"),
          w("አመለጠ", "to escape; to miss (a bus)", "verb", { example: ["አውቶቡሱ አመለጠኝ።", "I missed the bus."], note: "The bus does the action: it escaped me." }),
          w("አደጋ", "an accident; danger", "noun"),
          w("ተዘጋ", "to be closed", "verb"),
          w("ጠገነ", "to repair", "verb"),
          w("ዘገየ", "to be delayed, to be late", "verb")
        ] },
        { title: "Asking and advising", words: [
          w("አስቸገረ", "to trouble somebody", "verb", { example: ["ላስቸግርሽ?", "May I trouble you?"] }),
          w("ችግር የለም", "no problem", "phrase"),
          w("ቢቻል", "if possible", "phrase"),
          w("ለማንኛውም", "anyway, in any case", "phrase"),
          w("በነገራችን ላይ", "by the way", "phrase", { note: "Word for word: on top of our matter." }),
          w("እንዳጋጣሚ", "by chance", "adverb"),
          w("ታገሠ", "to be patient, to wait calmly", "verb"),
          w("ተወ", "to leave something, to stop doing it", "verb", { example: ["ተዪው።", "Leave it. (to a woman)"] }),
          w("ትዝ አለ", "to come back to somebody's mind", "verb", { example: ["አሁን ትዝ አለኝ።", "Now I remember."] }),
          w("ቀየረ", "to change, to replace", "verb"),
          w("ጠራ", "to call (a person)", "verb")
        ] }
      ] }
    ],
    vocabulary: {
      what: "Goal: know the words for work, travel and trouble before you hear them in the story. No new grammar yet.",
      practice: { what: "Use the new words before you meet them in the story. Only the words are new here.", steps: [
        A("Know the work words well enough to explain them.", items("At the office", "What is it, or who is it?", [
          mc("The money you get every month for your work:", ["{ደረሰኝ}", "{ደመወዝ}", "{ውል}"], 1, "{ደመወዝ}: a salary."),
          mc("The last day for finishing something:", ["{የጊዜ ገደብ}", "{ፈቃድ}", "{ልምድ}"], 0, "{የጊዜ ገደብ}: a deadline."),
          mc("Two sides write their names under it:", ["{ጎማ}", "{አቅጣጫ}", "{ውል}"], 2, "{ውል}: a contract. You sign it: {ፈረመ}."),
          mc("You need it when you want a day off:", ["{ፈቃድ}", "{ሰነድ}", "{ኃላፊ}"], 0, "{ፈቃድ}: leave, or permission.")
        ])),
        A("Catch what went wrong, at normal speed.", items("Listen: what happened?", "Listen, then choose.", [
          ml("ዛሬ ጠዋት አውቶቡሱ አመለጠኝ፤ ስለዚህ አረፈድኩ።", "Why is this person late?", ["The bus broke down", "They missed the bus", "They forgot the day"], 1, "{አመለጠኝ}: it escaped me, I missed it."),
          ml("መናኸሪያው ውስጥ ቦርሳዬ ተሰረቀ።", "What happened at the bus station?", ["A bag was stolen", "A bag was left behind", "A bag was too heavy"], 0, "{ተሰረቀ}: it was stolen."),
          ml("መንገዱ ስለተዘጋ በሌላ አቅጣጫ ሄድን።", "What did they do?", ["They waited", "They went back home", "They went another way"], 2, "{በሌላ አቅጣጫ}: in another direction."),
          ml("ላፕቶፔ ተሰበረ፤ ግን ጓደኛዬ ጠገነልኝ።", "What about the laptop now?", ["It works again", "It is lost", "It has to be bought new"], 0, "{ጠገነልኝ}: he repaired it for me.")
        ]), true),
        A("Pick the phrase that fits the moment.", items("What do you say?", "Choose the best phrase.", [
          mc("You need a stranger's help for a minute.", ["{ላስቸግርሽ?}", "{ለማንኛውም}", "{ተዪው።}"], 0, "{ላስቸግርሽ?}: may I trouble you?"),
          mc("You suddenly remember where your keys are.", ["{ችግር የለም።}", "{አሁን ትዝ አለኝ።}", "{ቢቻል}"], 1, "{ትዝ አለኝ}: it came back to me."),
          mc("You change the subject in a friendly way.", ["{በነገራችን ላይ}", "{ቢቻል}", "{ቀጥታ}"], 0, "{በነገራችን ላይ}: by the way."),
          mc("Somebody thanks you, and it was nothing.", ["{እንዳጋጣሚ}", "{ችግር የለም።}", "{ምን አጋጠመሽ?}"], 1, "{ችግር የለም}: no problem.")
        ])),
        A("Use the new words in one short story.", gap("Finish the paragraph", "Two words in the box are extra.", "ማርታ ባለፈው ዓመት አንድ ቢሮ ውስጥ ___። አለቃዋ ጥሩ ሰው ናቸው፤ ግን ቢሮው በጣም ሩቅ ነው። ጠዋት ጠዋት አውቶቡሱ ሁልጊዜ ___። ትላንት ደግሞ መንገዱ ___፤ ሁለት ሰዓት ዘገየች። ዛሬ «ሥራ ___ ይሻላል» አለች።", [
          ["ተቀጠረች", "1", "{ተቀጠረች}: she was hired.", "How do you begin in an office?"],
          ["ያመልጣታል", "2", "{ያመልጣታል}: she misses it.", "The bus is gone when she comes."],
          ["ተዘጋ", "3", "{ተዘጋ}: it was closed.", "Nobody could pass."],
          ["መልቀቅ", "4", "{ሥራ መልቀቅ}: to leave the job.", "She has had enough."] ],
          ["ፈረመ", "ይጠግናል"], null, "Last year Martha was hired in an office. Her boss is a good person, but the office is very far away. In the mornings she always misses the bus. And yesterday the road was closed; she was two hours late. Today she said, “It is better to leave the job.”"))
      ] },
      yourturn: { what: "Say the new words yourself, about your own work and travel.", steps: [
        A("Say four true things about your work.", frame("My work", "Choose an answer, or type your own.", "**ሆስፒታል ውስጥ** እሠራለሁ። **የሦስት ዓመት** ልምድ አለኝ። ወደ ሥራ የምሄደው **በአውቶቡስ** ነው። ብዙ ጊዜ የሚያጋጥመኝ ችግር **የሥራ ጫና** ነው።", "I work in a hospital. I have three years of experience. I go to work by bus. The problem I often meet is pressure of work.", [
          ["{1} እሠራለሁ።", "I work …", ["where", ["ሆስፒታል ውስጥ", "in a hospital"], ["ቢሮ ውስጥ", "in an office"], ["ቤት ውስጥ", "at home"]]],
          ["{1} ልምድ አለኝ።", "I have … of experience.", ["how much", ["የሦስት ዓመት", "three years"], ["የአንድ ዓመት", "one year"], ["የአሥር ዓመት", "ten years"]]],
          ["ወደ ሥራ የምሄደው {1} ነው።", "I go to work …", ["how", ["በአውቶቡስ", "by bus"], ["በመኪና", "by car"], ["በእግር", "on foot"]]],
          ["ብዙ ጊዜ የሚያጋጥመኝ ችግር {1} ነው።", "The problem I often meet is …", ["what", ["የሥራ ጫና", "pressure of work"], ["የመንገድ መዘጋት", "closed roads"], ["ገንዘብ", "money"]]]
        ]), true),
        A("Remember the new verbs without seeing them.", aloud("Say it in Amharic", "Say the whole sentence aloud, then look.", [
          ask("Say that you missed the bus.", "አውቶቡሱ አመለጠኝ።", "I missed the bus."),
          ask("Say that you have lost your receipt.", "ደረሰኜ ጠፋብኝ።", "I have lost my receipt."),
          ask("Ask a woman friend what happened to her.", "ምን አጋጠመሽ?", "What happened to you?"),
          ask("Say that you want three days' leave.", "የሦስት ቀን ፈቃድ እፈልጋለሁ።", "I want three days' leave.")
        ]))
      ] }
    },
    encounter: {
      what: "Goal: understand a talk at the office and a journey that goes wrong. The three new grammar points are in both. Here you only listen for them; the next section teaches them.",
      left: ["ጌታቸው", "ቤዛ", "አበበ"],
      glossary: gloss("አለቃዋ=her boss; ልትወጣ=about to go out (she); አመጣለሁ=I will bring; አይጨነቁ=don't worry, with respect; ያህል=in ምን ያህል: how much; ጠሯት=he called her, with respect; ደቂቃ=a minute; ላስቸግርሽ=may I trouble you (to a woman); የጠሩኝ=that you called me, with respect; ልወጣ=I am about to go out; ስል=when I (was about to); ስትል=when she (was about to); ሲል=when he (was about to); ሲሉ=when they (were about to); ልትሄድ=she was going to go; ታማለች=she has fallen ill; ልትሄጂ=that you go (to a woman); ትችያለሽ=you can (to a woman); ሰነዶቹ=the documents; ብትደውዪላት=if you phoned her; መኪናው=the car; ተበላሽቷል=it has broken down; አልተጠገነም=it hasn't been repaired; ብትሄጂ=if you went (to a woman); ቲኬቱን=the ticket; ቢሮው=the office; ይከፍላል=it pays; ደረሰኙን=the receipt; የሚያስፈልግ=that is needed; ገደቡ=the limit; ረቡዕ=Wednesday; ውሉን=the contract; እስከዚያ=until then; ማስፈረም=to have signed; አለብን=we have to; ገባኝ=I understand; ብነሣ=if I set out; መንገዱ=the road; ሊዘጋ=that it closes; ሊያጋጥም=that it happens; ደረሰች=she arrived; አውቶቡሱ=the bus; ሊሄድ=about to go; ተሳፈረች=she got on; ሊያመልጥሽ=about to escape you; ባዶ=empty; ቦታ=a place; ስልኬ=my phone; ጠፋብኝ=I lost it; ስፈልግ=while I was looking; አረፈድኩ=I was late; ዝዋይ=Ziway (a town on the way to Hawassa, now officially called Batu, ባቱ); ሊደርሱ=about to arrive; ጎማው=the tyre; አትፍሩ=don't be afraid (to several); የፈነዳው=what burst; ሁላችሁም=all of you; ብትወርዱ=if you got off (several); ለመጠገን=to repair; ይወስዳል=it takes; ሊወስድ=that it takes; ፀሐዩ=the sun; ዛፉ=the tree; ብንቀመጥ=if we sat; ቦርሳዬን=my bag; ልትጠብቂልኝ=that you watch it for me (to a woman); መደወል=to phone; ልጠይቅሽ=ask you (to a woman); የአውቶቡሱ=the bus's; ፈንድቶ=having burst; ቆመናል=we have stopped; ልዘገይ=that I am late; ስብሰባው=the meeting; አትቸኩዪ=don't hurry (to a woman); ባትጓዙ=if you didn't travel (several); ተቀየረ=it was changed; ሊነሡ=about to set out; የለበሱትን=the one who is wearing, with respect; አዛውንት=an elderly man; ያየ=anyone who has seen; ገብተው=having gone in, with respect; ልጠራቸው=that I call him, with respect; ብትጠሪያቸው=if you called him, with respect; ሊመሽ=about to get dark; የማያልቅ=that doesn't end; አገኘሁ=I found, I got; እችላለሁ=I can; ይችላል=it can, it may; ይሻላል=it is better; ልሂድ=shall I go; አንዲት=one, a (woman)"),
      lines: [
        // 0-12: at the office
        ["", "ዓርብ ከሰዓት በኋላ ነው። ሽፍን ከቢሮ ልትወጣ ስትል አለቃዋ ጠሯት።", "It is Friday afternoon. Just as Shifin was about to leave the office, her boss called her."],
        ["ጌታቸው", "ሽፍን፣ አንድ ደቂቃ ላስቸግርሽ?", "Shifin, may I trouble you for a minute?"],
        ["ሽፍን", "ችግር የለም። ልወጣ ስል ነው የጠሩኝ፤ ግን ጊዜ አለኝ።", "No problem. You called me just as I was leaving, but I have time."],
        ["ጌታቸው", "ሰኞ ሐዋሳ ውስጥ ስብሰባ አለ። ማርታ ልትሄድ ነበር፤ ግን ታማለች። አንቺ መሄድ ትችያለሽ?", "There is a meeting in Hawassa on Monday. Martha was going to go, but she has fallen ill. Could you go?"],
        ["ሽፍን", "አዎ፣ እችላለሁ። ሰነዶቹ ግን የት እንዳሉ አላውቅም።", "Yes, I can. But I don't know where the documents are."],
        ["ጌታቸው", "ማርታ ጋር ናቸው። ዛሬ ማታ ብትደውዪላት ይሻላል።", "They are with Martha. It would be better if you phoned her this evening."],
        ["ሽፍን", "እሺ። በአውቶቡስ ልሂድ ወይስ በመኪና?", "All right. Shall I go by bus or by car?"],
        ["ጌታቸው", "መኪናው ተበላሽቷል፤ ገና አልተጠገነም። በአውቶቡስ ብትሄጂ ይሻላል። ቲኬቱን ቢሮው ይከፍላል።", "The car has broken down; it hasn't been repaired yet. It would be better if you went by bus. The office pays for the ticket."],
        ["ሽፍን", "ደረሰኙን አመጣለሁ። ሌላ የሚያስፈልግ ነገር አለ?", "I'll bring the receipt. Is there anything else that is needed?"],
        ["ጌታቸው", "የጊዜ ገደቡ ረቡዕ ነው። ውሉን እስከዚያ ድረስ ማስፈረም አለብን።", "The deadline is Wednesday. We have to have the contract signed by then."],
        ["ሽፍን", "ገባኝ። እሑድ ጠዋት ብነሣ ይሻላል።", "I understand. It would be better if I set out on Sunday morning."],
        ["ጌታቸው", "ጥሩ ሐሳብ ነው። መንገዱ ሊዘጋ ይችላል፤ ሌላ ችግርም ሊያጋጥም ይችላል።", "Good idea. The road may be closed, and other trouble may come up, too."],
        ["ሽፍን", "አይጨነቁ። ልምድ አለኝ።", "Don't worry. I have experience."],
        // 13-29: on the road to Hawassa
        ["", "እሑድ ጠዋት ሽፍን መናኸሪያ ደረሰች። አውቶቡሱ ሊሄድ ሲል ተሳፈረች።", "On Sunday morning Shifin arrived at the bus station. She got on just as the bus was about to leave."],
        ["ቤዛ", "አውቶቡሱ ሊያመልጥሽ ነበር! ነይ፣ እዚህ ባዶ ቦታ አለ።", "You nearly missed the bus! Come, there is an empty place here."],
        ["ሽፍን", "አመሰግናለሁ። ከቤት ልወጣ ስል ስልኬ ጠፋብኝ፤ ስፈልግ አረፈድኩ።", "Thank you. Just as I was about to leave the house, I lost my phone; while I was looking for it, it got late."],
        ["", "ዝዋይ ሊደርሱ ሲሉ ጎማው ፈነዳ።", "Just as they were about to reach Ziway, the tyre burst."],
        ["አበበ", "አትፍሩ፣ ጎማ ነው የፈነዳው። ሁላችሁም ብትወርዱ ይሻላል።", "Don't be afraid, it's only a tyre that has burst. It would be better if you all got off."],
        ["ሽፍን", "ለመጠገን ምን ያህል ጊዜ ይወስዳል?", "How long does it take to repair?"],
        ["አበበ", "አንድ ሰዓት ሊወስድ ይችላል። ሌላ ጎማ አለን።", "It may take an hour. We have another tyre."],
        ["ቤዛ", "ፀሐዩ ከባድ ነው። ዛፉ ሥር ብንቀመጥ ይሻላል።", "The sun is strong. It would be better if we sat under the tree."],
        ["ሽፍን", "ቦርሳዬን ልትጠብቂልኝ ትችያለሽ? ስልክ መደወል አለብኝ።", "Could you watch my bag for me? I have to make a phone call."],
        ["ቤዛ", "ችግር የለም። እኔም ልጠይቅሽ ነበር፤ ውኃ አለሽ?", "No problem. I was going to ask you something, too: do you have water?"],
        ["ሽፍን", "አቶ ጌታቸው፣ ሽፍን ነኝ። የአውቶቡሱ ጎማ ፈንድቶ መንገድ ላይ ቆመናል። ትንሽ ልዘገይ እችላለሁ።", "Ato Getachew, this is Shifin. The bus's tyre has burst and we have stopped on the road. I may be a little late."],
        ["ጌታቸው", "አንቺ ደህና ነሽ? ስብሰባው ነገ ነው፤ አትቸኩዪ። ማታ ባትጓዙ ይሻላል።", "Are you all right? The meeting is tomorrow; don't hurry. It would be better if you didn't travel at night."],
        ["", "ከአንድ ሰዓት በኋላ ጎማው ተቀየረ። ሊነሡ ሲሉ ግን አንድ ተሳፋሪ ጠፋ።", "After an hour the tyre was changed. But just as they were about to set out, a passenger disappeared."],
        ["አበበ", "ሰማያዊ ኮት የለበሱትን አዛውንት ያየ አለ?", "Has anyone seen the old man in the blue coat?"],
        ["ቤዛ", "ቡና ቤት ገብተው ነበር። ልጠራቸው እችላለሁ።", "He had gone into the coffee house. I can call him."],
        ["አበበ", "ቶሎ ብትጠሪያቸው ይሻላል፤ ሊመሽ ነው።", "It would be better if you called him quickly; it is about to get dark."],
        ["ሽፍን", "ለማንኛውም ዛሬ የማያልቅ ታሪክ አገኘሁ!", "Anyway, today I've got myself a story that never ends!"]
      ],
      expressions: [
        ["Asking for a little time", "አንድ ደቂቃ ላስቸግርሽ?", "May I trouble you for a minute? (to a woman)"],
        ["Asking for help", "ቦርሳዬን ልትጠብቂልኝ ትችያለሽ?", "Could you watch my bag for me? (to a woman)"],
        ["Saying you may be late", "ትንሽ ልዘገይ እችላለሁ።", "I may be a little late."],
        ["Giving advice", "ማታ ባትጓዙ ይሻላል።", "It would be better if you didn't travel at night. (to several)"],
        ["Asking what it takes", "ምን ያህል ጊዜ ይወስዳል?", "How long does it take?"],
        ["Moving on", "ለማንኛውም …", "Anyway, …"]
      ],
      units: [
        { id: "listen", on: [1], title: "Listen first", what: "Follow one short story about a bad morning, without reading it.", steps: [
          A("Follow the order of events by ear.", items("Martha's morning", "Play it as often as you like. Try not to open the text until the last question.", [
            ml("ዛሬ ጠዋት ከቤት ልወጣ ስል ዝናብ ጀመረ። ታክሲ ልይዝ ስል ገንዘቤን ቤት እንደረሳሁ ትዝ አለኝ። ተመልሼ ወሰድኩ። ቢሮ ልገባ ስል ግን አለቃዬን በር ላይ አገኘኋቸው። «ዛሬ እሑድ ነው፤ ለምን መጣሽ?» አሉኝ።", "First time: what kind of story is it?", ["A funny one", "A sad one", "A news report"], 0, "Listen for the last sentence: it explains everything.", { who: "ማርታ" }),
            ml("ዛሬ ጠዋት ከቤት ልወጣ ስል ዝናብ ጀመረ። ታክሲ ልይዝ ስል ገንዘቤን ቤት እንደረሳሁ ትዝ አለኝ። ተመልሼ ወሰድኩ። ቢሮ ልገባ ስል ግን አለቃዬን በር ላይ አገኘኋቸው። «ዛሬ እሑድ ነው፤ ለምን መጣሽ?» አሉኝ።", "Second time: why did she go back home?", ["Because of the rain", "She had forgotten her money", "She had forgotten her keys"], 1, "{ገንዘቤን ቤት እንደረሳሁ ትዝ አለኝ}: I remembered that I had left my money at home.", { who: "ማርታ" }),
            ml("ዛሬ ጠዋት ከቤት ልወጣ ስል ዝናብ ጀመረ። ታክሲ ልይዝ ስል ገንዘቤን ቤት እንደረሳሁ ትዝ አለኝ። ተመልሼ ወሰድኩ። ቢሮ ልገባ ስል ግን አለቃዬን በር ላይ አገኘኋቸው። «ዛሬ እሑድ ነው፤ ለምን መጣሽ?» አሉኝ።", "Third time: what did the boss tell her?", ["That she was late", "That there was a meeting", "That it was Sunday"], 2, "This morning, just as I was about to leave the house, it began to rain. Just as I was about to take a taxi, I remembered that I had left my money at home. I went back and got it. But just as I was about to enter the office, I met my boss at the door. “Today is Sunday; why have you come?” he said.", { who: "ማርታ" })
          ]))
        ] },
        { id: "office", on: [1, 2, 3], title: "Friday afternoon at the office", what: "Understand what the boss asks for, and what still has to be arranged.", steps: [
          K.intro("An office in Addis Ababa, a quarter to six.", "Ato Getachew says {አንቺ} to Shifin. She answers with respect.", [["ጌታቸው", "her boss"], ["ሽፍን", "almost out of the door"]], "Listen for how he asks and how he advises. He never says “you must”."),
          A("Find out why Shifin has to travel.", scene("One minute, please", 0, 5, "Shifin has her coat on already.", "Why isn't Martha going?", mc("Why isn't Martha going to Hawassa?", ["She is ill", "She has left the job", "She has no experience"], 0, "{ማርታ ልትሄድ ነበር፤ ግን ታማለች።}"))),
          A("Find out how and when she will go.", scene("By bus or by car?", 6, 12, "Now the details.", "What is wrong with the car?", mc("What has to happen before Wednesday?", ["The car has to be repaired", "The contract has to be signed", "The ticket has to be paid"], 1, "{ውሉን እስከዚያ ድረስ ማስፈረም አለብን።}"))),
          over("The grammar in this conversation", [
            [1, "It starts with bad timing: Shifin had almost left.", ["ሽፍን ከቢሮ **ልትወጣ ስትል** አለቃዋ ጠሯት።", "Just as Shifin was about to leave the office, her boss called her."]],
            [2, "The boss says what may go wrong.", ["መንገዱ **ሊዘጋ ይችላል**።", "The road may be closed."]],
            [3, "He gives advice, not orders.", ["በአውቶቡስ **ብትሄጂ ይሻላል**።", "It would be better if you went by bus."]]
          ], ["respect", "inside", "let"])
        ] },
        { id: "road", on: [1, 2, 3], title: "The road to Hawassa", what: "Understand what goes wrong on the way, and how people help each other.", steps: [
          K.intro("The bus station, Sunday, half past six in the morning.", "Three things go wrong before evening.", [["ሽፍን", "nearly late"], ["ቤዛ", "in the next seat"], ["አበበ", "the driver"], ["ጌታቸው", "on the telephone"]], "Shifin and Beza are of the same age and say {አንቺ}. The driver speaks to all the passengers at once."),
          A("Find out why Shifin was late, and why the bus stops.", scene("The tyre", 13, 20, "On the bus at last.", "What did Shifin lose?", mc("How long may the repair take?", ["Ten minutes", "An hour", "The whole day"], 1, "{አንድ ሰዓት ሊወስድ ይችላል።}"))),
          A("Find out what the boss says, and who disappears.", scene("Under the tree", 21, 29, "Waiting beside the road.", "What does the boss advise?", mc("Where was the missing passenger?", ["In the coffee house", "Under the tree", "On another bus"], 0, "{ቡና ቤት ገብተው ነበር።}"))),
          A("Check that you understood the whole journey.", items("Did you follow it?", "Read or listen, then answer.", [
            tfl("ሽፍን አውቶቡሱ አመለጣት።", "Shifin missed the bus.", false, "{ሊያመልጥሽ ነበር}: she nearly missed it, but got on."),
            tf("ስብሰባው ሰኞ ነው።", "The meeting is on Monday.", true, "It is Sunday, and {ስብሰባው ነገ ነው}."),
            mc("What did Beza need?", ["Water", "A telephone", "Money"], 0, "{ውኃ አለሽ?}"),
            mc("Why should they hurry at the end?", ["The meeting is starting", "It is about to get dark", "It is about to rain"], 1, "{ሊመሽ ነው}: it is about to get dark.")
          ]), true),
          over("The grammar in this conversation", [
            [1, "Every piece of trouble comes just as something was about to happen.", ["አውቶቡሱ **ሊሄድ ሲል** ተሳፈረች።", "She got on just as the bus was about to leave."], ["ዝዋይ **ሊደርሱ ሲሉ** ጎማው ፈነዳ።", "Just as they were about to reach Ziway, the tyre burst."]],
            [2, "Shifin asks Beza for help, and warns her boss.", ["ቦርሳዬን **ልትጠብቂልኝ ትችያለሽ**?", "Could you watch my bag for me?"], ["ትንሽ **ልዘገይ እችላለሁ**።", "I may be a little late."]],
            [3, "Everybody has advice, for and against.", ["ዛፉ ሥር **ብንቀመጥ ይሻላል**።", "It would be better if we sat under the tree."], ["ማታ **ባትጓዙ ይሻላል**።", "It would be better if you didn't travel at night."]]
          ], ["having", "must"])
        ] },
        { id: "phrases", on: [1, 2, 3], title: "Lines to keep", what: "Six lines from the story to use yourself.", steps: [K.expr()] }
      ]
    },
    grammar: [
      { title: "Just as I was about to …", es: "ልወጣ ስል …", what: "Good stories start with bad timing: “I was just leaving when …”. You know {ልሂድ}, let me go, and {ስሄድ}, when I go. Here a verb with {ል-} and the little word {ስል} work together.",
        rule: { short: "Say that something happened at the moment you were about to do something else.",
          when: "To tell what went wrong, and to say what you nearly did.",
          how: ["**About to:** {ል-} in front of the verb, then {ስል}. {ልወጣ ስል}: just as I was about to go out.", "**Both words change with the person:** {ልትወጪ ስትዪ} you, {ሊወጣ ሲል} he, {ልትወጣ ስትል} she, {ልንወጣ ስንል} we, {ሊወጡ ሲሉ} they, or you with respect.", "**Nearly, or was going to:** the same {ል-} verb with {ነበር}. {ልረሳው ነበር።} I nearly forgot it.", "**About to happen now:** the same {ል-} verb with {ነው}. {ሊመሽ ነው።} It is about to get dark."],
          ex: [["ከቤት **ልወጣ ስል** ስልክ ተደወለ።", "Just as I was about to leave the house, the phone rang."], ["አውቶቡሱ **ሊሄድ ሲል** ደረስኩ።", "I arrived just as the bus was about to leave."], ["ቁልፌን **ልረሳው ነበር**።", "I nearly forgot my key."]] },
        explain: { what: "Know the two-word form, and what else the first word can do.", steps: [
          A("Notice the form in lines you have already heard.", tap("Find it in the story", "Tap the line that fits.", [0, 3, 13, 16, 28], [
            ["Shifin was about to leave the office.", 0, "{ልትወጣ ስትል}: just as she was about to go out."],
            ["The bus was about to leave.", 13, "{ሊሄድ ሲል}: just as it was about to go."],
            ["Martha was going to go, but she didn't.", 3, "{ልትሄድ ነበር}: she was going to go."],
            ["It is about to get dark.", 28, "{ሊመሽ ነው}: it is about to."]])),
          A("See how the two words are put together.", anim("Two words that move together", [
            ["v:ወጣ", "**He went out.**", "ወጣ"], ["p:ሊ* v:ወጣ", "**That he go out.** {ሊ-} comes in front.", "ሊወጣ"], ["p:ሊ v:ወጣ s:ሲል*", "**Just as he was about to go out …**", "ሊወጣ ሲል"], ["p:ሊ v:ወጣ s:ሲል m:ዝናብ_ጀመረ*", "**… it began to rain.** The surprise comes last.", "ሊወጣ ሲል ዝናብ ጀመረ"],
            ["p:ል* v:ወጣ s:ስል*", "For me, both words change: **just as I was about to go out**.", "ልወጣ ስል"], ["p:ልን* v:ወጣ s:ስንል*", "For us: **just as we were about to go out**.", "ልንወጣ ስንል"]])),
          A("See both words for every person.", table("Who was about to?", "The same letters come back in both words.", ["", "about to go out", "when (saying)"], [
            ["I", "{ልወጣ}", "{ስል}"], ["you (f.)", "{ልትወጪ}", "{ስትዪ}"], ["you (m.)", "{ልትወጣ}", "{ስትል}"], ["he, it", "{ሊወጣ}", "{ሲል}"], ["she", "{ልትወጣ}", "{ስትል}"], ["we", "{ልንወጣ}", "{ስንል}"], ["they; you with respect", "{ሊወጡ}", "{ሲሉ}"]
          ], { warn: "{ስል} also means “when I say”. After a verb with {ል-} it means “when I was about to”." })),
          A("Learn three things the first word can do.", still("Nearly, going to, about to", "The verb stays the same. The word after it decides.", [["I nearly fell.", "**ልወድቅ ነበር**።"], ["I was going to phone you.", "**ልደውልልሽ ነበር**።"], ["It is about to rain.", "**ሊዘንብ ነው**።"], ["The film is about to begin.", "ፊልሙ **ሊጀምር ነው**።"]])),
          A("Hear what was about to happen, and what really happened.", items("Listen: what was about to happen?", "Listen, then choose.", [
            ml("ልተኛ ስል ልጁ አለቀሰ።", "What was the person about to do?", ["Go to sleep", "Cry", "Feed the child"], 0, "{ልተኛ ስል}: just as I was about to sleep."),
            ml("አውሮፕላኑ ሊነሣ ሲል በሩ ተከፈተ።", "When did the door open?", ["After the flight", "Just before take-off", "During the flight"], 1, "{ሊነሣ ሲል}: just as it was about to take off."),
            ml("ላገባው ነበር፤ ግን ሐሳቤን ቀየርኩ።", "Did she marry him?", ["Yes", "No"], 1, "{ላገባው ነበር}: I was going to marry him.")
          ]))
        ] },
        practice: { what: "Tell what was about to happen, for any person.", steps: [
          A("Match the second word to the person.", items("Which second word?", "Choose the one that fits.", [
            mc("Just as she was about to pay, …", ["{ሲል}", "{ስትል}", "{ስል}"], 1, "She: {ልትከፍል ስትል}.", { line: "ልትከፍል ___ ገንዘቧ እንደጠፋ አየች።" }),
            mc("Just as we were about to eat, …", ["{ስንል}", "{ሲሉ}", "{ስትል}"], 0, "We: {ልንበላ ስንል}.", { line: "ልንበላ ___ እንግዳ መጣ።" }),
            mc("Just as the meeting was about to begin, …", ["{ስል}", "{ሲል}", "{ስንል}"], 1, "It: {ሊጀምር ሲል}.", { line: "ስብሰባው ሊጀምር ___ መብራት ጠፋ።" })
          ])),
          A("Build the two-word form yourself.", items("Type both words", "Finish the sentence with two words.", [
            ty("Just as I was about to leave, Martha came. (ወጣ)", "___ ማርታ መጣች።", "ልወጣ ስል", ["ልወጣ ስል ማርታ መጣች።"], ["Both words are about me.", "{ል…} and {ስ…}"], "{ልወጣ ስል}."),
            ty("Just as he was about to sign, he saw a mistake. (ፈረመ)", "___ ስሕተት አየ።", "ሊፈርም ሲል", ["ሊፈርም ሲል ስሕተት አየ።"], ["For “he”, both words have the sound i.", "{ሊፈር… ሲ…}"], "{ሊፈርም ሲል}."),
            ty("Just as we were about to get on, the driver closed the door. (ተሳፈረ)", "___ ሾፌሩ በሩን ዘጋ።", "ልንሳፈር ስንል", ["ልንሳፈር ስንል ሾፌሩ በሩን ዘጋ።"], ["For “we”, both words have {ን}.", "{ልንሳፈ… ስን…}"], "{ልንሳፈር ስንል}. The {ተ-} of {ተሳፈረ} disappears after {ልን-}.")
          ]), true),
          A("Join two events into one sentence.", change("Make one sentence", "The first thing nearly happened. The second one did.", "ሰብለ ልትተኛ ነበር። ስልክ ተደወለ።", "Use {ስትል} in place of {ነበር}.", "ሰብለ ልትተኛ ስትል ስልክ ተደወለ።", [], "{ልትተኛ ስትል}: just as she was about to sleep.")),
          A("Keep track of who was about to do what.", gap("One bad day", "Two words in the box are extra.", "ዛሬ መጥፎ ቀን ነው። ጠዋት ቁርስ ___ ውኃ ጠፋ። ልጄ ትምህርት ቤት ___ አውቶቡሱ አመለጣት። ከሰዓት በኋላ ባለቤቴና እኔ ገበያ ___ ዝናብ ጀመረ። አሁን ግን ልተኛ ነው፤ ነገ ሌላ ቀን ነው።", [
            ["ልሠራ ስል", "1", "{ልሠራ ስል}: just as I was about to make it.", "Who makes breakfast? I do."], ["ልትሄድ ስትል", "2", "{ልትሄድ ስትል}: just as she was about to go.", "It is about a daughter: {አመለጣት}."], ["ልንሄድ ስንል", "3", "{ልንሄድ ስንል}: just as we were about to go.", "My husband and I: that is “we”."]],
            ["ሊሄዱ ሲሉ", "ልትሠሪ ስትዪ"], "One is about “them”, the other about “you”.", "Today is a bad day. In the morning, just as I was about to make breakfast, the water went. Just as my daughter was about to go to school, she missed the bus. In the afternoon, just as my husband and I were about to go to the market, it began to rain. But now I am about to sleep; tomorrow is another day."))
        ] },
        use: { what: "Begin a story of your own with bad timing.", steps: [
          A("Tell what went wrong, aloud.", aloud("Just as I was about to …", "Say the whole sentence aloud, then compare.", [
            ask("You were about to leave the house. It began to rain.", "ከቤት ልወጣ ስል ዝናብ ጀመረ።", "Just as I was about to leave the house, it began to rain."),
            ask("You were about to phone Martha. She came in.", "ለማርታ ልደውል ስል እሷ መጣች።", "Just as I was about to phone Martha, she came."),
            ask("Say that you nearly forgot the meeting.", "ስብሰባውን ልረሳው ነበር።", "I nearly forgot the meeting."),
            sp("ሄለን", "ለምን አልደወልሽልኝም?", "Why didn't you phone me?", "ልደውልልሽ ስል ባትሪዬ አለቀ።", "Just as I was about to phone you, my battery ran out.")
          ]), true)
        ] } },

      { title: "Could you …? and may", es: "ልት… ትችያለሽ?", what: "You can say {መሄድ እችላለሁ}, I can go. With {ል-} in front of the verb instead, {ቻለ} does two new jobs: a polite request, and “it may happen”.",
        rule: { short: "Ask for help politely, and say what may happen.",
          when: "“Could you …?” for favours. “It may …” when you aren't sure.",
          watch: "To ask if somebody can go or come, use the plain “to” form: {መሄድ ትችያለሽ?} Could you go? {ልትሄጂ ትችያለሽ} sounds more like “you might go”.",
          how: ["**A request to a woman:** {ልት…ኢ ትችያለሽ?} {ልትረጂኝ ትችያለሽ?} Could you help me?", "**To a man:** {ልትረዳኝ ትችላለህ?} **With respect:** {ሊረዱኝ ይችላሉ?}", "**May:** {ሊዘንብ ይችላል}, it may rain. {ልዘገይ እችላለሁ}, I may be late.", "**May not:** {ላይ-} for he or it: {ላይመጣ ይችላል}, he may not come."],
          ex: [["ቦርሳዬን **ልትጠብቂልኝ ትችያለሽ**?", "Could you watch my bag for me?"], ["እዚህ **ሊፈርሙልኝ ይችላሉ**?", "Could you sign here for me? (with respect)"], ["መንገዱ **ሊዘጋ ይችላል**።", "The road may be closed."]] },
        explain: { what: "Know how the same form asks a favour and says “may”.", steps: [
          A("Tell a request from a “may”.", tap("Find it in the story", "Tap the line that fits.", [3, 11, 19, 21, 23], [
            ["Something may be closed.", 11, "{ሊዘጋ ይችላል}: it may be closed."],
            ["Something may take an hour.", 19, "{ሊወስድ ይችላል}: it may take."],
            ["Shifin asks a favour.", 21, "{ልትጠብቂልኝ ትችያለሽ?} Could you watch it for me?"],
            ["Shifin may be late.", 23, "{ልዘገይ እችላለሁ}: I may be late."]])),
          A("See a request being built, and what changes for each person.", anim("From an order to a request", [
            ["v:ጠብቂ", "An order: **wait!**", "ጠብቂ"], ["p:ልት* v:ጠብቂ", "**That you wait.** {ልት-} comes in front.", "ልትጠብቂ"], ["p:ልት v:ጠብቂ o:ኝ*", "**That you wait for me.**", "ልትጠብቂኝ"], ["p:ልት v:ጠብቂ o:ኝ c:ትችያለሽ?*", "Now it is polite: **could you wait for me?**", "ልትጠብቂኝ ትችያለሽ?"],
            ["p:ሊ* v:ጠብቁ* o:ኝ c:ይችላሉ?*", "With respect: **could you wait for me?**", "ሊጠብቁኝ ይችላሉ?"]])),
          A("See the request, the “may” and the “may not” in one place.", table("One form, three jobs", "The verb with {ል-} and {ቻለ} are always about the same person.", ["", "", "in English"], [
            ["to a woman", "{ልትደውዪልኝ ትችያለሽ?}", "Could you phone me?"], ["to a man", "{ልትደውልልኝ ትችላለህ?}", "Could you phone me?"], ["with respect", "{ሊደውሉልኝ ይችላሉ?}", "Could you phone me?"], ["he, it", "{ሊመጣ ይችላል።}", "He may come."], ["she", "{ልትመጣ ትችላለች።}", "She may come."], ["he, it: not", "{ላይመጣ ይችላል።}", "He may not come."], ["I: not", "{ላልመጣ እችላለሁ።}", "I may not come."]
          ], { warn: "“May I …?” when you ask permission is only {ል-}: {ልግባ?} May I come in?" })),
          A("Hear whether somebody asks a favour or says “may”.", items("Listen: a favour, or maybe?", "Listen, then choose.", [
            ml("ነገ ላልመጣ እችላለሁ።", "What does the speaker mean?", ["I can't stand it", "I may not come tomorrow", "Could you come tomorrow?"], 1, "{ላልመጣ እችላለሁ}: I may not come."),
            ml("ይህን ሰነድ ልታነቢልኝ ትችያለሽ?", "What does the speaker want?", ["Somebody to read a document", "Somebody to sign a document", "Permission to read"], 0, "{ልታነቢልኝ ትችያለሽ?} Could you read it for me?"),
            ml("ትንሽ ሊያምዎት ይችላል።", "What is this?", ["A question", "A warning", "A thank-you"], 1, "{ሊያምዎት ይችላል}: it may hurt you a little. With respect.")
          ]))
        ] },
        practice: { what: "Ask three kinds of people, and say what may happen.", steps: [
          A("Choose the form that fits the person you ask.", items("Whom are you asking?", "Choose the right request.", [
            mc("Ask an older man to wait for you.", ["{ልትጠብቀኝ ትችላለህ?}", "{ሊጠብቁኝ ይችላሉ?}", "{ልትጠብቂኝ ትችያለሽ?}"], 1, "With respect: {ሊ…ኡ ይችላሉ?}"),
            mc("Ask Martha to help you.", ["{ልትረጂኝ ትችያለሽ?}", "{ልትረዳኝ ትችላለህ?}", "{ሊረዱኝ ይችላሉ?}"], 0, "To a woman friend: {ልትረጂኝ ትችያለሽ?}"),
            mc("Ask your brother to call a taxi for you.", ["{ታክሲ ሊጠሩልኝ ይችላሉ?}", "{ታክሲ ልትጠሪልኝ ትችያለሽ?}", "{ታክሲ ልትጠራልኝ ትችላለህ?}"], 2, "To a man: {ልትጠራልኝ ትችላለህ?}")
          ])),
          A("Turn an order into a request.", items("Make it polite", "Type the polite request.", [
            ty("Help me. (to a woman)", "እርጂኝ።", "ልትረጂኝ ትችያለሽ?", [], ["Begin with {ልት-}.", "{ልትረጂኝ …}"], "{ልትረጂኝ ትችያለሽ?} Could you help me?"),
            ty("Phone me. (to a woman)", "ደውዪልኝ።", "ልትደውዪልኝ ትችያለሽ?", [], ["{ልት-} in front, {ትችያለሽ} at the end.", "{ልትደውዪልኝ …}"], "{ልትደውዪልኝ ትችያለሽ?}"),
            ty("Wait for me. (with respect)", "ይጠብቁኝ።", "ሊጠብቁኝ ይችላሉ?", [], ["With respect it begins with {ሊ-}.", "{ሊጠብቁኝ …}"], "{ሊጠብቁኝ ይችላሉ?}")
          ]), true),
          A("Say that something may happen.", fill("It may happen", "Fill in the verb with {ሊ-}, {ልት-} or {ል-}.", "ይዘንባል → ___ ይችላል። · ትዘገያለች → ___ ትችላለች። · እመጣለሁ → ___ እችላለሁ።", ["ሊዘንብ", "ልትዘገይ", "ልመጣ"], "The long ending falls away, as it does after {እንደሚ-}: {ይዘንባል} → {ሊዘንብ}.")),
          A("Choose between a request, “may” and “may not”.", gap("A message to a colleague", "Two words in the box are extra.", "ማርታ፣ ደህና ነሽ? ነገ ሐኪም ቤት ስለምሄድ ሥራ ___ እችላለሁ። ሰነዶቹን ለአቶ ጌታቸው ___ ትችያለሽ? እሳቸው ከሰዓት በኋላ ___ ይችላሉ፤ ጠዋት ብትሰጪያቸው ይሻላል። አመሰግናለሁ።", [
            ["ላልመጣ", "1", "{ላልመጣ እችላለሁ}: I may not come.", "She is going to the doctor instead."], ["ልትሰጪልኝ", "2", "{ልትሰጪልኝ ትችያለሽ?} Could you give them for me?", "This is a favour."], ["ሊወጡ", "3", "{ሊወጡ ይችላሉ}: he may go out, with respect.", "{እሳቸው}: about the boss, with respect."]],
            ["ልሰጥ", "ሊወጣ"], "{ልሰጥ} is about me; {ሊወጣ} is without respect.", "Martha, how are you? Because I am going to the doctor tomorrow, I may not come to work. Could you give the documents to Ato Getachew for me? He may go out in the afternoon; it would be better if you gave them to him in the morning. Thank you."))
        ] },
        use: { what: "Get help from people you know and people you don't.", steps: [
          A("Ask favours aloud, each time to the right person.", aloud("Ask a favour", "Ask aloud, then compare.", [
            ask("Ask Helen to open the window for you.", "መስኮቱን ልትከፍቺልኝ ትችያለሽ?", "Could you open the window for me?"),
            ask("Ask Ato Bekele to tell you the way to the bus station.", "የመናኸሪያውን መንገድ ሊነግሩኝ ይችላሉ?", "Could you tell me the way to the bus station?"),
            ask("Ask Dawit, politely but as a friend, to repeat it.", "ልትደግምልኝ ትችላለህ?", "Could you repeat it for me?"),
            ask("Warn your boss that you may be late tomorrow.", "ነገ ላረፍድ እችላለሁ።", "I may be late tomorrow.")
          ]), true)
        ] } },

      { title: "It would be better if …", es: "ብት… ይሻላል", what: "The first course gave you {ብትመጪ}, if you came, and {ይሻላል}, it is better. Together they are the friendliest advice in Amharic. What is new is the “not”: {ባት-}.",
        rule: { short: "Give advice, for or against, without giving an order.",
          when: "To friends, colleagues and older people. It is softer than {አለብሽ}, you have to.",
          how: ["**Do it:** the “if” form and {ይሻላል}. {ብትሄጂ ይሻላል}: it would be better if you went.", "**Don't do it:** {ባት-} in place of {ብት-}. {ባትሄጂ ይሻላል}: it would be better if you didn't go.", "**With respect:** {ቢሄዱ ይሻላል}, {ባይሄዱ ይሻላል}.", "**About us:** {ብንሄድ}, {ባንሄድ}. **About me:** {ብሄድ}, {ባልሄድ}."],
          ex: [["ዛሬ ማታ **ብትደውዪላት ይሻላል**።", "It would be better if you phoned her this evening."], ["ማታ **ባትጓዙ ይሻላል**።", "It would be better if you didn't travel at night."], ["ትንሽ **ቢያርፉ ይሻላል**።", "It would be better if you rested a little. (with respect)"]] },
        explain: { what: "Know the advice for and the advice against.", steps: [
          A("Notice who gives advice, and to whom.", tap("Find it in the story", "Tap the line that fits.", [5, 10, 17, 20, 24], [
            ["Advice to phone somebody.", 5, "{ብትደውዪላት ይሻላል}: if you phoned her."],
            ["Shifin decides something for herself.", 10, "{ብነሣ ይሻላል}: it would be better if I set out."],
            ["Advice about sitting in the shade.", 20, "{ብንቀመጥ ይሻላል}: if we sat."],
            ["Advice against something.", 24, "{ባትጓዙ ይሻላል}: if you didn't travel."]])),
          A("See how the “not” gets in.", anim("For, and against", [
            ["p:ብት v:ሄጂ", "**If you went.** You know this one.", "ብትሄጂ"], ["p:ብት v:ሄጂ s:ይሻላል*", "**It would be better if you went.**", "ብትሄጂ ይሻላል"], ["p:ባት* v:ሄጂ s:ይሻላል", "One vowel changes everything: **it would be better if you didn't go.**", "ባትሄጂ ይሻላል"],
            ["p:ቢ* v:ሄዱ* s:ይሻላል", "With respect, for: **it would be better if you went.**", "ቢሄዱ ይሻላል"], ["p:ባይ* v:ሄዱ s:ይሻላል", "With respect, against: **it would be better if you didn't go.**", "ባይሄዱ ይሻላል"]])),
          A("See both sides for every person.", table("If, and if not", "Compare the first letters: {ብ} for “if”, {ባ} for “if not”.", ["", "if … went", "if … didn't go"], [
            ["I", "{ብሄድ}", "{ባልሄድ}"], ["you (f.)", "{ብትሄጂ}", "{ባትሄጂ}"], ["you (m.)", "{ብትሄድ}", "{ባትሄድ}"], ["you, with respect", "{ቢሄዱ}", "{ባይሄዱ}"], ["he", "{ቢሄድ}", "{ባይሄድ}"], ["she", "{ብትሄድ}", "{ባትሄድ}"], ["we", "{ብንሄድ}", "{ባንሄድ}"]
          ])),
          A("Hear whether the advice is for or against.", items("Listen: do it, or don't?", "Listen for the first letters of the verb.", [
            ml("ዛሬ ባትሠሪ ይሻላል።", "What is the advice?", ["Work today", "Don't work today"], 1, "{ባትሠሪ}: if you didn't work."),
            ml("ለእናትሽ ብትነግሪያቸው ይሻላል።", "What is the advice?", ["Tell your mother", "Don't tell your mother"], 0, "{ብትነግሪያቸው}: if you told her."),
            ml("ይህን ውል ባይፈርሙ ይሻላል።", "What is the advice?", ["Sign this contract", "Don't sign this contract"], 1, "{ባይፈርሙ}: if you didn't sign, with respect.")
          ]))
        ] },
        practice: { what: "Give advice for and against, to a friend and to an older person.", steps: [
          A("Decide what good advice would be.", items("What would you advise?", "Choose the advice that helps.", [
            mc("Beza has a fever and wants to go to work.", ["{ዛሬ ብትሠሪ ይሻላል።}", "{ዛሬ ብታርፊ ይሻላል።}", "{ዛሬ ባታርፊ ይሻላል።}"], 1, "{ብታርፊ ይሻላል}: it would be better if you rested."),
            mc("Ato Bekele wants to carry a heavy suitcase.", ["{ባይሸከሙ ይሻላል።}", "{ቢሸከሙ ይሻላል።}", "{ባትሸከሚ ይሻላል።}"], 0, "{ባይሸከሙ}: if you didn't carry it, with respect. {ተሸከመ} is to carry."),
            mc("It is late, and you are both tired.", ["{ባንሄድ ይሻላል።}", "{ባይሄዱ ይሻላል።}", "{ብሄድ ይሻላል።}"], 0, "{ባንሄድ}: if we didn't go.")
          ])),
          A("Turn an order into advice.", items("Softer than an order", "Type it as advice.", [
            ty("Phone him. (to a woman)", "ደውዪለት።", "ብትደውዪለት ይሻላል።", [], ["Begin with {ብት-}.", "{ብትደውዪለት …}"], "{ብትደውዪለት ይሻላል}."),
            ty("Don't sign. (to a woman)", "አትፈርሚ።", "ባትፈርሚ ይሻላል።", [], ["Against, so {ባት-}.", "{ባትፈርሚ …}"], "{ባትፈርሚ ይሻላል}."),
            ty("Wait here. (with respect)", "እዚህ ይጠብቁ።", "እዚህ ቢጠብቁ ይሻላል።", [], ["With respect the “if” is {ቢ-}.", "{ቢጠብቁ …}"], "{እዚህ ቢጠብቁ ይሻላል}."),
            ty("Don't worry. (with respect)", "አይጨነቁ።", "ባይጨነቁ ይሻላል።", [], ["Against, and with respect: {ባይ-}.", "{ባይጨነቁ …}"], "{ባይጨነቁ ይሻላል}.")
          ]), true),
          A("Turn advice around.", change("The other way round", "You have changed your mind. Say the opposite.", "በመኪና ብንሄድ ይሻላል።", "Only one part of the verb changes.", "በመኪና ባንሄድ ይሻላል።", [], "{ብንሄድ} → {ባንሄድ}."))
        ] },
        use: { what: "Advise people who tell you their troubles.", steps: [
          A("Listen to a problem and answer with advice.", aloud("What should I do?", "Listen, then give advice aloud. There is more than one good answer.", [
            sp("ማርታ", "ሥራዬን አልወደውም፤ ልለቅ ነው።", "I don't like my job; I'm about to leave it.", "መጀመሪያ ሌላ ሥራ ብትፈልጊ ይሻላል።", "It would be better if you looked for another job first."),
            sp("ዳዊት", "ቦርሳዬ ተሰረቀ። ምን ላድርግ?", "My bag has been stolen. What shall I do?", "ለፖሊስ ብትነግር ይሻላል።", "It would be better if you told the police."),
            sp("እማማ ወርቅነሽ", "ልጄ፣ ዛሬ ገበያ ልሄድ ነው።", "My child, I'm about to go to the market today.", "ሊዘንብ ነው፣ እማማ፤ ዛሬ ባይሄዱ ይሻላል።", "It is about to rain, Emama; it would be better if you didn't go today.")
          ]), true)
        ] } },

      { title: "All three together", es: "አንድ ላይ", mixed: true, what: "Nothing new. In a real conversation nobody tells you which point you need, so here you choose. If one gives you trouble, go back to that point.",
        practice: { what: "Choose the right point yourself.", steps: [
          A("Notice a wrong form. Each answer tells you which point it belongs to.", items("Which sentence has a mistake?", "Two are fine. Tap the one that is wrong.", [
            mc("What was about to happen.", ["{ልወጣ ስል ዝናብ ጀመረ።}", "{ልትወጣ ስል ዝናብ ጀመረ።}", "{ሊወጣ ሲል ዝናብ ጀመረ።}"], 1, "Grammar 1. The two words are about different people: {ልትወጣ ስትል}."),
            mc("Asking Ato Getachew.", ["{ሊረዱኝ ይችላሉ?}", "{ልትረጂኝ ትችያለሽ?}", "{ሊነግሩኝ ይችላሉ?}"], 1, "Grammar 2. That one is for a woman friend."),
            mc("Advice to a friend who is ill.", ["{ብታርፊ ይሻላል።}", "{ባትሠሪ ይሻላል።}", "{ባታርፊ ይሻላል።}"], 2, "Grammar 3. It says she had better not rest.")
          ])),
          A("Choose the right point for each gap in a conversation.", gap("At the bus station", "Two words in the box are extra.", "ሽፍን፦ ይቅርታ፣ ___ ይችላሉ? የሐዋሳ አውቶቡስ የት ነው?\nአበበ፦ አሁን ሄደ። ልትገቢ ___ ነው ያመለጠሽ።\nሽፍን፦ ሌላ አለ?\nአበበ፦ አለ፤ ግን ማታ ___ ይችላል። ዛሬ ባትሄጂና ነገ ጠዋት ___ ይሻላል።", [
            ["ሊረዱኝ", "1", "{ሊረዱኝ ይችላሉ?} Could you help me? With respect.", "She needs help from a stranger."], ["ስትዪ", "2", "{ልትገቢ ስትዪ}: just as you were about to come in.", "The second half of “about to”."], ["ሊደርስ", "3", "{ሊደርስ ይችላል}: it may arrive.", "It isn't sure."], ["ብትነሺ", "4", "{ብትነሺ ይሻላል}: it would be better if you set out.", "This is advice."]],
            ["ልትረጂኝ", "ባትነሺ"], "One is for a friend, the other says the opposite.", "Shifin: Excuse me, could you help me? Where is the bus to Hawassa? Abebe: It has just left. You missed it just as you were about to come in. Shifin: Is there another? Abebe: There is, but it may arrive at night. It would be better if you didn't go today and set out tomorrow morning."), true),
          A("Understand sentences that use two points at once.", items("Listen, and understand all of it", "Longer sentences. Listen twice before you choose.", [
            ml("ልደውልልሽ ስል ባትሪዬ አለቀ፤ ስለዚህ ስብሰባው ሊዘገይ እንደሚችል አልነገርኩሽም።", "What couldn't the speaker tell her?", ["That the meeting may be late", "That the battery was old", "That the meeting is over"], 0, "{ሊዘገይ እንደሚችል}: that it may be delayed."),
            ml("ሊዘንብ ነው፤ መንገዱም ሊዘጋ ይችላል። ነገ ብንነሣ ይሻላል።", "What does the speaker want?", ["To leave right now", "To leave tomorrow", "To take another road"], 1, "{ነገ ብንነሣ ይሻላል።}"),
            ml("ውሉን ልፈርም ስል ማርታ «ባትፈርሚ ይሻላል» አለችኝ።", "What happened?", ["Martha signed the contract", "Martha advised her not to sign", "Martha lost the contract"], 1, "{ባትፈርሚ ይሻላል}: it would be better if you didn't sign.")
          ]))
        ] } }
    ],
    talk: {
      what: "Goal: use the words and the three grammar points together, in real conversations. No new grammar here.",
      units: [
        { id: "interview", on: [2], title: "What happened to you?", what: "Interview a passenger whose bag has disappeared, and note what they say.", steps: [
          A("Find out five things about a lost bag, politely.", interview("The lost bag", { setting: "The bus station at Hawassa. A young woman is looking under the seats.", patient: "ቤዛ", chartTitle: "Lost property", intro: "She is about your age: use {አንቺ}. Every time you play this, she gives different answers.",
            goals: [
              ["what happened to her.", ["ምን አጋጠመሽ?", "ምን እንዳጋጠመሽ ልጠይቅሽ?"], "What happened", ["her bag was stolen", "she left her bag on the bus", "somebody took her bag by mistake"], [["ቦርሳዬ ተሰረቀ!", "My bag has been stolen!", 0], ["ቦርሳዬን አውቶቡስ ውስጥ ረሳሁት።", "I left my bag on the bus.", 1], ["አንድ ሰው በስሕተት ቦርሳዬን ወሰደ።", "Somebody took my bag by mistake.", 2]]],
              ["when she noticed it.", ["መቼ አወቅሽ?"], "When", ["just as she was about to get off", "just as she was about to pay", "after half an hour"], [["ልወርድ ስል ነው ያወቅኩት።", "I noticed it just as I was about to get off.", 0], ["ታክሲ ልከፍል ስል ነው።", "It was just as I was about to pay the taxi.", 1], ["ከግማሽ ሰዓት በኋላ ነው።", "It was after half an hour.", 2]], "{ልወርድ ስል}: Grammar 1."],
              ["what colour the bag is.", ["ቦርሳሽ ምን ዓይነት ቀለም ነው?"], "Colour", ["black", "red", "brown"], [["ጥቁር ነው።", "It is black.", 0], ["ቀይ ነው፤ ትንሽ ነው።", "It is red, and small.", 1], ["ቡኒ ነው።", "It is brown.", 2]]],
              ["what was in it.", ["ውስጡ ምን ነበር?"], "In it", ["money and a telephone", "documents", "only clothes"], [["ገንዘብና ስልክ።", "Money and a telephone.", 0], ["የሥራ ሰነዶች ነበሩ።", "There were documents from work.", 1], ["ልብስ ብቻ ነው።", "Only clothes.", 2]]],
              ["how you could help her.", ["ምን ልርዳሽ?", "እንዴት ልረዳሽ እችላለሁ?"], "Needs", ["to phone home", "to go to the police", "to wait for the driver"], [["ቤት መደወል እፈልጋለሁ። ስልክሽን ልትሰጪኝ ትችያለሽ?", "I want to phone home. Could you give me your telephone?", 0], ["ፖሊስ ጋ ልትወስጂኝ ትችያለሽ?", "Could you take me to the police?", 1], ["ሾፌሩን ብጠብቀው ይሻላል።", "It would be better if I waited for the driver.", 2]]]
            ] }), true)
        ] },
        { id: "answers", on: [2, 3], title: "They ask you", what: "Answer the questions people will ask about your work and your plans.", steps: [
          A("Answer without stopping to plan.", aloud("Questions about you", "Answer aloud with something true.", [
            sp("አቶ በቀለ", "ሥራሽ ምንድን ነው?", "What is your work?", "ሆስፒታል ውስጥ ነው የምሠራው። ሥራዬን እወደዋለሁ።", "I work in a hospital. I love my work."),
            sp("ማርታ", "ዛሬ ለምን አረፈድሽ?", "Why were you late today?", "ከቤት ልወጣ ስል ስልክ ተደወለልኝ።", "Just as I was about to leave the house, I got a phone call."),
            sp("ጌታቸው", "ነገ መምጣት ትችያለሽ?", "Could you come tomorrow?", "ጠዋት ላልመጣ እችላለሁ፤ ከሰዓት በኋላ ብመጣ ይሻላል።", "I may not come in the morning; it would be better if I came in the afternoon."),
            sp("ራሔል", "አዲስ ሥራ ተሰጥቶኛል፤ ግን ደመወዙ ትንሽ ነው። ምን ትመክሪኛለሽ?", "I've been offered a new job, but the salary is small. What do you advise me?", "ከመወሰንሽ በፊት ብታስቢበት ይሻላል።", "It would be better if you thought about it before you decide.")
          ]))
        ] },
        { id: "interpret", on: [1, 2, 3], title: "Interpreting", what: "Stand between a visitor and a driver, and put each line into the other language.", steps: [
          A("Carry the meaning across, and choose the polite form for the visitor.", interpret("A visitor and a driver", "A visitor from Denver wants to go to Lalibela. Speak as if you were the person: say “I”, not “she says”.", [
            ["A visitor", "ነገ ወደ ላሊበላ ሊወስዱን ይችላሉ?", "Could you take us to Lalibela tomorrow?", "am"],
            ["አበበ", "እችላለሁ፤ ግን መንገዱ ሊዘጋ ይችላል። በአውሮፕላን ብትሄዱ ይሻላል።", "I can, but the road may be closed. It would be better if you went by plane.", "en"],
            ["A visitor", "ቲኬት ልንገዛ ስንል አልቋል አሉን።", "Just as we were about to buy tickets, they told us there were none left.", "am"],
            ["አበበ", "እንግዲያው ጠዋት አሥራ አንድ ሰዓት ላይ ብንነሣ ይሻላል። ማታ ባንጓዝ ጥሩ ነው።", "In that case it would be better if we set out at five in the morning. It is good if we don't travel at night.", "en"],
            ["A visitor", "እሺ። ደረሰኝ ሊሰጡን ይችላሉ?", "All right. Could you give us a receipt?", "am"]
          ]))
        ] },
        { id: "roleplay", on: [1, 2, 3], title: "Role-play", what: "Lead two conversations. Decide what to say, say it aloud, then hear a model.", steps: [
          A("Ask your boss for leave, explain why, and offer a solution.", role("Asking for leave", "Your mother is coming from Denver, and you need two days off. Your boss is worried about the deadline. Speak with respect.", "ጌታቸው", {
            start: ["ግቢ፣ ሽፍን። ልወጣ ስል ነው የመጣሽው።", "Come in, Shifin. You have come just as I was about to leave.", ["Say sorry, and ask if you may trouble him for a minute.", "ይቅርታ። አንድ ደቂቃ ላስቸግርዎት?", "what"]],
            what: ["ችግር የለም። ምን ልርዳሽ?", "No problem. What can I do for you?", ["Say that your mother is coming, and you need two days' leave.", "እናቴ ሊመጡ ነው፤ የሁለት ቀን ፈቃድ እፈልጋለሁ።", "when"], ["Ask softly if he could give you leave.", "የሁለት ቀን ፈቃድ ሊሰጡኝ ይችላሉ?", "why"]],
            why: ["ለምን እንደሆነ ልጠይቅሽ?", "May I ask why?", ["Say that your mother is coming from Denver.", "እናቴ ከዴንቨር ሊመጡ ነው።", "when"]],
            when: ["ደስ ይላል! ግን የጊዜ ገደቡ ረቡዕ ነው። መቼ ነው የሚመጡት?", "How nice! But the deadline is Wednesday. When is she coming?", ["Say on Tuesday; and that Martha could help you.", "ማክሰኞ ነው። ማርታ ልትረዳኝ ትችላለች።", "ask"], ["Say on Tuesday; you will finish before then.", "ማክሰኞ ነው። ከዚያ በፊት እጨርሳለሁ።", "doc"]],
            ask: ["ማርታም ብዙ ሥራ አላት። ብትጠይቂያት ይሻላል።", "Martha has a lot of work, too. It would be better if you asked her.", ["Say you will ask her now, before she goes.", "ከመሄዷ በፊት አሁን እጠይቃታለሁ።", "end"]],
            doc: ["ጎበዝ። ሰነዶቹን ሰኞ ብትሰጪኝ ይሻላል።", "Very good. It would be better if you gave me the documents on Monday.", ["Promise it, and thank him.", "እሺ፣ ሰኞ ጠዋት እሰጥዎታለሁ። አመሰግናለሁ።", "end"]],
            end: ["እሺ፣ ፈቅጃለሁ። እናትሽን ሰላም በያቸው!", "All right, you have my permission. Greet your mother!"]
          }), true),
          A("Get directions when you are lost.", role("Lost in the city", "You are looking for the bus station and your battery is empty. An older man is standing in front of a shop.", "አቶ በቀለ", {
            start: ["ልጄ፣ የጠፋሽ ትመስያለሽ።", "My child, you look lost.", ["Say yes, and ask if he could help you.", "አዎ፣ አባቴ። ሊረዱኝ ይችላሉ?", "where"]],
            where: ["ወዴት ነው የምትሄጂው?", "Where are you going?", ["Say to the bus station, and that your phone has no battery.", "ወደ መናኸሪያ ነው። የስልኬ ባትሪ አልቋል።", "way"]],
            way: ["ቀጥታ ሂጂ፤ መስቀለኛው መንገድ ላይ ወደ ቀኝ ታጠፊ።", "Go straight on; at the crossroads turn right.", ["Ask how long it takes on foot.", "በእግር ምን ያህል ጊዜ ይወስዳል?", "time"], ["Ask him to repeat it.", "ይቅርታ፣ ሊደግሙልኝ ይችላሉ?", "again"]],
            again: ["ቀጥታ፣ ከዚያ ወደ ቀኝ። ከቤተክርስቲያኑ አጠገብ ነው።", "Straight on, then to the right. It is beside the church.", ["Ask how long it takes on foot.", "በእግር ምን ያህል ጊዜ ይወስዳል?", "time"]],
            time: ["ግማሽ ሰዓት ሊወስድ ይችላል። ሊዘንብ ነው፤ በታክሲ ብትሄጂ ይሻላል።", "It may take half an hour. It is about to rain; it would be better if you went by taxi.", ["Thank him for his advice, and say you will take a taxi.", "ስለ ምክርዎ አመሰግናለሁ። በታክሲ እሄዳለሁ።", "end"]],
            end: ["መልካም መንገድ፣ ልጄ!", "Have a good journey, my child!"]
          }))
        ] },
        { id: "write", on: [1, 2, 3], title: "Write it", what: "Write a message to your boss about a day when everything went wrong.", steps: [
          A("Explain a delay in writing: what happened, what may happen next, and what you suggest.", write("Why I am late", "Write six to eight sentences to your boss, with respect. Say what happened just as you were about to leave, what may happen now, and what would be better.",
            "አቶ ጌታቸው፣ እንደምን አደሩ? ዛሬ ጠዋት ከቤት ልወጣ ስል ልጄ ታመመች። ሐኪም ቤት ልንሄድ ስንል ደግሞ መኪናዬ ተበላሸ። አሁን ታክሲ እየጠበቅኩ ነው። ከምሳ በፊት ላልደርስ እችላለሁ። ስብሰባውን ያለ እኔ ብትጀምሩ ይሻላል። ሰነዶቹ ጠረጴዛዬ ላይ ናቸው፤ ማርታ ልታመጣልዎት ትችላለች። በጣም ይቅርታ።", "Ato Getachew, good morning. This morning, just as I was about to leave the house, my daughter fell ill. And just as we were about to go to the doctor, my car broke down. Now I am waiting for a taxi. I may not arrive before lunch. It would be better if you started the meeting without me. The documents are on my table; Martha can bring them to you. I am very sorry.",
            ["At least one “just as I was about to”", "At least one “may” or “may not”", "One piece of advice with {ይሻላል}", "The respectful form for your boss"]))
        ] }
      ]
    }
  });
})(window.Kit);
