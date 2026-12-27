/* Lesson 1 · Family and home. Everyday Amharic only; the hospital has its own lessons.
   Shifin has coffee with an older neighbour, and then the old photographs come out.
   Three new grammar points. Each has a rule in short, then: learn it, practice it, use it.
   An exercise is here only if it trains something the others don't, and A("...") says what that is.
   All sentences were written for this course. needsReview marks what a teacher should confirm. */
(function (K) {
  const { anim, task, w, mc, tf, tfl, ml, ty, odd, sp, ask, items, order, match, gap, tap, still, table, build, pairs, echo, aloud, frame, write, scene, note, role, interview, interpret, over } = K;
  // Every step says what it is for. true marks the one to do if there is time for only one.
  const A = K.aim;
  // Written exercises, from easy to hard.
  const fill = (title, prompt, text, answer, explanation) => task(title, { type: "fillBlanks", prompt, text, answer, explanation });
  const change = (title, prompt, from, instruction, answer, accept, explanation) => task(title, { type: "transform", prompt, from, instruction, answer, accept, explanation });
  const translate = (title, from, note, answer, accept, explanation) => task(title, { type: "translate", direction: "en-am", prompt: "Say it in Amharic." + (note ? " " + note : ""), from, answer, accept, explanation });
  const open = (title, prompt, modelAnswer, modelAnswerEn, checklist) => task(title, { type: "open", prompt, modelAnswer, modelAnswerEn, checklist });
  const EMAMA = { who: "እማማ ወርቅነሽ" };
  // Emama's story, heard before it is read.
  const LIFE = "እኔ የተወለድኩት ጎንደር አጠገብ ነው። አባቴ ገበሬ ነበሩ፤ እናቴ ደግሞ ቤት ውስጥ ይሠሩ ነበር። አሥራ ስምንት ዓመት ሲሞላኝ አገባሁና ወደ አዲስ አበባ መጣሁ። መጀመሪያ ላይ ኑሮው ከባድ ነበር፤ ማንንም አላውቅም ነበር። ጎረቤቶቼ ግን እንደ ዘመድ ሆኑልኝ። አሁን ግቢዬ ሁልጊዜ በሰው የተሞላ ነው፤ ለዚህም እግዚአብሔርን አመሰግናለሁ።";
  const LIFE_EN = "I was born near Gondar. My father was a farmer, and my mother worked in the house. When I turned eighteen I married and came to Addis Ababa. At first life was hard; I didn't know anyone. But my neighbours became like relatives to me. Now my compound is always full of people, and I thank God for that.";

  K.lesson({
    number: 1, track: "core",
    titleEs: "ቤተሰብና ትዝታ", titleEn: "Family and memories", part: "everyday",
    subtitle: "Coffee with an older neighbour, and a box of old photographs. Speaking with respect, asking gently, and saying how long it has been.",
    goal: "By the end you can talk with an older person about their family and their life in the respectful form, ask personal questions softly, and say how long it has been since something happened.",
    goals: [
      ["I can speak to an older person with respect, from the first word to the last.", "የት ይኖራሉ? ልጆችዎ የት አሉ?"],
      ["I can talk about my parents and grandparents with respect.", "አባቴ ባለፈው ዓመት ጡረታ ወጡ።"],
      ["I can put a question inside a sentence, to ask softly.", "የት እንደተወለዱ ልጠይቅዎት?"],
      ["I can say how long it has been since something happened.", "ከመጣሁ ሁለት ዓመት ሆነኝ።"],
      ["I can say what somebody is like, and tell a little of their life.", "ዝምተኛ ነበሩ፤ ግን ልጆቹን በጣም ይወዱ ነበር።"]
    ],
    rev: 2,
    // Grammar from the first course that comes back here: [name, first-course lesson, what it does, example, English]
    known: {
      because: ["Because", 5, "{ስለ-} in front of a verb gives the reason.", "ወላጆቼ **ስለተፋቱ** ያደግኩት ከአያቴ ጋር ነው።", "Because my parents divorced, I grew up with my grandparent."],
      forme: ["Me, her, for me", 5, "The ending on the verb says who it is done to, or for.", "የልጅ ልጆቼ በየሳምንቱ **ይደውሉልኛል**።", "My grandchildren phone me every week."],
      usedto: ["What somebody used to do", 6, "The present form with {ነበር}.", "ልጆቹን በጣም **ይወዱ ነበር**።", "He loved the children very much."],
      when: ["When", 6, "{ሲ-} in front of the verb.", "**ሲያርፉ** አሥር ዓመቴ ነበር።", "I was ten when he passed away."],
      must: ["Have to", 8, "The “to” form with {አለብሽ}, {አለብኝ} and so on.", "ሐኪም ቤት መሄድ **አለብሽ**።", "You have to go to the clinic."],
      done: ["Have done", 10, "Something is finished, and it matters now.", "አምስት ልጆች **አሳድጌያለሁ**።", "I have brought up five children."],
      who: ["Who, which, what", 11, "{የ-} or {የሚ-} joins a description to a person or a thing.", "**የምታስበውን** አትናገርም።", "She doesn't say what she is thinking."]
    },
    // The grammar in each section: which new points, what to say about them, and what comes back
    uses: {
      vocabulary: { points: [], note: "No new grammar here. You will see one person with a “they” verb, such as {አሳደጉ}, she brought up. That is respect, and Grammar 1 explains it.", known: ["because", "forme", "done"] },
      story: { points: [1, 2, 3], note: "You will hear all three new points. Each conversation ends with a short overview of where they were.", known: ["forme", "usedto", "when", "must", "done", "who"] },
      together: { points: [1, 2, 3], note: "Respect goes through every conversation. Soft questions help when it gets personal. “How long” is what everybody asks.", known: ["forme", "done"] }
    },
    words: [
      { title: "family and life", what: "Start here. None of these words were in the first course.", decks: [
        { title: "Who is who", words: [
          w("ዘመድ", "a relative", "noun", { example: ["ጎረቤቶቼ እንደ ዘመድ ሆኑልኝ።", "My neighbours became like relatives to me."] }),
          w("ወላጆች", "parents", "noun", { note: "From {ወለደ}, to give birth to a child." }),
          w("ታላቅ ወንድም", "older brother", "noun", { note: "Older sister: {ታላቅ እኅት}. {ታላቅ} also means great." }),
          w("ታናሽ እኅት", "younger sister", "noun", { note: "Younger brother: {ታናሽ ወንድም}." }),
          w("መካከለኛ", "in the middle; the middle one", "adjective", { example: ["እኔ መካከለኛዋ ነኝ።", "I am the middle one."] }),
          w("የበኩር ልጅ", "first-born child", "noun"),
          w("የመጨረሻ ልጅ", "youngest child, the last one", "noun"),
          w("መንታ", "twins; a twin", "noun"),
          w("የልጅ ልጅ", "grandchild", "noun", { note: "Word for word: the child's child." }),
          w("የአጎት ልጅ", "cousin (an uncle's child)", "noun", { note: "An aunt's child is {የአክስት ልጅ}." }),
          w("አማት", "mother-in-law or father-in-law", "noun"),
          w("የእንጀራ እናት", "stepmother", "noun", { note: "Word for word: the injera mother." })
        ] },
        { title: "A life", words: [
          w("ተወለደ", "to be born", "verb", { example: ["የተወለድኩት ጎንደር ነው።", "I was born in Gondar."] }),
          w("አደገ", "to grow up", "verb"),
          w("አሳደገ", "to bring up, to raise", "verb", { example: ["አምስት ልጆች አሳድጌያለሁ።", "I have brought up five children."] }),
          w("አገባ", "to marry", "verb"),
          w("ተፋታ", "to get divorced", "verb"),
          w("ጡረታ ወጣ", "to retire", "verb"),
          w("ሞተ", "to die", "verb", { note: "About somebody you respect, use the softer {አረፉ}, passed away. You know {አረፈ} as to rest." }),
          w("ተንከባከበ", "to look after, to care for", "verb"),
          w("ናፈቀ", "to be missed", "verb", { example: ["ልጆቼ ይናፍቁኛል።", "I miss my children."], note: "The one you miss does the action: {ይናፍቁኛል}, they are missed by me." }),
          w("ለመደ", "to get used to", "verb"),
          w("ተጨነቀ", "to worry, to be anxious", "verb", { example: ["አትጨነቂ።", "Don't worry. (to a woman)"] }),
          w("ደበቀ", "to hide something", "verb")
        ] },
        { title: "How life is", words: [
          w("ኑሮ", "life, living, the way one lives", "noun"),
          w("ልማድ", "a habit, a custom", "noun"),
          w("አስተዳደግ", "upbringing", "noun"),
          w("ኃላፊነት", "responsibility", "noun"),
          w("የሥራ ጫና", "pressure of work", "noun"),
          w("ብቸኝነት", "loneliness", "noun"),
          w("ለብቻ", "alone, on one's own", "adverb", { example: ["ቡና ለብቻ አይጠጣም።", "Coffee is not drunk alone."] }),
          w("ለመሆኑ", "by the way, tell me", "phrase", { note: "Opens a new question in a friendly way." }),
          w("በትክክል", "exactly", "adverb"),
          w("አይዞሽ", "take heart, don't worry (to a woman)", "phrase", { note: "To a man {አይዞህ}, with respect {አይዞዎት}." }),
          w("ግድ የለም", "never mind, that's all right", "phrase")
        ] }
      ] },
      { title: "people and memories", decks: [
        { title: "What are they like?", words: [
          w("ደግ", "kind, good-hearted", "adjective"),
          w("ጥብቅ", "strict", "adjective"),
          w("ዝምተኛ", "quiet, a person of few words", "adjective", { note: "From {ዝም አለ}, to be silent." }),
          w("ቀልደኛ", "funny, always joking", "adjective", { note: "From {ቀልድ}, a joke." }),
          w("ትዕግሥተኛ", "patient", "adjective", { note: "From {ትዕግሥት}, patience, which is also a woman's name." }),
          w("ልጅነት", "childhood", "noun"),
          w("ትዝታ", "a memory; longing for the past", "noun"),
          w("ፈቃደኛ", "willing", "adjective", { note: "From {ፈቃድ}, permission." }),
          w("ያኔ", "back then, at that time", "adverb"),
          w("አሳየ", "to show", "verb"),
          w("ተመረቀ", "to graduate", "verb"),
          w("ልክ እንደ", "just like", "phrase", { example: ["ልክ እንደ እናቷ ናት።", "She is just like her mother."] })
        ] }
      ] }
    ],
    vocabulary: {
      what: "Goal: know the new words for family, life and character before you hear them in the story. No new grammar yet.",
      practice: { what: "Use the new words before you meet them in the story. Only the words are new here.", steps: [
        A("Know the family words well enough to explain them.", items("Work it out", "Each sentence describes one person. Who is it?", [
          mc("The child of my father's brother:", ["{የአጎት ልጅ}", "{የልጅ ልጅ}", "{ታናሽ ወንድም}"], 0, "{የአጎት ልጅ}: an uncle's child."),
          mc("The mother of my husband:", ["{የእንጀራ እናት}", "{አማት}", "{አክስት}"], 1, "{አማት}: a parent-in-law."),
          mc("Two children born on the same day to the same mother:", ["{መንታ}", "{መካከለኛ}", "{ወላጆች}"], 0, "{መንታ}: twins."),
          mc("My daughter's son:", ["{የበኩር ልጅ}", "{የመጨረሻ ልጅ}", "{የልጅ ልጅ}"], 2, "{የልጅ ልጅ}: the child's child.")
        ])),
        A("Catch the life words (retired, divorced, missed) at normal speed.", items("Listen: what happened in this life?", "Listen, then choose.", [
          ml("አባቴ ሠላሳ ዓመት ከሠሩ በኋላ ባለፈው ወር ጡረታ ወጡ።", "What about the father?", ["He retired last month after thirty years of work", "He started a new job last month", "He died thirty years ago"], 0, "{ጡረታ ወጡ}: he retired, said with respect."),
          ml("ወላጆቼ ስለተፋቱ ያደግኩት ከአያቴ ጋር ነው።", "Why did this person grow up with a grandparent?", ["The parents were working abroad", "The parents divorced", "The parents died"], 1, "{ስለተፋቱ}: because they divorced."),
          ml("ልጆቼ ሩቅ አገር ስላሉ በጣም ይናፍቁኛል።", "How does the speaker feel?", ["Angry with the children", "Proud of the children", "Misses the children"], 2, "{ይናፍቁኛል}: I miss them."),
          ml("መጀመሪያ ላይ ከብዶኝ ነበር፤ አሁን ግን ለምጄዋለሁ።", "What changed?", ["It was easy and now it is hard", "It was hard, and now they are used to it", "Nothing changed"], 1, "{ለምጄዋለሁ}: I have got used to it.")
        ]), true),
        A("Choose the right word for somebody's character.", items("What is this person like?", "Listen, then choose.", [
          ml("አያቴ ሁልጊዜ ያስቁን ነበር።", "The grandparent was …", ["{ቀልደኛ}", "{ጥብቅ}", "{ዝምተኛ}"], 0, "They always made us laugh: {ቀልደኛ}."),
          ml("አስተማሪያችን ማንም እንዲያወራ አይፈቅዱም ነበር።", "The teacher was …", ["{ደግ}", "{ጥብቅ}", "{ቀልደኛ}"], 1, "The teacher let nobody talk: {ጥብቅ}."),
          ml("ታላቅ ወንድሜ ብዙ አያወራም፤ መስማት ይወዳል።", "The brother is …", ["{ዝምተኛ}", "{ጥብቅ}", "{ትዕግሥተኛ}"], 0, "He doesn't talk much; he likes to listen: {ዝምተኛ}."),
          ml("አክስቴ አንድ ነገር አሥር ጊዜ ብጠይቃትም አትቆጣም።", "The aunt is …", ["{ቀልደኛ}", "{ትዕግሥተኛ}", "{ዝምተኛ}"], 1, "Even if I ask her something ten times she doesn't get angry: {ትዕግሥተኛ}.")
        ])),
        A("Use the new verbs in a short life story.", gap("Finish the paragraph", "Two words in the box are extra.", "ወይዘሮ አበበች አራት ልጆች አሏቸው። ባለቤታቸው ካረፉ በኋላ ልጆቹን ለብቻቸው ___። አሁን ልጆቹ ___ ሌላ ከተማ ይኖራሉ። ወይዘሮ አበበች ቤቱ ባዶ ስለሆነ ___ ይሰማቸዋል። ጎረቤታቸው ግን በየቀኑ ___።", [
          ["አሳደጉ", "1", "{አሳደጉ}: she brought them up, with respect.", "What does a parent do with children?"],
          ["አግብተው", "2", "{አግብተው}: having married.", "They have homes of their own now."],
          ["ብቸኝነት", "3", "{ብቸኝነት ይሰማቸዋል}: she feels lonely.", "The house is empty. What does she feel?"],
          ["ይንከባከባቸዋል", "4", "{ይንከባከባቸዋል}: he looks after her.", "A good neighbour does this."] ],
          ["ተፋተው", "ኃላፊነት"], null, "Mrs. Abebech has four children. After her husband died, she brought the children up on her own. Now the children are married and live in another town. Because the house is empty, Mrs. Abebech feels lonely. But her neighbour looks after her every day."))
      ] },
      yourturn: { what: "Say the new words yourself, about your own life.", steps: [
        A("Say four true things about your own family.", frame("My family", "Choose an answer, or type your own.", "**ሦስት** ልጆች ነን። እኔ **መካከለኛዋ** ነኝ። ያደግኩት **ከወላጆቼ ጋር** ነው። በጣም የሚናፍቀኝ **ታላቅ ወንድሜ** ነው።", "There are three of us children. I am the middle one. I grew up with my parents. The one I miss most is my older brother.", [
          ["{1} ልጆች ነን።", "There are … of us children.", ["how many", ["ሁለት", "two"], ["ሦስት", "three"], ["አምስት", "five"]]],
          ["እኔ {1} ነኝ።", "I am the …", ["your place", ["የበኩር ልጅ", "first-born"], ["መካከለኛዋ", "middle one"], ["የመጨረሻ ልጅ", "youngest"]]],
          ["ያደግኩት {1} ነው።", "I grew up …", ["with whom, or where", ["ከወላጆቼ ጋር", "with my parents"], ["ከአያቴ ጋር", "with my grandparent"], ["ዴንቨር ውስጥ", "in Denver"]]],
          ["በጣም የሚናፍቀኝ {1} ነው።", "The one I miss most is …", ["a man or a boy", ["ታላቅ ወንድሜ", "my older brother"], ["አባቴ", "my father"], ["የአጎቴ ልጅ", "my uncle's son"]]]
        ]), true),
        A("Remember the new verbs without seeing them.", aloud("Say it in Amharic", "Say the whole sentence aloud, then look.", [
          ask("Say that you grew up with your grandparent.", "ያደግኩት ከአያቴ ጋር ነው።", "I grew up with my grandparent."),
          ask("Say that you miss your parents very much.", "ወላጆቼ በጣም ይናፍቁኛል።", "I miss my parents very much."),
          ask("Say that it was hard at first, but you have got used to it.", "መጀመሪያ ላይ ከባድ ነበር፤ አሁን ግን ለምጄዋለሁ።", "It was hard at first, but now I have got used to it."),
          ask("Tell a woman friend not to worry: you will look after the children.", "አትጨነቂ፤ ልጆቹን እኔ እንከባከባቸዋለሁ።", "Don't worry; I will look after the children.")
        ]))
      ] }
    },
    encounter: {
      what: "Goal: understand two conversations. Shifin has coffee with her neighbour, Emama Workinesh, and then the old photographs come out. The three new grammar points are in both. Here you only listen for them; the next section teaches them.",
      left: ["እማማ ወርቅነሽ", "ራሔል"],
      lines: [
        // 0-17: coffee with a neighbour
        ["", "ሽፍን ከሥራ በኋላ ወደ ጎረቤቷ ወደ እማማ ወርቅነሽ ቤት ሄደች። ቡናው ተፈልቷል።", "After work Shifin went to the house of her neighbour, Emama Workinesh. The coffee has been made."],
        ["እማማ ወርቅነሽ", "ነይ ግቢ፣ ልጄ። ቡና ለብቻ አይጠጣም።", "Come in, my child. Coffee is not drunk alone."],
        ["ሽፍን", "አመሰግናለሁ፣ እማማ። እርስዎ ግን ይቀመጡ፤ ቡናውን እኔ አቀርባለሁ።", "Thank you, Emama. But you sit down; I will serve the coffee."],
        ["እማማ ወርቅነሽ", "አይሆንም፣ ዛሬ እንግዳ ነሽ። ለመሆኑ ወላጆችሽ የት ነው የሚኖሩት?", "No, today you are the guest. Tell me, where do your parents live?"],
        ["ሽፍን", "ዴንቨር ነው የሚኖሩት። አባቴ ባለፈው ዓመት ጡረታ ወጡ፤ እናቴ ግን አሁንም ይሠራሉ።", "They live in Denver. My father retired last year, but my mother still works."],
        ["እማማ ወርቅነሽ", "ወንድምና እኅትስ አለሽ?", "And do you have brothers and sisters?"],
        ["ሽፍን", "አንድ ታላቅ ወንድምና አንዲት ታናሽ እኅት አሉኝ። እኔ መካከለኛዋ ነኝ።", "I have one older brother and one younger sister. I am the middle one."],
        ["እማማ ወርቅነሽ", "እኔ አምስት ልጆች አሳድጌያለሁ። ሁለቱ መንታ ናቸው።", "I have brought up five children. Two of them are twins."],
        ["ሽፍን", "አምስት! ለብቻዎ ነው ያሳደጓቸው?", "Five! Did you bring them up on your own?"],
        ["እማማ ወርቅነሽ", "ባለቤቴ ካረፉ ሃያ ዓመት ሆናቸው። ከዚያ በኋላ አማቴ ብዙ ረድተውኛል።", "It is twenty years since my husband passed away. After that my mother-in-law helped me a great deal."],
        ["ሽፍን", "ልጆችዎ አሁን የት እንዳሉ ልጠይቅዎት?", "May I ask you where your children are now?"],
        ["እማማ ወርቅነሽ", "የበኩር ልጄ ዳዊት ጅማ ነው ያለው። መንታዎቹ ውጭ አገር ሄደዋል። የመጨረሻዋ ልጄ ራሔል ግን እዚሁ አብራኝ ትኖራለች።", "My eldest, Dawit, is in Jimma. The twins have gone abroad. But my youngest, Rahel, lives right here with me."],
        ["ሽፍን", "የሚናፍቁዎት ይመስለኛል።", "I think you miss them."],
        ["እማማ ወርቅነሽ", "በጣም ይናፍቁኛል፤ ግን ለመድኩት። የልጅ ልጆቼ በየሳምንቱ ይደውሉልኛል።", "I miss them very much, but I have got used to it. My grandchildren phone me every week."],
        ["ራሔል", "እማዬ፣ መድኃኒትሽን ወስደሻል? የደከመሽ ትመስያለሽ።", "Mum, have you taken your medicine? You look tired."],
        ["እማማ ወርቅነሽ", "ትንሽ ያዞረኛል እንጂ ደህና ነኝ። አትጨነቂ።", "I'm just a little dizzy, but I'm fine. Don't worry."],
        ["ራሔል", "ሁልጊዜ እንዲህ ነው የምትዪው። ሐኪም ቤት መሄድ አለብሽ።", "You always say that. You have to go to the clinic."],
        ["ሽፍን", "እዚህ አጠገብ ጥሩ ክሊኒክ አለ። ሲፈልጉ አብሬዎት እሄዳለሁ።", "There is a good clinic near here. Whenever you want, I'll go with you."],
        // 18-33: the old photographs
        ["", "ቡናው ካለቀ በኋላ እማማ የድሮ ፎቶዎች አመጡ።", "When the coffee was finished, Emama brought old photographs."],
        ["ሽፍን", "እኚህ ማን እንደሆኑ ልጠይቅዎት?", "May I ask you who this is?"],
        ["እማማ ወርቅነሽ", "አባቴ ናቸው። ገበሬ ነበሩ፤ ማንበብ ግን በራሳቸው ተማሩ።", "That is my father. He was a farmer, but he learned to read by himself."],
        ["ሽፍን", "ፎቶው የት እንደተነሣ ያስታውሳሉ?", "Do you remember where the photo was taken?"],
        ["እማማ ወርቅነሽ", "ጎንደር ነው። መቼ እንደሆነ ግን አላስታውስም።", "In Gondar. But I don't remember when it was."],
        ["ሽፍን", "ይህቺ ልጅስ ማን ናት? በጣም ታምራለች።", "And who is this girl? She is very beautiful."],
        ["እማማ ወርቅነሽ", "እኔ ነኝ! ያኔ አሥራ ስምንት ዓመቴ ነበር። ገና ማግባቴ ነበር።", "That's me! I was eighteen then. I had only just married."],
        ["ሽፍን", "ካገቡ ስንት ዓመት ሆነዎት?", "How many years has it been since you married?"],
        ["እማማ ወርቅነሽ", "ካገባሁ ሃምሳ አራት ዓመት ሆነኝ። ሠርጌ ትላንት ይመስለኛል።", "It has been fifty-four years since I married. My wedding seems like yesterday to me."],
        ["ሽፍን", "ባለቤትዎ ምን ዓይነት ሰው ነበሩ?", "What kind of person was your husband?"],
        ["እማማ ወርቅነሽ", "ዝምተኛ ነበሩ፤ ግን ልጆቹን በጣም ይወዱ ነበር። ማታ ማታ ተረት ይነግሯቸው ነበር።", "He was quiet, but he loved the children very much. In the evenings he used to tell them tales."],
        ["ራሔል", "እኔ ትንሽ ትንሽ አስታውሳቸዋለሁ። ሲያርፉ አሥር ዓመቴ ነበር።", "I remember him a little. I was ten when he passed away."],
        ["እማማ ወርቅነሽ", "ራሔል ልክ እንደ አባቷ ናት፤ የምታስበውን አትናገርም።", "Rahel is just like her father; she doesn't say what she is thinking."],
        ["ራሔል", "ምን እንደማስብ ታውቂያለሽ፣ እማዬ። ሐኪም ቤት መሄድ አለብሽ!", "You know what I'm thinking, Mum. You have to go to the clinic!"],
        ["እማማ ወርቅነሽ", "እሺ፣ እሺ። ሽፍን፣ የቤተሰብሽን ፎቶ መቼ እንደምታሳዪኝ ንገሪኝ።", "All right, all right. Shifin, tell me when you will show me a photo of your family."],
        ["ሽፍን", "ነገ አመጣዋለሁ። ከቤት ከወጣሁ ብዙ ጊዜ ሆነኝ፤ እኔም ይናፍቁኛል።", "I'll bring it tomorrow. It has been a long time since I left home; I miss them, too."]
      ],
      expressions: [
        ["Starting a conversation", "ለመሆኑ ወላጆችሽ የት ነው የሚኖሩት?", "Tell me, where do your parents live?"],
        ["Asking softly", "ልጆችዎ አሁን የት እንዳሉ ልጠይቅዎት?", "May I ask you where your children are now?"],
        ["Asking softly", "ፎቶው የት እንደተነሣ ያስታውሳሉ?", "Do you remember where the photo was taken?"],
        ["Asking about a person", "ምን ዓይነት ሰው ነበሩ?", "What kind of person was he? (with respect)"],
        ["Asking about a person", "ካገቡ ስንት ዓመት ሆነዎት?", "How many years has it been since you married?"],
        ["Showing you understand", "የሚናፍቁዎት ይመስለኛል።", "I think you miss them."],
        ["Offering help", "ሲፈልጉ አብሬዎት እሄዳለሁ።", "Whenever you want, I'll go with you."]
      ],
      units: [
        { id: "listen", title: "Listen first", on: [1], what: "Follow one long story, about forty seconds, without reading it. You won't catch everything, and you don't need to.", steps: [
          A("Follow a long story without reading it.", items("Emama tells her life", "Play it as often as you like. Try not to open the text until the last question.", [
            ml(LIFE, "First time: what is it about?", ["Where she was born, her marriage, and her neighbours", "Her illness and her medicine", "Her work at a school"], 0, "She goes through her life in order: birth, parents, marriage, the first years, now.", EMAMA),
            ml(LIFE, "Second time: when did she come to Addis Ababa?", ["As a small child, with her parents", "At eighteen, when she married", "After her husband died"], 1, "{አሥራ ስምንት ዓመት ሲሞላኝ አገባሁና ወደ አዲስ አበባ መጣሁ።}", EMAMA),
            ml(LIFE, "Third time: why was life hard at first?", ["She had no work", "She was ill", "She didn't know anyone"], 2, "{ማንንም አላውቅም ነበር}: I didn't know anyone.", EMAMA),
            ml(LIFE, "Last time: how does she speak about her father?", ["In the everyday form", "With respect", "She doesn't mention him"], 1, "{አባቴ ገበሬ ነበሩ}, not {ነበረ}. The whole of Grammar 1 is about this. " + LIFE_EN, EMAMA)
          ]))
        ] },
        { id: "coffee", title: "Coffee with a neighbour", on: [1, 2, 3], what: "Understand how two people get to know each other over coffee.", steps: [
          K.intro("Bole, late afternoon, at the house of Shifin's neighbour.", "Emama Workinesh has invited Shifin for coffee. She says {አንቺ} to Shifin. Shifin says {እርስዎ} to her.",
            [["ሽፍን", "her neighbour"], ["እማማ ወርቅነሽ", "seventy-two, mother of five"], ["ራሔል", "her youngest daughter"]],
            "Listen to how each one says “you”. {እማማ} is a warm, respectful way to call an older woman."),
          A("Find out what Shifin's parents do now.", scene("Tell me about your parents", 0, 6, "The coffee is ready, and the questions begin.", "What does Shifin's mother do?", mc("What do we hear about Shifin's parents?", ["Both have retired", "Her father has retired, but her mother still works", "Her mother has retired, but her father still works"], 1, "{አባቴ ባለፈው ዓመት ጡረታ ወጡ፤ እናቴ ግን አሁንም ይሠራሉ።}"))),
          A("Find out how Emama managed on her own.", scene("Five children", 7, 13, "Now Shifin asks.", "Who helped Emama?", mc("Who helped Emama after her husband died?", ["Her eldest son", "Her mother-in-law", "A neighbour"], 1, "{አማቴ ብዙ ረድተውኛል።}"))),
          A("Find out what Rahel wants from her mother.", scene("You look tired", 14, 17, "Rahel comes in.", "What does Rahel want?", mc("What does Rahel want?", ["Her mother to see a doctor", "To buy new medicine", "Her mother to stop drinking coffee"], 0, "{ሐኪም ቤት መሄድ አለብሽ።}"))),
          A("Know what to call an older person you meet.", note("Note: calling people mother and father", [["እናቴ · አባቴ · እማማ · አባባ", "To call an older person by their bare name sounds cold. Strangers say {እናቴ}, my mother, or {አባቴ}, my father. {እማማ} and {አባባ} are used with older people you know, with or without the name."]], [
            mc("An old man you don't know drops his bag. You call:", ["{አንተ!}", "{አባቴ!}", "{ጓደኛዬ!}"], 1, "{አባቴ}: respectful, and warm.")
          ])),
          over("The grammar in this conversation", [
            [1, "Shifin speaks to Emama with respect, and about her own parents, too.", ["እርስዎ ግን **ይቀመጡ**።", "But you sit down."], ["አባቴ ባለፈው ዓመት ጡረታ **ወጡ**።", "My father retired last year."]],
            [2, "Shifin doesn't ask “where are they?” but “may I ask where they are?”", ["ልጆችዎ አሁን የት **እንዳሉ** ልጠይቅዎት?", "May I ask you where your children are now?"]],
            [3, "Emama says how long she has been a widow.", ["ባለቤቴ **ካረፉ** ሃያ ዓመት **ሆናቸው**።", "It is twenty years since my husband passed away."]]
          ], ["done", "forme", "must"])
        ] },
        { id: "photos", title: "The old photographs", on: [1, 2, 3], what: "Understand Emama's memories, and how Shifin asks about them.", steps: [
          K.intro("The same afternoon. The cups are empty.", "Emama puts a box on the table. Shifin asks about every photograph, softly.",
            [["ሽፍን", "curious, and polite"], ["እማማ ወርቅነሽ", "remembers almost everything"], ["ራሔል", "hasn't forgotten the clinic"]],
            "{እኚህ} is “this person” with respect. You will hear all three grammar points of the lesson."),
          A("Find out who is in the first photographs.", scene("Who is this?", 18, 25, "The first photographs.", "What did her father learn by himself?", mc("What did Emama's father learn by himself?", ["To read", "To take photographs", "To farm"], 0, "{ማንበብ ግን በራሳቸው ተማሩ።}"))),
          A("Find out what kind of man Emama's husband was.", scene("What was he like?", 26, 33, "Now her husband.", "What did he do in the evenings?", mc("What did Emama's husband do in the evenings?", ["He worked", "He told the children tales", "He read alone"], 1, "{ማታ ማታ ተረት ይነግሯቸው ነበር።}"))),
          A("Check that you understood the photographs.", items("Did you follow it?", "Read or listen, then answer.", [
            tfl("እማማ ያገቡት በሃያ ዓመታቸው ነው።", "Emama married at the age of twenty.", false, "{ያኔ አሥራ ስምንት ዓመቴ ነበር።} She was eighteen."),
            tf("ራሔል አባቷን በደንብ ታስታውሳለች።", "Rahel remembers her father well.", false, "{ትንሽ ትንሽ አስታውሳቸዋለሁ።} Only a little."),
            mc("Why does Emama say Rahel is just like her father?", ["She tells tales", "She doesn't say what she is thinking", "She loves children"], 1, "{የምታስበውን አትናገርም።}"),
            mc("What will Shifin bring tomorrow?", ["Coffee", "Medicine", "A photo of her family"], 2, "{ነገ አመጣዋለሁ።}")
          ]), true),
          over("The grammar in this conversation", [
            [1, "Emama's father and husband both get the respectful form.", ["ገበሬ **ነበሩ**፤ ማንበብ ግን በራሳቸው **ተማሩ**።", "He was a farmer, but he learned to read by himself."]],
            [2, "Shifin asks softly about every photograph.", ["ፎቶው የት **እንደተነሣ** ያስታውሳሉ?", "Do you remember where the photo was taken?"], ["መቼ **እንደሆነ** ግን አላስታውስም።", "But I don't remember when it was."]],
            [3, "Two different people count their years.", ["**ካገባሁ** ሃምሳ አራት ዓመት **ሆነኝ**።", "It has been fifty-four years since I married."], ["ከቤት **ከወጣሁ** ብዙ ጊዜ **ሆነኝ**።", "It has been a long time since I left home."]]
          ], ["usedto", "when", "who"])
        ] },
        { id: "phrases", title: "Lines to keep", on: [1, 2, 3], what: "Seven lines from the story to use yourself.", steps: [K.expr()] }
      ]
    },
    grammar: [
      { title: "Speaking with respect", es: "እርስዎ · እሳቸው", what: "The first course showed you {እርስዎ} in a table. Now you will use it for whole conversations. Good news: with respect, one form serves for a man and for a woman, and it is the form you already know for “they”.",
        rule: { short: "Speak to an older person, and about them, in the “they” form.",
          when: "To older people, strangers and guests. About parents, grandparents, teachers and priests.",
          how: ["**The verb** takes the “they” form: {መጣሽ} → {መጡ}, {ትኖሪያለሽ} → {ይኖራሉ}.", "**A command** begins with {ይ} and ends in the sound u: {ግቢ} → {ይግቡ}. “Don't” begins with {አይ}: {አይጨነቁ}.", "**“Your” on a noun** is {-ዎ}: {ስምሽ} → {ስምዎ}.", "**“You” on a verb** is {-ዎት}: {ልርዳሽ?} → {ልርዳዎት?}"],
          ex: [["የት **ይኖራሉ**?", "Where do you live?"], ["**ልጆችዎ** የት ናቸው?", "Where are your children?"], ["አባቴ ገበሬ **ነበሩ**።", "My father was a farmer."]] },
        explain: { what: "Know when to use the respectful form, and what changes.", steps: [
          A("Notice the respectful form in lines you have already heard.", tap("Find it in the story", "Tap the line that fits.", [2, 4, 7, 10, 14], [
            ["Shifin tells Emama to sit down.", 2, "{እርስዎ ግን ይቀመጡ።} To a friend she would say {ተቀመጪ}."],
            ["Somebody speaks about a father with respect.", 4, "{አባቴ … ጡረታ ወጡ።} About a younger brother it would be {ወጣ}."],
            ["Somebody says “your children” with respect.", 10, "{ልጆችዎ}. To a friend: {ልጆችሽ}."],
            ["A daughter speaks to her mother without the respectful form.", 14, "{መድኃኒትሽን ወስደሻል?} Many children do this at home."]])),
          A("See what changes in the verb, and what changes on the noun.", anim("From Rahel to her mother", [
            ["s:መጣ e:ሽ", "To Rahel: **you came**.", "መጣሽ"], ["s:መ e:ጡ*", "To her mother: **you came**. It is the “they” form.", "መጡ"],
            ["p:ት s:ኖሪ e:ያለሽ", "To Rahel: **you live**.", "ትኖሪያለሽ"], ["p:ይ* s:ኖ e:ራሉ*", "To her mother: **you live**. Front and end both change.", "ይኖራሉ"],
            ["s:ግቢ", "To Rahel: **come in!**", "ግቢ"], ["p:ይ* s:ግ e:ቡ*", "To her mother: **please come in**.", "ይግቡ"],
            ["s:ልጆች e:ሽ", "To Rahel: **your children**.", "ልጆችሽ"], ["s:ልጆች e:ዎ*", "To her mother: **your children**.", "ልጆችዎ"]])),
          A("See the everyday form and the respectful one side by side.", table("The same question, two ways", "The verb goes into the “they” form. The ending on a noun is **-ዎ**, and on a verb **-ዎት**.", ["", "to a woman friend", "with respect"], [
            ["What is your name?", "{ስምሽ ማን ነው?}", "{ስምዎ ማን ነው?}"], ["Where do you live?", "{የት ትኖሪያለሽ?}", "{የት ይኖራሉ?}"], ["When did you come?", "{መቼ መጣሽ?}", "{መቼ መጡ?}"], ["Have you eaten?", "{በልተሻል?}", "{በልተዋል?}"], ["Come in!", "{ግቢ!}", "{ይግቡ!}"], ["Don't worry.", "{አትጨነቂ።}", "{አይጨነቁ።}"], ["May I ask you?", "{ልጠይቅሽ?}", "{ልጠይቅዎት?}"]
          ], { warn: "In speech you will also hear **-ዎት** on nouns: {ስምዎት}, {ቤትዎት}. Both are understood everywhere." })),
          A("See that it is also for people you talk about.", still("Talking about someone with respect", "It is not only for “you”. Parents, grandparents, teachers, priests and doctors get it when you talk **about** them.", [
            ["My father was a farmer.", "አባቴ ገበሬ **ነበሩ**።"], ["My mother still works.", "እናቴ አሁንም **ይሠራሉ**።"], ["My grandfather told me.", "አያቴ **ነገሩኝ**።"], ["The priest has arrived.", "ቄሱ **መጥተዋል**።"], ["He is my teacher. (with respect)", "**እሳቸው** አስተማሪዬ **ናቸው**።"]],
            { warn: "In some families children say {አንቺ} to their own mother, as Rahel does. Follow the family, but outside it start with {እርስዎ}." })),
          A("Hear the difference.", items("Listen: who is being spoken to?", "Listen, then choose.", [
            ml("ዛሬ ጠዋት ምን በሉ?", "To whom?", ["A woman friend", "A child", "An older person"], 2, "{በሉ}: you ate, with respect. To a woman friend: {በላሽ}."),
            ml("ልጆችሽ እንዴት ናቸው?", "To whom?", ["A woman friend", "An older person"], 0, "{ልጆችሽ}: your children, to a woman."),
            ml("መቼ ጡረታ ወጡ?", "To whom?", ["An older neighbour", "A young woman"], 0, "{ወጡ}: you retired, with respect."),
            ml("እዚህ ጋ ጠብቂኝ።", "To whom?", ["A young woman", "An older person"], 0, "{ጠብቂኝ}: wait for me, to a woman. With respect: {ይጠብቁኝ}.")
          ]))
        ] },
        practice: { what: "Make the respectful form without looking it up.", steps: [
          A("Recognise the respectful form.", items("Which one would you say to Emama?", "Two are correct Amharic. Only one is right for her.", [
            mc("Have you eaten?", ["{በልተሻል?}", "{በልተዋል?}"], 1, "{በልተዋል}: the “they” form."),
            mc("Where are your children?", ["{ልጆችዎ የት ናቸው?}", "{ልጆችሽ የት ናቸው?}"], 0, "{ልጆችዎ}: your children, with respect."),
            mc("Don't worry.", ["{አትጨነቂ።}", "{አይጨነቁ።}"], 1, "The polite “don't” begins with {አይ}."),
            mc("May I help you?", ["{ልርዳሽ?}", "{ልርዳዎት?}"], 1, "On a verb the ending is {-ዎት}.")
          ])),
          A("Decide who gets the respectful form, and who doesn't.", items("About whom?", "Choose the form that fits the person.", [
            mc("My grandmother was born in Gondar.", ["{አያቴ ጎንደር ተወለደች።}", "{አያቴ ጎንደር ተወለዱ።}"], 1, "With respect: {ተወለዱ}."),
            mc("My younger sister grew up here.", ["{ታናሽ እኅቴ እዚህ አደገች።}", "{ታናሽ እኅቴ እዚህ አደጉ።}"], 0, "A younger sister gets the everyday form."),
            mc("The priest has not come yet.", ["{ቄሱ ገና አልመጣም።}", "{ቄሱ ገና አልመጡም።}"], 1, "With respect: {አልመጡም}.")
          ])),
          A("Make the respectful form yourself, one change at a time.", items("Change one sentence at a time", "You know the everyday form. Type the respectful one.", [
            ty("Where do you live?", "የት ትኖሪያለሽ?", "የት ይኖራሉ?", [], ["Use the “they” form: {ይ…ሉ}.", "It begins {የት ይኖ…}"], "{ይኖራሉ}: you live, with respect."),
            ty("What is your name?", "ስምሽ ማን ነው?", "ስምዎ ማን ነው?", ["ስምዎት ማን ነው?"], ["Only the ending of {ስም} changes.", "The ending is {-ዎ}."], "{ስምዎ}: your name."),
            ty("Sit down.", "ተቀመጪ።", "ይቀመጡ።", [], ["A polite command begins with {ይ}.", "{ይ} + {ቀመጡ}."], "{ይቀመጡ}: please sit."),
            ty("Do you want coffee?", "ቡና ትፈልጊያለሽ?", "ቡና ይፈልጋሉ?", [], ["Use the “they” form.", "{ይፈልጋ…}"], "{ይፈልጋሉ}: you want."),
            ty("Don't worry.", "አትጨነቂ።", "አይጨነቁ።", [], ["The polite “don't” begins with {አይ}.", "It ends in the sound u: {…ቁ}."], "{አይ} + {ጨነቁ}.")
          ]), true),
          A("Keep the respect going when there are several verbs.", change("Change everything", "Emama is at your door. Say it to her instead.", "ግቢ፤ እዚህ ተቀመጪ፤ ቡና ጠጪ።", "Three commands, three changes.", "ይግቡ፤ እዚህ ይቀመጡ፤ ቡና ይጠጡ።", ["ይግቡ እዚህ ይቀመጡ ቡና ይጠጡ"], "Each one begins with {ይ} and ends in the sound u.")),
          A("Talk about somebody with respect through a whole story.", gap("My grandmother", "Keep the respect all the way through. Two words in the box are extra.", "አያቴ ገጠር ውስጥ ___። በልጅነታቸው በግ ___ ነበር። አሥራ አምስት ዓመት ሲሞላቸው ወደ ከተማ ___። አሁን ከእኛ ጋር ___።", [
            ["ተወለዱ", "1", "{ተወለዱ}: she was born, with respect.", "The start of a life."], ["ይጠብቁ", "2", "{ይጠብቁ ነበር}: she used to look after the sheep.", "What do children do with sheep?"], ["መጡ", "3", "{መጡ}: she came.", "She changed places."], ["ይኖራሉ", "4", "{ይኖራሉ}: she lives.", "This is about now."]],
            ["ተወለደች", "ትኖራለች"], "They are the everyday forms. The other verbs all have the respectful one.", "My grandmother was born in the countryside. In her childhood she looked after sheep. When she turned fifteen she came to the city. Now she lives with us."))
        ] },
        use: { what: "Speak to an older person with respect from the first word to the last.", steps: [
          A("Say it aloud, without time to plan.", aloud("You meet an older neighbour", "Speak to her with respect the whole time.", [
            ask("Ask how she spent the night.", "እንደምን አደሩ?", "Good morning."),
            ask("Ask where she was born.", "የት ተወለዱ?", "Where were you born?"),
            ask("Ask how many grandchildren she has.", "ስንት የልጅ ልጆች አሉዎት?", "How many grandchildren do you have?"),
            ask("Tell her to come in and sit down.", "ይግቡ፤ እዚህ ይቀመጡ።", "Come in; sit here."),
            sp("እማማ ወርቅነሽ", "ልጄ፣ ቡና ላፍላልሽ?", "My child, shall I make you coffee?", "እርስዎ ይቀመጡ፤ እኔ አፈላለሁ።", "You sit down; I'll make it.")
          ]), true)
        ] } },

      { title: "A question inside a sentence", es: "የት እንደሚኖሩ …", what: "{የት ይኖራሉ?} is a direct question. “May I ask where you live?” is softer, and it is how careful people ask about private things. You know {እንደ-} from “he said that …”; here it does a new job.",
        rule: { short: "Put a question inside a longer sentence, to ask softly or to say what you don't know.",
          when: "For personal questions, and after “I don't know”, “tell me”, “do you remember”.",
          how: ["**The question word** stays in front: {የት}, {መቼ}, {ማን}, {ለምን}.", "**Past:** {እንደ-} in front of the verb. {መቼ መጣ?} → {መቼ እንደመጣ}", "**Now or later:** {እንደሚ-}, and the long ending falls away. {የት ይኖራል?} → {የት እንደሚኖር}", "**“Is”** becomes {እንደሆነ}. **“There is”** becomes {እንዳለ}.", "**“Not”:** {እንደማ-} now, {እንዳል-} in the past.", "**The main verb** comes last: {አላውቅም}, {ይንገሩኝ}, {ልጠይቅዎት?}"],
          ex: [["የት **እንደተወለዱ** ልጠይቅዎት?", "May I ask where you were born?"], ["መቼ **እንደሆነ** አላስታውስም።", "I don't remember when it was."], ["ምን **እንደምትፈልጊ** ንገሪኝ።", "Tell me what you want."]] },
        explain: { what: "Know how a question goes inside a sentence, and what happens to its verb.", steps: [
          A("Notice questions that sit inside a longer sentence.", tap("Find it in the story", "Tap the line that fits.", [10, 19, 21, 22, 32], [
            ["May I ask you where your children are now?", 10, "{የት እንዳሉ ልጠይቅዎት?}"],
            ["Do you remember where the photo was taken?", 21, "{የት እንደተነሣ ያስታውሳሉ?}"],
            ["I don't remember when it was.", 22, "{መቼ እንደሆነ አላስታውስም።}"],
            ["Tell me when you will show me.", 32, "{መቼ እንደምታሳዪኝ ንገሪኝ።}"]])),
          A("See what is added in front of the verb, and what falls away.", anim("Tucking a question in", [
            ["q:መቼ v:ጀመረ?", "A direct question about the past: **when did it start?**", "መቼ ጀመረ?"], ["q:መቼ p:እንደ* v:ጀመረ", "Put **እንደ-** in front of the verb: **when it started**.", "መቼ እንደጀመረ"], ["q:መቼ p:እንደ v:ጀመረ m:አላውቅም*", "Now it fits into a sentence: **I don't know when it started.**", "መቼ እንደጀመረ አላውቅም"],
            ["q:የት v:ትኖሪ e:ያለሽ?", "A direct question about now: **where do you live?**", "የት ትኖሪያለሽ?"], ["q:የት p:እንደም* v:ትኖሪ", "The ending falls away, and **እንደም-** comes in front.", "የት እንደምትኖሪ"], ["q:የት p:እንደም v:ትኖሪ m:ንገሪኝ*", "**Tell me where you live.**", "የት እንደምትኖሪ ንገሪኝ"]])),
          A("See the past, the present, “is” and “not” in one place.", table("How it works", "The question word stays. The verb inside takes **እንደ-** in the past and **እንደሚ-** in the present.", ["the question", "inside a sentence", ""], [
            ["{መቼ ጀመረ?}", "{መቼ እንደጀመረ አላስታውስም።}", "I don't remember when it started."], ["{ለምን መጡ?}", "{ለምን እንደመጡ ይንገሩኝ።}", "Tell me why you came."], ["{የት ይኖራል?}", "{የት እንደሚኖር አላውቅም።}", "I don't know where he lives."], ["{ምን ትፈልጊያለሽ?}", "{ምን እንደምትፈልጊ ንገሪኝ።}", "Tell me what you want."], ["{ማን ነው?}", "{ማን እንደሆነ አላውቅም።}", "I don't know who he is."], ["{የት አሉ?}", "{የት እንዳሉ ልጠይቅዎት?}", "May I ask where they are?"], ["{ለምን አትመጪም?}", "{ለምን እንደማትመጪ ንገሪኝ።}", "Tell me why you aren't coming."]
          ], { warn: "{ነው} becomes {እንደሆነ}, and {አለ} becomes {እንዳለ}. With {ት-} verbs, {እንደሚ-} turns into {እንደም-}. With a “not” it is {እንደማ-} in the present and {እንዳል-} in the past: {ለምን እንዳልመጣ አላውቅም።} I don't know why he didn't come." })),
          A("Learn five ways to finish the sentence.", still("What comes after it", "Almost always one of these.", [["Tell me …", "… **ይንገሩኝ**።"], ["May I ask you …?", "… **ልጠይቅዎት**?"], ["Do you remember …?", "… **ያስታውሳሉ**?"], ["Do you know …?", "… **ያውቃሉ**?"], ["I don't know …", "… **አላውቅም**።"]])),
          A("Hear which question is inside.", items("Listen: what is it about?", "Listen, then choose.", [
            ml("ይቅርታ፣ ፖስታ ቤቱ የት እንደሆነ ያውቃሉ?", "What is the question?", ["Where the post office is", "When the post office opens", "Who works at the post office"], 0, "{የት እንደሆነ}: where it is."),
            ml("ስንት ልጆች እንዳሏት አልነገረችኝም።", "What didn't she say?", ["How old her children are", "How many children she has", "Where her children are"], 1, "{ስንት ልጆች እንዳሏት}: how many children she has."),
            ml("ለምን እንደተፋቱ መጠየቅ አልፈለግኩም።", "What did the person not want to ask?", ["When they married", "Where they live now", "Why they divorced"], 2, "{ለምን እንደተፋቱ}: why they divorced.")
          ]))
        ] },
        practice: { what: "Make these sentences yourself: past, present, “is” and “not”.", steps: [
          A("Decide: is it about the past or about now?", items("Which one is right?", "Choose the whole sentence.", [
            mc("I don't know where she lives.", ["{የት እንደኖረች አላውቅም።}", "{የት እንደምትኖር አላውቅም።}", "{የት ትኖራለች አላውቅም።}"], 1, "She lives there now, so {እንደም-}. The first one is about the past."),
            mc("Do you remember when he came?", ["{መቼ እንደመጣ ታስታውሻለሽ?}", "{መቼ እንደሚመጣ ታስታውሻለሽ?}"], 0, "He came: past, so {እንደ-}."),
            mc("Tell me who he is.", ["{ማን እንዳለ ንገሪኝ።}", "{ማን እንደሆነ ንገሪኝ።}"], 1, "{ነው} becomes {እንደሆነ}.")
          ])),
          A("Make the present form: the long ending goes, {እንደሚ-} comes.", fill("The present", "Finish the second sentence.", "የት ይኖራል? → የት ___ አላውቅም። · ምን ትፈልጊያለሽ? → ምን ___ ንገሪኝ። · መቼ ይመጣሉ? → መቼ ___ አላውቅም።", ["እንደሚኖር", "እንደምትፈልጊ", "እንደሚመጡ"], "The long ending falls away: {ይኖራል} → {እንደሚኖር}.")),
          A("Learn the two forms that change completely.", fill("Is, and is there", "Finish the second sentence.", "ማን ነው? → ማን ___ አላውቅም። · የት አለች? → የት ___ አላውቅም። · ማን ናቸው? → ማን ___ ንገሪኝ።", ["እንደሆነ", "እንዳለች", "እንደሆኑ"], "{ነው} → {እንደሆነ}, {ናቸው} → {እንደሆኑ}, {አለች} → {እንዳለች}.")),
          A("Build the whole sentence yourself.", items("Type the whole sentence", "Tuck the question in.", [
            ty("I don't remember when he came.", "መቼ መጣ?", "መቼ እንደመጣ አላስታውስም።", [], ["It is in the past, so {እንደ-}.", "{እንደመጣ}."], "{እንደ} + {መጣ}."),
            ty("I don't know where she works.", "የት ትሠራለች?", "የት እንደምትሠራ አላውቅም።", [], ["Begin with {የት}, end with {አላውቅም}.", "The verb is {እንደምትሠራ}."], "{እንደም} + {ትሠራ}. The {-ለች} at the end falls away."),
            ty("I don't know what his name is.", "ስሙ ማን ነው?", "ስሙ ማን እንደሆነ አላውቅም።", [], ["{ነው} changes.", "{ነው} → {እንደሆነ}."], "{እንደሆነ}: that he or it is."),
            ty("Tell me what you want. (with respect)", "ምን ይፈልጋሉ?", "ምን እንደሚፈልጉ ይንገሩኝ።", [], ["Present, so {እንደሚ-}.", "{እንደሚፈልጉ}."], "{እንደሚ} + {ፈልጉ}.")
          ]), true),
          A("Do the same with a “not” inside.", change("With a “not”", "Join the two sentences.", "ለምን አትመጪም? ንገሪኝ።", "There is a “not” inside.", "ለምን እንደማትመጪ ንገሪኝ።", [], "{አትመጪም} → {እንደማትመጪ}. The {-ም} at the end falls away too.")),
          A("Choose between past, present and “not” in a story.", gap("Where is Emama?", "A small story. Two words in the box are extra.", "እማማ ቤት የሉም። ራሔል የት ___ አታውቅም። ጎረቤቶቹን ጠየቀች፤ ግን ማንም መቼ ___ አላየም። አንድ ልጅ ግን ወዴት ___ ያውቅ ነበር፤ ገበያ ሄደው ነበር። ራሔል ለምን ስልካቸውን ___ ጠየቀቻቸው።", [
            ["እንዳሉ", "1", "{የት እንዳሉ}: where she is, with respect.", "From {አሉ}."], ["እንደወጡ", "2", "{መቼ እንደወጡ}: when she went out.", "She left the house."], ["እንደሄዱ", "3", "{ወዴት እንደሄዱ}: where she had gone to.", "{ወዴት} is “to where”."], ["እንዳልወሰዱ", "4", "{ለምን … እንዳልወሰዱ}: why she had not taken it.", "There is a “not” in this one."]],
            ["እንደምትሄድ", "እንደሆነ"], "{እንደምትሄድ} is present and without respect; {እንደሆነ} is from {ነው}.", "Emama is not at home. Rahel doesn't know where she is. She asked the neighbours, but nobody had seen when she went out. One child, though, knew where she had gone; she had gone to the market. Rahel asked her why she had not taken her phone."))
        ] },
        use: { what: "Ask a personal question softly.", steps: [
          A("Turn a direct question into a soft one, aloud.", aloud("Ask it more softly", "Turn each direct question into a soft one, with respect.", [
            sp("", "የት ተወለዱ?", "Where were you born?", "የት እንደተወለዱ ልጠይቅዎት?", "May I ask where you were born?"),
            sp("", "ባለቤትዎ መቼ አረፉ?", "When did your husband die?", "ባለቤትዎ መቼ እንዳረፉ ልጠይቅዎት?", "May I ask when your husband died?"),
            sp("", "ልጆችዎ ለምን አይመጡም?", "Why don't your children come?", "ልጆችዎ ለምን እንደማይመጡ ሊነግሩኝ ይችላሉ?", "Can you tell me why your children don't come?")
          ]), true)
        ] } },

      { title: "How long it has been", es: "ከመጣሁ … ሆነኝ", what: "You can say {ሁለት ቀን ሆኖኛል}. Now add what it has been since: “it has been two years since I came”. Neighbours, aunts and old friends all ask it.",
        rule: { short: "Say how much time has passed since something happened.",
          when: "When people ask how long you have been here, been married, or not seen someone.",
          how: ["**Since:** {ከ-} in front of the past verb: {ከመጣሁ}. Before {አ-} it becomes {ካ-}: {ካገባሁ}.", "**The time:** {ሁለት ዓመት}.", "**It has been:** {ሆነ} for the same person: {ሆነኝ} me, {ሆነሽ} you, {ሆነዎት} you with respect, {ሆነው} him, {ሆናት} her, {ሆነን} us, {ሆናቸው} them.", "**With a “not”:** leave out {ከ-} and use {ሳይ-}, “without”. {ሳይደውል ሁለት ቀን ሆነው።} He hasn't phoned for two days."],
          ex: [["**ከመጣሁ** ሁለት ዓመት **ሆነኝ**።", "It has been two years since I came."], ["**ካገቡ** ስንት ዓመት **ሆነዎት**?", "How many years has it been since you married?"], ["እኅቴ **ከተመረቀች** አንድ ወር **ሆናት**።", "It has been a month since my sister graduated."]] },
        explain: { what: "Know the three parts: since when, how much time, and whose time it is.", steps: [
          A("Notice the two ends of the sentence: “since” and “it has been”.", tap("Find it in the story", "Tap the line that fits.", [9, 25, 26, 29, 33], [
            ["It is twenty years since my husband passed away.", 9, "{ካረፉ … ሆናቸው}."],
            ["How many years has it been since you married?", 25, "{ካገቡ … ሆነዎት?}"],
            ["It has been fifty-four years since I married.", 26, "{ካገባሁ … ሆነኝ}."],
            ["It has been a long time since I left home.", 33, "{ከወጣሁ ብዙ ጊዜ ሆነኝ}."]])),
          A("See the three parts, one at a time.", anim("Built in three parts", [
            ["v:መጣሁ", "**I came.**", "መጣሁ"], ["p:ከ* v:መጣሁ", "Put **ከ-** in front: **since I came**.", "ከመጣሁ"], ["p:ከ v:መጣሁ t:ሁለት_ዓመት*", "Then the time.", "ከመጣሁ ሁለት ዓመት"], ["p:ከ v:መጣሁ t:ሁለት_ዓመት h:ሆነኝ*", "And whose time it is: **it has been two years since I came.**", "ከመጣሁ ሁለት ዓመት ሆነኝ"],
            ["p:ከ v:መጣች* t:ሁለት_ዓመት h:ሆናት*", "For another person, both ends change: **since she came**.", "ከመጣች ሁለት ዓመት ሆናት"], ["p:ሳት* v:መጣ* t:ሁለት_ዓመት h:ሆናት", "With a “not”, **without her coming**: she hasn't come for two years.", "ሳትመጣ ሁለት ዓመት ሆናት"]])),
          A("See that both ends change with the person.", table("The person appears twice", "Once in the verb, once on {ሆነ}.", ["", "since …", "it has been …"], [
            ["I came", "{ከመጣሁ}", "{ሁለት ዓመት ሆነኝ።}"], ["you (f.) came", "{ከመጣሽ}", "{ሁለት ዓመት ሆነሽ።}"], ["you came, with respect", "{ከመጡ}", "{ሁለት ዓመት ሆነዎት።}"], ["he came", "{ከመጣ}", "{ሁለት ዓመት ሆነው።}"], ["she came", "{ከመጣች}", "{ሁለት ዓመት ሆናት።}"], ["we came", "{ከመጣን}", "{ሁለት ዓመት ሆነን።}"], ["they came", "{ከመጡ}", "{ሁለት ዓመት ሆናቸው።}"]
          ], { warn: "Before {አ-}, {ከ} becomes {ካ-}: {ካገባሁ}, since I married; {ካደገ}, since he grew up." })),
          A("Learn how to say that something has not happened for a while.", still("With a “not” in it", "“He hasn't phoned for two days” is said as “it has been two days without him phoning”. {ሳይ-} is for him, {ሳት-} for her, {ሳል-} for me.", [["He hasn't phoned for two days.", "**ሳይደውል** ሁለት ቀን ሆነው።"], ["She hasn't slept for three nights.", "**ሳትተኛ** ሦስት ሌሊት ሆናት።"], ["I haven't seen her for a long time.", "**ሳላያት** ብዙ ጊዜ ሆነኝ።"]], { teacher: true })),
          A("Hear what the time is counted from.", items("Listen: since what?", "Listen, then choose.", [
            ml("ካገባን አሥር ዓመት ሆነን።", "What has it been ten years since?", ["We got married", "We came here", "We divorced"], 0, "{ካገባን}: since we married."),
            ml("እኅቴ ከተመረቀች አንድ ወር ሆናት፤ ግን ሥራ አላገኘችም።", "What happened a month ago?", ["The sister found work", "The sister graduated", "The sister moved"], 1, "{ከተመረቀች}: since she graduated."),
            ml("ወንድሜ ሳይደውል ሁለት ሳምንት ሆነው።", "What is the matter?", ["The brother phones too often", "The brother left two weeks ago", "The brother hasn't phoned for two weeks"], 2, "{ሳይደውል}: without him phoning.")
          ]))
        ] },
        practice: { what: "Say how long it has been, for any person.", steps: [
          A("Choose the form of {ሆነ} that fits the person.", items("Whose time is it?", "Choose the ending that fits.", [
            mc("It has been two years since she came.", ["{ሆነኝ}", "{ሆናት}", "{ሆነው}"], 1, "She: {ከመጣች … ሆናት}.", { line: "ከመጣች ሁለት ዓመት ___።" }),
            mc("It has been a week since we met.", ["{ሆነን}", "{ሆናቸው}", "{ሆነሽ}"], 0, "We: {ከተገናኘን … ሆነን}.", { line: "ከተገናኘን አንድ ሳምንት ___።" }),
            mc("How many years has it been since you retired? (with respect)", ["{ሆነሽ}", "{ሆነው}", "{ሆነዎት}"], 2, "With respect: {ሆነዎት}.", { line: "ጡረታ ከወጡ ስንት ዓመት ___?" })
          ])),
          A("Make both ends agree.", fill("Now both ends", "Fill in “since” and “it has been”.", "he came, one year: ___ አንድ ዓመት ___ · she was born, three months: ___ ሦስት ወር ___", ["ከመጣ", "ሆነው", "ከተወለደች", "ሆናት"], "The person has to be the same in both places.")),
          A("Build the whole sentence yourself.", items("Type it", "Use {ከ-} and {ሆነ}.", [
            ty("It has been five years since I came.", "___", "ከመጣሁ አምስት ዓመት ሆነኝ።", [], ["Three parts: since I came, five years, it has been for me.", "{ከመጣሁ … ሆነኝ}"], "{ከመጣሁ አምስት ዓመት ሆነኝ}."),
            ty("It has been three years since she got married.", "___", "ካገባች ሦስት ዓመት ሆናት።", [], ["Before {አ}, {ከ} becomes {ካ}.", "{ካገባች … ሆናት}"], "{ካገባች}: since she married."),
            ty("How many years has it been since you came? (with respect)", "___", "ከመጡ ስንት ዓመት ሆነዎት?", [], ["{ከመጡ} first, then “how many years”.", "It ends in {ሆነዎት?}"], "{ከመጡ … ሆነዎት?}")
          ]), true),
          A("Say how long something has not happened.", change("With a “not”", "Say how long it has been.", "ዳዊት ለሦስት ሳምንት አልደወለም።", "Dawit hasn't phoned for three weeks.", "ዳዊት ሳይደውል ሦስት ሳምንት ሆነው።", [], "{አልደወለም} → {ሳይደውል}: without him phoning.")),
          A("Keep track of the person while the story moves between people.", gap("Emama in numbers", "Two words in the box are extra.", "እማማ ወርቅነሽ አዲስ አበባ ___ ሃምሳ አራት ዓመት ሆናቸው። ባለቤታቸው ___ ሃያ ዓመት ሆናቸው። ዳዊት ጅማ መኖር ___ አሥር ዓመት ሆነው። እናቱን ___ ግን ሦስት ወር ሆነው።", [
            ["ከመጡ", "1", "{ከመጡ}: since she came, with respect.", "She was eighteen then."], ["ካረፉ", "2", "{ካረፉ}: since he passed away.", "A sad date."], ["ከጀመረ", "3", "{መኖር ከጀመረ}: since he began to live there.", "The start of something."], ["ካየ", "4", "{እናቱን ካየ}: since he saw his mother.", "He hasn't visited for three months."]],
            ["ከመጣሁ", "ካገባች"], "{ከመጣሁ} is about me, and {ካገባች} is about a “she” without respect.", "It has been fifty-four years since Emama Workinesh came to Addis Ababa. It has been twenty years since her husband died. It has been ten years since Dawit began living in Jimma. But it has been three months since he saw his mother."))
        ] },
        use: { what: "Say how long it has been for the things in your own life.", steps: [
          A("Answer the question people will really ask you.", aloud("Answer about yourself", "Answer aloud with a real number, then compare.", [
            sp("ማርታ", "አማርኛ መማር ከጀመርሽ ስንት ዓመት ሆነሽ?", "How many years has it been since you started learning Amharic?", "ከጀመርኩ ሁለት ዓመት ሆነኝ።", "It has been two years since I started."),
            sp("እማማ ወርቅነሽ", "ወላጆችሽን ካየሽ ስንት ጊዜ ሆነሽ?", "How long has it been since you saw your parents?", "ካየኋቸው ስድስት ወር ሆነኝ።", "It has been six months since I saw them."),
            sp("ራሔል", "እዚህ ሠፈር መኖር ከጀመርሽ ስንት ጊዜ ሆነሽ?", "How long has it been since you began living in this neighbourhood?", "እዚህ መኖር ከጀመርኩ አንድ ዓመት ተኩል ሆነኝ።", "It has been a year and a half since I began living here.")
          ]), true),
          A("Use it for true facts about you.", open("Five dates in my life", "Write five sentences about your life with {ከ-} and {ሆነ}.", "ከተወለድኩ ሠላሳ ዓመት ሆነኝ።\nከተመረቅኩ ስምንት ዓመት ሆነኝ።\nሥራ ከጀመርኩ ስድስት ዓመት ሆነኝ።\nአማርኛ መማር ከጀመርኩ ሁለት ዓመት ሆነኝ።\nእናቴን ካየሁ አምስት ወር ሆነኝ።", "It has been thirty years since I was born, eight since I graduated, six since I started work, two since I started learning Amharic, and five months since I saw my mother.", ["Five sentences", "The same person at both ends", "At least one with {ካ-}"]))
        ] } },

      { title: "All three together", es: "አንድ ላይ", mixed: true, what: "Nothing new. In a real conversation nobody tells you which point you need, so here you choose. If one gives you trouble, go back to that point.",
        practice: { what: "Choose the right point yourself.", steps: [
          A("Notice a wrong form. Each answer tells you which point it belongs to.", items("Which sentence has a mistake?", "Two are fine. Tap the one that is wrong.", [
            mc("You are talking to Emama.", ["{የት ተወለዱ?}", "{ልጆችዎ ደህና ናቸው?}", "{ቡና ትፈልጊያለሽ?}"], 2, "Grammar 1. To Emama: {ቡና ይፈልጋሉ?}"),
            mc("Questions inside a sentence.", ["{ማን እንደነው አላውቅም።}", "{መቼ እንደመጣ አላውቅም።}", "{የት እንደምትኖሪ ንገሪኝ።}"], 0, "Grammar 2. {ነው} becomes {እንደሆነ}: {ማን እንደሆነ አላውቅም።}"),
            mc("How long it has been.", ["{ከመጣሁ ሁለት ዓመት ሆነኝ።}", "{ከመጣች ሁለት ዓመት ሆነኝ።}", "{ካገባን ሁለት ዓመት ሆነን።}"], 1, "Grammar 3. She at one end and I at the other: {ከመጣች … ሆናት}."),
            mc("About your grandfather, with respect.", ["{አያቴ አስተማሪ ነበሩ።}", "{አያቴ ተረት ይወዱ ነበር።}", "{አያቴ ጡረታ ከወጡ አሥር ዓመት ሆነው።}"], 2, "Grammar 1 and 3. With respect at both ends: {ከወጡ … ሆናቸው}.")
          ])),
          A("Choose the right point for each gap in a conversation.", gap("At Ato Bekele's gate", "Shifin meets a new neighbour. Two words in the box are extra.", "ሽፍን፦ አባቴ፣ ስምዎ ማን ___ ልጠይቅዎት?\nአቶ በቀለ፦ በቀለ እባላለሁ።\nሽፍን፦ እዚህ ሠፈር መኖር ___ ስንት ጊዜ ሆነዎት?\nአቶ በቀለ፦ ገና አንድ ወር ሆነኝ።\nሽፍን፦ ልጆችዎ የት ___ ይንገሩኝ።\nአቶ በቀለ፦ ውጭ አገር ናቸው።\nሽፍን፦ የሚናፍቁዎት ___።", [
            ["እንደሆነ", "1", "{ማን እንደሆነ}: who it is, that is, what your name is.", "From {ነው}."], ["ከጀመሩ", "2", "{ከጀመሩ … ሆነዎት?}: since you began, with respect.", "Since …"], ["እንዳሉ", "3", "{የት እንዳሉ}: where they are.", "From {አሉ}."], ["ይመስለኛል", "4", "{ይመስለኛል}: I think.", "She has understood a feeling."]],
            ["እንደሆንሽ", "ከጀመርሽ"], "Both are for a woman friend, not for Ato Bekele.", "Shifin: Father, may I ask what your name is? Ato Bekele: I'm called Bekele. Shifin: How long has it been since you began living in this neighbourhood? Ato Bekele: Only a month. Shifin: Tell me where your children are. Ato Bekele: They are abroad. Shifin: I think you miss them."), true),
          A("Put all three points into one sentence.", change("Softer, please", "Make this one soft question to Ato Bekele, with {ልጠይቅዎት}.", "ጡረታ ከወጡ ስንት ዓመት ሆነዎት?", "The verb inside is {ሆነዎት}.", "ጡረታ ከወጡ ስንት ዓመት እንደሆነዎት ልጠይቅዎት?", [], "All three points in one sentence: {ከወጡ}, {እንደሆነዎት}, {ልጠይቅዎት}. It is right, but formal. In everyday talk people say {ይቅርታ፣ ጡረታ ከወጡ ስንት ዓመት ሆነዎት?}")),
          A("Understand sentences that use two points at once.", items("Listen, and understand all of it", "Longer sentences. Listen twice before you choose.", [
            ml("አያቴ መቼ እንደተወለዱ በትክክል አያውቁም፤ ግን ካገቡ ስድሳ ዓመት ሆናቸው።", "What does the grandparent not know?", ["When they married", "Their exact date of birth", "How many children they have"], 1, "{መቼ እንደተወለዱ … አያውቁም}. The sixty years are since the wedding."),
            ml("ጎረቤቴ ለምን እንደማይወጡ ጠየቅኳቸው፤ ባለቤታቸው ካረፉ ገና አንድ ወር ሆናቸው።", "Why does the neighbour stay at home?", ["The neighbour is ill", "The neighbour is retired", "The neighbour's husband or wife died a month ago"], 2, "{ባለቤታቸው ካረፉ ገና አንድ ወር ሆናቸው።}"),
            ml("ማርታ ሳትደውል ሁለት ሳምንት ሆናት። የት እንዳለች ታውቂያለሽ?", "What does the speaker want to know?", ["Where Martha is", "When Martha phoned", "Why Martha is angry"], 0, "{የት እንዳለች}: where she is.")
          ]))
        ] } }
    ],
    talk: {
      what: "Goal: use the words and the three grammar points together, in real conversations. No new grammar here.",
      units: [
        { id: "interview-neighbour", title: "Get to know a neighbour", on: [1, 2], what: "Interview Ato Bekele, who has moved in next door. Ask with respect, listen, and note what he says.", steps: [
          A("Find out five things about Ato Bekele, with respect in every question.", interview("A new neighbour", { setting: "A gate in Bole, Saturday morning. Ato Bekele is about sixty-five.", patient: "አቶ በቀለ", chartTitle: "About Ato Bekele", intro: "Ask each question aloud, with respect. Every time you play this, he gives different answers.",
            goals: [
              ["where he was born.", ["የት ተወለዱ?", "የት እንደተወለዱ ልጠይቅዎት?"], "Born in", ["Dire Dawa", "a village near Hawassa", "Addis Ababa"], [["ድሬዳዋ ነው የተወለድኩት፤ ግን ያደግኩት እዚህ ነው።", "I was born in Dire Dawa, but I grew up here.", 0], ["ሐዋሳ አጠገብ አንድ ትንሽ መንደር ውስጥ።", "In a small village near Hawassa.", 1], ["እዚሁ አዲስ አበባ፣ አራት ኪሎ።", "Right here in Addis Ababa, at Arat Kilo.", 2]], "{እንደተወለዱ ልጠይቅዎት?} is the softer way."],
              ["how many children he has.", ["ስንት ልጆች አሉዎት?"], "Children", ["three, all married", "two, twins", "none"], [["ሦስት። ሁሉም አግብተዋል።", "Three. All of them are married.", 0], ["ሁለት፤ መንታ ናቸው።", "Two; they are twins.", 1], ["ልጅ የለኝም፤ ግን የወንድሜን ልጆች አሳድጌያለሁ።", "I have no children, but I brought up my brother's children.", 2]]],
              ["who he lives with.", ["ከማን ጋር ይኖራሉ?", "ከማን ጋር እንደሚኖሩ ይንገሩኝ።"], "Lives with", ["his wife", "alone", "his eldest daughter"], [["ከባለቤቴ ጋር። ካገባን አርባ ዓመት ሆነን።", "With my wife. It has been forty years since we married.", 0], ["ለብቻዬ ነው የምኖረው። ለምጄዋለሁ።", "I live alone. I have got used to it.", 1], ["ከበኩር ልጄ ጋር። እሷ ናት የምትንከባከበኝ።", "With my first-born. She is the one who looks after me.", 2]]],
              ["whether he still works.", ["አሁንም ይሠራሉ?"], "Work", ["retired last year", "still works", "stopped because of illness"], [["አይ፣ ባለፈው ዓመት ጡረታ ወጣሁ።", "No, I retired last year.", 0], ["አዎ፣ ትንሽ ሱቅ አለኝ።", "Yes, I have a small shop.", 1], ["ከታመምኩ በኋላ ሥራ አቆምኩ።", "I stopped working after I fell ill.", 2]]],
              ["what he misses most.", ["በጣም የሚናፍቅዎት ምንድን ነው?"], "Misses", ["his friends at work", "the food of his birthplace", "his grandchildren"], [["የሥራ ባልደረቦቼ።", "My colleagues.", 0], ["የተወለድኩበት አገር ምግብ።", "The food of the place where I was born.", 1], ["የልጅ ልጆቼ። ውጭ አገር ነው ያሉት።", "My grandchildren. They are abroad.", 2]], "A question like this opens a real conversation."]
            ] }), true)
        ] },
        { id: "answers", title: "They ask you", on: [1], what: "Answer the questions people will ask about you and your family.", steps: [
          A("Answer personal questions without stopping to plan.", aloud("Questions about you", "Answer aloud with something true.", [
            sp("እማማ ወርቅነሽ", "ያላገባሽው ለምንድን ነው?", "Why haven't you married?", "ገና ጊዜው አልደረሰም፤ ሥራዬን እወዳለሁ።", "The time hasn't come yet; I love my work."),
            sp("አቶ በቀለ", "ቤተሰቦችሽ አይናፍቁሽም?", "Don't you miss your family?", "በጣም ይናፍቁኛል፤ ግን በየሳምንቱ እንነጋገራለን።", "I miss them very much, but we talk every week."),
            sp("ራሔል", "አማርኛ የት ተማርሽ?", "Where did you learn Amharic?", "እዚህ አዲስ አበባ ተማርኩ፤ ጎረቤቶቼም ይረዱኛል።", "I learned it here in Addis Ababa, and my neighbours help me."),
            sp("አቶ በቀለ", "አያቶችሽ አሁንም አሉ?", "Are your grandparents still alive?", "አንዷ አያቴ አሁንም አሉ፤ ሰማንያ ዓመታቸው ነው።", "One of my grandmothers is still alive; she is eighty."),
            sp("እማማ ወርቅነሽ", "እናትሽ ምን ዓይነት ሰው ናቸው?", "What kind of person is your mother?", "ደግና ትዕግሥተኛ ናቸው፤ ግን ትንሽ ይጨነቃሉ።", "She is kind and patient, but she worries a little.")
          ]))
        ] },
        { id: "interpret", title: "Interpreting", on: [1, 2, 3], what: "Stand between two people and put each line into the other language.", steps: [
          A("Carry the meaning across, and keep the respect.", interpret("Your mother meets Emama", "Your mother is visiting from Denver. Speak as if you were the person: say “I”, not “she says”.", [
            ["Your mother", "ልጄን ስለተንከባከቡልኝ አመሰግናለሁ።", "Thank you for looking after my daughter.", "am"],
            ["እማማ ወርቅነሽ", "እሷም ትንከባከበኛለች። እንደ ልጄ ናት።", "She looks after me, too. She is like my own child.", "en"],
            ["Your mother", "እዚህ ስንት ዓመት እንደኖሩ ልጠይቅዎት?", "May I ask how many years you have lived here?", "am"],
            ["እማማ ወርቅነሽ", "እዚህ ቤት ከገባሁ አርባ ዓመት ሆነኝ። ልጆቼ ሁሉ ያደጉት እዚህ ነው።", "It has been forty years since I moved into this house. All my children grew up here.", "en"],
            ["Your mother", "ልጄ ስትታመም ማን እንደሚንከባከባት አላውቅም ነበር። አሁን ግን አልጨነቅም።", "I didn't know who looked after my daughter when she was ill. But now I don't worry.", "am"],
            ["እማማ ወርቅነሽ", "እናት ሁልጊዜ ትጨነቃለች። እኔም ልጆቼ የት እንዳሉ ሳላውቅ አልተኛም።", "A mother always worries. I don't sleep either until I know where my children are.", "en"]
          ]))
        ] },
        { id: "roleplay", title: "Role-play", on: [1, 2, 3], what: "Lead two conversations. Decide what to say, say it aloud, then hear a model.", steps: [
          A("Show an older person that you care, and offer help.", role("Coffee at Ato Bekele's", "Your new neighbour has invited you in. Speak with respect.", "አቶ በቀለ", {
            start: ["እንኳን ደህና መጣሽ፣ ልጄ። ግቢ፣ ተቀመጪ።", "Welcome, my child. Come in, sit down.", ["Thank him, and ask him to sit down too.", "አመሰግናለሁ፣ አባቴ። እርስዎም ይቀመጡ።", "talk"]],
            talk: ["ባለቤቴ ሆስፒታል ናት። ዛሬ ለብቻዬ ነኝ።", "My wife is in hospital. Today I am alone.", ["Say you are sorry, and ask softly what happened to her.", "በጣም አዝናለሁ። ምን እንደሆኑ ልጠይቅዎት?", "ill"], ["Ask how long she has been in hospital.", "ሆስፒታል ከገቡ ስንት ቀን ሆናቸው?", "long"]],
            ill: ["ወድቃ እግሯ ተሰበረ። አሁን ግን ተሽሏታል።", "She fell and broke her leg. But she is better now.", ["Ask how long she has been in hospital.", "ሆስፒታል ከገቡ ስንት ቀን ሆናቸው?", "long"]],
            long: ["አራት ቀን ሆናት። ቤቱ ባዶ ሆነብኝ።", "Four days. The house feels empty to me.", ["Say you think he misses her.", "የሚናፍቁዎት ይመስለኛል።", "miss"], ["Ask who is looking after him.", "እርስዎን ማን እየተንከባከበዎት ነው?", "care"]],
            miss: ["እውነትሽን ነው። አርባ ዓመት አብረን ኖረናል።", "You're right. We have lived together for forty years.", ["Offer to cook lunch tomorrow, and tell him not to worry.", "ነገ ምሳ እኔ እሠራለሁ። አይዞዎት።", "end"]],
            care: ["ማንም። ልጆቼ ውጭ አገር ናቸው።", "Nobody. My children are abroad.", ["Offer to cook lunch tomorrow, and tell him not to worry.", "ነገ ምሳ እኔ እሠራለሁ። አይዞዎት።", "end"]],
            end: ["እግዚአብሔር ይስጥልኝ፣ ልጄ። ከሩቅ ዘመድ የቅርብ ጎረቤት ይሻላል ይባላል።", "Thank you, my child. They say a neighbour nearby is better than a relative far away."]
          }), true),
          A("Speak politely to somebody you can't see, about somebody you respect.", role("The son on the telephone", "You are at Emama's while she is out. The telephone rings. It is a man of about fifty, so be polite.", "ዳዊት", {
            start: ["ጤና ይስጥልኝ። እናቴ አሉ?", "Hello. Is my mother there?", ["Ask softly who is speaking.", "ይቅርታ፣ ማን እንደሆኑ ልጠይቅዎት?", "who"]],
            who: ["ዳዊት ነኝ፤ የበኩር ልጃቸው። አንቺስ?", "I'm Dawit, her first-born. And you?", ["Say you are her neighbour, and that it has been a year since you began living here.", "ጎረቤታቸው ነኝ። እዚህ መኖር ከጀመርኩ አንድ ዓመት ሆነኝ።", "where"]],
            where: ["አዎ፣ ስለ አንቺ ነግረውኛል! የት ሄዱ?", "Yes, she has told me about you! Where has she gone?", ["Say you don't know where she went; perhaps she is at church.", "የት እንደሄዱ አላውቅም። ምናልባት ቤተክርስቲያን ናቸው።", "well"]],
            well: ["ደህና ናቸው? ካየኋቸው ሦስት ወር ሆነኝ።", "Is she well? It has been three months since I saw her.", ["Say she is well, but she misses him very much.", "ደህና ናቸው፤ ግን እርስዎ በጣም ናፍቀዋቸዋል።", "back"], ["Say she is a little tired; it would be good if he came.", "ትንሽ ደክሟቸዋል። ቢመጡ ጥሩ ነው።", "back"]],
            back: ["እኔም ይናፍቁኛል። መቼ እንደሚመለሱ ታውቂያለሽ?", "I miss her, too. Do you know when she will be back?", ["Say you don't know when, but you will tell her that he phoned.", "መቼ እንደሚመለሱ አላውቅም፤ ግን እንደደወሉ እነግራቸዋለሁ።", "end"]],
            end: ["እግዚአብሔር ይስጥልኝ። በዚህ ወር መጨረሻ እመጣለሁ።", "Thank you. I'll come at the end of this month."]
          }))
        ] },
        { id: "write", title: "Write it", on: [1, 2, 3], what: "Write a short text about someone older than you, with everything from this lesson.", steps: [
          A("Tell somebody's life with all three grammar points.", write("Someone I respect", "Write six to eight sentences about an older person in your family: where they were born, how they grew up, whom they brought up, how long it has been since something important. Keep the respectful form all the way through.",
            "አያቴ የተወለዱት ገጠር ውስጥ ነው። አሥር ዓመት ሲሞላቸው ወደ ከተማ መጡ። አያቴ አራት ልጆች አሳድገዋል፤ ሁለቱ መንታ ናቸው። ሥራቸውን በጣም ይወዱ ነበር። ጡረታ ከወጡ አሥራ አምስት ዓመት ሆናቸው። አሁን ከአክስቴ ጋር ይኖራሉ። መቼ እንደምጠይቃቸው ሁልጊዜ ይጠይቁኛል።", "My grandparent was born in the countryside. At the age of ten they came to the city. They brought up four children; two are twins. They loved their work very much. It has been fifteen years since they retired. Now they live with my aunt. They always ask me when I will visit them.",
            ["The respectful form in every verb about them", "At least one {ከ… ሆናቸው}", "At least one question inside a sentence, with {እንደ-}", "Four or more new words from this lesson"]))
        ] },
        { id: "sounds", title: "Pronunciation: popped and plain", focus: "Pronunciation only. No grammar here.", what: "Separate from the rest of the lesson. The popped consonants change the word: mix them up and a quarrel becomes a worm.", steps: [
          A("Learn what your throat does.", note("How to make a popped sound", [["ጠ ቀ ጨ ጸ", "Close your throat for a moment, as in the middle of “uh-oh”. Build up a little pressure and let the consonant pop, with no breath after it. Hold a hand in front of your mouth: with {ተ} and {ከ} you feel air, with {ጠ} and {ቀ} almost none."]], [
            mc("Your hand is in front of your mouth. With which letter do you feel almost no air?", ["{ተ}", "{ጠ}", "{ከ}"], 1, "{ጠ} is popped: the throat is closed, so there is no breath after it.")
          ])),
          A("Hear the difference between popped and plain.", pairs("Which one did you hear?", "One word of each pair is played. The only difference is plain or popped.", [["መታ", "መጣ", "he hit", "he came"], ["ትል", "ጥል", "a worm", "a quarrel"], ["ምት", "ምጥ", "a beat (of the heart)", "labour pains"], ["ከዳ", "ቀዳ", "he betrayed", "he poured"], ["ኮዳ", "ቆዳ", "a water flask", "skin"]])),
          A("Make the difference yourself.", echo("Say it back", "Listen, repeat, record yourself, then compare. The popped sounds are in **bold**.", [
            ["**ቆ**ዳዬን አመመኝ።", "My skin hurts.", "One pop, right at the start."],
            ["ምጥ ከጀመረ ስንት ሰዓት ሆነ?", "How many hours since labour began?", "{ጥ} at the end of a word: stop, then a small pop."],
            ["ጠዋት ቡና **ቀ**ዳሁለት።", "In the morning I poured him coffee.", "Two pops: {ጠ} and {ቀ}."],
            ["ጥል አልወድም።", "I don't like quarrels.", "Say {ትል} and you have a worm."]
          ])),
          A("Know that some words differ only in length.", Object.assign(table("Long and short: what the letters don't show", "Hold the consonant a little longer and the word can change. The spelling is the same, so you learn it by ear.", ["written", "short", "long (hold it)"], [
            ["{አለ}", "he said (ale)", "there is (alle)"], ["{ገና}", "still, not yet (gena)", "Christmas (genna)"], ["{ዋና}", "swimming (wana)", "main, chief (wanna)"]
          ], { warn: "The computer voice can get these wrong. Ask your teacher to say each pair, and repeat after them." }), { teacher: true }))
        ] }
      ]
    }
  });
})(window.Kit);