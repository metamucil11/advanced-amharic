/* Lesson 8 · Emergencies and hard conversations. People, animals, and the team.
   New grammar: as … as possible, everything we can; although we tried.
   MEDICAL CONTENT: needs review by a native-speaking clinician or a qualified interpreter before use at work.
   How a family is told of a death differs from family to family; the note about it needs review, too.
   All sentences were written for this course. */
(function (K) {
  const { anim, w, mc, tf, tfl, ml, ty, sp, ask, items, order, gap, tap, still, table, aloud, frame, write, scene, role, interview, interpret, fill, change, gloss, over, note, human, vet, team } = K;
  const A = K.aim;

  K.lesson({
    number: 8, rev: 1, part: "hospital",
    titleEs: "ድንገተኛና ከባድ ጊዜ", titleEn: "Emergencies and hard conversations",
    subtitle: { both: "One night with two emergencies, and the morning after. Speaking clearly when every minute counts, telling hard news, and looking after each other.",
      human: "One night with an emergency, and the morning after. Speaking clearly when every minute counts, telling hard news, and looking after each other.",
      vet: "One night with an emergency, and the morning after. Speaking clearly when every minute counts, telling hard news, and looking after each other." },
    goal: { both: "By the end you can take an emergency call, give short clear instructions, tell a family or an owner hard news honestly and gently, and stand by a colleague after a bad night.",
      human: "By the end you can take an emergency call, give short clear instructions, tell a family hard news honestly and gently, and stand by a colleague after a bad night.",
      vet: "By the end you can give short clear instructions in an emergency, tell an owner hard news honestly and gently, help them decide, and stand by a colleague after a bad night." },
    goals: [
      ["I can ask for speed, and say that we are doing all we can.", "የምንችለውን ሁሉ እናደርጋለን።"],
      ["I can say that something didn't work although we tried.", "ብንሞክርም አልተሳካም።"],
      ["I can take an emergency call and give simple instructions.", "ይተነፍሳሉ? ስልኩን እንዳይዘጉ።", "human"],
      ["I can tell a family that somebody has died.", "ከባድ ዜና ነው የምነግርዎት።", "human"],
      ["I can act and speak clearly when an animal is badly hurt.", "ቁስሉን ተጫኚው።", "vet"],
      ["I can help an owner decide, without deciding for them.", "ውሳኔው የእርስዎ ነው።", "vet"],
      ["I can comfort a colleague after a hard shift.", "ብቻሽን አትሸከሚው።", "team"]
    ],
    known: {
      ifonly: ["If I had …", 12, "The “if” form with {ኖሮ}: it didn't happen.", "ቶሎ **ብደውል ኖሮ** …", "If I had phoned sooner …"],
      nomatter: ["No matter what", 0, "A question word with {-ም}, then the “if” form.", "**ምንም ቢያደርጉ** ማስቆም አይቻልም ነበር።", "Whatever you had done, it couldn't have been stopped.", 4],
      sure: ["How sure are you?", 0, "{አይመስለኝም}: I don't think so.", "የሚተርፍ **አይመስለኝም**።", "I don't think he will survive.", 3],
      sothat: ["So that, so that not", 0, "{እንዲ-} and {እንዳይ-}.", "ስልኩን **እንዳይዘጉ**።", "Don't hang up.", 5],
      mind: ["Would you mind if I", 0, "The “if” form with {ቅር}.", "**ብታለቅሺ ቅር አይለኝም**።", "I don't mind if you cry.", 6],
      until: ["Until", 0, "{እስኪ-} on the verb, with {ድረስ}.", "ልጅዎ **እስኪመጣ ድረስ**", "until your son comes", 4],
      may: ["Could, and may", 0, "The verb with {ል-}, and {ቻለ}.", "**ላያቸው እችላለሁ**?", "Could I see him?", 2]
    },
    uses: {
      vocabulary: { points: [], note: "No new grammar here. These are heavy words. Take them in small portions.", known: ["sothat"] },
      story: { points: [1, 2], note: "Both new points are in every conversation. Each one ends with a short overview of where they were.", known: ["ifonly", "nomatter", "sure", "sothat", "until", "may", "mind"] },
      together: { points: [1, 2], note: "“As fast as possible” belongs to the first minutes. “Although we tried” belongs to the hour after.", known: ["nomatter", "sure", "sothat"] }
    },
    words: [
      { title: "when every minute counts", what: "Start here, whichever side you work on.", decks: [
        { title: "An emergency", words: [
          w("ድንገተኛ ክፍል", "the emergency room", "noun"),
          w("አምቡላንስ", "an ambulance", "noun"),
          w("ፍጥነት", "speed", "noun"),
          w("ደማ", "to bleed", "verb", { example: ["እየደማ ነው።", "It is bleeding."] }),
          w("ተጫነ", "to press down on", "verb"),
          w("ኦክስጅን", "oxygen", "noun"),
          w("መርዝ", "poison", "noun"),
          w("ነከሰ", "to bite somebody", "verb"),
          w("አቃጠለ", "to burn something or somebody", "verb"),
          w("ሞከረ", "to try", "verb"),
          w("ተረፈ", "to survive; to be left over", "verb"),
          w("ማስታገሻ", "a painkiller", "noun")
        ] },
        team({ title: "After a hard night", words: [
          w("አለቀሰ", "to cry", "verb"),
          w("ጥፋት", "a fault, somebody's fault", "noun"),
          w("ተሸከመ", "to carry", "verb"),
          w("ተካ", "to stand in for somebody", "verb"),
          w("ተጋራ", "to share", "verb"),
          w("ዝም አለ", "to be silent", "verb"),
          w("ስሜት", "a feeling", "noun"),
          w("ቻለ", "to be able; to bear", "verb")
        ] })
      ] },
      { title: "hard conversations", what: "The side you work on.", decks: [
        human({ title: "The patient in danger", words: [
          w("ራሱን ሳተ", "to faint, to lose consciousness", "verb", { note: "With respect: {ራሳቸውን ሳቱ}." }),
          w("ቃሬዛ", "a stretcher", "noun"),
          w("ነፍሰ ጡር", "pregnant (of a woman)", "adjective"),
          w("ምጥ", "labour pains", "noun"),
          w("ተንቀጠቀጠ", "to shake, to tremble", "verb"),
          w("አነቀ", "to choke somebody", "verb", { example: ["ምግብ አነቀው።", "He is choking on food."] }),
          w("ጽኑ ሕሙማን ክፍል", "the intensive care unit", "noun"),
          w("የቅርብ ሰው", "next of kin, a person close to somebody", "noun")
        ] }),
        human({ title: "Hard news", words: [
          w("ተስፋ", "hope", "noun"),
          w("ሥቃይ", "suffering, great pain", "noun"),
          w("ውሳኔ", "a decision", "noun"),
          w("ካንሰር", "cancer", "noun"),
          w("አስከሬን", "the body of someone who has died", "noun"),
          w("ተሰናበተ", "to say goodbye", "verb"),
          w("ልብን ማጠንከር", "to strengthen one's heart, to brace oneself for bad news", "phrase")
        ] }),
        vet({ title: "The animal in danger", words: [
          w("ገጨ", "to hit (with a car), to bump into", "verb"),
          w("ደም ፈሰሰ", "blood flowed", "verb"),
          w("ተመረዘ", "to be poisoned", "verb"),
          w("የእብድ ውሻ በሽታ", "rabies", "noun"),
          w("አጥንት", "a bone", "noun"),
          w("ንቃት", "being awake, consciousness", "noun"),
          w("አፈሙዝ", "a muzzle; a snout", "noun", { needsReview: true }),
          w("ተጎዳ", "to be injured, to be hurt", "verb")
        ] }),
        vet({ title: "Letting go", words: [
          w("ተሠቃየ", "to suffer", "verb", { note: "Suffering is {ሥቃይ}." }),
          w("ያለ ሥቃይ", "without pain", "phrase"),
          w("ለራሱ ወሰነ", "to decide for oneself", "phrase"),
          w("ቀበረ", "to bury", "verb"),
          w("ታማኝ ጓደኛ", "a faithful friend", "noun"),
          w("ዕድሜው ገፋ", "to be of great age", "verb", { example: ["ዕድሜው ገፍቷል።", "He is very old."] })
        ] })
      ] }
    ],
    vocabulary: {
      what: "Goal: know the words for the first minutes of an emergency and for the hour after it, before you hear them in the story. No new grammar yet.",
      practice: { what: "Use the new words before you meet them in the story. Only the words are new here.", steps: [
        A("React to an emergency with the right word.", items("What do you need?", "Choose the word.", [
          mc("Somebody is in great pain. You give …", ["{ማስታገሻ}", "{መርዝ}", "{ፍጥነት}"], 0, "{ማስታገሻ}: a painkiller."),
          mc("Breathing is weak. You give …", ["{ኦክስጅን}", "{ጥፋት}", "{ፋሻ}"], 0, "{ኦክስጅን}: oxygen."),
          mc("A wound is bleeding. Before anything else you … it.", ["{ትጫኛለሽ}", "{ትሸከሚያለሽ}", "{ትተኪያለሽ}"], 0, "{ተጫነ}: to press down on."),
          mc("A child has drunk something from a bottle under the sink. You are afraid it was …", ["{ሽሮፕ}", "{መርዝ}", "{ወተት}"], 1, "{መርዝ}: poison.")
        ])),
        human(A("Understand a frightened caller at normal speed.", items("Listen: what has happened?", "Listen, then choose what to tell the ambulance.", [
          ml("ባለቤቴ ራሷን ሳተች፤ ነፍሰ ጡር ናት!", "What do you tell them?", ["A pregnant woman has fainted", "A woman is in labour", "A woman has fallen down the stairs"], 0, "{ራሷን ሳተች}: she fainted. {ነፍሰ ጡር}: pregnant."),
          ml("ልጄን ምግብ አነቀው፤ መተንፈስ አልቻለም!", "What do you tell them?", ["A child has been burned", "A child is choking", "A child has been bitten"], 1, "{ምግብ አነቀው}: he is choking on food."),
          ml("ሰውነቱ ሁሉ እየተንቀጠቀጠ ነው፤ አይመልስልኝም።", "What do you tell them?", ["He is shaking and doesn't answer", "He is bleeding and shouting", "He is cold and hungry"], 0, "{እየተንቀጠቀጠ ነው}: he is shaking."),
          ml("ውሻ ነከሳት፤ እጇ እየደማ ነው።", "What do you tell them?", ["A dog bite, the hand is bleeding", "A burn on the hand", "A broken hand"], 0, "{ነከሳት}: it bit her.")
        ]), true)),
        vet(A("Understand a frightened owner at normal speed.", items("Listen: what has happened?", "Listen, then choose what to prepare for.", [
          ml("ድመቴን መኪና ገጫት፤ አትነሣም!", "What has happened?", ["Hit by a car", "Poisoned", "Bitten"], 0, "{መኪና ገጫት}: a car hit her."),
          ml("ውሻዬ የአይጥ መርዝ በላ መሰለኝ።", "What has happened?", ["He may have eaten rat poison", "He may have eaten a rat", "He may have broken a bone"], 0, "{የአይጥ መርዝ}: rat poison."),
          ml("የማናውቀው ውሻ ነከሰው፤ አረፋ በአፉ ነበር።", "What are you afraid of?", ["A burn", "Rabies", "Fleas"], 1, "Foam at the mouth, an unknown dog: {የእብድ ውሻ በሽታ}, rabies."),
          ml("እግሩ ተሰብሯል፤ አጥንቱ ይታያል።", "What can be seen?", ["The bone", "The claw", "The thorn"], 0, "{አጥንቱ ይታያል}: the bone can be seen.")
        ]), true)),
        team(A("Use the words for the morning after in one short text.", gap("Between colleagues", "Two words in the box are extra.", "ሄለን፣ ትላንት ማታ ስላ___ ይቅርታ። የእኔ ___ እንደሆነ ይሰማኝ ነበር። አንቺ ግን ዝም ብለሽ አዳመጥሽኝ። ዛሬ ሸክሙን ስለ___ ቀለለኝ። ነገ ከደከመሽ እኔ ___።", [
          ["ለቀስኩ", "1", "{ስላለቀስኩ ይቅርታ}: sorry that I cried.", "What happened last night, with tears?"],
          ["ጥፋት", "2", "{የእኔ ጥፋት}: my fault.", "She blames herself."],
          ["ተጋራን", "3", "{ስለተጋራን}: because we shared it.", "Two people carry it now."],
          ["እተካሻለሁ", "4", "{እተካሻለሁ}: I'll stand in for you.", "What can she do for a tired colleague?"] ],
          ["ነከሰን", "ሞከርኩ"], null, "Helen, I'm sorry that I cried last night. I felt that it was my fault. But you listened to me in silence. Because we shared the burden, I feel lighter today. If you are tired tomorrow, I'll stand in for you.")))
      ] },
      yourturn: { what: "Say the new words yourself, loudly and clearly, as in an emergency.", steps: [
        A("Give short, clear orders. In an emergency short is polite.", aloud("Quick and clear", "Say it aloud, then look. Say it again, faster.", [
          ask("Tell a woman colleague to press on the wound.", "ቁስሉን ተጫኚው!", "Press on the wound!"),
          ask("Tell her to bring oxygen.", "ኦክስጅን አምጪ!", "Bring oxygen!"),
          ask("Say that he is bleeding.", "እየደማ ነው!", "He is bleeding!"),
          ask("Ask everybody to make way. (መንገድ ልቀቁ)", "እባካችሁ፣ መንገድ ልቀቁ!", "Please make way!")
        ]), true),
        A("Say how you deal with hard days.", frame("After a hard day", "Choose an answer, or type your own.", "ከከባድ ቀን በኋላ **በእግር እሄዳለሁ**። ስሜቴን **ለጓደኛዬ** እነግራለሁ። የሚያጽናናኝ **ሙዚቃ** ነው። ባልደረባዬ ሲያዝን **አጠገቡ እቀመጣለሁ**።", "After a hard day I go for a walk. I tell my feelings to my friend. What comforts me is music. When a colleague is sad, I sit beside them.", [
          ["ከከባድ ቀን በኋላ {1}።", "After a hard day …", ["what you do", ["በእግር እሄዳለሁ", "I go for a walk"], ["ቶሎ እተኛለሁ", "I go to sleep early"], ["እጸልያለሁ", "I pray"]]],
          ["ስሜቴን {1} እነግራለሁ።", "I tell my feelings to …", ["whom", ["ለጓደኛዬ", "my friend"], ["ለእኅቴ", "my sister"], ["ለባለቤቴ", "my husband or wife"]]],
          ["የሚያጽናናኝ {1} ነው።", "What comforts me is …", ["what", ["ሙዚቃ", "music"], ["ጸሎት", "prayer"], ["ቤተሰቤ", "my family"]]],
          ["ባልደረባዬ ሲያዝን {1}።", "When a colleague is sad, …", ["what you do", ["አጠገቡ እቀመጣለሁ", "I sit beside them"], ["ቡና አመጣለሁ", "I bring coffee"], ["ዝም ብዬ አዳምጣለሁ", "I listen in silence"]]]
        ]))
      ] }
    },
    encounter: {
      what: { both: "Goal: understand an emergency call and hard news, an injured dog and a decision, and two colleagues on the morning after. Both new grammar points are in each conversation. Here you only listen for them; the next section teaches them.",
        human: "Goal: understand an emergency call and hard news, and two colleagues on the morning after. Both new grammar points are in each conversation. Here you only listen for them; the next section teaches them.",
        vet: "Goal: understand an injured dog and a decision, and two colleagues on the morning after. Both new grammar points are in each conversation. Here you only listen for them; the next section teaches them." },
      left: ["ሄለን", "ዶክተር ሰብለ", "ዶክተር ዮናስ"],
      glossary: gloss("ሄለን=Helen (a name); ደቂቃ=a minute; አዝናለሁ=I am sorry, I am sad; በቀለ=Bekele (a name); ቀዶ=in ቀዶ ሕክምና: an operation; ታዲያ=so, then; ቢሆን=in ማንም ቢሆን: whoever it was; ዮናስ=Yonas (a name); አልማዝ=Almaz (a name); የድንገተኛ=of the emergency; ክፍሉ=the room; ተደወለ=it rang; እባካችሁ=please (to several); ድረሱልኝ=come and help me!; ባለቤቴ=my husband; ራሳቸውን=in ራሳቸውን ስተዋል: he has fainted, with respect; ስተዋል=in ራሳቸውን ስተዋል: he has fainted, with respect; ያሉት=that you are, with respect; አድራሻውን=the address; ይንገሩኝ=tell me, with respect; ከቤተክርስቲያኑ=from the church; አረንጓዴው=the green; አምቡላንሱ=the ambulance; በተቻለ=in በተቻለ ፍጥነት: as fast as possible; ይመጣል=it comes; ይተነፍሳሉ=is he breathing?, with respect; አላውቅም=I don't know; ብለው=in ቀስ ብለው: slowly, with respect; ደረታቸውን=his chest; ያማቸው=in ያማቸው ነበር: it was hurting him; ስልኩን=the phone; እንዳይዘጉ=don't close: don't hang up, with respect; በጎናቸው=on his side; ያስተኟቸው=lay him down; በሩንም=the door, too; ይክፈቱ=please open; የምችለውን=what I can; እያደረግኩ=doing (I am); ይምጡ=come!, with respect; ደረሰ=it arrived; ወይዘሮ=Mrs.; መጡ=she came, with respect; እንቀመጥ=let's sit; ልጅዎ=your son or daughter; አብሮዎት=together with you; ሆኑ=in ምን ሆኑ?: what has happened to him?; የምነግርዎት=that I tell you; የባለቤትዎ=your husband's; ቆመ=it stopped; የምንችለውን=what we can; አደረግን=we did; ብንሞክርም=although we tried, even if we tried; ልባቸውን=his heart; መመለስ=to bring back; አልቻልንም=we couldn't; ባለቤትዎ=your husband; አርፈዋል=he has passed away, with respect; አይሆንም=no, it can't be; እራት=supper; አብረን=together; በላን=we ate; ዝም=in ዝም ብለው: in silence; እጃቸውን=her hand; ያዙ=she held, with respect; ብደውል=if I had phoned; የደወሉት=that you phoned; ቢያደርጉ=in ምንም ቢያደርጉ: whatever you had done; ማስቆም=to stop it; አይቻልም=it isn't possible; ላያቸው=that I see him; እችላለሁ=I can; የፈለጉትን=in የፈለጉትን ያህል: as much as you want; ያህል=in የፈለጉትን ያህል: as much as you want; ይውሰዱ=please take; እስኪመጣ=until he comes; ከእርስዎ=with you; ትሆናለች=she will be; በዚያው=on that same; ውሻቸውን=his dog, with respect; ይዘው=holding, with respect; እንስሳት=animals; ክሊኒኩ=the clinic; ሮጡ=he ran, with respect; እርዱኝ=help me!; ቡቺን=Buchi (the dog's name); ገጨው=it hit him; ጠረጴዛው=the table; ያስቀምጡት=put him, with respect; ፋሻና=bandages and; ይኸው=here it is; ከእግሩ=from his leg; እየፈሰሰ=flowing; ቁስሉን=the wound; ተጫኚው=press on it (to a woman); እጅሽን=your hand (to a woman); እንዳታነሺ=don't lift (to a woman); ይተርፋል=will he survive?; ኖረናል=we have lived; እናደርጋለን=we will do; ይቆዩ=please stay; ድምፅዎን=your voice; መስማት=to hear; ይፈልጋል=he wants; ከአቶ=with Mr. …; ተቀመጡ=he sat down, with respect; አባቴ=my father: a warm word for an older man; እውነቱን=the truth; ልንገርዎት=let me tell you; ደሙን=the blood; ብናቆምም=although we stopped; ውስጡ=his inside; ተጎድቷል=it is injured; ሕክምናስ=in ቀዶ ሕክምናስ?: and an operation?; የሚተርፍ=that he will survive; አይመስለኝም=I don't think so; እየተሠቃየ=suffering; እንዲያርፍ=that he rests, that he goes in peace; ማድረግ=to do, to make; እንችላለን=we can; ውሳኔው=the decision; የእርስዎ=yours; ቢከብደኝም=although it is hard for me; እንዲሠቃይ=that he suffers; አብሬው=together with him; መሆን=to be; ሁን=be: in ደህና ሁን: goodbye (to a man); ጓደኛዬ=my friend; ሆኗል=it has become; ሽፍንና=Shifin and; ደጃፍ=the doorstep; ተቀምጠዋል=they are sitting; ብለሻል=in ዝም ብለሻል: you are silent (to a woman); እያሰብሽ=thinking (to a woman); ባደርግም=although I did; አልነበረም=it wasn't; ብታለቅሺ=if you cry (to a woman); ቅር=in ቅር አይለኝም: I don't mind; አይለኝም=in ቅር አይለኝም: I don't mind; በመጀመሪያው=in the first; ዓመቴ=my year; አለቅስ=in አለቅስ ነበር: I used to cry; አሁንስ=and now?; ለመድሽው=have you got used to it? (to a woman); ብሠራም=although I have worked; አልለመድኩትም=I haven't got used to it; ብቻዬን=alone (I); አልሸከመውም=I don't carry it; ይመስለኛል=it seems to me; ከዚያ=than that; በላይ=more, above; አይችልም=in አይችልም ነበር: couldn't have; ዶክተሮቹም=the doctors, too; እንዲህ=so, like this; ብለዋል=they have said; ፈረቃ=a shift; መምጣት=to come; የምችል=that I can; እተካሻለሁ=I'll stand in for you (to a woman); ሄደሽ=having gone (to a woman); ተኚ=sleep! (to a woman); አንቺም=you, too (to a woman); ደክሞሻል=you are tired (to a woman); ቢደክመኝም=although I'm tired; ታደርጊዋለሽ=you will do it (to a woman); እማማም=Emama, too; እየጠበቁሽ=waiting for you, with respect; በእግሯ=on foot (she); ሄደች=she went; እየወጣች=rising, coming out; ፀሐይ=the sun; ይዘው=holding; ሆኑ=what has happened; ያለ=without; ሊሆን=that it be; እግዚአብሔር=God"),
      lines: [
        // 0-18: the call, and the news (human)
        ["", "ሌሊት ስድስት ሰዓት ነው። የድንገተኛ ክፍሉ ስልክ ተደወለ።", "It is midnight. The telephone in the emergency room rang."],
        ["ወይዘሮ አልማዝ", "እባካችሁ፣ ድረሱልኝ! ባለቤቴ ራሳቸውን ስተዋል!", "Please, help me! My husband has fainted!"],
        ["ሄለን", "የት ነው ያሉት? አድራሻውን ይንገሩኝ።", "Where are you? Tell me the address."],
        ["ወይዘሮ አልማዝ", "ቦሌ፣ ከቤተክርስቲያኑ ጀርባ፣ አረንጓዴው በር!", "Bole, behind the church, the green door!"],
        ["ሄለን", "አምቡላንሱ በተቻለ ፍጥነት ይመጣል። ይተነፍሳሉ?", "The ambulance will come as fast as possible. Is he breathing?"],
        ["ወይዘሮ አልማዝ", "አላውቅም … አዎ፣ ግን በጣም ቀስ ብለው። ደረታቸውን ያማቸው ነበር።", "I don't know … yes, but very slowly. His chest was hurting him."],
        ["ሄለን", "ስልኩን እንዳይዘጉ። በጎናቸው ያስተኟቸው፤ በሩንም ይክፈቱ።", "Don't hang up. Lay him on his side, and open the door."],
        ["ወይዘሮ አልማዝ", "የምችለውን ሁሉ እያደረግኩ ነው! ቶሎ ይምጡ!", "I'm doing everything I can! Come quickly!"],
        ["", "አምቡላንሱ በአሥር ደቂቃ ውስጥ ደረሰ። ከሁለት ሰዓት በኋላ ዶክተር ሰብለ ወደ ወይዘሮ አልማዝ መጡ።", "The ambulance arrived within ten minutes. Two hours later Dr. Seble came to Weyzero Almaz."],
        ["ዶክተር ሰብለ", "ወይዘሮ አልማዝ፣ እዚህ እንቀመጥ። ልጅዎ አብሮዎት ነው?", "Weyzero Almaz, let's sit here. Is your son with you?"],
        ["ወይዘሮ አልማዝ", "ልጄ መንገድ ላይ ነው። ባለቤቴ ምን ሆኑ? ደህና ናቸው?", "My son is on his way. What has happened to my husband? Is he all right?"],
        ["ዶክተር ሰብለ", "ከባድ ዜና ነው የምነግርዎት። የባለቤትዎ ልብ ቆመ። የምንችለውን ሁሉ አደረግን።", "It is hard news that I have to tell you. Your husband's heart stopped. We did everything we could."],
        ["ዶክተር ሰብለ", "ለአንድ ሰዓት ብንሞክርም ልባቸውን መመለስ አልቻልንም። በጣም አዝናለሁ፤ ባለቤትዎ አርፈዋል።", "Although we tried for an hour, we couldn't bring his heart back. I am very sorry; your husband has died."],
        ["ወይዘሮ አልማዝ", "አይሆንም! ማታ እራት አብረን በላን!", "It can't be! Last night we had supper together!"],
        ["", "ዶክተር ሰብለ ዝም ብለው እጃቸውን ያዙ።", "Dr. Seble held her hand in silence."],
        ["ወይዘሮ አልማዝ", "ቶሎ ብደውል ኖሮ …", "If I had phoned sooner …"],
        ["ዶክተር ሰብለ", "ቶሎ ነው የደወሉት። ምንም ቢያደርጉ ይህን ማስቆም አይቻልም ነበር።", "You did phone quickly. Whatever you had done, it couldn't have been stopped."],
        ["ወይዘሮ አልማዝ", "ላያቸው እችላለሁ?", "Could I see him?"],
        ["ዶክተር ሰብለ", "አዎ። የፈለጉትን ያህል ጊዜ ይውሰዱ። ልጅዎ እስኪመጣ ድረስ ሄለን ከእርስዎ ጋር ትሆናለች።", "Yes. Take as much time as you want. Helen will be with you until your son comes."],
        // 19-34: Buchi (vet)
        ["", "በዚያው ሌሊት አቶ በቀለ ውሻቸውን ይዘው ወደ እንስሳት ክሊኒኩ ሮጡ።", "That same night Ato Bekele ran to the animal clinic with his dog in his arms."],
        ["አቶ በቀለ", "ዶክተር፣ እርዱኝ! ቡቺን መኪና ገጨው!", "Doctor, help me! A car hit Buchi!"],
        ["ዶክተር ዮናስ", "ጠረጴዛው ላይ ያስቀምጡት። ሽፍን፣ ፋሻና ኦክስጅን በተቻለ ፍጥነት!", "Put him on the table. Shifin, bandages and oxygen, as fast as possible!"],
        ["ሽፍን", "ይኸው። ከእግሩ ብዙ ደም እየፈሰሰ ነው።", "Here. A lot of blood is flowing from his leg."],
        ["ዶክተር ዮናስ", "ቁስሉን ተጫኚው፤ እጅሽን እንዳታነሺ።", "Press on the wound; don't lift your hand."],
        ["አቶ በቀለ", "ይተርፋል? አሥራ አምስት ዓመት አብረን ኖረናል።", "Will he survive? We have lived together for fifteen years."],
        ["ዶክተር ዮናስ", "የምንችለውን ሁሉ እናደርጋለን። እዚህ ይቆዩ፤ ድምፅዎን መስማት ይፈልጋል።", "We'll do everything we can. Stay here; he wants to hear your voice."],
        ["", "ከአንድ ሰዓት በኋላ ዶክተር ዮናስ ከአቶ በቀለ ጋር ተቀመጡ።", "An hour later Dr. Yonas sat down with Ato Bekele."],
        ["ዶክተር ዮናስ", "አባቴ፣ እውነቱን ልንገርዎት። ደሙን ብናቆምም ውስጡ በጣም ተጎድቷል።", "Father, let me tell you the truth. Although we stopped the bleeding, he is badly injured inside."],
        ["አቶ በቀለ", "ቀዶ ሕክምናስ?", "And an operation?"],
        ["ዶክተር ዮናስ", "ብንሞክርም የሚተርፍ አይመስለኝም። አሁንም እየተሠቃየ ነው።", "Even if we tried, I don't think he would survive. And he is suffering now."],
        ["አቶ በቀለ", "ታዲያ ምን ይሻላል?", "Then what is best?"],
        ["ዶክተር ዮናስ", "ያለ ሥቃይ እንዲያርፍ ማድረግ እንችላለን። ውሳኔው ግን የእርስዎ ነው።", "We can let him go in peace, without pain. But the decision is yours."],
        ["አቶ በቀለ", "ቢከብደኝም እንዲሠቃይ አልፈልግም። አብሬው መሆን እችላለሁ?", "Although it is hard for me, I don't want him to suffer. Can I be with him?"],
        ["ዶክተር ዮናስ", "አዎ። የፈለጉትን ያህል ጊዜ ይውሰዱ።", "Yes. Take as much time as you want."],
        ["አቶ በቀለ", "ደህና ሁን፣ ጓደኛዬ።", "Goodbye, my friend."],
        // 35-47: the morning after (team)
        ["", "ጠዋት ሆኗል። ሽፍንና ሄለን ቡና ይዘው ደጃፍ ላይ ተቀምጠዋል።", "Morning has come. Shifin and Helen are sitting on the doorstep with coffee."],
        ["ሄለን", "ዝም ብለሻል። ምን እያሰብሽ ነው?", "You're very quiet. What are you thinking about?"],
        ["ሽፍን", "ስለ ትላንት ሌሊት። የምችለውን ሁሉ ባደርግም በቂ አልነበረም።", "About last night. Although I did everything I could, it wasn't enough."],
        ["ሄለን", "ብታለቅሺ ቅር አይለኝም። እኔም በመጀመሪያው ዓመቴ አለቅስ ነበር።", "I don't mind if you cry. I used to cry in my first year, too."],
        ["ሽፍን", "አሁንስ ለመድሽው?", "And now, have you got used to it?"],
        ["ሄለን", "ብዙ ዓመት ብሠራም አልለመድኩትም። ግን ብቻዬን አልሸከመውም።", "Although I have worked for many years, I haven't got used to it. But I don't carry it alone."],
        ["ሽፍን", "የእኔ ጥፋት ይመስለኛል።", "I feel as if it is my fault."],
        ["ሄለን", "አይደለም። ማንም ቢሆን ከዚያ በላይ ማድረግ አይችልም ነበር። ዶክተሮቹም እንዲህ ብለዋል።", "It isn't. Whoever it was, nobody could have done more than that. The doctors have said so, too."],
        ["ሽፍን", "ዛሬ ማታም ፈረቃ አለኝ። መምጣት የምችል አይመስለኝም።", "I have a shift tonight, too. I don't think I can come."],
        ["ሄለን", "እኔ እተካሻለሁ። ቤት ሄደሽ በተቻለ መጠን ተኚ።", "I'll stand in for you. Go home, and sleep as much as possible."],
        ["ሽፍን", "አንቺም ደክሞሻል!", "But you're tired, too!"],
        ["ሄለን", "ቢደክመኝም ግድ የለም። ነገ አንቺ ለእኔ ታደርጊዋለሽ። እማማም ቡና ይዘው እየጠበቁሽ ነው።", "Although I'm tired, never mind. Tomorrow you'll do it for me. And Emama is waiting for you with coffee."],
        ["", "ሽፍን በእግሯ ወደ ቤት ሄደች። ፀሐይ እየወጣች ነበር።", "Shifin went home on foot. The sun was coming up."]
      ],
      expressions: [
        ["On the phone", "ይተነፍሳሉ?", "Is he, or she, breathing? (with respect)", "human"],
        ["On the phone", "ስልኩን እንዳይዘጉ።", "Don't hang up.", "human"],
        ["Hard news", "ከባድ ዜና ነው የምነግርዎት።", "It is hard news that I have to tell you.", "human"],
        ["In the first minutes", "ቁስሉን ተጫኚው።", "Press on the wound. (to a woman)", "vet"],
        ["Hard news", "እውነቱን ልንገርዎት።", "Let me tell you the truth.", "vet"],
        ["Helping to decide", "ውሳኔው የእርስዎ ነው።", "The decision is yours.", "vet"],
        ["Giving time", "የፈለጉትን ያህል ጊዜ ይውሰዱ።", "Take as much time as you want."],
        ["Between colleagues", "እኔ እተካሻለሁ።", "I'll stand in for you. (to a woman)", "team"]
      ],
      units: [
        human({ id: "call", on: [1, 2], title: "The call at midnight", what: "Understand an emergency call, and how a doctor tells a wife the hardest news.", steps: [
          K.intro("The emergency room, midnight. Two hours later, a small quiet room with two chairs.", "This conversation is sad. Take a break if you need one.", [["ሄለን", "answers the phone"], ["ወይዘሮ አልማዝ", "calls for her husband"], ["ዶክተር ሰብለ", "has to tell her"]], "On the phone the sentences are short. Later they are slow, and there is silence between them."),
          A("Find out what Helen asks, and what she tells the caller to do.", scene("Don't hang up", 0, 7, "Every second counts.", "What does Helen ask first?", mc("What does Helen tell Almaz to do?", ["To bring him by taxi", "To lay him on his side and open the door", "To give him water"], 1, "{በጎናቸው ያስተኟቸው፤ በሩንም ይክፈቱ።}"))),
          A("Notice how the doctor prepares her, says it, and then stays.", scene("The hardest news", 8, 18, "A quiet room.", "What does the doctor do before she says anything?", mc("What does Dr. Seble do after she has said it?", ["She explains the heart", "She is silent and holds her hand", "She goes to call the son"], 1, "{ዝም ብለው እጃቸውን ያዙ}: in silence she held her hand."))),
          A("Know why the words and the people in the room matter.", note("Note: telling a family", [["አርፈዋል · ሞተዋል", "{አርፈዋል}, he has passed away, is gentle, and adults understand it. {ሞተዋል}, he has died, is plain. If you aren't sure that you were understood, say the plain word once."], ["ማን ይሰማ?", "In many Ethiopian families the news isn't given to one person alone. People call a relative or an elder first, so that somebody is there to hold them. Ask who should be in the room. Customs differ from family to family."]], [
            mc("You have to give a family hard news. What do you ask first?", ["{የቅርብ ሰው አብሮዎት አለ?}", "{መታወቂያ አለዎት?}", "{ለምን ቶሎ አልመጡም?}"], 0, "{የቅርብ ሰው}: somebody close. The last question would only hurt.")
          ])),
          over("The grammar in this conversation", [
            [1, "Speed, and doing all that is possible.", ["አምቡላንሱ **በተቻለ ፍጥነት** ይመጣል።", "The ambulance will come as fast as possible."], ["**የምንችለውን ሁሉ** አደረግን።", "We did everything we could."]],
            [2, "The hardest sentence begins with it.", ["ለአንድ ሰዓት **ብንሞክርም** ልባቸውን መመለስ አልቻልንም።", "Although we tried for an hour, we couldn't bring his heart back."]]
          ], ["ifonly", "nomatter", "until", "sothat"])
        ] }),
        vet({ id: "buchi", on: [1, 2], title: "Buchi", what: "Understand the first minutes with an injured dog, and a decision that only his owner can make.", steps: [
          K.intro("The animal clinic, the same night.", "This conversation is sad. Take a break if you need one.", [["አቶ በቀለ", "his dog is fifteen"], ["ዶክተር ዮናስ", "the vet"], ["ሽፍን", "helps him"]], "First the orders are short. An hour later the doctor sits down before he speaks."),
          A("Find out what each person does in the first minutes.", scene("On the table", 19, 25, "Every second counts.", "What does Shifin have to do?", mc("Why should Ato Bekele stay?", ["He has to sign", "The dog wants to hear his voice", "He has to hold the bandage"], 1, "{ድምፅዎን መስማት ይፈልጋል}: he wants to hear your voice."))),
          A("Notice how the doctor tells the truth and leaves the decision to him.", scene("The decision", 26, 34, "An hour later.", "What does the doctor say about an operation?", mc("Who decides?", ["The doctor", "Ato Bekele", "Shifin"], 1, "{ውሳኔው ግን የእርስዎ ነው።}"))),
          over("The grammar in this conversation", [
            [1, "Speed, and doing all that is possible.", ["ፋሻና ኦክስጅን **በተቻለ ፍጥነት**!", "Bandages and oxygen, as fast as possible!"], ["**የምንችለውን ሁሉ** እናደርጋለን።", "We'll do everything we can."]],
            [2, "Although, and even if.", ["ደሙን **ብናቆምም** ውስጡ ተጎድቷል።", "Although we stopped the bleeding, he is injured inside."], ["**ቢከብደኝም** እንዲሠቃይ አልፈልግም።", "Although it is hard for me, I don't want him to suffer."]]
          ], ["sure", "sothat"])
        ] }),
        team({ id: "morning", on: [1, 2], title: "The morning after", what: "Understand how one colleague carries another through a hard morning.", steps: [
          K.intro("The doorstep of the clinic, just before six.", "The night shift is over. Neither of them wants to go home yet.", [["ሽፍን", "very quiet"], ["ሄለን", "has known such nights"]], "Helen gives no lecture. Count how often she says something about herself."),
          A("Find out what weighs on Shifin, and what Helen offers.", scene("Two cups of coffee", 35, 47, "The sun isn't up yet.", "What does Helen say about her first year?", mc("What does Helen offer?", ["To talk to the doctors", "To take Shifin's shift", "To find her another job"], 1, "{እኔ እተካሻለሁ።}"))),
          over("The grammar in this conversation", [
            [1, "All I could, and as much as possible.", ["ቤት ሄደሽ **በተቻለ መጠን** ተኚ።", "Go home, and sleep as much as possible."]],
            [2, "Both points in one sentence, and Helen's answer.", ["**የምችለውን ሁሉ ባደርግም** በቂ አልነበረም።", "Although I did everything I could, it wasn't enough."], ["**ቢደክመኝም** ግድ የለም።", "Although I'm tired, never mind."]]
          ], ["mind", "nomatter", "sure"])
        ] }),
        { id: "phrases", on: [1, 2], title: "Lines to keep", what: "Lines from the story to use at work.", steps: [K.expr()] }
      ]
    },
    grammar: [
      { title: "As fast as possible, all we can", es: "በተቻለ ፍጥነት", what: "{ቻለ} is to be able. You know it from {እችላለሁ}. Two fixed forms of it carry you through every emergency, and through every honest promise.",
        rule: { short: "Ask for the most that is possible, and say that somebody is giving it.",
          when: "In an emergency, in a promise, and when you have to say that you did what you could.",
          how: ["**As … as possible:** {በተቻለ} and a noun. {በተቻለ ፍጥነት}: as fast as possible. {በተቻለ መጠን}: as much as possible.", "**Everything … can:** {የም…ችለውን ሁሉ}. {የምንችለውን ሁሉ እናደርጋለን።} We'll do everything we can.", "**The person is in the middle:** {የምችለውን} I, {የምትችይውን} you, {የሚችለውን} he, {የምንችለውን} we, {የሚችሉትን} they, or you with respect.", "**As much as you want:** {የፈለጉትን ያህል}, {የፈለግሽውን ያህል}."],
          watch: "Promise what you can do, not how it will end: {የምንችለውን ሁሉ እናደርጋለን}, and never {ይድናል}, he will get well, unless you know it.",
          ex: [["**በተቻለ ፍጥነት** ይምጡ!", "Come as fast as possible!"], ["**የምንችለውን ሁሉ** እናደርጋለን።", "We'll do everything we can."], ["**የፈለጉትን ያህል** ጊዜ ይውሰዱ።", "Take as much time as you want."]] },
        explain: { what: "Know the two forms, and who is in them.", steps: [
          A("Notice who is doing all they can.", tap("Find it in the story", "Lines from all the conversations. Tap the line that fits.", [4, 7, 18, 25, 44], [
            ["The ambulance will hurry.", 4, "{በተቻለ ፍጥነት}: as fast as possible."],
            ["Almaz is doing everything she can.", 7, "{የምችለውን ሁሉ}: everything I can."],
            ["Somebody may take as much time as they want.", 18, "{የፈለጉትን ያህል}: as much as you want."],
            ["Somebody should sleep as much as possible.", 44, "{በተቻለ መጠን}: as much as possible."]])),
          A("See “everything we can” being built.", anim("Everything we can", [
            ["v:እንችላለን", "**We can.**", "እንችላለን"], ["p:የምን* v:ችል", "**Which we can.** The long ending falls away.", "የምንችል"], ["p:የምን v:ችል e:ውን*", "**That which we can.**", "የምንችለውን"], ["p:የምን v:ችል e:ውን s:ሁሉ*", "**Everything we can.**", "የምንችለውን ሁሉ"], ["p:የምን v:ችል e:ውን s:ሁሉ m:እናደርጋለን*", "**We'll do everything we can.**", "የምንችለውን ሁሉ እናደርጋለን"]])),
          A("See who can, and who wants.", table("Everything … can, as much as … want", "", ["", "everything … can", "as much as … want"], [
            ["I", "{የምችለውን ሁሉ}", "{የፈለግኩትን ያህል}"], ["you (f.)", "{የምትችይውን ሁሉ}", "{የፈለግሽውን ያህል}"], ["you (m.)", "{የምትችለውን ሁሉ}", "{የፈለግከውን ያህል}"], ["you, with respect", "{የሚችሉትን ሁሉ}", "{የፈለጉትን ያህል}"], ["we", "{የምንችለውን ሁሉ}", "{የፈለግነውን ያህል}"], ["they", "{የሚችሉትን ሁሉ}", "{የፈለጉትን ያህል}"]
          ])),
          A("Hear what is promised, and what isn't.", items("Listen: a promise, or not?", "Listen, then choose.", [
            ml("የምንችለውን ሁሉ እናደርጋለን፤ ግን ከባድ ነው።", "What does the doctor promise?", ["That everything will be all right", "To do what can be done"], 1, "{የምንችለውን ሁሉ}: all we can. The rest is honest: it is hard."),
            ml("በተቻለ መጠን ውኃ ይጠጡ።", "How much should one drink?", ["As much as possible", "As little as possible"], 0, "{በተቻለ መጠን}: as much as possible."),
            ml("የምትችይውን ሁሉ አድርገሻል።", "What is the speaker doing?", ["Blaming a woman", "Comforting a woman"], 1, "{የምትችይውን ሁሉ አድርገሻል}: you have done all you can.")
          ]))
        ] },
        practice: { what: "Hurry people, promise honestly, and give credit.", steps: [
          A("Choose what fits the moment.", items("What do you say?", "Choose for the gap, or the best sentence.", [
            mc("Bring the stretcher as fast as possible!", ["{በተቻለ ፍጥነት}", "{በተቻለ መጠን}"], 0, "Speed: {ፍጥነት}.", { line: "ቃሬዛውን ___ አምጡ!" }),
            mc("An owner asks: will he get well? You don't know.", ["{አዎ፣ ይድናል።}", "{የምንችለውን ሁሉ እናደርጋለን።}"], 1, "Promise what you can do, not how it ends."),
            mc("Tell an older man that he has done all he could.", ["{የሚችሉትን ሁሉ አድርገዋል።}", "{የምንችለውን ሁሉ አድርገዋል።}"], 0, "With respect: {የሚችሉትን}.")
          ])),
          A("Build the form for the right person.", items("Type the missing word", "One word with {የም-} or {የሚ-}.", [
            ty("I'll do everything I can.", "___ ሁሉ አደርጋለሁ።", "የምችለውን", ["የምችለውን ሁሉ አደርጋለሁ።"], ["I: {የም…}", "{የምችለ…}"], "{የምችለውን ሁሉ}."),
            ty("We did everything we could.", "___ ሁሉ አደረግን።", "የምንችለውን", ["የምንችለውን ሁሉ አደረግን።"], ["We: {የምን…}", "{የምንችለ…}"], "{የምንችለውን ሁሉ}. The same form serves for the past."),
            ty("Eat as much as you want. (to a woman friend)", "___ ያህል ብዪ።", "የፈለግሽውን", ["የፈለግሽውን ያህል ብዪ።"], ["To want, in the past: {ፈለግሽ}.", "{የፈለግሽ…}"], "{የፈለግሽውን ያህል}.")
          ]), true)
        ] },
        use: { what: "Say it with a voice that people can hold on to.", steps: [
          A("Answer frightened people honestly.", aloud("Hold on", "Answer aloud, calmly and slowly.", [
            human(sp("ወይዘሮ አልማዝ", "ይድናሉ?", "Will he get well?", "የምንችለውን ሁሉ እያደረግን ነው። እዚህ ከእርስዎ ጋር እሆናለሁ።", "We're doing everything we can. I'll stay here with you.")),
            human(ask("On the phone: tell a caller that the ambulance is coming as fast as possible.", "አምቡላንሱ በተቻለ ፍጥነት እየመጣ ነው።", "The ambulance is coming as fast as possible.")),
            vet(sp("ትዕግሥት", "ቦቢ ይተርፋል?", "Will Bobby survive?", "የምንችለውን ሁሉ እናደርጋለን። አንቺ አጠገቡ ሁኚ።", "We'll do everything we can. You stay beside him.")),
            vet(ask("On the phone: tell an owner to bring the cat as fast as possible. (a man)", "ድመቷን በተቻለ ፍጥነት አምጣት።", "Bring the cat as fast as possible.")),
            ask("Tell a woman colleague that she has done all she could.", "የምትችይውን ሁሉ አድርገሻል።", "You have done all you could.")
          ]), true)
        ] } },

      { title: "Although we tried", es: "ብንሞክርም …", what: "In the first course you met {ቢዘንብም}, even though it rains. Now you make it from any verb and for any person. It is the “if” form with {-ም} at the end: small, and it can carry a very heavy sentence.",
        rule: { short: "Say that something happened, or will happen, in spite of something else.",
          when: "For hard news, for honest limits, and for kindness that costs something: “although I'm tired, I'll come”.",
          how: ["**The “if” form and {-ም}:** {ብንሞክር}, if we tried, becomes {ብንሞክርም}, although we tried.", "**The second half says what happened all the same:** {ብንሞክርም አልተሳካም።} Although we tried, it didn't work.", "**It can also mean “even if”:** {ብንሞክርም የሚተርፍ አይመስለኝም።} Even if we tried, I don't think he would survive.", "**Although not:** {ባ…ም}. {ሐኪም ባልሆንም}: although I'm not a doctor."],
          watch: "Compare {ምንም ቢሆን}, whatever happens, with {ቢሆንም}, even so. The {-ም} sits in a different place.",
          ex: [["**ብንሞክርም** አልተሳካም።", "Although we tried, it didn't work."], ["**ቢደክመኝም** እመጣለሁ።", "Although I'm tired, I'll come."], ["ሐኪም **ባልሆንም** ልረዳ እችላለሁ።", "Although I'm not a doctor, I can help."]] },
        explain: { what: "Know the form for every person, and what the second half does.", steps: [
          A("Notice what happened in spite of something.", tap("Find it in the story", "Lines from all the conversations. Tap the line that fits.", [12, 27, 32, 40, 46], [
            ["They tried for an hour.", 12, "{ብንሞክርም}: although we tried."],
            ["The bleeding was stopped, but …", 27, "{ብናቆምም}: although we stopped it."],
            ["It is hard for Ato Bekele.", 32, "{ቢከብደኝም}: although it is hard for me."],
            ["Helen is tired, and will come all the same.", 46, "{ቢደክመኝም}: although I'm tired."]])),
          A("See one little letter change the sentence.", anim("From if to although", [
            ["p:ብን v:ሞክር", "**If we try.** You know this one.", "ብንሞክር"], ["p:ብን v:ሞክር e:ም*", "**Although we tried.**", "ብንሞክርም"], ["p:ብን v:ሞክር e:ም m:አልተሳካም*", "**Although we tried, it didn't work.**", "ብንሞክርም አልተሳካም"], ["p:ባን* v:ችል e:ም", "And with a “not”: **although we couldn't**.", "ባንችልም"]])),
          A("See it for every person.", table("Although …", "Take the “if” form, and add {-ም}.", ["", "although … tried", "although … didn't know"], [
            ["I", "{ብሞክርም}", "{ባላውቅም}"], ["you (f.)", "{ብትሞክሪም}", "{ባታውቂም}"], ["you (m.); she", "{ብትሞክርም}", "{ባታውቅም}"], ["you, with respect; they", "{ቢሞክሩም}", "{ባያውቁም}"], ["he", "{ቢሞክርም}", "{ባያውቅም}"], ["we", "{ብንሞክርም}", "{ባናውቅም}"]
          ], { warn: "For what happens to you, the person stands before {-ም}: {ቢደክመኝም} although I'm tired, {ቢያመውም} although it hurts him." })),
          A("Hear what happened all the same.", items("Listen: what happened in the end?", "Listen, then choose.", [
            ml("ዝናብ ቢዘንብም አምቡላንሱ በጊዜ ደረሰ።", "Did the ambulance come in time?", ["Yes", "No"], 0, "{ቢዘንብም}: although it was raining."),
            human(ml("መድኃኒት ብንሰጣትም ትኩሳቷ አልቀነሰም።", "What about the fever?", ["It went down", "It didn't go down"], 1, "{ብንሰጣትም}: although we gave her medicine.")),
            vet(ml("ውሻው ቢነክሰኝም አልተቆጣሁም፤ ፈርቶ ነበር።", "What does the speaker feel?", ["Anger", "Understanding"], 1, "{ቢነክሰኝም}: although he bit me.")),
            ml("አማርኛዬ ጥሩ ባይሆንም ገባቸው።", "Did they understand the speaker?", ["Yes", "No"], 0, "{ባይሆንም}: although it isn't good. {ገባቸው}: they understood.")
          ]))
        ] },
        practice: { what: "Join what you did with what happened.", steps: [
          A("Choose: if, or although?", items("If, or although?", "Choose for the gap.", [
            mc("Although we phoned, nobody answered.", ["{ብንደውል}", "{ብንደውልም}"], 1, "Although: with {-ም}.", { line: "___ ማንም አልመለሰም።" }),
            mc("If it gets worse, come back.", ["{ከባሰ}", "{ቢብስም}"], 0, "Here it is a real “if”: {ከባሰ}.", { line: "___ ተመለሺ።" }),
            mc("Although he is old, he runs every day.", ["{ቢያረጅም}", "{ባያረጅም}"], 0, "{ቢያረጅም}: although he has grown old.", { line: "___ በየቀኑ ይሮጣል።" })
          ])),
          A("Build “although” yourself.", items("Type the missing word", "One word that ends in {-ም}.", [
            ty("Although we tried, it didn't work. (ሞከረ)", "___ አልተሳካም።", "ብንሞክርም", ["ብንሞክርም አልተሳካም።"], ["We, if: {ብን…}", "{ብንሞክ…}"], "{ብንሞክርም}."),
            ty("Although I'm tired, I'll come. (ደከመኝ)", "___ እመጣለሁ።", "ቢደክመኝም", ["ቢደክመኝም እመጣለሁ።"], ["It tires me: {ቢ…ኝ}.", "Then {-ም}."], "{ቢደክመኝም}."),
            ty("Although I'm not a doctor, I can help. (ሆነ)", "ሐኪም ___ ልረዳ እችላለሁ።", "ባልሆንም", ["ሐኪም ባልሆንም ልረዳ እችላለሁ።"], ["Not, and I: {ባል…}", "{ባልሆ…}"], "{ባልሆንም}.")
          ]), true),
          A("Turn two facts into one honest sentence.", change("Make one sentence", "Say both facts in one sentence.", "መድኃኒት ሰጠነው። አልተሻለውም።", "Begin with “although we gave him medicine”.", "መድኃኒት ብንሰጠውም አልተሻለውም።", [], "{ብንሰጠውም}: although we gave it to him."))
        ] },
        use: { what: "Say hard things honestly, and kind things in spite of everything.", steps: [
          A("Say it aloud, slowly.", aloud("Although …", "Say it aloud, then compare.", [
            human(ask("Tell a family: we gave him medicine, but he didn't get better.", "መድኃኒት ብንሰጣቸውም አልተሻላቸውም።", "Although we gave him medicine, he didn't get better.")),
            vet(ask("Tell an owner: we gave her medicine, but she didn't get better. (a cat)", "መድኃኒት ብንሰጣትም አልተሻላትም።", "Although we gave her medicine, she didn't get better.")),
            sp("ሄለን", "ደክሞሻል፤ ለምን መጣሽ?", "You're tired; why have you come?", "ቢደክመኝም ብቻሽን እንድትሆኚ አልፈለግኩም።", "Although I'm tired, I didn't want you to be alone."),
            ask("Say that your Amharic isn't perfect, but you want to listen.", "አማርኛዬ ጥሩ ባይሆንም መስማት እፈልጋለሁ።", "Although my Amharic isn't good, I want to listen.")
          ]), true)
        ] } },

      { title: "Both together", es: "አንድ ላይ", mixed: true, what: "Nothing new. In a real conversation nobody tells you which point you need, so here you choose. If one gives you trouble, go back to that point.",
        practice: { what: "Choose the right point yourself.", steps: [
          A("Notice a wrong form. Each answer tells you which point it belongs to.", items("Which sentence has a mistake?", "Two are fine. Tap the one that is wrong.", [
            mc("Doing all we can.", ["{የምንችለውን ሁሉ እናደርጋለን።}", "{የምችለውን ሁሉ እናደርጋለን።}", "{የምችለውን ሁሉ አደርጋለሁ።}"], 1, "Grammar 1. “We do” needs “we can”: {የምንችለውን}."),
            mc("Although.", ["{ብንሞክርም አልተሳካም።}", "{ሞከርንም አልተሳካም።}", "{ቢያመኝም እሠራለሁ።}"], 1, "Grammar 2. The {-ም} needs the “if” form: {ብንሞክርም}.")
          ])),
          A("Choose the right point for each gap in a letter of thanks.", gap("A letter to the clinic", "Two words in the box are extra.", "ውድ ሐኪሞች፣ ያን ሌሊት በተቻለ ___ መጣችሁልን። የምት___ ሁሉ አደረጋችሁ። ___ ያሰብነው አልሆነም። ኀዘናችን ከባድ ___ ደግነታችሁን አንረሳም።", [
            ["ፍጥነት", "1", "{በተቻለ ፍጥነት}: as fast as possible.", "How did they come?"], ["ችሉትን", "2", "{የምትችሉትን ሁሉ}: everything you could, to several.", "They did all that …"], ["ብትሞክሩም", "3", "{ብትሞክሩም}: although you tried.", "It didn't end as they had hoped."], ["ቢሆንም", "4", "{ከባድ ቢሆንም}: although it is heavy.", "In spite of their grief."]],
            ["መጠን", "ብትሞክሩ"], "{ብትሞክሩ} is only “if you tried”, and an ambulance needs speed.", "Dear doctors, that night you came to us as fast as possible. You did everything you could. Although you tried, it didn't turn out as we had hoped. Although our grief is heavy, we won't forget your kindness."), true)
        ] } }
    ],
    talk: {
      what: "Goal: use the words and both grammar points together, in the conversations that matter most. No new grammar here.",
      units: [
        human({ id: "interview-human", on: [1], title: "An emergency call", what: "Get the five facts that an ambulance needs from a frightened caller.", steps: [
          A("Get five facts quickly and calmly.", interview("Somebody is calling", { setting: "The emergency room. The telephone rings at a quarter past two.", patient: "ወይዘሮ አልማዝ", chartTitle: "For the ambulance", intro: "Short questions, a calm voice. It is a neighbour who is ill this time. Every time you play this, she gives different answers.",
            goals: [
              ["where she is.", ["የት ነው ያሉት?", "አድራሻውን ይንገሩኝ።"], "Address", ["Bole, behind the church", "Piassa, beside the bank", "Merkato, at the bus station"], [["ቦሌ፣ ከቤተክርስቲያኑ ጀርባ።", "Bole, behind the church.", 0], ["ፒያሳ፣ ባንኩ አጠገብ።", "Piassa, beside the bank.", 1], ["መርካቶ፣ መናኸሪያው ውስጥ!", "Merkato, in the bus station!", 2]], "The address comes first: if the line breaks, you can still send help."],
              ["what has happened.", ["ምን ሆነ?", "ምን አጋጠመ?"], "What happened", ["somebody has fainted", "a bad burn", "a woman in labour"], [["አንድ ሰው ራሱን ሳተ!", "A man has fainted!", 0], ["ውኃ አቃጠላት!", "Hot water has burned her!", 1], ["ጎረቤቴ ምጥ ላይ ናት!", "My neighbour is in labour!", 2]]],
              ["whether the person is breathing and answering.", ["ይተነፍሳል?", "ይመልስልዎታል?"], "Breathing", ["breathes and answers", "breathes, doesn't answer", "doesn't know"], [["አዎ፣ ይናገራል።", "Yes, talking.", 0], ["ይተነፍሳል፤ ግን አይመልስም።", "Breathing, but not answering.", 1], ["አላውቅም! ፈርቻለሁ!", "I don't know! I'm scared!", 2]], "If she doesn't know, tell her how to look: is the chest moving?"],
              ["how old the person is.", ["ዕድሜው ስንት ነው?", "ዕድሜዋ ስንት ነው?"], "Age", ["a child", "about thirty", "over seventy"], [["ገና ልጅ ነው።", "Only a child.", 0], ["ሠላሳ ዓመት ገደማ።", "About thirty.", 1], ["ከሰባ በላይ።", "Over seventy.", 2]]],
              ["whether anybody can open the door and wait outside.", ["በሩን የሚከፍት ሰው አለ?"], "At the door", ["her son waits outside", "the door is open", "she is alone"], [["ልጄ ውጭ እየጠበቀ ነው።", "My son is waiting outside.", 0], ["በሩ ክፍት ነው።", "The door is open.", 1], ["ብቻዬን ነኝ!", "I'm alone!", 2]], "If she is alone, stay on the line with her."]
            ] }), true)
        ] }),
        vet({ id: "interview-vet", on: [1], title: "An emergency call", what: "Get the five facts that you need before a hurt animal arrives.", steps: [
          A("Get five facts quickly and calmly.", interview("Somebody is calling", { setting: "The animal clinic. The telephone rings at a quarter past two.", patient: "ዳዊት", chartTitle: "Before they arrive", intro: "Short questions, a calm voice: use {አንተ}. Every time you play this, he gives different answers.",
            goals: [
              ["what has happened.", ["ምን ሆነ?", "ምን አጋጠመ?"], "What happened", ["hit by a car", "ate poison", "bitten by a dog"], [["ውሻችንን መኪና ገጨው!", "A car hit our dog!", 0], ["የአይጥ መርዝ በላ!", "He ate rat poison!", 1], ["ሌላ ውሻ ነከሰው!", "Another dog bit him!", 2]]],
              ["when it happened.", ["መቼ ነው የሆነው?"], "When", ["just now", "an hour ago", "doesn't know"], [["አሁን! ከአምስት ደቂቃ በፊት።", "Just now! Five minutes ago.", 0], ["ከአንድ ሰዓት በፊት።", "An hour ago.", 1], ["አላውቅም፤ እንዲህ ሆኖ አገኘሁት።", "I don't know; I found him like this.", 2]]],
              ["whether he is breathing and awake.", ["ይተነፍሳል? ነቅቷል?"], "Condition", ["awake", "breathing, not moving", "very weak"], [["ነቅቷል፤ ይጮኻል።", "He's awake; he's crying out.", 0], ["ይተነፍሳል፤ ግን አይንቀሳቀስም።", "He's breathing, but not moving.", 1], ["በጣም ደክሟል።", "He's very weak.", 2]]],
              ["whether he is bleeding.", ["እየደማ ነው?"], "Bleeding", ["heavily", "a little", "no"], [["አዎ፣ በጣም!", "Yes, a lot!", 0], ["ትንሽ።", "A little.", 1], ["አይ፣ ደም አላየሁም።", "No, I haven't seen any blood.", 2]], "If he bleeds heavily: {በጨርቅ ተጫነው}, press on it with a cloth."],
              ["how soon he can come.", ["ምን ያህል በፍጥነት መምጣት ትችላለህ?"], "Arrives in", ["ten minutes", "half an hour", "has no car"], [["በአሥር ደቂቃ ውስጥ።", "Within ten minutes.", 0], ["ግማሽ ሰዓት ይወስድብኛል።", "It will take me half an hour.", 1], ["መኪና የለኝም!", "I have no car!", 2]]]
            ] }), true)
        ] }),
        { id: "answers", on: [1, 2], title: "They ask you", what: "Find words for questions that have no good answer.", steps: [
          A("Answer honestly, without false hope and without coldness.", aloud("Hard questions", "Listen. Wait a moment. Then answer aloud.", [
            human(sp("ራሔል", "እናቴ ይሞታሉ?", "Will my mother die?", "አላውቅም። የምንችለውን ሁሉ እያደረግን ነው፤ ብቻሽን አትሆኚም።", "I don't know. We're doing everything we can, and you won't be alone.")),
            human(sp("ወይዘሮ አልማዝ", "የእኔ ጥፋት ነው?", "Is it my fault?", "አይደለም። የሚችሉትን ሁሉ አድርገዋል።", "No. You did everything you could.")),
            vet(sp("ትዕግሥት", "እየተሠቃየ ነው?", "Is he suffering?", "ማስታገሻ ሰጥተነዋል፤ አሁን ሥቃይ አይሰማውም።", "We have given him a painkiller; he doesn't feel pain now.")),
            vet(sp("አቶ በቀለ", "አንቺ ብትሆኚ ምን ታደርጊያለሽ?", "What would you do in my place?", "ከባድ ነው። ውሳኔው የእርስዎ ነው፤ ምንም ቢወስኑ ከእርስዎ ጋር ነኝ።", "It is hard. The decision is yours; whatever you decide, I'm with you.")),
            sp("ሽፍን", "ይህን ሥራ እንዴት ትችይዋለሽ?", "How do you bear this work?", "አንዳንድ ጊዜ አልችለውም። ያኔ ከጓደኛዬ ጋር እጋራዋለሁ።", "Sometimes I can't. Then I share it with a friend.")
          ]))
        ] },
        { id: "interpret", on: [1, 2], title: "Interpreting", what: "Carry hard news across. Don't soften it, don't harden it, and don't hurry.", steps: [
          human(A("Interpret hard news: the same meaning, the same warmth.", interpret("A doctor and a daughter", "Before you begin, breathe. If the family cries, wait. You may ask the doctor for a pause.", [
            ["Doctor", "ከባድ ዜና ነው የምነግርሽ።", "I have hard news for you.", "am"],
            ["ራሔል", "እባክዎ፣ እውነቱን ይንገሩኝ።", "Please tell me the truth.", "en"],
            ["Doctor", "ብንሞክርም መድኃኒቱ እየረዳቸው አይደለም።", "Although we have tried, the medicine isn't helping her.", "am"],
            ["ራሔል", "ስንት ጊዜ አላቸው?", "How much time does she have?", "en"],
            ["Doctor", "በትክክል ማንም አያውቅም። ሥቃይ እንዳይሰማቸው የምንችለውን ሁሉ እናደርጋለን።", "Nobody knows exactly. We will do everything we can so that she feels no pain.", "am"]
          ]))),
          vet(A("Interpret hard news: the same meaning, the same warmth.", interpret("A visiting vet and an owner", "Before you begin, breathe. If the owner cries, wait. You may ask the vet for a pause.", [
            ["Vet", "እውነቱን ልንገርሽ፤ በጣም ታማለች።", "Let me tell you the truth: she is very ill.", "am"],
            ["ትዕግሥት", "ቀዶ ሕክምና ቢደረግላትስ?", "And if she had an operation?", "en"],
            ["Vet", "ብንሞክርም ከጥቂት ቀን በላይ የምትኖር አይመስለኝም።", "Even if we tried, I don't think she would live more than a few days.", "am"],
            ["ትዕግሥት", "እንድትሠቃይ አልፈልግም። ምን ላድርግ?", "I don't want her to suffer. What shall I do?", "en"],
            ["Vet", "ያለ ሥቃይ እንድታርፍ ማድረግ እንችላለን። የፈለግሽውን ያህል ጊዜ ውሰጂ።", "We can let her go in peace, without pain. Take as much time as you want.", "am"]
          ])))
        ] },
        { id: "roleplay", on: [1, 2], title: "Role-play", what: "Lead three hard conversations. Decide what to say, say it aloud, then hear a model.", steps: [
          human(A("Stay with a family member after the doctor has left.", role("Until her son comes", "The doctor has told Weyzero Almaz, and has left you with her. You can't change anything. You can be there. Speak little.", "ወይዘሮ አልማዝ", {
            start: ["አርባ ዓመት … አርባ ዓመት አብረን ኖርን።", "Forty years … we lived together for forty years.", ["Comfort her with a blessing.", "እግዚአብሔር ያጽናዎት።", "alone"], ["Say nothing for a moment, then say you are here.", "… እዚህ ነኝ፣ እናቴ።", "alone"]],
            alone: ["ልጄስ? ለልጄ ምን እላለሁ?", "And my son? What will I say to my son?", ["Say that you'll be with her when he comes.", "ሲመጣ እኔ ከእርስዎ ጋር እሆናለሁ።", "water"]],
            water: ["እጄ እየተንቀጠቀጠ ነው።", "My hand is shaking.", ["Ask if she'd mind if you held her hand.", "እጅዎን ብይዝ ቅር ይልዎታል?", "see"], ["Offer water.", "ትንሽ ውኃ ላምጣልዎት?", "see"]],
            see: ["አሁን ላያቸው እችላለሁ?", "Can I see him now?", ["Say yes: take as much time as you want; you'll come with her.", "አዎ፤ የፈለጉትን ያህል ጊዜ ይውሰዱ። አብሬዎት እመጣለሁ።", "end"]],
            end: ["እግዚአብሔር ይስጥልኝ፣ ልጄ። ስምሽ ማን ነው?", "God bless you, my child. What is your name?"]
          }), true)),
          vet(A("Help an owner decide, and don't decide for them.", role("The old cat", "Tigist's cat is eighteen. Her kidneys no longer work, and she hasn't eaten for days. The vet has explained it. Now Tigist turns to you.", "ትዕግሥት", {
            start: ["አንቺ ምን ታስቢያለሽ? ልታገል ወይስ ልተዋት?", "What do you think? Shall I keep fighting, or let her go?", ["Say that it is a hard decision, and it is hers.", "ከባድ ውሳኔ ነው፤ ውሳኔው ግን የአንቺ ነው።", "help"]],
            help: ["እርዳታ እፈልጋለሁ። እንዴት አውቃለሁ?", "I need help. How will I know?", ["Ask what the cat still enjoys.", "አሁንም የምትወደው ነገር አለ?", "joy"]],
            joy: ["በፊት ፀሐይ ላይ መተኛት ትወድ ነበር። አሁን አትነሣም።", "She used to love sleeping in the sun. Now she doesn't get up.", ["Say that although we give her medicine, she isn't getting better.", "መድኃኒት ብንሰጣትም እየተሻላት አይደለም።", "fault"]],
            fault: ["ብተዋት የከዳኋት ይመስለኛል።", "If I let her go, I feel that I'm betraying her.", ["Say that she has done everything she could, for eighteen years.", "ለአሥራ ስምንት ዓመት የምትችይውን ሁሉ አድርገሻል።", "with"]],
            with: ["አብሬያት መሆን እችላለሁ?", "Can I be with her?", ["Say yes, and that she'll feel no pain.", "አዎ። ምንም ሥቃይ አይሰማትም።", "end"]],
            end: ["እሺ። … ነገ ጠዋት፣ ፀሐይ ስትወጣ።", "All right. … Tomorrow morning, when the sun comes up."]
          }), true)),
          team(A("Look after a colleague who says that she is fine.", role("“I'm fine”", "Beza had her first death on the ward last night. She is folding sheets that are already folded.", "ቤዛ", {
            start: ["ደህና ነኝ። በእውነት ደህና ነኝ።", "I'm fine. Really, I'm fine.", ["Say that she needn't act as if she were fine.", "ደህና እንደሆንሽ መሆን የለብሽም።", "quiet"], ["Offer coffee, and say you have ten minutes.", "አሥር ደቂቃ አለኝ። ቡና እንጠጣ?", "quiet"]],
            quiet: ["… የምችለውን ሁሉ ባደርግም ሞቱ።", "… Although I did everything I could, he died.", ["Say that it isn't her fault.", "የአንቺ ጥፋት አይደለም።", "you"]],
            you: ["አንቺም እንዲህ ተሰምቶሽ ያውቃል?", "Have you ever felt like this, too?", ["Say yes; and that you still haven't got used to it.", "አዎ። ብዙ ጊዜ ባየውም አልለመድኩትም።", "tonight"]],
            tonight: ["ዛሬ ማታ ብቻዬን መሆን አልፈልግም።", "I don't want to be alone tonight.", ["Invite her to eat with you and Emama.", "ነይ፣ ከእኔና ከእማማ ጋር እራት ብዪ።", "end"]],
            end: ["እማማ ተረት ይነግሩኛል?", "Will Emama tell me a tale?"]
          })))
        ] },
        { id: "write", on: [1, 2], title: "Write it", what: "Write to somebody after a hard time: a family, an owner, or a colleague.", steps: [
          A("Find written words that somebody can hold on to.", write("After a hard time", "Write six to eight sentences to a family, to the owner of an animal, or to a colleague. Name what happened, say what was done, say what you admire, and close with a blessing or an offer.",
            "ውድ ቤዛ፣\nትላንት ሌሊት ከባድ ነበር። የምንችለውን ሁሉ ብናደርግም እንዳሰብነው አልሆነም። አንቺ ግን በተቻለ ፍጥነት መጣሽ፤ እስከ መጨረሻው ድረስም እጃቸውን ያዝሽ። የአንቺ ጥፋት አይደለም። ማልቀስ ከፈለግሽ አልቅሺ። ነገ እኔ እተካሻለሁ፤ አንቺ የፈለግሽውን ያህል ተኚ። እግዚአብሔር ያበርታሽ።\nጓደኛሽ፣ ሽፍን", "Dear Beza, last night was hard. Although we did everything we could, it didn't turn out as we had hoped. But you came as fast as possible, and you held his hand until the end. It isn't your fault. If you want to cry, cry. Tomorrow I'll stand in for you; sleep as much as you want. May God give you strength. Your friend, Shifin.",
            ["At least one “everything … can” or “as … as possible”", "At least one “although”", "Something kind that is also true", "A blessing or an offer at the end"]))
        ] }
      ]
    }
  });
})(window.Kit);
