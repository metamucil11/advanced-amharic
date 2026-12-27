/* Lesson 5 · Letters, stories, blessings.
   New grammar: so that, so that not; acting as if, and it seems; blessings and comfort.
   The fable is an old one that everybody may use; the wording is our own. The opening and closing
   words of a tale are traditional. needsReview marks what a teacher should confirm. */
(function (K) {
  const { anim, w, mc, tf, tfl, ml, ty, sp, ask, items, gap, tap, still, table, aloud, frame, write, scene, role, interview, interpret, fill, change, gloss, over, note } = K;
  const A = K.aim;
  const LETTER = "ውድ ሽፍን፣ እንዴት ነሽ? እንዳትጨነቂ ብዬ ነው የምጽፍልሽ። ባሕር ዳር በሰላም ደርሻለሁ። አውቶቡሱ ውስጥ አጠገቤ የተቀመጠው ሰው ብዙ ያወራ ነበር፤ ስለዚህ እንደተኛሁ ሆንኩ! የቤቴን ቁልፍ ቤትሽ ረስቻለሁ። ጎረቤቴ አበቦቼን ውኃ እንዲያጠጡልኝ ቁልፉን ስጪልኝ። እግዚአብሔር ይባርክሽ። ጓደኛሽ፣ ቤዛ።";
  const LETTER_EN = "Dear Shifin, how are you? I'm writing to you so that you don't worry. I have arrived safely in Bahir Dar. The man who sat beside me on the bus talked a lot, so I pretended to be asleep! I have left my house key at your place. Give the key to my neighbour for me, so that he waters my flowers. God bless you. Your friend, Beza.";
  const BEZA = { who: "ቤዛ" };

  K.lesson({
    number: 5, rev: 1, part: "everyday",
    titleEs: "ደብዳቤና ተረት", titleEn: "Letters, stories, blessings",
    subtitle: "A letter that is hard to write, and a tale about a lion who isn't ill. Saying why you do something, seeing through people who pretend, and finding the right words when words are hard.",
    goal: "By the end you can write a warm letter, tell a short tale, and say the right words when somebody is ill, sad, grateful or leaving.",
    goals: [
      ["I can say what something is for, or what it should prevent.", "እንዳልረሳ ጻፍኩት።"],
      ["I can say that somebody is pretending, or only seems to be something.", "እንዳላየ ሆነ።"],
      ["I can bless, comfort and thank people.", "እግዚአብሔር ያጽናሽ።"],
      ["I can begin and end a letter.", "ውድ አስቴር፣ … አክባሪሽ።"],
      ["I can tell a short tale from beginning to end.", "በድሮ ጊዜ አንድ አንበሳ ነበር።"]
    ],
    known: {
      better: ["It would be better if", 0, "The “if” form with {ይሻላል}.", "ወደ እኔ **ብትመጪ ይሻላል**።", "It would be better if you came to me.", 2],
      noun: ["His coming", 0, "The “to” form with an owner.", "የባለቤትሽን **መሞት** ሰማሁ።", "I heard of your husband's death.", 3],
      until: ["Until", 0, "{እስክ-} or {እስኪ-} on the verb, with {ድረስ}.", "**እስክንገናኝ ድረስ** ጤና ይስጥሽ።", "May God give you health until we meet.", 4],
      respect: ["Speaking with respect", 0, "The “they” form for one person.", "ቀስ ብለው **ይናገሩ**።", "Please speak slowly."],
      having: ["Having done", 10, "The first of two things that happened.", "በሩ ላይ **ቆማ** ጠየቀችው።", "Standing at the door, she asked him."],
      let: ["Let him, let it", 9, "{ይ-} for he or it.", "የሚያስፈራ **ይሁን**።", "Let it be a frightening one."]
    },
    uses: {
      vocabulary: { points: [], note: "No new grammar here. These are the words of letters, tales and comfort.", known: ["having", "until"] },
      story: { points: [1, 2, 3], note: "You will hear all three new points. Each conversation ends with a short overview of where they were.", known: ["better", "noun", "until", "respect", "having", "let"] },
      together: { points: [1, 2, 3], note: "“So that” gives the reason for a letter. “As if” makes a tale funny. The blessings open and close almost everything.", known: ["respect", "until"] }
    },
    words: [
      { title: "letters and books", what: "Start here. {ደብዳቤ}, {ደራሲ} and {ግጥም} you already know.", decks: [
        { title: "A letter", words: [
          w("ውድ", "dear; expensive", "adjective", { note: "At the top of a letter: {ውድ አስቴር}. In a shop: {ውድ ነው}, it is expensive." }),
          w("ቃል", "a word; a promise", "noun", { example: ["ቃል ገባሁ።", "I gave my word."] }),
          w("አድራሻ", "an address", "noun"),
          w("መልእክት", "a message", "noun"),
          w("ሰላምታ", "greetings", "noun"),
          w("ናፍቆት", "longing for somebody", "noun", { note: "From {ናፈቀ}: {ናፈቅሽኝ}, I miss you." }),
          w("ምስጋና", "thanks", "noun"),
          w("አክባሪሽ", "yours respectfully (to a woman)", "phrase", { note: "It closes a letter. To a man {አክባሪህ}, with respect {አክባሪዎ}." }),
          w("መነጽር", "glasses", "noun"),
          w("ስሕተት", "a mistake", "noun"),
          w("ቀደደ", "to tear", "verb")
        ] },
        { title: "Books and tales", words: [
          w("ምዕራፍ", "a chapter", "noun"),
          w("ገጸ ባሕርይ", "a character in a story", "noun"),
          w("ትርጉም", "meaning; a translation", "noun"),
          w("ተረጎመ", "to translate, to interpret", "verb"),
          w("ምሳሌያዊ አነጋገር", "a proverb, a saying", "noun"),
          w("አንበሳ", "a lion", "noun"),
          w("ቀበሮ", "a fox", "noun"),
          w("ጅብ", "a hyena", "noun"),
          w("ዋሻ", "a cave", "noun"),
          w("ዱካ", "a track, a footprint", "noun"),
          w("አደነ", "to hunt", "verb"),
          w("አረጀ", "to grow old", "verb")
        ] }
      ] },
      { title: "hearts and minds", decks: [
        { title: "Clever and foolish", words: [
          w("ብልህ", "clever, wise", "adjective"),
          w("ሞኝ", "foolish, easily fooled", "adjective"),
          w("ብልሃት", "a clever way of doing something, a trick", "noun"),
          w("አታለለ", "to trick, to deceive", "verb"),
          w("መሰለ", "to seem, to look like", "verb", { example: ["የደከመሽ ትመስያለሽ።", "You look tired."] }),
          w("አስመሰለ", "to pretend, to make it look like", "verb"),
          w("ሸሸ", "to run away, to flee", "verb"),
          w("አስፈራ", "to frighten", "verb", { note: "From {ፈራ}, to be afraid." }),
          w("ቀረበ", "to come near", "verb"),
          w("በድንገት", "suddenly", "adverb"),
          w("በመጨረሻ", "at last, in the end", "adverb")
        ] },
        { title: "Wishes and comfort", words: [
          w("ነፍስ", "a soul; life", "noun"),
          w("ባረከ", "to bless", "verb"),
          w("አጽናና", "to comfort somebody in grief", "verb"),
          w("ማረ", "to have mercy, to forgive", "verb"),
          w("ይቅር አለ", "to forgive", "verb", { example: ["ይቅር በይኝ።", "Forgive me. (to a woman)"] }),
          w("ተጸጸተ", "to regret", "verb"),
          w("ተመኘ", "to wish", "verb", { note: "A wish is {ምኞት}." }),
          w("ተሳካ", "to succeed, to work out", "verb"),
          w("ብርታት", "strength, courage", "noun"),
          w("አደራ", "please, I'm counting on you; something entrusted", "phrase", { example: ["አደራ፣ እንዳትረሺ!", "Please, don't forget!"] }),
          w("አሜን", "amen; the answer to a blessing", "phrase")
        ] }
      ] }
    ],
    vocabulary: {
      what: "Goal: know the words of letters, tales and comfort before you hear them in the story. No new grammar yet.",
      practice: { what: "Use the new words before you meet them in the story. Only the words are new here.", steps: [
        A("Know the parts of a letter and of a book.", items("Letter or book?", "Choose the word.", [
          mc("You write it on the outside, so that the letter arrives:", ["{ሰላምታ}", "{አድራሻ}", "{ምዕራፍ}"], 1, "{አድራሻ}: the address."),
          mc("The last words before your name, with respect:", ["{አክባሪዎ}", "{ውድ}", "{አሜን}"], 0, "{አክባሪዎ}: yours respectfully."),
          mc("One part of a long book:", ["{ምዕራፍ}", "{ዱካ}", "{ቃል}"], 0, "{ምዕራፍ}: a chapter."),
          mc("A person in a story:", ["{ደራሲ}", "{ገጸ ባሕርይ}", "{ጅብ}"], 1, "{ገጸ ባሕርይ}: a character. The {ደራሲ} is the writer.")
        ])),
        A("Follow very short tales by ear.", items("Listen: what kind of person?", "Listen, then choose the word that fits.", [
          ml("ወንድሜ የማያውቀው ሰው ገንዘብ ጠየቀው፤ ወዲያው ሰጠው። ገንዘቡ ግን አልተመለሰም።", "What was the brother?", ["{ብልህ}", "{ሞኝ}", "{ጥብቅ}"], 1, "He was easily fooled: {ሞኝ}."),
          ml("ጓደኛዬን ስለጎዳሁት እስከ ዛሬ ድረስ ያሳዝነኛል።", "What does the speaker feel?", ["{ይጸጸታል}", "{ያታልላል}", "{ያድናል}"], 0, "They are still sorry for it: {ይጸጸታል}, he regrets it."),
          ml("ጅቡ ሲቀርብ ፍየሎቹ ሁሉ ሸሹ።", "What did the goats do?", ["They came nearer", "They ran away", "They fell asleep"], 1, "{ሸሹ}: they fled."),
          ml("ፈተናው ተሳካልኝ! እናቴ በጣም ተደሰተች።", "How did the exam go?", ["Well", "Badly"], 0, "{ተሳካልኝ}: it worked out for me.")
        ]), true),
        A("Use the new words in one short text.", gap("Finish the paragraph", "Two words in the box are extra.", "አያቴ ሁልጊዜ ማታ ተረት ይነግሩን ነበር። በጣም የምወደው ስለ አንድ ___ ቀበሮ ነበር። ቀበሮዋ ትልቁን አንበሳ እንኳ ___። አንዳንድ ጊዜ ተረቱ ___ ነበር፤ ግን በመጨረሻ ሁሉም ደህና ይሆናል። ዛሬ ለልጆቼ ስነግር የአያቴ ___ ይሰማኛል።", [
          ["ብልህ", "1", "{ብልህ}: clever.", "What kind of fox is she?"],
          ["አታለለች", "2", "{አታለለች}: she tricked.", "She was smaller, but she won."],
          ["ያስፈራ", "3", "{ያስፈራ ነበር}: it was frightening.", "The children hid under the blanket."],
          ["ናፍቆት", "4", "{ናፍቆት}: longing.", "What do you feel when you remember somebody you loved?"] ],
          ["ስሕተት", "ተረጎመች"], null, "My grandfather always used to tell us tales in the evening. The one I loved most was about a clever fox. The fox tricked even the big lion. Sometimes the tale was frightening, but in the end everybody was all right. When I tell it to my children today, I feel longing for my grandfather."))
      ] },
      yourturn: { what: "Say the new words yourself, about what you read and write.", steps: [
        A("Talk about reading and writing in your own life.", frame("What I read and write", "Choose an answer, or type your own.", "በልጅነቴ **አያቴ** ተረት ይነግሩኝ ነበር። አሁን **ልብ ወለድ** ማንበብ እወዳለሁ። ደብዳቤ የምጽፈው **ለእናቴ** ነው። በአማርኛ ስጽፍ **ስሕተት** እፈራለሁ።", "In my childhood my grandmother told me tales. Now I like to read novels. The letters I write are to my mother. When I write in Amharic I am afraid of mistakes.", [
          ["በልጅነቴ {1} ተረት ይነግሩኝ ነበር።", "In my childhood … told me tales.", ["who", ["አያቴ", "my grandparent"], ["አባቴ", "my father"], ["አስተማሪዬ", "my teacher"]]],
          ["አሁን {1} ማንበብ እወዳለሁ።", "Now I like to read …", ["what", ["ልብ ወለድ", "novels"], ["ግጥም", "poetry"], ["ጋዜጣ", "the newspaper"]]],
          ["ደብዳቤ የምጽፈው {1} ነው።", "The letters I write are to …", ["whom", ["ለእናቴ", "my mother"], ["ለጓደኛዬ", "my friend"], ["ለአያቴ", "my grandparent"]]],
          ["በአማርኛ ስጽፍ {1} እፈራለሁ።", "When I write in Amharic I am afraid of …", ["of what", ["ስሕተት", "mistakes"], ["ረጅም ቃል", "long words"], ["ምንም ነገር አል", "nothing"]]]
        ]), true),
        A("Remember the new words without seeing them.", aloud("Say it in Amharic", "Say the whole sentence aloud, then look.", [
          ask("Tell a woman friend that you miss her.", "ናፈቅሽኝ።", "I miss you."),
          ask("Ask a woman friend to forgive you.", "ይቅር በይኝ።", "Forgive me."),
          ask("Say that you have a message for Emama.", "ለእማማ መልእክት አለኝ።", "I have a message for Emama."),
          ask("Say that it worked out for you.", "ተሳካልኝ።", "It worked out for me.")
        ]))
      ] }
    },
    encounter: {
      what: "Goal: understand a letter of comfort being written, and a tale being told. The three new grammar points are in both. Here you only listen for them; the next section teaches them.",
      left: ["እማማ ወርቅነሽ", "ሊያ", "ናታን", "ዳዊት"],
      glossary: gloss("በድሮ=in በድሮ ጊዜ: long ago; እማማ=Emama, “mother” to an older woman; ለጓደኛቸው=to her friend, with respect; ለአስቴር=to Aster (a name); መጻፍ=to write; ይፈልጋሉ=she wants, with respect; መነጽሬ=my glasses; ጠፍቷል=it is lost; ልናገር=let me speak; ጻፊልኝ=write for me (to a woman); በደስታ=gladly; ቀስ=in ቀስ ብለው: slowly, with respect; ብለው=in ቀስ ብለው: slowly, with respect; ይናገሩ=please speak; አንድም=not one; እንዳይቀር=so that it isn't left out; አስቴር=Aster (a name); እግዚአብሔር=God; ይመስገን=may he be praised; የባለቤትሽን=your husband's (to a woman); መሞት=dying, death; ሰማሁ=I heard; ያሳዝናል=it is sad; አልነገሩዎትም=they didn't tell you, with respect; እንዳልጨነቅ=so that I don't worry; ልጆቼ=my children; እንዳልሰሙ=as if they hadn't heard; ሆኑ=they became; ከፊታቸው=from their faces; አወቅኩ=I knew; ከዚያስ=and then?; ልጻፍ=shall I write; ይማር=may he have mercy on; ያጽናሽ=may he give you strength (to a woman); ብቻሽን=alone (to a woman); እንዳትሆኚ=so that you aren't (to a woman); ብትመጪ=if you came (to a woman); የሚያምር=beautiful; አድራሻዋን=her address; ያውቃሉ=you know, with respect; አላውቅም=I don't know; ታውቃለች=she knows; ልጆችሽን=your children (to a woman); ይባርክልሽ=may he bless for you (to a woman); ብለሽ=saying (to a woman); ጨምሪ=add (to a woman); መጨረሻ=the end; እንጻፍ=shall we write; እስክንገናኝ=until we meet; ይስጥሽ=may he give you (to a woman); ወርቅነሽ=Workinesh (Emama's name); አንብቢልኝ=read to me (to a woman); እንዳይኖር=so that there isn't; እያለቀሱ=crying (you, with respect); ዓይኔ=my eye; አቧራ=dust; ገብቶ=having gone in; እንዳላየሁ=as if I hadn't seen; እሆናለሁ=I will be; የዳዊት=Dawit's; ሊያና=Lia and; ናታን=Nathan (a name); ተቀመጡ=they sat down; አያቴ=my grandmother; ይንገሩን=tell us, with respect; እንዳንተኛ=so that we don't fall asleep; የሚያስፈራ=that frightens; ይሁን=let it be; የላም=the cow's; በረት=a shed for cattle; ያረጀ=who had grown old; ማደን=to hunt; ስላልቻለ=because he couldn't; እንደታመመ=as if he were ill; ሆነ=he became, he acted; እንስሳቱ=the animals; እንዲጠይቁት=so that they would visit him; ነዋ=of course it is; አንድ=one; በአንድ=in አንድ በአንድ: one by one; ዋሻው=his cave; ገቡ=they went in; አልወጣም=he didn't come out; በላቸው=he ate them; መጣች=she came; ቆማ=standing (she); ነህ=you are (to a man); አለችው=she said to him; አንበሳው=the lion; ታምሜያለሁ=I am ill; እንዳይደክመኝ=so that I don't get tired; ቀረብ=in ቀረብ በይ: come a little closer; በይ=in ቀረብ በይ: come a little closer (to a woman); አላት=he said to her; እንዳትገቢ=mind you don't go in (to a woman); ቀበሮዋ=the fox; ነበረች=she was; እንዳላወቀች=as if she didn't know; ሆና=being, acting (she); መሬቱን=the ground; አየች=she looked at; ይማርህ=may he have mercy on you: get well (to a man); የሚገባ=that goes in; አያለሁ=I see; የሚወጣ=that comes out; ብላ=saying (she); ሄደች=she went away; ትምህርቱ=the lesson of it; የታመመ=who is ill; የሚመስል=who seems; ታሟል=he is ill; ማለት=in ማለት አይደለም: it doesn't mean; ተረቴን=my tale; መልሱ=give back (several); አፌን=my mouth; በዳቦ=with bread; አብሱ=wipe (several); የተኛ=who is asleep; ይመስላል=he seems; አልተኛም=he isn't asleep; ክፍሉ=his room; እንድትወስደው=so that you take him (to a man); እንደተኛ=as if he were asleep; ሆኖ=acting, being (he); ያሳድግልህ=may he raise for you (to a man); ልጄ=my child; ይሻላል=it is better; አንቺ=you (to a woman)"),
      lines: [
        // 0-14: the letter
        ["", "እሑድ ከሰዓት በኋላ ነው። እማማ ለጓደኛቸው ለአስቴር ደብዳቤ መጻፍ ይፈልጋሉ።", "It is Sunday afternoon. Emama wants to write a letter to her friend Aster."],
        ["እማማ ወርቅነሽ", "ልጄ፣ መነጽሬ ጠፍቷል። እኔ ልናገር፤ አንቺ ጻፊልኝ።", "My child, my glasses are lost. Let me speak, and you write for me."],
        ["ሽፍን", "በደስታ። ግን ቀስ ብለው ይናገሩ፤ አንድም ቃል እንዳይቀር።", "Gladly. But please speak slowly, so that not one word is left out."],
        ["እማማ ወርቅነሽ", "«ውድ አስቴር፣ እግዚአብሔር ይመስገን፣ እኔ ደህና ነኝ። የባለቤትሽን መሞት ትላንት ሰማሁ።»", "“Dear Aster, thank God, I am well. Yesterday I heard of your husband's death.”"],
        ["ሽፍን", "በጣም ያሳዝናል። ለምን ቶሎ አልነገሩዎትም?", "How very sad. Why didn't they tell you sooner?"],
        ["እማማ ወርቅነሽ", "እንዳልጨነቅ ብለው ነው። ልጆቼ እንዳልሰሙ ሆኑ፤ እኔ ግን ከፊታቸው አወቅኩ።", "It was so that I wouldn't worry. My children acted as if they hadn't heard, but I knew it from their faces."],
        ["ሽፍን", "ከዚያስ ምን ልጻፍ?", "And what shall I write next?"],
        ["እማማ ወርቅነሽ", "«ነፍስ ይማር። እግዚአብሔር ያጽናሽ። ብቻሽን እንዳትሆኚ ወደ እኔ ብትመጪ ይሻላል።»", "“May God have mercy on his soul. May God give you strength. It would be better if you came to me, so that you aren't alone.”"],
        ["ሽፍን", "የሚያምር ደብዳቤ ነው። አድራሻዋን ያውቃሉ?", "It's a beautiful letter. Do you know her address?"],
        ["እማማ ወርቅነሽ", "አላውቅም፤ ራሔል ግን ታውቃለች። «ልጆችሽን እግዚአብሔር ይባርክልሽ» ብለሽ ጨምሪ።", "I don't, but Rahel does. Add: “May God bless your children for you.”"],
        ["ሽፍን", "መጨረሻ ላይ ምን እንጻፍ?", "What shall we write at the end?"],
        ["እማማ ወርቅነሽ", "«እስክንገናኝ ድረስ ጤና ይስጥሽ። አክባሪሽ፣ ወርቅነሽ።» አሁን አንብቢልኝ፤ ስሕተት እንዳይኖር።", "“May God give you health until we meet. Yours respectfully, Workinesh.” Now read it to me, so that there is no mistake."],
        ["ሽፍን", "እማማ፣ እያለቀሱ ነው?", "Emama, are you crying?"],
        ["እማማ ወርቅነሽ", "አይደለም፤ ዓይኔ ውስጥ አቧራ ገብቶ ነው።", "No, it's only that dust has got into my eye."],
        ["ሽፍን", "እሺ፤ እንዳላየሁ እሆናለሁ።", "All right; I'll act as if I hadn't seen it."],
        // 15-31: the tale
        ["", "ማታ የዳዊት ልጆች፣ ሊያና ናታን፣ እማማ አጠገብ ተቀመጡ።", "In the evening Dawit's children, Lia and Nathan, sat down beside Emama."],
        ["ናታን", "አያቴ፣ ተረት ይንገሩን! እንዳንተኛ ግን የሚያስፈራ ይሁን።", "Grandma, tell us a tale! But let it be a frightening one, so that we don't fall asleep."],
        ["እማማ ወርቅነሽ", "ተረት ተረት!", "A tale, a tale! (This is how every tale begins.)"],
        ["ሊያ", "የላም በረት!", "The cows' shed! (This is what the children answer.)"],
        ["እማማ ወርቅነሽ", "በድሮ ጊዜ አንድ ያረጀ አንበሳ ነበር። ማደን ስላልቻለ እንደታመመ ሆነ።", "Long ago there was a lion who had grown old. Because he couldn't hunt, he pretended to be ill."],
        ["ናታን", "ለምን?", "Why?"],
        ["እማማ ወርቅነሽ", "እንስሳቱ እንዲጠይቁት ነዋ! አንድ በአንድ ወደ ዋሻው ገቡ፤ ማንም ግን አልወጣም።", "So that the animals would visit him, of course! One by one they went into his cave, but nobody came out."],
        ["ሊያ", "በላቸው?", "Did he eat them?"],
        ["እማማ ወርቅነሽ", "በላቸው! በመጨረሻ ቀበሮ መጣች። በሩ ላይ ቆማ «እንደምን ነህ?» አለችው።", "He ate them! At last the fox came. Standing at the door, she said to him, “How are you?”"],
        ["እማማ ወርቅነሽ", "አንበሳው «በጣም ታምሜያለሁ፤ እንዳይደክመኝ ቀረብ በይ» አላት።", "The lion said to her, “I am very ill; come a little closer, so that I don't get tired.”"],
        ["ናታን", "ቀበሮ፣ እንዳትገቢ!", "Fox, mind you don't go in!"],
        ["እማማ ወርቅነሽ", "ቀበሮዋ ግን ብልህ ነበረች። ምንም እንዳላወቀች ሆና መሬቱን አየች።", "But the fox was clever. Acting as if she knew nothing, she looked at the ground."],
        ["እማማ ወርቅነሽ", "«እግዚአብሔር ይማርህ! የሚገባ ዱካ አያለሁ፤ የሚወጣ ግን የለም» ብላ ሄደች።", "“May God make you well! I see tracks going in, but none coming out,” she said, and went away."],
        ["ሊያ", "ጎበዝ ቀበሮ! ትምህርቱ ምንድን ነው?", "Clever fox! What do we learn from it?"],
        ["እማማ ወርቅነሽ", "የታመመ የሚመስል ሁሉ ታሟል ማለት አይደለም። አሁን ተረቴን መልሱ፣ አፌን በዳቦ አብሱ!", "Not everyone who seems ill is ill. Now give me back my tale, and wipe my mouth with bread! (This is how a tale ends.)"],
        ["ዳዊት", "ናታን የተኛ ይመስላል።", "Nathan seems to be asleep."],
        ["እማማ ወርቅነሽ", "አልተኛም፤ ወደ ክፍሉ እንድትወስደው እንደተኛ ሆኖ ነው! እግዚአብሔር ያሳድግልህ፣ ልጄ።", "He isn't asleep; he is pretending, so that you carry him to his room! May God let them grow up for you, my child."]
      ],
      expressions: [
        ["Beginning a letter", "ውድ አስቴር፣ …", "Dear Aster, …"],
        ["Comforting", "እግዚአብሔር ያጽናሽ።", "May God give you strength. (to a woman in mourning)"],
        ["When somebody has died", "ነፍስ ይማር።", "May God have mercy on the soul."],
        ["When somebody is ill", "እግዚአብሔር ይማርህ።", "May God make you well. (to a man)"],
        ["Ending a letter", "እስክንገናኝ ድረስ ጤና ይስጥሽ።", "May God give you health until we meet. (to a woman)"],
        ["Beginning a tale", "ተረት ተረት! — የላም በረት!", "A tale, a tale! — The cows' shed! (said together)"]
      ],
      units: [
        { id: "listen", on: [1, 2], title: "Listen first", what: "Follow a letter from Beza that is read aloud, without reading it.", steps: [
          A("Find out why Beza writes, and what she wants.", items("A letter from Bahir Dar", "Play it as often as you like. Try not to open the text until the last question.", [
            ml(LETTER, "First time: where is Beza?", ["At home", "In Bahir Dar", "On the bus"], 1, "{ባሕር ዳር በሰላም ደርሻለሁ።}", BEZA),
            ml(LETTER, "Second time: what did she do on the bus?", ["She slept", "She pretended to sleep", "She talked a lot"], 1, "{እንደተኛሁ ሆንኩ}: I acted as if I were asleep.", BEZA),
            ml(LETTER, "Third time: what should Shifin do with the key?", ["Send it to Bahir Dar", "Keep it until Beza comes", "Give it to the neighbour"], 2, "{ጎረቤቴ አበቦቼን ውኃ እንዲያጠጡልኝ}: so that my neighbour waters my flowers. " + LETTER_EN, BEZA)
          ]))
        ] },
        { id: "letter", on: [1, 2, 3], title: "A letter that is hard to write", what: "Understand what Emama wants to say to her friend, and what she doesn't say to Shifin.", steps: [
          K.intro("Emama's sitting room, Sunday afternoon.", "Emama speaks, and Shifin writes. Whatever stands between « » belongs to the letter.", [["እማማ ወርቅነሽ", "can't find her glasses"], ["ሽፍን", "writes it down"], ["አስቴር", "a friend since childhood, in Gondar"]], "Emama says {አንቺ} to Aster and to Shifin. Shifin answers her with respect."),
          A("Find out what happened, and why Emama heard it so late.", scene("Dear Aster", 0, 7, "The first lines are the hardest.", "Why didn't her children tell her?", mc("Why didn't her children tell her at once?", ["They didn't know", "They didn't want her to worry", "They had forgotten"], 1, "{እንዳልጨነቅ ብለው ነው}: so that I wouldn't worry."))),
          A("Find out how the letter ends, and what Shifin sees.", scene("Yours respectfully", 8, 14, "Now the end of the letter.", "Who knows the address?", mc("What does Shifin do when Emama cries?", ["She asks again", "She acts as if she hadn't seen it", "She calls Rahel"], 1, "{እንዳላየሁ እሆናለሁ}: I'll act as if I hadn't seen."))),
          over("The grammar in this conversation", [
            [1, "Everything is done so that something doesn't happen.", ["አንድም ቃል **እንዳይቀር**", "so that not one word is left out"], ["ብቻሽን **እንዳትሆኚ** ወደ እኔ ብትመጪ ይሻላል።", "It would be better if you came to me, so that you aren't alone."]],
            [2, "The children pretend, and at the end Shifin does, too.", ["ልጆቼ **እንዳልሰሙ ሆኑ**።", "My children acted as if they hadn't heard."]],
            [3, "The blessings carry the comfort.", ["እግዚአብሔር **ያጽናሽ**።", "May God give you strength."], ["ልጆችሽን እግዚአብሔር **ይባርክልሽ**።", "May God bless your children for you."]]
          ], ["noun", "better", "until", "respect"])
        ] },
        { id: "tale", on: [1, 2, 3], title: "The lion who wasn't ill", what: "Understand a tale, and laugh at the right moment.", steps: [
          K.intro("The same evening. The telephone is in the drawer.", "Emama tells, and the children interrupt.", [["እማማ ወርቅነሽ", "knows a hundred tales"], ["ሊያ", "Dawit's daughter, ten"], ["ናታን", "Dawit's son, six"], ["ዳዊት", "listening at the door"]], "The first two lines and the last one are always the same, in every house. Children know them by heart."),
          A("Find out what the lion's trick is.", scene("The old lion", 15, 24, "Tales begin together.", "Why did the lion pretend?", mc("Why did the lion pretend to be ill?", ["So that the animals would visit him", "So that a doctor would come", "So that he could sleep"], 0, "{እንስሳቱ እንዲጠይቁት}: so that the animals would visit him."))),
          A("Find out what the fox sees, and who else is pretending.", scene("The tracks", 25, 31, "The fox is at the door.", "What did the fox see on the ground?", mc("What did the fox see on the ground?", ["Tracks going in and out", "Only tracks going in", "No tracks at all"], 1, "{የሚገባ ዱካ አያለሁ፤ የሚወጣ ግን የለም።}"))),
          A("Check that you understood the letter and the tale.", items("Did you follow it?", "Read or listen, then answer.", [
            tfl("ቀበሮዋ ወደ ዋሻው ገባች።", "The fox went into the cave.", false, "{ብላ ሄደች}: she said it and went away."),
            tf("ናታን በእውነት ተኝቷል።", "Nathan is really asleep.", false, "{እንደተኛ ሆኖ ነው}: he is only pretending."),
            mc("Why does Nathan pretend?", ["He is afraid", "He wants to be carried to his room", "He doesn't like the tale"], 1, "{ወደ ክፍሉ እንድትወስደው}: so that you take him to his room."),
            mc("What had happened to Aster?", ["Her husband had died", "She was ill", "Her son had left"], 0, "{የባለቤትሽን መሞት}: your husband's death.")
          ]), true),
          over("The grammar in this conversation", [
            [1, "The lion's plan, and Nathan's warning.", ["እንስሳቱ **እንዲጠይቁት** ነዋ!", "So that the animals would visit him, of course!"], ["ቀበሮ፣ **እንዳትገቢ**!", "Fox, mind you don't go in!"]],
            [2, "Three of them pretend: the lion, the fox and Nathan.", ["**እንደታመመ ሆነ**።", "He pretended to be ill."], ["ናታን **የተኛ ይመስላል**።", "Nathan seems to be asleep."]],
            [3, "One blessing is meant, and one isn't.", ["እግዚአብሔር **ይማርህ**!", "May God make you well!"], ["እግዚአብሔር **ያሳድግልህ**።", "May God let them grow up for you."]]
          ], ["having", "let"])
        ] },
        { id: "phrases", on: [3], title: "Lines to keep", what: "Six lines from the story to use yourself.", steps: [K.expr()] }
      ]
    },
    grammar: [
      { title: "So that, and so that not", es: "እንዲ… · እንዳይ…", what: "Why did you write it down? “So that I don't forget.” In Amharic this is one little piece in front of the verb. It also carries what you ask or want other people to do.",
        rule: { short: "Say what something is for, or what it should prevent.",
          when: "For purposes, for warnings, and for what you want, ask or tell somebody to do.",
          how: ["**So that:** {እንድ-} or {እንዲ-} on the present verb without its long ending. {እንዲሰማ}: so that he hears.", "**So that not:** {እንዳ-}. {እንዳይሰማ}: so that he doesn't hear. {እንዳልረሳ}: so that I don't forget.", "**Want, ask, tell:** the same form. {እንድትመጪ እፈልጋለሁ።} I want you to come. {እንዲጠብቅ ነገርኩት።} I told him to wait.", "**A warning alone:** {እንዳትወድቂ!} Mind you don't fall!"],
          watch: "Compare {እንዳልረሳ}, so that I don't forget, with {እንዳልረሳሁ}, that I haven't forgotten. The past verb keeps its own ending.",
          ex: [["**እንዳልረሳ** ጻፍኩት።", "I wrote it down so that I don't forget."], ["ልጁ **እንዲተኛ** ተረት ነገርኩት።", "I told the boy a tale so that he would sleep."], ["ነገ **እንድትመጪ** እፈልጋለሁ።", "I want you to come tomorrow."]] },
        explain: { what: "Know the two pieces, and three things people do with them.", steps: [
          A("Notice purposes, for and against.", tap("Find it in the story", "Tap the line that fits.", [2, 5, 16, 21, 25], [
            ["So that no word is left out.", 2, "{እንዳይቀር}: so that it isn't left out."],
            ["So that Emama wouldn't worry.", 5, "{እንዳልጨነቅ}: so that I don't worry."],
            ["So that the animals would come.", 21, "{እንዲጠይቁት}: so that they visit him."],
            ["A warning, all by itself.", 25, "{እንዳትገቢ!} Mind you don't go in!"]])),
          A("See “so that” become “so that not”.", anim("One vowel makes it “not”", [
            ["v:ይሰማል", "**He hears.**", "ይሰማል"], ["p:እንዲ* v:ሰማ", "The long ending falls away: **so that he hears**.", "እንዲሰማ"], ["p:እንዳይ* v:ሰማ", "**So that he doesn't hear.**", "እንዳይሰማ"],
            ["p:እንድት* v:ሰሚ", "To a woman: **so that you hear**.", "እንድትሰሚ"], ["p:እንዳት* v:ሰሚ", "**So that you don't hear.**", "እንዳትሰሚ"], ["p:እንዳት v:ሰሚ m:ዝም_አልኩ*", "**I was silent so that you wouldn't hear.** The purpose comes first.", "እንዳትሰሚ ዝም አልኩ"]])),
          A("See both for every person.", table("So that … forget, so that … don't forget", "", ["", "so that … hear(s)", "so that … not forget"], [
            ["I", "{እንድሰማ}", "{እንዳልረሳ}"], ["you (f.)", "{እንድትሰሚ}", "{እንዳትረሺ}"], ["you (m.)", "{እንድትሰማ}", "{እንዳትረሳ}"], ["you, with respect", "{እንዲሰሙ}", "{እንዳይረሱ}"], ["he", "{እንዲሰማ}", "{እንዳይረሳ}"], ["she", "{እንድትሰማ}", "{እንዳትረሳ}"], ["we", "{እንድንሰማ}", "{እንዳንረሳ}"], ["they", "{እንዲሰሙ}", "{እንዳይረሱ}"]
          ])),
          A("Learn how to say what you want others to do.", still("Want, ask, tell", "English says “I want you to come”. Amharic says “I want so that you come”.", [["I want you to come.", "**እንድትመጪ** እፈልጋለሁ።"], ["I asked her to help me.", "**እንድትረዳኝ** ጠየቅኳት።"], ["They told me not to go.", "**እንዳልሄድ** ነገሩኝ።"], ["Please, don't forget!", "አደራ፣ **እንዳትረሺ**!"]])),
          A("Hear what is wanted and what is to be prevented.", items("Listen: wanted, or not?", "Listen for {እንዲ-} and {እንዳ-}.", [
            ml("ልጆቹ እንዳይሰሙ በእንግሊዝኛ ተናገሩ።", "Why did they speak English?", ["So that the children would understand", "So that the children wouldn't understand"], 1, "{እንዳይሰሙ}: so that they don't hear, or understand."),
            ml("እንዳልዘገይ ታክሲ ያዝኩ።", "Why did the speaker take a taxi?", ["So as not to be late", "Because the bus was late"], 0, "{እንዳልዘገይ}: so that I'm not late."),
            ml("ዶክተሩ ብዙ ውኃ እንድጠጣ ነገሩኝ።", "What did the doctor say?", ["To drink a lot of water", "Not to drink much water"], 0, "{እንድጠጣ}: that I should drink.")
          ]))
        ] },
        practice: { what: "Give reasons, warnings and wishes, for different people.", steps: [
          A("Choose the purpose that makes sense.", items("What is it for?", "Choose what fits.", [
            mc("I closed the window …", ["{እንዲበርደኝ}", "{እንዳይበርደኝ}"], 1, "So that I'm not cold: {እንዳይበርደኝ}.", { line: "___ መስኮቱን ዘጋሁ።" }),
            mc("She wrote slowly …", ["{እንዳትሳሳት}", "{እንድትሳሳት}"], 0, "So that she makes no mistake: {እንዳትሳሳት}.", { line: "___ ቀስ ብላ ጻፈች።" }),
            mc("I gave him the address …", ["{እንዲጠፋ}", "{እንዳይጠፋ}"], 1, "So that he doesn't get lost: {እንዳይጠፋ}.", { line: "___ አድራሻውን ሰጠሁት።" })
          ])),
          A("Build the word yourself.", items("Type the missing word", "One word with {እንድ-}, {እንዲ-} or {እንዳ-}.", [
            ty("I wrote it so that I don't forget. (ረሳ)", "___ ጻፍኩት።", "እንዳልረሳ", ["እንዳልረሳ ጻፍኩት።"], ["“Not”, and I.", "{እንዳል…}"], "{እንዳልረሳ}."),
            ty("I want you to help me. (ረዳ, to a woman)", "___ እፈልጋለሁ።", "እንድትረጂኝ", ["እንድትረጂኝ እፈልጋለሁ።"], ["You, a woman: {እንድት…ኢ}.", "Then “me”: {-ኝ}."], "{እንድትረጂኝ}: that you help me."),
            ty("Mind you don't fall! (ወደቀ, to a woman)", "___!", "እንዳትወድቂ", ["እንዳትወድቂ!"], ["A warning: {እንዳት…}", "{እንዳትወድ…}"], "{እንዳትወድቂ!}"),
            ty("I told him to wait. (ጠበቀ)", "___ ነገርኩት።", "እንዲጠብቅ", ["እንዲጠብቅ ነገርኩት።"], ["He: {እንዲ-}.", "{እንዲጠብ…}"], "{እንዲጠብቅ ነገርኩት}.")
          ]), true),
          A("Join an action and its purpose.", change("Make one sentence", "Say why she closed the door.", "በሩን ዘጋች። ልጁ አይሰማም።", "Begin with the boy, and use {እንዳይ-}.", "ልጁ እንዳይሰማ በሩን ዘጋች።", [], "The purpose comes first: {ልጁ እንዳይሰማ}.")),
          A("Choose for or against from the sense of the text.", gap("A note on the table", "Two words in the box are extra.", "ራሔል፣ ዛሬ አርፍጄ እመጣለሁ። ወጡ ___ ክዳኑን አድርጊበት። ልጆቹ ቀደም ብለው ___ እፈልጋለሁ፤ ነገ ትምህርት አለ። ናታን መድኃኒቱን ___ ሰዓቱን ተመልከቺ። በሩን ቆልፊ፤ እኔ ግን ___ ቁልፉን ጎረቤት ጋ ተዪልኝ።", [
            ["እንዳይቀዘቅዝ", "1", "{እንዳይቀዘቅዝ}: so that it doesn't get cold.", "Why cover the stew?"], ["እንዲተኙ", "2", "{እንዲተኙ እፈልጋለሁ}: I want them to sleep.", "There is school tomorrow."], ["እንዳይረሳ", "3", "{እንዳይረሳ}: so that he doesn't forget.", "It is about Nathan and his medicine."], ["እንድገባ", "4", "{እንድገባ}: so that I can get in.", "The door is locked, and I come late."]],
            ["እንዲቀዘቅዝ", "እንዳልገባ"], "Both say the opposite of what the writer wants.", "Rahel, I'm coming late today. Put the lid on the stew so that it doesn't get cold. I want the children to go to sleep early; there is school tomorrow. Watch the time, so that Nathan doesn't forget his medicine. Lock the door, but leave the key with the neighbour for me, so that I can get in."))
        ] },
        use: { what: "Give your own reasons and ask for things.", steps: [
          A("Say aloud what you want, and why.", aloud("What for?", "Answer aloud, then compare.", [
            sp("ሄለን", "ለምን ሁሉን ነገር ትጽፊያለሽ?", "Why do you write everything down?", "እንዳልረሳ ነው የምጽፈው።", "I write it so that I don't forget."),
            ask("Tell Rahel that you want her to come tomorrow.", "ነገ እንድትመጪ እፈልጋለሁ።", "I want you to come tomorrow."),
            ask("Warn Lia not to fall.", "ሊያ፣ እንዳትወድቂ!", "Lia, mind you don't fall!"),
            sp("አቶ በቀለ", "ለምን አማርኛ ትማሪያለሽ?", "Why are you learning Amharic?", "ከጎረቤቶቼ ጋር እንድነጋገር ነው።", "It is so that I can talk with my neighbours.")
          ]), true)
        ] } },

      { title: "As if, and it seems", es: "እንዳላየ ሆነ", what: "People in tales pretend all the time, and people at home do, too. You need {እንደ-} on the past verb, and then {ሆነ}, to become.",
        rule: { short: "Say that somebody acts as if something were true, or that it only looks that way.",
          when: "For pretending, for tact (“I acted as if I hadn't heard”), and for what you guess from somebody's face.",
          how: ["**Pretend to:** {እንደ-} + past verb + {ሆነ}. {እንደተኛ ሆነ}: he pretended to be asleep.", "**Pretend not to:** {እንዳል-} + past verb + {ሆነ}. {እንዳላየች ሆነች}: she pretended not to see.", "**Both verbs change with the person:** {እንዳልሰማሁ ሆንኩ}, {እንዳልሰሙ ሆኑ}.", "**While doing something else:** {ሆኖ}, {ሆና}, {ሆነው}. {እንዳላወቀች ሆና ጠየቀች።} She asked as if she didn't know.", "**It seems:** {የ-} or {የሚ-} on the verb and {ይመስላል}. {የታመመ ይመስላል።} He seems ill."],
          ex: [["**እንዳላየኝ ሆነ**።", "He acted as if he hadn't seen me."], ["ልጁ **እንደተኛ ሆነ**።", "The boy pretended to be asleep."], ["**የደከመሽ ትመስያለሽ**።", "You look tired."]] },
        explain: { what: "Know the difference between being, pretending and seeming.", steps: [
          A("Notice who is pretending.", tap("Find it in the story", "Tap the line that fits.", [5, 14, 19, 26, 30], [
            ["The children pretended not to have heard.", 5, "{እንዳልሰሙ ሆኑ}."],
            ["Shifin promises to look away.", 14, "{እንዳላየሁ እሆናለሁ}: I'll act as if I hadn't seen."],
            ["The lion pretended to be ill.", 19, "{እንደታመመ ሆነ}."],
            ["It only seems so.", 30, "{የተኛ ይመስላል}: he seems to be asleep."]])),
          A("See a real event become a pretended one.", anim("From true to pretended", [
            ["v:ተኛ", "**He fell asleep.** It is true.", "ተኛ"], ["p:እንደ* v:ተኛ s:ሆነ*", "**He pretended to be asleep.** It isn't true.", "እንደተኛ ሆነ"], ["v:አላየችም", "**She didn't see.** It is true.", "አላየችም"], ["p:እንዳላ* v:የች s:ሆነች*", "**She pretended not to see.** She saw it very well.", "እንዳላየች ሆነች"], ["p:እንዳላ v:የች s:ሆና* m:ሄደች*", "**She walked on as if she hadn't seen.**", "እንዳላየች ሆና ሄደች"]])),
          A("See both verbs for every person.", table("Who pretended?", "Both verbs are about the same person.", ["", "pretended to be asleep", "pretended not to see"], [
            ["I", "{እንደተኛሁ ሆንኩ}", "{እንዳላየሁ ሆንኩ}"], ["you (f.)", "{እንደተኛሽ ሆንሽ}", "{እንዳላየሽ ሆንሽ}"], ["he", "{እንደተኛ ሆነ}", "{እንዳላየ ሆነ}"], ["she", "{እንደተኛች ሆነች}", "{እንዳላየች ሆነች}"], ["we", "{እንደተኛን ሆንን}", "{እንዳላየን ሆንን}"], ["they; with respect", "{እንደተኙ ሆኑ}", "{እንዳላዩ ሆኑ}"]
          ], { warn: "{አስመሰለ} also means to pretend: {የታመመ አስመሰለ}, he made it look as if he were ill." })),
          A("Hear whether it is true, pretended, or only seems so.", items("Listen: true, or pretended?", "Listen, then choose.", [
            ml("እኅቴ ስትደውል እንዳልሰማሁ ሆንኩ።", "Did the speaker hear the phone?", ["Yes", "No"], 0, "{እንዳልሰማሁ ሆንኩ}: I pretended not to hear."),
            ml("አቶ በቀለ ያዘኑ ይመስላሉ።", "What does the speaker know?", ["That Ato Bekele is sad", "Only that he looks sad"], 1, "{ያዘኑ ይመስላሉ}: he seems sad, with respect."),
            ml("ስሕተቴን አየች፤ ግን ምንም እንዳላየች ሆነች።", "What did she do about the mistake?", ["She didn't notice it", "She noticed, and said nothing", "She laughed at it"], 1, "{እንዳላየች ሆነች}: she acted as if she hadn't seen.")
          ]))
        ] },
        practice: { what: "Say who pretends what.", steps: [
          A("Choose the sentence that fits what really happened.", items("What did they pretend?", "Read what is true, then choose.", [
            mc("Martha knew the answer. She said nothing.", ["{እንዳላወቀች ሆነች።}", "{እንዳወቀች ሆነች።}"], 0, "She pretended not to know: {እንዳላወቀች ሆነች}."),
            mc("Nathan is healthy. He doesn't want to go to school.", ["{እንዳልታመመ ሆነ።}", "{እንደታመመ ሆነ።}"], 1, "He pretended to be ill: {እንደታመመ ሆነ}."),
            mc("I saw my boss in the market. I walked on.", ["{እንዳላየኋቸው ሆንኩ።}", "{እንዳላየኋቸው ሆነ።}"], 0, "Both verbs are about me: {ሆንኩ}.")
          ])),
          A("Build both verbs yourself.", items("Type both words", "Fill in two words.", [
            ty("I pretended not to hear. (ሰማ)", "___።", "እንዳልሰማሁ ሆንኩ", [], ["Not: {እንዳል-}, and the past stays whole.", "{እንዳልሰማሁ …}"], "{እንዳልሰማሁ ሆንኩ}."),
            ty("She pretended to be asleep. (ተኛ)", "___።", "እንደተኛች ሆነች", [], ["{እንደ-} and {ተኛች}.", "{እንደተኛች …}"], "{እንደተኛች ሆነች}."),
            ty("They pretended not to know. (አወቀ)", "___።", "እንዳላወቁ ሆኑ", [], ["Not, and they.", "{እንዳላወ… …}"], "{እንዳላወቁ ሆኑ}.")
          ]), true),
          A("Say what you guess from somebody's face.", fill("It seems", "Fill in the verb with {የ-}, or the right form of {ይመስላል}.", "ደክሟታል → የደከማት ___። · ታመዋል (Ato Bekele) → ___ ይመስላሉ። · ዝናብ ሊዘንብ ነው → ሊዘንብ ___።", ["ትመስላለች", "የታመሙ", "ይመስላል"], "{ትመስላለች} she seems, {ይመስላሉ} he seems with respect, {ይመስላል} it seems.")),
          A("Tell true from pretended in a small story.", gap("Nathan and the vegetables", "Two words in the box are extra.", "ናታን አትክልት አይወድም። ትላንት እራት ላይ ሆዱን እንዳመመው ___። እናቱ ግን ምንም እንዳላወቀች ___ «እንግዲያው ኬክም አትበላም» አለችው። ናታን ወዲያው የዳነ ___! አትክልቱን ሁሉ በላ። እማማ እንዳላዩ ___፤ ግን በጣም ሳቁ።", [
            ["ሆነ", "1", "{እንዳመመው ሆነ}: he pretended it hurt him.", "It is about Nathan."], ["ሆና", "2", "{እንዳላወቀች ሆና … አለችው}: acting as if she knew nothing, she said.", "She does something else at the same time."], ["መሰለ", "3", "{የዳነ መሰለ}: he seemed to have got well.", "After {የ-} comes “seem”."], ["ሆኑ", "4", "{እንዳላዩ ሆኑ}: she pretended not to have seen, with respect.", "It is about Emama."]],
            ["ሆነች", "መሰለች"], "The mother goes on and says something, so {ሆና} fits, and it was Nathan who seemed well.", "Nathan doesn't like vegetables. Yesterday at supper he pretended that his stomach hurt. But his mother, acting as if she knew nothing, said to him, “Then you won't eat cake either.” At once Nathan seemed to be well again! He ate all his vegetables. Emama acted as if she hadn't seen, but she laughed a lot."))
        ] },
        use: { what: "Talk about people who pretend, and about how people look.", steps: [
          A("Say aloud what you see and what you did.", aloud("As if", "Say it aloud, then compare.", [
            ask("Tell a woman friend that she looks tired.", "የደከመሽ ትመስያለሽ።", "You look tired."),
            ask("You saw somebody's mistake, and you said nothing. Tell a friend.", "ስሕተቱን እንዳላየሁ ሆንኩ።", "I acted as if I hadn't seen the mistake."),
            sp("ራሔል", "ናታን ተኝቷል?", "Is Nathan asleep?", "አይመስለኝም፤ እንደተኛ ሆኖ ነው።", "I don't think so; he is only pretending.")
          ]), true)
        ] } },

      { title: "Blessings and comfort", es: "እግዚአብሔር ያጽናሽ", what: "English has “get well soon” and “I'm sorry for your loss”. Amharic has a blessing for each moment, and silence in its place sounds cold. You know {ይሂድ}, let him go: a blessing is the same form, with a person at the end.",
        rule: { short: "Wish people well with a short “may God …”, and answer with Amen.",
          when: "When somebody is ill, sad, travelling, successful, or has done you a kindness. People of all faiths use them.",
          how: ["**The form:** {ይ-} or {ያ-} on the verb, and the person at the end. {ይባርክሽ}: may he bless you. The word {እግዚአብሔር} is often left out.", "**The person:** {-ሽ} to a woman, {-ህ} to a man, {-ዎት} with respect, {-ችሁ} to several.", "**For you:** {-ልሽ}, {-ልህ}, {-ልዎት}. {ያሳድግልሽ}: may he let your child grow up for you.", "**The answer** is {አሜን}."],
          ex: [["እግዚአብሔር **ይማርዎት**።", "May God make you well. (with respect)"], ["እግዚአብሔር **ያጽናችሁ**።", "May God give you strength. (to a family in mourning)"], ["ሥራሽን **ይባርክልሽ**።", "May he bless your work for you."]] },
        explain: { what: "Know which blessing belongs to which moment, and how to address it.", steps: [
          A("Notice the blessings in the story, and what they are for.", tap("Find it in the story", "Tap the line that fits.", [7, 9, 11, 27, 31], [
            ["Comfort for somebody whose husband has died.", 7, "{ነፍስ ይማር። እግዚአብሔር ያጽናሽ።}"],
            ["A wish for somebody's children, in the letter.", 9, "{ይባርክልሽ}: may he bless them for you."],
            ["Goodbye at the end of a letter.", 11, "{ጤና ይስጥሽ}: may he give you health."],
            ["Get well, said by the fox.", 27, "{እግዚአብሔር ይማርህ!}"]])),
          A("Learn the blessing for each moment.", table("What do you say when …?", "To a woman. For others only the ending changes.", ["when …", "you say", "in English"], [
            ["somebody is ill", "{እግዚአብሔር ይማርሽ።}", "May God make you well."], ["somebody has died", "{ነፍስ ይማር።} {እግዚአብሔር ያጽናሽ።}", "May God have mercy on the soul. May God give you strength."], ["somebody has been kind", "{እግዚአብሔር ይስጥልኝ።}", "May God give it back for me."], ["somebody has a child", "{ያሳድግልሽ።}", "May he let the child grow up for you."], ["somebody sets out", "{በሰላም ያግባሽ።}", "May he bring you home safely."], ["somebody starts something", "{ይቅናሽ።}", "May it go well for you."]
          ])),
          A("See the person change at the end.", anim("Who is blessed?", [
            ["p:ይ* v:ባርክ", "**May he bless.** The same form as {ይሂድ}, let him go.", "ይባርክ"], ["p:ይ v:ባርክ e:ሽ*", "**May he bless you**, to a woman.", "ይባርክሽ"], ["p:ይ v:ባርክ e:ህ*", "To a man.", "ይባርክህ"], ["p:ይ v:ባርክ e:ዎት*", "With respect.", "ይባርክዎት"], ["p:ይ v:ባርካ e:ችሁ*", "To several people.", "ይባርካችሁ"], ["p:ይ v:ባርክ b:ል* e:ሽ", "**May he bless it for you.**", "ይባርክልሽ"]])),
          A("Hear what has happened from the blessing.", items("Listen: what has happened?", "Somebody answers a neighbour. What was the news?", [
            ml("ነፍስ ይማር! እግዚአብሔር ያጽናችሁ።", "What was the news?", ["Somebody has died", "Somebody is getting married", "Somebody has been born"], 0, "{ነፍስ ይማር}: may God have mercy on the soul."),
            ml("እንኳን ደስ አላችሁ! ያሳድግላችሁ።", "What was the news?", ["Somebody is ill", "A child has been born", "Somebody has a new job"], 1, "{ያሳድግላችሁ}: may he let the child grow up for you."),
            ml("እግዚአብሔር ይማራቸው። ትኩሳት አላቸው?", "What was the news?", ["An older person is ill", "A child is ill", "An older person has left"], 0, "{ይማራቸው}: may God make them well; here one person, with respect.")
          ]))
        ] },
        practice: { what: "Give the right blessing to the right person.", steps: [
          A("Choose the words that fit the moment and the person.", items("What do you say?", "Choose the best answer.", [
            mc("Ato Bekele has the flu.", ["{እግዚአብሔር ይማርዎት።}", "{ነፍስ ይማር።}", "{እግዚአብሔር ይማርሽ።}"], 0, "With respect: {ይማርዎት}. {ነፍስ ይማር} would be terrible here: it is for the dead."),
            mc("Dawit sets out for Jimma early in the morning.", ["{እግዚአብሔር ያጽናህ።}", "{በሰላም ያግባህ።}", "{ይማርህ።}"], 1, "{በሰላም ያግባህ}: may he bring you home safely."),
            mc("Emama says to you: {ዕድሜና ጤና ይስጥሽ።}", ["{አሜን።}", "{ምንም አይደለም።}", "{ይቅርታ።}"], 0, "The answer to a blessing is {አሜን}.")
          ])),
          A("Change the ending for the person in front of you.", items("Type the blessing", "Give the same blessing to somebody else.", [
            ty("To a man:", "እግዚአብሔር ይባርክሽ።", "እግዚአብሔር ይባርክህ።", ["ይባርክህ"], ["Only the last letter changes.", "To a man: {-ህ}."], "{ይባርክህ}."),
            ty("With respect:", "እግዚአብሔር ያጽናሽ።", "እግዚአብሔር ያጽናዎት።", ["ያጽናዎት", "እግዚአብሔር ያጽናዎ።"], ["With respect: {-ዎት}.", "{ያጽና…}"], "{ያጽናዎት}."),
            ty("To several people:", "ጤና ይስጥሽ።", "ጤና ይስጣችሁ።", ["ጤና ይስጥላችሁ።"], ["To several: {-ችሁ}, with a before it.", "{ይስጣ…}"], "{ጤና ይስጣችሁ}.")
          ]), true)
        ] },
        use: { what: "Say the right words at once, without looking for them.", steps: [
          A("Answer people's news from the heart.", aloud("They tell you", "Listen, and answer with a blessing.", [
            sp("ማርታ", "እናቴ ታማለች።", "My mother is ill.", "እግዚአብሔር ይማራት። ምን ልርዳሽ?", "May God make her well. How can I help you?"),
            sp("አቶ በቀለ", "ወንድሜ ሞተብኝ።", "My brother has died.", "ነፍስ ይማር። እግዚአብሔር ያጽናዎት።", "May God have mercy on his soul. May God give you strength."),
            sp("ራሔል", "ነገ አዲስ ሥራ እጀምራለሁ!", "I start a new job tomorrow!", "እንኳን ደስ አለሽ! ይቅናሽ።", "Congratulations! May it go well for you."),
            sp("እማማ ወርቅነሽ", "እግዚአብሔር ይባርክሽ፣ ልጄ።", "God bless you, my child.", "አሜን። እርስዎንም ይባርክዎት።", "Amen. And may he bless you, too.")
          ]), true)
        ] } },

      { title: "All three together", es: "አንድ ላይ", mixed: true, what: "Nothing new. In a real conversation nobody tells you which point you need, so here you choose. If one gives you trouble, go back to that point.",
        practice: { what: "Choose the right point yourself.", steps: [
          A("Notice a wrong form. Each answer tells you which point it belongs to.", items("Which sentence has a mistake?", "Two are fine. Tap the one that is wrong.", [
            mc("Why did you write it down?", ["{እንዳልረሳ ጻፍኩት።}", "{እንዳልረሳሁ ጻፍኩት።}", "{እንድታስታውሺ ጻፍኩት።}"], 1, "Grammar 1. A purpose has no past ending: {እንዳልረሳ}. {አስታወሰ} is to remember."),
            mc("Pretending.", ["{እንዳላየሁ ሆንኩ።}", "{እንዳላየች ሆነ።}", "{እንደተኙ ሆኑ።}"], 1, "Grammar 2. Both verbs are about her: {እንዳላየች ሆነች}."),
            mc("Speaking to Ato Bekele.", ["{እግዚአብሔር ይማርዎት።}", "{እግዚአብሔር ይባርክሽ።}", "{እግዚአብሔር ያጽናዎት።}"], 1, "Grammar 3. With respect: {ይባርክዎት}.")
          ])),
          A("Choose the right point for each gap in a letter.", gap("Shifin writes to Aster, too", "Two words in the box are extra.", "ውድ ወይዘሮ አስቴር፣ እማማ እንዳይጨነቁ ደህና እንደሆኑ ___ ነው፤ ግን በጣም ይናፍቁዎታል። በፋሲካ ወደ እኛ ___ እፈልጋለሁ። ብቻዎን ___ ልጆችዎም አብረው ይምጡ። እግዚአብሔር ___። አክባሪዎ፣ ሽፍን።", [
            ["ሆነው", "1", "{ደህና እንደሆኑ ሆነው ነው}: she is acting as if she were fine.", "Emama pretends."], ["እንዲመጡ", "2", "{እንዲመጡ እፈልጋለሁ}: I want you to come, with respect.", "What does Shifin want?"], ["እንዳይሆኑ", "3", "{ብቻዎን እንዳይሆኑ}: so that you aren't alone.", "Something to prevent."], ["ያጽናዎት", "4", "{ያጽናዎት}: may he give you strength.", "A blessing for somebody in mourning."]],
            ["እንዳይመጡ", "ያጽናሽ"], "{እንዳይመጡ} says the opposite, and {ያጽናሽ} is for a woman friend.", "Dear Weyzero Aster, so that people don't worry, Emama is acting as if she were fine; but she misses you very much. I want you to come to us at Easter. So that you aren't alone, let your children come along. May God give you strength. Yours respectfully, Shifin."), true),
          A("Understand sentences that use two points at once.", items("Listen, and understand all of it", "Longer sentences. Listen twice before you choose.", [
            ml("እናቴ እንዳትጨነቅ እንዳልታመምኩ ሆንኩ።", "What did the speaker do?", ["Hid an illness from the mother", "Pretended to be ill", "Told the mother everything"], 0, "{እንዳልታመምኩ ሆንኩ}: I pretended not to be ill."),
            ml("ያዘኑ ይመስላሉ፤ «እግዚአብሔር ያጽናዎት» እንድትያቸው ነገርኳት።", "What did the speaker tell her?", ["To comfort an older person", "To leave an older person alone", "To ask why somebody is sad"], 0, "{እንድትያቸው}: that she should say to them."),
            ml("ልጁ እንዲተኛ መብራቱን አጠፋሁ፤ እሱ ግን እንደተኛ ሆኖ ስልክ ይጫወት ነበር።", "What was the boy doing?", ["Sleeping", "Playing on the phone", "Crying"], 1, "{እንደተኛ ሆኖ}: acting as if he were asleep.")
          ]))
        ] } }
    ],
    talk: {
      what: "Goal: use the words and the three grammar points together, in real conversations. No new grammar here.",
      units: [
        { id: "interview", on: [1, 2], title: "The book on the shelf", what: "Ask Rahel about a book she loves, and note what she says.", steps: [
          A("Find out enough about a book to know whether you want to read it.", interview("Rahel's favourite book", { setting: "Rahel's room. One book is quite worn out.", patient: "ራሔል", chartTitle: "Rahel's book", intro: "She is a friend: use {አንቺ}. Every time you play this, she gives different answers.",
            goals: [
              ["what the book is about.", ["መጽሐፉ ስለ ምንድን ነው?"], "About", ["two sisters", "a clever hyena", "a man who leaves his country"], [["ስለ ሁለት እኅቶች ነው።", "It is about two sisters.", 0], ["ስለ አንድ ብልህ ጅብ ነው።", "It is about a clever hyena.", 1], ["አገሩን ስለሚተው ሰው ነው።", "It is about a man who leaves his country.", 2]]],
              ["who gave it to her.", ["ማን ሰጠሽ?"], "From", ["her mother", "a teacher", "she borrowed it"], [["እናቴ ናት፤ አማርኛ እንዳልረሳ።", "My mother, so that I wouldn't forget my Amharic.", 0], ["አስተማሪዬ፤ ብዙ እንዳነብ ይፈልጉ ነበር።", "My teacher; they wanted me to read a lot.", 1], ["ከጓደኛዬ ተዋስኩት፤ እንዳልመለስኩት እንዳታስታውሻት!", "I borrowed it from a friend; mind you don't remind her that I haven't given it back!", 2]], "{እንዳልረሳ}: Grammar 1. {ተዋሰ} is to borrow a thing."],
              ["which character she likes best.", ["የትኛውን ገጸ ባሕርይ ትወጃለሽ?"], "Character", ["the grandmother", "the youngest child", "the bad one"], [["አያቷን። ምንም እንዳላወቁ ሆነው ሁሉን ያውቃሉ።", "The grandmother. She acts as if she knew nothing, and knows everything.", 0], ["የመጨረሻውን ልጅ። በጣም ደፋር ነው።", "The youngest child. He is very brave.", 1], ["መጥፎውን ሰው! የሚያስቅ ነው።", "The bad one! He is funny.", 2]]],
              ["whether it is hard to read.", ["ለማንበብ ከባድ ነው?"], "Language", ["easy", "many old words", "long sentences"], [["አይደለም፤ ቀላል ነው።", "No, it is easy.", 0], ["ብዙ የድሮ ቃላት አሉት።", "It has many old words.", 1], ["ዓረፍተ ነገሮቹ ረጅም ናቸው።", "The sentences are long.", 2]]],
              ["whether you may take it with you.", ["ልዋሰው?", "መጽሐፉን ልትሰጪኝ ትችያለሽ?"], "May I have it", ["yes, but don't lose it", "after she finishes it", "she will read it to you"], [["እሺ፤ ግን አደራ፣ እንዳይጠፋ!", "All right, but please don't let it get lost!", 0], ["እንደጨረስኩት ወዲያው እሰጥሻለሁ።", "I'll give it to you as soon as I have finished it.", 1], ["ነይ፣ እኔ ላንብብልሽ።", "Come, let me read it to you.", 2]]]
            ] }), true)
        ] },
        { id: "answers", on: [3], title: "They tell you", what: "Find the right words quickly when people bring you good or bad news.", steps: [
          A("Answer each piece of news warmly, and ask one question back.", aloud("Good news and bad news", "Listen, and answer with a blessing and a question.", [
            sp("ቤዛ", "ፈተናውን አለፍኩ!", "I passed the exam!", "እንኳን ደስ አለሽ! ማን ረዳሽ?", "Congratulations! Who helped you?"),
            sp("አቶ አለሙ", "ሚስቴ ታማብኛለች።", "My wife is ill.", "እግዚአብሔር ይማራቸው። ሐኪም ቤት ሄዱ?", "May God make her well. Has she been to the doctor?"),
            sp("ዳዊት", "ነገ ወደ ጅማ እሄዳለሁ።", "I'm going to Jimma tomorrow.", "በሰላም ያግባህ። መቼ ትመለሳለህ?", "May he bring you home safely. When are you coming back?"),
            sp("ማርታ", "አያቴ አረፉ።", "My grandmother has passed away.", "ነፍስ ይማር። እግዚአብሔር ያጽናሽ። አብሬሽ ልሁን?", "May God have mercy on her soul. May God give you strength. Shall I stay with you?")
          ]))
        ] },
        { id: "interpret", on: [1, 2, 3], title: "Interpreting", what: "Stand between Emama and a relative who grew up abroad, and put each line into the other language.", steps: [
          A("Carry across a blessing so that its warmth survives.", interpret("A visit from abroad", "Emama's great-niece doesn't speak Amharic. Speak as if you were the person: say “I”, not “she says”. Blessings don't translate word for word: say what people would say in English.", [
            ["እማማ ወርቅነሽ", "እንኳን ደህና መጣሽ፣ ልጄ! እናትሽን ትመስያለሽ።", "Welcome, my child! You look like your mother.", "en"],
            ["A visitor", "ቤተሰቤን እንዳውቅ ነው የመጣሁት።", "I came so that I could get to know my family.", "am"],
            ["እማማ ወርቅነሽ", "እግዚአብሔር ይባርክሽ። እናትሽ ደህና ናት ወይስ እንዳልጨነቅ ነው የማትነግሪኝ?", "God bless you. Is your mother well, or aren't you telling me so that I won't worry?", "en"],
            ["A visitor", "ደህና ናት። ይህን ደብዳቤ እንድሰጥዎት ነገረችኝ።", "She is well. She told me to give you this letter.", "am"],
            ["እማማ ወርቅነሽ", "አደራ፣ አንቺ አንብቢልኝ። መነጽሬ እንደጠፋ ነው!", "Please, you read it to me. My glasses are still lost!", "en"]
          ]))
        ] },
        { id: "roleplay", on: [1, 2, 3], title: "Role-play", what: "Lead two conversations. Decide what to say, say it aloud, then hear a model.", steps: [
          A("Visit somebody in mourning, and find words that help.", role("With Ato Bekele", "It is the third evening after the funeral. You promised to sit with Ato Bekele. Speak with respect, and don't hurry.", "አቶ በቀለ", {
            start: ["ግቢ፣ ልጄ። ብቻዬን ነኝ።", "Come in, my child. I am alone.", ["Comfort him with a blessing.", "እግዚአብሔር ያጽናዎት።", "amen"]],
            amen: ["አሜን። ሰዎች ሲመጡ እንዳልደከመኝ እሆናለሁ።", "Amen. When people come I act as if I weren't tired.", ["Say he needn't pretend with you.", "ከእኔ ጋር እንዳልደከመዎት መሆን የለብዎትም።", "food"], ["Ask if he has eaten.", "ምግብ በሉ?", "food"]],
            food: ["ምግብ አይበላኝም።", "I have no appetite.", ["Say you've brought a little soup, so that he has strength.", "ብርታት እንዲያገኙ ትንሽ ሾርባ አመጣሁ።", "talk"]],
            talk: ["እግዚአብሔር ይስጥልኝ። ወንድሜ በጣም ቀልደኛ ነበር።", "God bless you. My brother was a very funny man.", ["Ask him to tell you about his brother.", "ስለ ወንድምዎ ይንገሩኝ።", "end"], ["Say you'd like to hear a story about him.", "ስለ እሳቸው ታሪክ መስማት እፈልጋለሁ።", "end"]],
            end: ["እንግዲያው ተቀመጪ። አንድ ቀን ሁለታችንም ልጆች ሳለን …", "Then sit down. One day, when we were both children …"]
          }), true),
          A("Tell a tale to a child who keeps interrupting.", role("Nathan can't sleep", "Emama is out, and tonight you are the storyteller. Tell Nathan about the lion.", "ናታን", {
            start: ["ተረት ንገሪኝ! እንዳልተኛ የሚያስፈራ ይሁን።", "Tell me a tale! A frightening one, so that I don't fall asleep.", ["Begin the way every tale begins.", "ተረት ተረት!", "begin"]],
            begin: ["የላም በረት!", "The cows' shed!", ["Say that long ago there was an old lion.", "በድሮ ጊዜ አንድ ያረጀ አንበሳ ነበር።", "lion"]],
            lion: ["ምን አደረገ?", "What did he do?", ["Say that he pretended to be ill, so that the animals would come.", "እንስሳቱ እንዲመጡ እንደታመመ ሆነ።", "why"]],
            why: ["ቀበሮዋስ?", "And the fox?", ["Say that she saw tracks going in, but none coming out.", "የሚገባ ዱካ አየች፤ የሚወጣ ግን አልነበረም።", "more"], ["Say that she acted as if she knew nothing.", "ምንም እንዳላወቀች ሆነች።", "more"]],
            more: ["ሌላ ተረት ንገሪኝ!", "Tell me another one!", ["Say it's enough for today, so that he isn't tired tomorrow.", "ነገ እንዳይደክምህ ለዛሬ ይበቃል።", "end"]],
            end: ["እሺ … እንደተኛሁ እሆናለሁ።", "All right … I'll pretend to be asleep."]
          }))
        ] },
        { id: "write", on: [1, 2, 3], title: "Write it", what: "Write a real letter, from the greeting to the closing words.", steps: [
          A("Write a letter that somebody would keep.", write("Dear …", "Write to somebody you miss: a friend, a relative, somebody who is ill or has lost someone. Seven to ten sentences. Say why you are writing, tell one small story, ask for something, and close with a blessing.",
            "ውድ ማርታ፣\nእንዴት ነሽ? በጣም ናፈቅሽኝ። እንዳትጨነቂ ብዬ ነው የምጽፍልሽ፤ እኔ ደህና ነኝ። ትላንት አለቃዬ ስለ አንቺ ጠየቁኝ። እንዳልሰማሁ ሆንኩ፤ ሥራ እንደምትቀይሪ መናገር አልፈለግኩም። እናትሽ እንደታመሙ ሰማሁ። እግዚአብሔር ይማራቸው። በሚቀጥለው ወር እንድትመጪ እፈልጋለሁ። አደራ፣ መልስ መጻፍ እንዳትረሺ!\nእስክንገናኝ ድረስ ጤና ይስጥሽ።\nጓደኛሽ፣ ሽፍን", "Dear Martha, how are you? I miss you very much. I'm writing to you so that you don't worry; I am well. Yesterday my boss asked me about you. I pretended not to hear; I didn't want to say that you are changing your job. I heard that your mother is ill. May God make her well. I want you to come next month. Please don't forget to write back! May God give you health until we meet. Your friend, Shifin.",
            ["A greeting at the top and closing words at the end", "One “so that” and one “so that not”", "Somebody who pretends, or something that seems so", "A blessing that fits the person"]))
        ] }
      ]
    }
  });
})(window.Kit);
