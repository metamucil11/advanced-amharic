/* Lesson 6 · Arriving at the clinic. People, animals, and the team.
   New grammar: would you mind if I …; every time.
   MEDICAL CONTENT: needs review by a native-speaking clinician or a qualified interpreter before use at work.
   All sentences were written for this course. needsReview marks what a teacher should confirm. */
(function (K) {
  const { anim, w, mc, tf, tfl, ml, ty, sp, ask, items, gap, tap, still, table, aloud, frame, write, scene, role, interview, interpret, fill, change, gloss, over, note, human, vet, team } = K;
  const A = K.aim;

  K.lesson({
    number: 6, rev: 1, part: "hospital",
    titleEs: "ክሊኒክ መግቢያ", titleEn: "Arriving at the clinic",
    subtitle: { both: "Shifin's first day at the clinic: a patient who plays things down, a dog who is afraid of people, and a colleague who helps.",
      human: "Shifin's first day at the clinic: a patient who plays things down, and a colleague who helps.",
      vet: "Shifin's first day at the clinic: a dog who is afraid of people, and a colleague who helps." },
    goal: { both: "By the end you can receive a patient or an animal, find out who is who and what is wrong, ask permission before every touch, and get help from a colleague.",
      human: "By the end you can receive a patient, find out who is with them and what is wrong, ask permission before you touch or tell, and get help from a colleague.",
      vet: "By the end you can receive an animal and its owner, find out where it comes from and what is wrong, ask permission before you touch it, and get help from a colleague." },
    goals: [
      ["I can ask permission before I do something.", "ባየው ቅር ይልዎታል?"],
      ["I can ask and say what happens every time.", "በተነሣሁ ቁጥር ያዞረኛል።"],
      ["I can take down who a patient is and who looks after them.", "ማን እንደሚያስታምምዎት ልጠይቅዎት?", "human"],
      ["I can ask where it hurts and since when.", "ከጀመረዎት ስንት ጊዜ ሆነዎት?", "human"],
      ["I can ask where an animal comes from and how it behaves.", "ተከትቦ ያውቃል?", "vet"],
      ["I can tell an owner how to look after a wound at home.", "ቁስሉን በየቀኑ እጠቢ።", "vet"],
      ["I can ask a colleague for help on my first day.", "ያልገባኝ ነገር ሲኖር ብጠይቅሽ ቅር ይልሻል?", "team"]
    ],
    known: {
      respect: ["Speaking with respect", 0, "The “they” form for one person.", "እዚህ **ይቀመጡ**።", "Please sit here."],
      inside: ["A question inside a sentence", 0, "{እንደ-} in front of the verb.", "የት **እንዳለ** አላውቅም።", "I don't know where it is."],
      long: ["How long it has been", 0, "{ከ-} and {ሆነ}.", "**ከጀመረዎት** ስንት ጊዜ **ሆነዎት**?", "How long has it been since it started?"],
      sothat: ["So that not", 0, "{እንዳ-} on the verb.", "**እንዳትጨነቂ** ብዬ ነው።", "It was so that you wouldn't worry.", 5],
      until: ["Until", 0, "{እስኪ-} on the verb, with {ድረስ}.", "ዶክተር **እስኪመጡ ድረስ** ይጠብቁ።", "Please wait until the doctor comes.", 4],
      ever: ["Have you ever …?", 10, "A verb like {ታክመው}, with {ያውቃሉ}.", "**ተከትቦ ያውቃል**?", "Has he ever been vaccinated?"],
      let: ["Let me", 9, "{ል-} for me.", "**ላውጣው**።", "Let me take it out."]
    },
    uses: {
      vocabulary: { points: [], note: "No new grammar here. Learn the desk and the team first, then the side you work on.", known: ["inside", "long"] },
      story: { points: [1, 2], note: "Both new points are in every conversation. Each one ends with a short overview of where they were.", known: ["respect", "inside", "long", "sothat", "until", "ever", "let"] },
      together: { points: [1, 2], note: "“Would you mind if” comes before every touch and every private question. “Every time” finds the pattern in a complaint.", known: ["respect", "inside", "long", "ever"] }
    },
    words: [
      { title: "at the desk and with the team", what: "Start here, whichever side you work on.", decks: [
        { title: "At the front desk", words: [
          w("እንግዳ መቀበያ", "reception, the front desk", "noun"),
          w("ወረፋ", "a queue, one's turn", "noun"),
          w("ካርድ", "a card; a patient's file", "noun"),
          w("ሙሉ ስም", "full name", "noun"),
          w("የትውልድ ቀን", "date of birth", "noun"),
          w("መታወቂያ", "ID card", "noun"),
          w("ቅጽ ሞላ", "to fill in a form", "verb", { note: "{ቅጽ} is the form, {ሞላ} to fill." }),
          w("መዘገበ", "to register, to write down", "verb"),
          w("የጤና መድን", "health insurance", "noun"),
          w("ለአደጋ ጊዜ", "in case of emergency", "phrase"),
          w("ፈቀደ", "to allow, to give permission", "verb", { note: "From {ፈቃድ}, permission." }),
          w("ቅር አለ", "to mind, to be a little hurt", "verb", { example: ["ቅር አይለኝም።", "I don't mind."] })
        ] },
        team({ title: "At work", words: [
          w("ፈረቃ", "a shift", "noun"),
          w("ተረኛ", "on duty; next in turn", "noun"),
          w("አስረከበ", "to hand over", "verb"),
          w("ጓንት", "gloves", "noun"),
          w("ጭንብል", "a mask", "noun"),
          w("ማስታወሻ", "a note", "noun"),
          w("ከፋ", "to feel bad, to be hurt", "verb", { example: ["ይከፋቸዋል።", "They will be hurt."] }),
          w("በፍጹም", "not at all; absolutely", "adverb")
        ] })
      ] },
      { title: "the patient, the animal", what: "The side you work on.", decks: [
        human({ title: "The patient and the family", words: [
          w("አረጋውያን", "elderly people", "noun"),
          w("አስታመመ", "to nurse, to care for a sick person", "verb", { note: "The relative who does it is the {አስታማሚ}, an important person in an Ethiopian ward." }),
          w("ታከመ", "to be treated", "verb"),
          w("ምርመራ", "an examination, a test", "noun"),
          w("ሕክምና", "treatment, medical care", "noun"),
          w("ተመላላሽ ታካሚ", "an outpatient", "noun"),
          w("ተኝቶ ታካሚ", "an inpatient", "noun"),
          w("አስተርጓሚ", "an interpreter", "noun"),
          w("ምስጢር", "a secret; something confidential", "noun"),
          w("የደም ግፊት", "blood pressure", "noun"),
          w("ለካ", "to measure", "verb")
        ] }),
        human({ title: "What is wrong", words: [
          w("ራስ ምታት", "a headache", "noun"),
          w("አዞረ", "to make dizzy", "verb", { example: ["ያዞረኛል።", "I feel dizzy."] }),
          w("አቅለሸለሸ", "to make somebody feel sick", "verb", { example: ["ያቅለሸልሸኛል።", "I feel sick, I feel nauseous."] }),
          w("አስመለሰ", "to vomit", "verb", { example: ["አስመለሰኝ።", "I vomited."] }),
          w("ተቅማጥ", "diarrhoea", "noun"),
          w("ደረት", "the chest", "noun"),
          w("ጉሮሮ", "the throat", "noun"),
          w("ወገብ", "the lower back, the waist", "noun"),
          w("ተነፈሰ", "to breathe", "verb"),
          w("አበጠ", "to swell", "verb"),
          w("አሳከከ", "to itch", "verb", { example: ["ያሳክከኛል።", "It itches."] })
        ] }),
        vet({ title: "The animal and the owner", words: [
          w("የቤት እንስሳ", "a pet, a domestic animal", "noun"),
          w("ውሻ", "a dog", "noun"),
          w("ድመት", "a cat", "noun"),
          w("ቡችላ", "a puppy", "noun"),
          w("ዝርያ", "a breed; a species", "noun"),
          w("ክትባት", "a vaccine", "noun"),
          w("ተከተበ", "to be vaccinated", "verb"),
          w("ተናከሰ", "to bite (as a habit)", "verb", { example: ["አይናከስም።", "He doesn't bite."] }),
          w("ተረጋጋ", "to calm down, to be calm", "verb"),
          w("ሚዛን", "scales", "noun"),
          w("ክብደት", "weight", "noun")
        ] }),
        vet({ title: "What is wrong with it", words: [
          w("አነከሰ", "to limp", "verb", { example: ["እያነከሰ ነው።", "He is limping."] }),
          w("መዳፍ", "a paw; the palm of the hand", "noun"),
          w("ጅራት", "a tail", "noun"),
          w("ጥፍር", "a claw; a nail", "noun"),
          w("ጸጉር", "hair, fur", "noun"),
          w("ቁስል", "a wound", "noun"),
          w("እሾህ", "a thorn", "noun"),
          w("ቁንጫ", "a flea", "noun"),
          w("መዥገር", "a tick", "noun"),
          w("ላሰ", "to lick", "verb"),
          w("ጮኸ", "to shout; to bark, to cry out", "verb")
        ] })
      ] }
    ],
    vocabulary: {
      what: "Goal: know the words of the front desk, the team and your own side before you hear them in the story. No new grammar yet.",
      practice: { what: "Use the new words before you meet them in the story. Only the words are new here.", steps: [
        A("Know what happens at the front desk, in order.", items("At the desk", "Choose the word.", [
          mc("You stand in it until somebody calls you:", ["{ወረፋ}", "{ፈረቃ}", "{ካርድ}"], 0, "{ወረፋ}: a queue."),
          mc("It has your photo, your name and a number:", ["{ቅጽ}", "{መታወቂያ}", "{ማስታወሻ}"], 1, "{መታወቂያ}: an ID card."),
          mc("It pays the bill when you are ill:", ["{የጤና መድን}", "{የትውልድ ቀን}", "{እንግዳ መቀበያ}"], 0, "{የጤና መድን}: health insurance."),
          mc("You write down what somebody tells you. The verb is …", ["{ፈቀደ}", "{መዘገበ}", "{ከፋ}"], 1, "{መዘገበ}: to register, to write down.")
        ])),
        human(A("Understand what a patient complains of, at normal speed.", items("Listen: what is wrong?", "Listen, then choose what to write down.", [
          ml("ከትላንት ማታ ጀምሮ ያስመልሰኛል።", "What do you write?", ["Vomiting since last night", "Diarrhoea since last night", "Headache since last night"], 0, "{ያስመልሰኛል}: I am vomiting."),
          ml("ደረጃ ስወጣ መተንፈስ ይከብደኛል።", "What do you write?", ["Short of breath on the stairs", "Dizzy on the stairs", "Back pain on the stairs"], 0, "{መተንፈስ ይከብደኛል}: breathing is hard for me."),
          ml("እግሬ አብጧል፤ ጫማዬ አይገባም።", "What do you write?", ["An itchy leg", "A swollen leg", "A broken leg"], 1, "{አብጧል}: it has swollen."),
          ml("እጄን ያሳክከኛል፤ ቀይ ሆኗል።", "What do you write?", ["Hand painful and cold", "Hand itching and red", "Hand swollen"], 1, "{ያሳክከኛል}: it itches.")
        ]), true)),
        vet(A("Understand what an owner has seen, at normal speed.", items("Listen: what is wrong with it?", "Listen, then choose what to write down.", [
          ml("ድመቴ ጆሮዋን ሁልጊዜ ትቧጭራለች፤ ቁንጫ አለባት መሰለኝ።", "What does the owner suspect?", ["Fleas", "Ticks", "A wound"], 0, "{ቁንጫ አለባት መሰለኝ}: I think she has fleas."),
          ml("ከትላንት ጀምሮ በሦስት እግሩ ነው የሚሄደው።", "What do you write?", ["Limping since yesterday", "Vomiting since yesterday", "Hiding since yesterday"], 0, "He goes on three legs, so {እያነከሰ ነው}: he is limping."),
          ml("ቁስሉን ሁልጊዜ ይልሰዋል።", "What does the dog do?", ["Scratches the wound", "Licks the wound", "Bites people"], 1, "{ይልሰዋል}: he licks it."),
          ml("ጅራቱን መንካት አይፈቅድም፤ ይጮኻል።", "Where does it hurt?", ["The paw", "The ear", "The tail"], 2, "{ጅራቱን}: his tail. {ይጮኻል}: he cries out.")
        ]), true)),
        team(A("Use the words of the team in one short text.", gap("Finish the note", "Two words in the box are extra.", "ሽፍን፣ የዛሬ ___ እስከ አሥራ ሁለት ሰዓት ነው። ማታ ___ ሄለን ናት። ከመሄድሽ በፊት ሁሉንም ነገር ለእሷ ___። አዲስ ___ መሳቢያው ውስጥ አለ።", [
          ["ፈረቃ", "1", "{ፈረቃ}: the shift.", "How long do you work today?"],
          ["ተረኛዋ", "2", "{ተረኛዋ}: the one on duty.", "Who works tonight?"],
          ["አስረክቢ", "3", "{አስረክቢ}: hand over.", "What do you do before you go home?"],
          ["ጓንት", "4", "{ጓንት}: gloves.", "You find it in a drawer."] ],
          ["ወረፋ", "ፍቀጂ"], null, "Shifin, today's shift is until six. On duty tonight is Helen. Before you go, hand everything over to her. There are new gloves in the drawer.")))
      ] },
      yourturn: { what: "Say the new words yourself, as you will need them at work.", steps: [
        A("Introduce yourself to a colleague.", frame("My work", "Choose an answer, or type your own.", "**ነርስ** ነኝ። **ከታካሚዎች ጋር** እሠራለሁ። ፈረቃዬ **ጠዋት** ይጀምራል። ከሥራዬ በጣም የምወደው **ሰዎችን መርዳት** ነው።", "I am a nurse. I work with patients. My shift starts in the morning. What I love most about my work is helping people.", [
          ["{1} ነኝ።", "I am a …", ["your job", ["ነርስ", "nurse"], ["ሐኪም", "doctor"], ["የእንስሳት ሐኪም", "vet"]]],
          ["{1} እሠራለሁ።", "I work …", ["with whom", ["ከታካሚዎች ጋር", "with patients"], ["ከእንስሳት ጋር", "with animals"], ["እንግዳ መቀበያ ውስጥ", "at the front desk"]]],
          ["ፈረቃዬ {1} ይጀምራል።", "My shift starts …", ["when", ["ጠዋት", "in the morning"], ["ከሰዓት በኋላ", "in the afternoon"], ["ማታ", "at night"]]],
          ["ከሥራዬ በጣም የምወደው {1} ነው።", "What I love most about my work is …", ["what", ["ሰዎችን መርዳት", "helping people"], ["እንስሳትን ማዳን", "curing animals"], ["ባልደረቦቼን", "my colleagues"]]]
        ]), true),
        A("Say the first sentences of an arrival without looking.", aloud("The first minute", "Say it aloud with respect, then look.", [
          ask("Ask for the full name.", "ሙሉ ስምዎን ይንገሩኝ።", "Please tell me your full name."),
          ask("Ask the visitor to fill in this form.", "ይህን ቅጽ ይሙሉ።", "Please fill in this form."),
          ask("Ask whose number to write down in case of emergency.", "ለአደጋ ጊዜ የማንን ስልክ ልመዝግብ?", "Whose number shall I write down in case of emergency?"),
          human(ask("Ask what is wrong today.", "ዛሬ ምን አመመዎት?", "What is hurting you today?")),
          vet(ask("Ask the owner what is wrong with him today. (a dog)", "ዛሬ ምን ሆኖ ነው?", "What is the matter with him today?"))
        ]))
      ] }
    },
    encounter: {
      what: { both: "Goal: understand the first hour at work, a patient's arrival, and an owner with a frightened dog. Both new grammar points are in each conversation. Here you only listen for them; the next section teaches them.",
        human: "Goal: understand the first hour at work and a patient's arrival. Both new grammar points are in each conversation. Here you only listen for them; the next section teaches them.",
        vet: "Goal: understand the first hour at work and an owner with a frightened dog. Both new grammar points are in each conversation. Here you only listen for them; the next section teaches them." },
      left: ["ሄለን", "ዶክተር ዮናስ"],
      glossary: gloss("የሽፍን=Shifin's; ሄለን=Helen (a name); ቅር=in ቅር ይልዎታል?: would you mind?; ገቡ=they came in; ይጨምራል=it goes up; ትዕግሥት=Tigist (a name; it means patience); የመጀመሪያ=first; ክሊኒኩ=the clinic; እየጠበቀቻት=waiting for her; ቀንሽ=your day (to a woman); ፈርቻለሁ=I am scared; ዕቃው=the things; ትለምጂዋለሽ=you will get used to it (to a woman); ጓንትና=gloves and; የታካሚዎች=the patients'; ካርድስ=and the cards?; የሚቀመጠው=where it is kept; መቀበያው=in እንግዳ መቀበያው: the front desk; በወሰድሽ=in በወሰድሽ ቁጥር: every time you take; ቁጥር=in በ… ቁጥር: every time; also: a number; መዝግቢ=write down (to a woman); ልጥራቸው=shall I call them; በያቸው=say to them (to a woman); በተባሉ=in በተባሉ ቁጥር: every time they are called; ይከፋቸዋል=they are hurt; ያልገባኝ=that I haven't understood; ሲኖር=when there is; ብጠይቅሽ=if I asked you (to a woman); ይልሻል=in ቅር ይልሻል?: would you mind?; በጠየቅሽኝ=in በጠየቅሽኝ ቁጥር: every time you ask me; ይለኛል=in ደስ ይለኛል: I am glad; ደስ=in ደስ ይለኛል: I am glad; ፈረቃችን=our shift; ለማታ=for the night; ተረኞች=those on duty; እናስረክባለን=we hand over; አደሩ=in እንደምን አደሩ?: good morning, with respect; ይቀመጡ=please sit down; ስምዎን=your name; ይንገሩኝ=please tell me; ተሰማ=Tessema (a name); እባላለሁ=I am called; ቀንዎን=in የትውልድ ቀንዎን: your date of birth; ያስታውሳሉ=do you remember, with respect; አላውቀውም=I don't know it; ዓመቴ=my age in years; ልጠይቅሽ=may I ask you (to a woman); ልጇ=her child; የማስታምማት=who nurses her; ጤናዎ=your health; ልጅዎ=your child; ፊት=in front of; ብንነጋገር=if we talked; ይፈቅዳሉ=do you allow it, with respect; ይሁን=let it be: all right; ከልጄ=from my child; የምደብቀው=that I hide; አመመዎት=it hurt you, with respect; ስነሣ=when I get up; ያዞረኛል=I feel dizzy; ከአልጋ=from the bed; በተነሣሁ=in በተነሣሁ ቁጥር: every time I get up; ግድግዳውን=the wall; እይዛለሁ=I hold; ከጀመረዎት=since it started for you; ሆነዎት=it has been for you; ሆነኝ=it has been for me; ምታትም=in ራስ ምታትም: a headache, too; ወድቀሻል=you have fallen (to a woman); አትነግሪያትም=you don't tell her (to a woman); እንዳትጨነቂ=so that you don't worry (to a woman); ስለነገሩኝ=for telling me, with respect; የደም=in የደም ግፊት: blood pressure; ግፊትዎን=your pressure; ብለካ=if I measured; ይልዎታል=in ቅር ይልዎታል?: would you mind?, with respect; ለኪኝ=measure me (to a woman); በለኩኝ=in በለኩኝ ቁጥር: every time they measure me; እስኪመጡ=until she comes, with respect; ይጠብቁ=please wait; የማንን=whose; እንመዝግብ=shall we write down; የእኔን=mine; በማንኛውም=at any; ደውሉልኝ=phone me (several); የእንስሳት=of the animals; ከጎን=next door; ውሻዋን=her dog; ይዛ=holding, bringing (she); ውሻው=the dog; ቦቢ=Bobby (the dog's name); ይፈራል=he is afraid of; በቀረበው=in በቀረበው ቁጥር: every time somebody comes near him; ይደበቃል=he hides; እንቀርበዋለን=we will come near him; ከመጣ=since he came; ሆነው=it has been for him; እያለ=while he was; ያነሣሁት=that I picked him up; ተከትቦ=in ተከትቦ ያውቃል?: has he ever been vaccinated?; ያውቃል=in ተከትቦ ያውቃል?: has he ever been vaccinated?; እንደተከተበ=that he was vaccinated; ሆኖ=in ምን ሆኖ ነው?: what is the matter with him?; እያነከሰ=limping; ደረጃ=stairs; በወጣ=in በወጣ ቁጥር: every time he goes up, or out; ይጮኻል=he cries out; እግሩን=his leg; ባየው=if I looked at it; አጠገቡ=beside him; ሁኚ=be (to a woman); ያምነኛል=he trusts me; እይዘዋለሁ=I will hold him; መዳፉ=his paw; ገብቷል=it has gone in; ላውጣው=let me take it out; ደግነቱ=luckily; የምንከባከበው=that I look after him; ቁስሉን=the wound; እጠቢ=wash (to a woman); መዳፉን=his paw; እዪ=look at (to a woman); ከእሱ=with him; ልንገራቸው=shall I tell her, with respect; እንዳይልሰው=so that he doesn't lick it; ይጠብቁት=let her watch him, with respect; ካልሆነ=if it isn't; ተመለሺ=come back (to a woman); ቦቢም=Bobby too; ይስጥልኝ=in እግዚአብሔር ይስጥልኝ: God bless you, thank you; ይላል=he says; እግዚአብሔር=God; አገኘሁ=I found"),
      lines: [
        // 0-10: the first hour (team)
        ["", "ዛሬ የሽፍን የመጀመሪያ የሥራ ቀን ነው። ክሊኒኩ ውስጥ ሄለን እየጠበቀቻት ነው።", "Today is Shifin's first day at work. In the clinic Helen is waiting for her."],
        ["ሄለን", "እንኳን ደህና መጣሽ፣ ሽፍን! ዛሬ የመጀመሪያ ቀንሽ ነው፤ አይደለም?", "Welcome, Shifin! Today is your first day, isn't it?"],
        ["ሽፍን", "አዎ። ትንሽ ፈርቻለሁ። ዕቃው ሁሉ የት እንዳለ ገና አላውቅም።", "Yes. I'm a little scared. I don't know yet where everything is."],
        ["ሄለን", "አይዞሽ፣ ቶሎ ትለምጂዋለሽ። ጓንትና ጭንብል እዚህ መሳቢያ ውስጥ ናቸው።", "Don't worry, you'll soon get used to it. Gloves and masks are in this drawer here."],
        ["ሽፍን", "የታካሚዎች ካርድስ የት ነው የሚቀመጠው?", "And where are the patients' cards kept?"],
        ["ሄለን", "እንግዳ መቀበያው አጠገብ። ካርድ በወሰድሽ ቁጥር ስምሽን መዝግቢ።", "Beside the front desk. Every time you take a card, write down your name."],
        ["ሽፍን", "አረጋውያን ሲመጡ ምን ብዬ ልጥራቸው?", "When elderly people come, what should I call them?"],
        ["ሄለን", "«እናቴ» ወይም «አባቴ» በያቸው። «አንቺ» በተባሉ ቁጥር ይከፋቸዋል።", "Say “my mother” or “my father”. Every time they are called by the everyday “you”, they are hurt."],
        ["ሽፍን", "ገባኝ። ያልገባኝ ነገር ሲኖር ብጠይቅሽ ቅር ይልሻል?", "I understand. Would you mind if I asked you when there is something I don't understand?"],
        ["ሄለን", "በፍጹም! በጠየቅሽኝ ቁጥር ደስ ይለኛል። ፈረቃችን እስከ አሥራ ሁለት ሰዓት ነው፤ ከዚያ ለማታ ተረኞች እናስረክባለን።", "Not at all! I'm glad every time you ask me. Our shift is until six; then we hand over to those on duty at night."],
        ["ሽፍን", "አመሰግናለሁ። ጥሩ የሥራ ባልደረባ አገኘሁ።", "Thank you. I've found a good colleague."],
        // 11-29: the patient (human)
        ["", "ከአንድ ሰዓት በኋላ እማማ ወርቅነሽ ከራሔል ጋር ክሊኒኩ ገቡ።", "An hour later Emama Workinesh came into the clinic with Rahel."],
        ["ሄለን", "እንደምን አደሩ፣ እናቴ? እዚህ ይቀመጡ። ሙሉ ስምዎን ይንገሩኝ።", "Good morning, mother. Please sit here. Tell me your full name."],
        ["እማማ ወርቅነሽ", "ወርቅነሽ ተሰማ እባላለሁ።", "My name is Workinesh Tessema."],
        ["ሄለን", "የትውልድ ቀንዎን ያስታውሳሉ?", "Do you remember your date of birth?"],
        ["እማማ ወርቅነሽ", "ቀኑን በትክክል አላውቀውም፤ ግን ሰባ ሁለት ዓመቴ ነው።", "I don't know the exact day, but I am seventy-two."],
        ["ሄለን", "ግድ የለም። አንቺ ማን እንደሆንሽ ልጠይቅሽ?", "Never mind. May I ask who you are?"],
        ["ራሔል", "የመጨረሻ ልጇ ነኝ። ቤት ውስጥ የማስታምማት እኔ ነኝ።", "I'm her youngest child. I'm the one who looks after her at home."],
        ["ሄለን", "እናቴ፣ ስለ ጤናዎ ልጅዎ ፊት ብንነጋገር ይፈቅዳሉ?", "Mother, do you allow us to talk about your health in front of your daughter?"],
        ["እማማ ወርቅነሽ", "ይሁን። ከልጄ የምደብቀው ነገር የለኝም።", "All right. I have nothing to hide from my child."],
        ["ሄለን", "ዛሬ ምን አመመዎት?", "What is hurting you today?"],
        ["እማማ ወርቅነሽ", "ስነሣ ያዞረኛል። ከአልጋ በተነሣሁ ቁጥር ግድግዳውን እይዛለሁ።", "I get dizzy when I get up. Every time I get out of bed I hold on to the wall."],
        ["ሄለን", "ከጀመረዎት ስንት ጊዜ ሆነዎት?", "How long has it been since it started?"],
        ["እማማ ወርቅነሽ", "አንድ ሳምንት ሆነኝ። ራስ ምታትም አለኝ።", "It has been a week. I have a headache, too."],
        ["ራሔል", "እማዬ፣ ትላንት ወድቀሻል! ለምን አትነግሪያትም?", "Mum, you fell yesterday! Why don't you tell her?"],
        ["እማማ ወርቅነሽ", "እንዳትጨነቂ ብዬ ነው።", "It was so that you wouldn't worry."],
        ["ሄለን", "ስለነገሩኝ አመሰግናለሁ። የደም ግፊትዎን ብለካ ቅር ይልዎታል?", "Thank you for telling me. Would you mind if I measured your blood pressure?"],
        ["እማማ ወርቅነሽ", "አይ፣ ለኪኝ። ግን በለኩኝ ቁጥር ይጨምራል!", "No, go ahead. But every time they measure it, it goes up!"],
        ["ሄለን", "ዶክተር ሰብለ እስኪመጡ ድረስ እዚህ ይጠብቁ። ለአደጋ ጊዜ የማንን ስልክ እንመዝግብ?", "Please wait here until Dr. Seble comes. Whose number shall we write down in case of emergency?"],
        ["ራሔል", "የእኔን መዝግቢ። በማንኛውም ሰዓት ደውሉልኝ።", "Write down mine. Phone me at any hour."],
        // 30-46: the dog (vet)
        ["", "የእንስሳት ክሊኒኩ ከጎን ነው። ትዕግሥት ውሻዋን ይዛ ገባች።", "The animal clinic is next door. Tigist came in with her dog."],
        ["ዶክተር ዮናስ", "እንኳን ደህና መጣሽ። ውሻው ማን ይባላል?", "Welcome. What is the dog's name?"],
        ["ትዕግሥት", "ቦቢ ይባላል። አይናከስም፤ ግን ሰው በቀረበው ቁጥር ይደበቃል።", "He's called Bobby. He doesn't bite, but every time somebody comes near him, he hides."],
        ["ዶክተር ዮናስ", "ግድ የለም፣ ቀስ ብለን እንቀርበዋለን። አንቺ ጋር ከመጣ ስንት ጊዜ ሆነው?", "That's all right, we'll come near him slowly. How long has it been since he came to you?"],
        ["ትዕግሥት", "ሁለት ዓመት ሆነው። ቡችላ እያለ ከመንገድ ላይ ነው ያነሣሁት።", "It has been two years. I picked him up off the street when he was a puppy."],
        ["ዶክተር ዮናስ", "ተከትቦ ያውቃል?", "Has he ever been vaccinated?"],
        ["ትዕግሥት", "አንድ ጊዜ ብቻ። መቼ እንደተከተበ ግን በትክክል አላስታውስም።", "Only once. But I don't remember exactly when he was vaccinated."],
        ["ዶክተር ዮናስ", "ዛሬ ምን ሆኖ ነው?", "What is the matter with him today?"],
        ["ትዕግሥት", "እያነከሰ ነው። ደረጃ በወጣ ቁጥር ይጮኻል።", "He is limping. Every time he goes up the stairs, he cries out."],
        ["ዶክተር ዮናስ", "እግሩን ባየው ቅር ይልሻል? አንቺ አጠገቡ ሁኚ።", "Would you mind if I looked at his leg? You stay beside him."],
        ["ትዕግሥት", "በፍጹም። እኔን ያምነኛል፤ እይዘዋለሁ።", "Not at all. He trusts me; I'll hold him."],
        ["ዶክተር ዮናስ", "መዳፉ ውስጥ እሾህ ገብቷል። ላውጣው።", "A thorn has gone into his paw. Let me take it out."],
        ["ትዕግሥት", "ደግነቱ ትንሽ ነገር ነው! ቤት ውስጥ እንዴት ነው የምንከባከበው?", "Luckily it's a small thing! How do I look after him at home?"],
        ["ዶክተር ዮናስ", "ቁስሉን በየቀኑ እጠቢ። ከቤት በወጣ ቁጥር መዳፉን እዪ።", "Wash the wound every day. Every time he has been out of the house, look at his paw."],
        ["ትዕግሥት", "ቀን ቀን እናቴ ናቸው ከእሱ ጋር። ምን ልንገራቸው?", "In the daytime it is my mother who is with him. What shall I tell her?"],
        ["ዶክተር ዮናስ", "እንዳይልሰው ይጠብቁት። ደህና ካልሆነ በሦስት ቀን ውስጥ ተመለሺ።", "She should watch him so that he doesn't lick it. If it isn't well, come back within three days."],
        ["ትዕግሥት", "አመሰግናለሁ፣ ዶክተር። ቦቢም «እግዚአብሔር ይስጥልኝ» ይላል!", "Thank you, doctor. And Bobby says “God bless you”!"]
      ],
      expressions: [
        ["With a colleague", "ያልገባኝ ነገር ሲኖር ብጠይቅሽ ቅር ይልሻል?", "Would you mind if I asked you when there is something I don't understand?", "team"],
        ["Asking permission", "ስለ ጤናዎ ልጅዎ ፊት ብንነጋገር ይፈቅዳሉ?", "Do you allow us to talk about your health in front of your daughter?", "human"],
        ["Asking permission", "የደም ግፊትዎን ብለካ ቅር ይልዎታል?", "Would you mind if I measured your blood pressure?", "human"],
        ["Finding out more", "ከጀመረዎት ስንት ጊዜ ሆነዎት?", "How long has it been since it started?", "human"],
        ["Asking permission", "እግሩን ባየው ቅር ይልሻል?", "Would you mind if I looked at his leg?", "vet"],
        ["Finding out more", "ተከትቦ ያውቃል?", "Has he ever been vaccinated?", "vet"],
        ["Going home", "ደህና ካልሆነ በሦስት ቀን ውስጥ ተመለሺ።", "If it isn't well, come back within three days.", "vet"],
        ["Putting people at ease", "ግድ የለም፣ ቀስ ብለን …", "That's all right, slowly we'll …"]
      ],
      units: [
        team({ id: "team", on: [1, 2], title: "The first hour at work", what: "Understand where things are, and how to speak to older people here.", steps: [
          K.intro("Behind the front desk, before the first patients.", "Helen has worked here for years. For Shifin it is the first day.", [["ሄለን", "a nurse with experience"], ["ሽፍን", "new, and a little scared"]], "Two young colleagues, so they say {አንቺ} to each other."),
          A("Find out where things are, and what must be written down.", scene("Where everything is", 0, 5, "Gloves, masks, cards.", "What does Shifin have to do every time?", mc("What must Shifin do every time she takes a card?", ["Ask the doctor", "Write down her name", "Wash her hands"], 1, "{ካርድ በወሰድሽ ቁጥር ስምሽን መዝግቢ።}"))),
          A("Find out how to speak to older patients.", scene("How to speak to them", 6, 10, "Good advice about older people.", "What hurts older people?", mc("What hurts older patients?", ["Being called mother or father", "The everyday “you”", "Having to wait"], 1, "{«አንቺ» በተባሉ ቁጥር ይከፋቸዋል።}"))),
          over("The grammar in this conversation", [
            [1, "Shifin asks softly whether she may ask.", ["**ብጠይቅሽ ቅር ይልሻል**?", "Would you mind if I asked you?"]],
            [2, "Rules that hold every single time.", ["ካርድ **በወሰድሽ ቁጥር** ስምሽን መዝግቢ።", "Every time you take a card, write down your name."]]
          ], ["inside", "respect"])
        ] }),
        human({ id: "clinic", on: [1, 2], title: "Emama at the clinic", what: "Understand who the patient is, what is wrong, and what she would rather not say.", steps: [
          K.intro("The clinic, nine in the morning.", "Helen receives a patient whom Shifin knows very well.", [["ሄለን", "a nurse"], ["እማማ ወርቅነሽ", "the patient"], ["ራሔል", "her daughter, who nurses her at home"]], "Helen asks permission twice. Listen for how."),
          A("Find out who has come, and who may hear what.", scene("Who are you?", 11, 19, "Name, age, and who has come along.", "Does Emama know her birthday?", mc("May Helen talk in front of Rahel?", ["Yes", "No", "Helen doesn't ask"], 0, "{ይሁን። ከልጄ የምደብቀው ነገር የለኝም።}"))),
          A("Find out what is wrong, and what Emama didn't mention.", scene("What is the matter?", 20, 29, "Now the reason for the visit.", "What does Rahel reveal?", mc("What did Emama not mention?", ["That she fell", "That she has a headache", "That she is dizzy"], 0, "{ትላንት ወድቀሻል!} says Rahel. For the doctor this matters a great deal."))),
          A("Check that you could fill in the card.", items("Fill in the card", "What should Helen write?", [
            mc("Complaint", ["Dizziness and headache", "Fever and cough", "Back pain"], 0, "{ያዞረኛል}, {ራስ ምታትም አለኝ}."),
            mc("Since", ["yesterday", "a week", "a month"], 1, "{አንድ ሳምንት ሆነኝ።}"),
            mc("Worse", ["at night", "after meals", "every time she gets out of bed"], 2, "{ከአልጋ በተነሣሁ ቁጥር}."),
            mc("Emergency phone", ["Shifin's", "Rahel's", "Dawit's"], 1, "{የእኔን መዝግቢ።} says Rahel.")
          ]), true),
          over("The grammar in this conversation", [
            [1, "Permission before a private matter, and before a touch.", ["ልጅዎ ፊት **ብንነጋገር ይፈቅዳሉ**?", "Do you allow us to talk in front of your daughter?"], ["የደም ግፊትዎን **ብለካ ቅር ይልዎታል**?", "Would you mind if I measured your blood pressure?"]],
            [2, "The pattern in her complaint.", ["ከአልጋ **በተነሣሁ ቁጥር** ግድግዳውን እይዛለሁ።", "Every time I get out of bed I hold on to the wall."]]
          ], ["long", "inside", "sothat", "until"])
        ] }),
        vet({ id: "animals", on: [1, 2], title: "A dog who is afraid of people", what: "Understand where the dog comes from, what hurts, and what the owner must do at home.", steps: [
          K.intro("The animal clinic, next door.", "Dr. Yonas sees Bobby for the first time.", [["ዶክተር ዮናስ", "the vet"], ["ትዕግሥት", "the owner"], ["ቦቢ", "under the chair"]], "The doctor says {አንቺ} to Tigist, who is young. She answers him with respect."),
          A("Find out where Bobby comes from.", scene("Bobby's story", 30, 36, "First his life, then his leg.", "What does Bobby do when people come near?", mc("How did Bobby come to Tigist?", ["A friend gave him to her", "She found him on the street", "She bought him"], 1, "{ቡችላ እያለ ከመንገድ ላይ ነው ያነሣሁት።}"))),
          A("Find out what hurts, and what happens at home.", scene("The paw", 37, 46, "Now the reason for the visit.", "What is in the paw?", mc("What must Tigist's mother watch?", ["That he doesn't lick the wound", "That he doesn't eat", "That he doesn't sleep"], 0, "{እንዳይልሰው ይጠብቁት።}"))),
          A("Check that you could fill in the animal's card.", items("Fill in the card", "What should the doctor write?", [
            mc("Vaccinated", ["never", "once, date unknown", "every year"], 1, "{አንድ ጊዜ ብቻ። መቼ እንደተከተበ … አላስታውስም።}"),
            mc("Cries out", ["when he eats", "every time he goes up stairs", "at night"], 1, "{ደረጃ በወጣ ቁጥር ይጮኻል።}"),
            mc("Found", ["a thorn in the paw", "a broken leg", "ticks"], 0, "{መዳፉ ውስጥ እሾህ ገብቷል።}"),
            mc("Come back", ["tomorrow", "within three days if it isn't well", "in a month"], 1, "{ደህና ካልሆነ በሦስት ቀን ውስጥ ተመለሺ።}")
          ]), true),
          over("The grammar in this conversation", [
            [1, "Permission from the owner before he touches the leg.", ["እግሩን **ባየው ቅር ይልሻል**?", "Would you mind if I looked at his leg?"]],
            [2, "The pattern in his behaviour, and a rule for home.", ["ደረጃ **በወጣ ቁጥር** ይጮኻል።", "Every time he goes up the stairs, he cries out."], ["ከቤት **በወጣ ቁጥር** መዳፉን እዪ።", "Every time he has been out of the house, look at his paw."]]
          ], ["long", "ever", "let", "sothat"])
        ] }),
        { id: "phrases", on: [1, 2], title: "Lines to keep", what: "Lines from the story to use at work.", steps: [K.expr()] }
      ]
    },
    grammar: [
      { title: "Would you mind if I …?", es: "ብ… ቅር ይልዎታል?", what: "Before you touch somebody, open a file or bring in another person, you ask. You know the “if” form: {ብሄድ}, if I went. After it comes one of two short questions.",
        rule: { short: "Ask permission before you do something to a person, or to their animal.",
          when: "Before every touch, every private question, and every extra pair of eyes in the room.",
          how: ["**Would you mind if I …?** The “if” form for me, then {ቅር ይልዎታል?} {ባየው ቅር ይልዎታል?} Would you mind if I looked at it?", "**Do you allow it if I …?** The same, with {ይፈቅዳሉ?} It is a little more formal.", "**To a woman friend** {ቅር ይልሻል?}, **to a man** {ቅር ይልሃል?}", "**Clinic staff also ask it more simply:** {ሆድዎን ልፈትሽዎት?} May I examine your stomach?", "**The answers:** {በፍጹም}, not at all; {ቅር አይለኝም}, I don't mind; {ይሁን}, all right."],
          watch: "{አይ} after “would you mind?” means that you may. If you aren't sure, ask again before you touch: {እሺ?}",
          ex: [["ሆድዎን **ብነካው ቅር ይልዎታል**?", "Would you mind if I touched your stomach?"], ["ተማሪዋ **ብትገባ ይፈቅዳሉ**?", "Do you allow the student to come in?"], ["መስኮቱን **ብከፍተው ቅር ይልሻል**?", "Would you mind if I opened the window?"]] },
        explain: { what: "Know the two questions, and how the answer works.", steps: [
          A("Notice who asks permission, and for what.", tap("Find it in the story", "One line from each conversation, and one that asks no permission. Tap the line that fits.", [8, 18, 26, 28, 39], [
            ["Shifin wants to be allowed to ask questions.", 8, "{ብጠይቅሽ ቅር ይልሻል?} Would you mind if I asked you?"],
            ["Helen wants to speak in front of the daughter.", 18, "{ብንነጋገር ይፈቅዳሉ?} Do you allow it if we talk?"],
            ["Helen wants to measure something.", 26, "{ብለካ ቅር ይልዎታል?}"],
            ["The vet wants to look at a leg.", 39, "{ባየው ቅር ይልሻል?} He asks the owner."]])),
          A("See how the question is put together.", anim("If I touched it, would you mind?", [
            ["v:ነካሁ", "**I touched.**", "ነካሁ"], ["p:ብ* v:ነካ", "**If I touched.** You know this one.", "ብነካ"], ["p:ብ v:ነካ o:ው*", "**If I touched it.**", "ብነካው"], ["p:ብ v:ነካ o:ው m:ቅር* e:ይልዎታል?*", "**Would you mind if I touched it?** With respect.", "ብነካው ቅር ይልዎታል?"], ["p:ብ v:ነካ o:ው m:ቅር e:ይልሻል?*", "To a woman friend.", "ብነካው ቅር ይልሻል?"]])),
          A("Learn the “if” form of the verbs you need most at work.", table("Would you mind if I …?", "Add {ቅር ይልዎታል?} or {ይፈቅዳሉ?} to each one.", ["", "if I …", "if we …"], [
            ["look at it", "{ባየው}", "{ብናየው}"], ["touch it", "{ብነካው}", "{ብንነካው}"], ["measure it", "{ብለካው}", "{ብንለካው}"], ["ask you", "{ብጠይቅዎት}", "{ብንጠይቅዎት}"], ["tell him, or her", "{ብነግረው}, {ብነግራት}", "{ብንነግረው}, {ብንነግራት}"], ["come in", "{ብገባ}", "{ብንገባ}"], ["open it", "{ብከፍተው}", "{ብንከፍተው}"]
          ], { teacher: true })),
          A("Hear whether the answer is yes or no.", items("Listen: may you go ahead?", "You have asked {ብነካው ቅር ይልዎታል?} Listen to the answer.", [
            ml("አይ፣ ቅር አይለኝም።", "May you touch it?", ["Yes", "No"], 0, "{ቅር አይለኝም}: I don't mind."),
            ml("አሁን ባይነኩኝ ይሻላል።", "May you touch it?", ["Yes", "No"], 1, "{ባይነኩኝ ይሻላል}: it would be better if you didn't touch me."),
            ml("ይሁን፤ ግን ቀስ ብለው።", "May you touch it?", ["Yes, but slowly", "No"], 0, "{ይሁን}: all right.")
          ]))
        ] },
        practice: { what: "Ask permission from different people.", steps: [
          A("Choose the question that fits the person.", items("Whom are you asking?", "Choose the best question.", [
            mc("An older man. You want to measure his blood pressure.", ["{ብለካው ቅር ይልሻል?}", "{ብለካው ቅር ይልዎታል?}", "{ልለካው አለብኝ።}"], 1, "With respect: {ቅር ይልዎታል?} The last one is an order, not a question."),
            mc("A young woman colleague. You want to borrow her pen.", ["{ስክሪብቶሽን ብወስድ ቅር ይልሻል?}", "{ስክሪብቶዎን ብወስድ ይፈቅዳሉ?}"], 0, "To a woman your age: {ቅር ይልሻል?}"),
            mc("A family. The interpreter is waiting outside.", ["{አስተርጓሚዋ ብትገባ ይፈቅዳሉ?}", "{አስተርጓሚዋ ባትገባ ይፈቅዳሉ?}"], 0, "{ብትገባ}: if she came in. {ባትገባ} would be “if she didn't”.")
          ])),
          A("Build the question yourself.", items("Type the question", "Fill in the “if” form.", [
            ty("Would you mind if I looked at your hand? (አየ)", "እጅዎን ___ ቅር ይልዎታል?", "ባየው", ["እጅዎን ባየው ቅር ይልዎታል?", "ባይ"], ["{ብ} and {አየ} melt together.", "{ባየ…}"], "{ብ} + {አየ} = {ባየ}, and {-ው} for it."),
            ty("Do you allow it if we ask your son? (ጠየቀ)", "ልጅዎን ___ ይፈቅዳሉ?", "ብንጠይቀው", ["ልጅዎን ብንጠይቀው ይፈቅዳሉ?", "ብንጠይቅ"], ["We: {ብን-}.", "{ብንጠይ…}"], "{ብንጠይቀው}: if we asked him."),
            ty("Would you mind if I opened the door? (ከፈተ, to a woman friend)", "በሩን ___ ቅር ይልሻል?", "ብከፍተው", ["በሩን ብከፍተው ቅር ይልሻል?", "ብከፍት"], ["I: {ብ-}.", "{ብከፍ…}"], "{ብከፍተው}: if I opened it.")
          ]), true),
          A("Turn an announcement into a question.", change("Ask first", "This nurse only announces. Make her ask, with respect.", "ሆድዎን እነካለሁ።", "Use the “if” form and {ቅር ይልዎታል?}", "ሆድዎን ብነካ ቅር ይልዎታል?", ["ሆድዎን ብነካው ቅር ይልዎታል?"], "Before: I'll touch your stomach. Now: would you mind if I touched it?"))
        ] },
        use: { what: "Ask before you do it.", steps: [
          A("Ask permission aloud, before each step of an examination.", aloud("Before you touch", "Ask aloud, then compare.", [
            human(ask("You want to look at an older woman's throat.", "ጉሮሮዎን ባየው ቅር ይልዎታል?", "Would you mind if I looked at your throat?")),
            human(ask("You want to talk to her alone, without her son.", "ለብቻችን ብንነጋገር ይፈቅዳሉ?", "Do you allow it if we talk alone?")),
            vet(ask("You want to touch a cat's ear. Ask the owner, a young woman.", "ጆሮዋን ብነካው ቅር ይልሻል?", "Would you mind if I touched her ear?")),
            vet(ask("You want to put a dog on the scales. Ask an older owner. (ማስቀመጥ)", "ሚዛኑ ላይ ባስቀምጠው ቅር ይልዎታል?", "Would you mind if I put him on the scales?")),
            sp("Doctor", "Could you ask if the student may come in?", "", "ተማሪዋ ብትገባ ይፈቅዳሉ?", "Do you allow the student to come in?")
          ]), true)
        ] } },

      { title: "Every time …", es: "በ… ቁጥር", what: "“When does it hurt?” is a good question. “Every time I climb the stairs” is an answer that helps. You know {ቁጥር} as number; here it closes a little sentence.",
        rule: { short: "Say that two things always come together.",
          when: "To find the pattern in a complaint, and to give a rule that always holds.",
          how: ["**{በ-} on the past verb, then {ቁጥር}.** {በበላሁ ቁጥር ያመኛል።} Every time I eat, it hurts.", "**The verb stays in the past,** even when you speak of now or later: {ከቤት በወጣ ቁጥር}, every time he goes out.", "**The person is in the verb:** {በበላሁ} I, {በበላሽ} you, {በበላ} he, {በበላች} she, {በበሉ} they, or you with respect.", "**Before {አ-}** the two melt: {በ} + {አየ} = {ባየ}: {ባየኝ ቁጥር}, every time he sees me."],
          watch: "Compare {ስበላ ያመኛል}, it hurts when I eat. {በበላሁ ቁጥር} is stronger: each time, without exception.",
          ex: [["**በተነሣሁ ቁጥር** ያዞረኛል።", "Every time I get up, I feel dizzy."], ["ሰው **ባየ ቁጥር** ይደበቃል።", "Every time he sees people, he hides."], ["ታካሚ **በነካሽ ቁጥር** እጅሽን ታጠቢ።", "Every time you touch a patient, wash your hands."]] },
        explain: { what: "Know the form, and why the past verb is right.", steps: [
          A("Notice what always comes together.", tap("Find it in the story", "Lines from all the conversations. Tap the line that fits.", [5, 7, 21, 32, 38], [
            ["A rule about the cards.", 5, "{በወሰድሽ ቁጥር}: every time you take."],
            ["Something that hurts older people.", 7, "{በተባሉ ቁጥር}: every time they are called."],
            ["Emama has to hold on to the wall.", 21, "{በተነሣሁ ቁጥር}: every time I get up."],
            ["The dog cries out.", 38, "{በወጣ ቁጥር}: every time he goes up."]])),
          A("See the form grow out of the past verb.", anim("Every time I eat", [
            ["v:በላሁ", "**I ate.**", "በላሁ"], ["p:በ* v:በላሁ", "{በ-} in front.", "በበላሁ"], ["p:በ v:በላሁ m:ቁጥር*", "**Every time I eat.** The verb looks like the past, but it is about always.", "በበላሁ ቁጥር"], ["p:በ v:በላሁ m:ቁጥር e:ያመኛል*", "**Every time I eat, it hurts.**", "በበላሁ ቁጥር ያመኛል"], ["p:በ v:በላ* m:ቁጥር e:ያስመልሰዋል*", "**Every time he eats, he vomits.**", "በበላ ቁጥር ያስመልሰዋል"]])),
          A("See it for the people and the verbs you need.", table("Every time …", "", ["", "eats", "gets up", "coughs"], [
            ["I", "{በበላሁ ቁጥር}", "{በተነሣሁ ቁጥር}", "{ባሳለኝ ቁጥር}"], ["you, with respect", "{በበሉ ቁጥር}", "{በተነሡ ቁጥር}", "{ባሳለዎት ቁጥር}"], ["he", "{በበላ ቁጥር}", "{በተነሣ ቁጥር}", "{ባሳለው ቁጥር}"], ["she", "{በበላች ቁጥር}", "{በተነሣች ቁጥር}", "{ባሳላት ቁጥር}"]
          ], { warn: "Coughing, hurting and being hungry happen to you: {አሳለኝ}, it made me cough. So the person is at the end, as in {ራበኝ}." })),
          A("Hear the pattern in what people tell you.", items("Listen: when does it happen?", "Listen, then choose.", [
            human(ml("በሳቅኩ ቁጥር ደረቴን ያመኛል።", "When does the chest hurt?", ["Every time the person laughs", "Every time the person eats", "All day"], 0, "{በሳቅኩ ቁጥር}: every time I laugh.")),
            human(ml("መድኃኒቱን በወሰድኩ ቁጥር ያቅለሸልሸኛል።", "What makes the person feel sick?", ["Bread", "The medicine", "The bus"], 1, "{መድኃኒቱን በወሰድኩ ቁጥር}: every time I take the medicine.")),
            vet(ml("ድመቷ በላች ቁጥር … ይቅርታ፣ በበላች ቁጥር ያስመልሳታል።", "When does the cat vomit?", ["Every time she eats", "Every time she drinks", "In the car"], 0, "{በበላች ቁጥር}: every time she eats. The owner corrected a slip.")),
            vet(ml("በሩ በተንኳኳ ቁጥር ውሻው ይጮኻል።", "When does the dog bark?", ["Every time there is a knock", "Every night", "When he is hungry"], 0, "{በተንኳኳ ቁጥር}: every time there is a knock.")),
            ml("በደወልኩ ቁጥር ስልኩ ተይዟል።", "What is the trouble?", ["Nobody answers", "The line is always busy", "The number is wrong"], 1, "{ተይዟል}: it is taken, busy.")
          ]))
        ] },
        practice: { what: "Find patterns and give rules.", steps: [
          A("Choose the form that fits the person.", items("Which one fits?", "Choose for the gap.", [
            mc("Every time she coughs, her stomach hurts.", ["{ባሳላት}", "{ባሳለው}"], 0, "Her: {ባሳላት}.", { line: "___ ቁጥር ሆዷን ያማታል።" }),
            mc("Every time you enter a patient's room, wash your hands.", ["{በገባሽ}", "{ትገቢያለሽ}"], 0, "The past verb with {በ-}: {በገባሽ ቁጥር}.", { line: "ታካሚ ክፍል ___ ቁጥር እጅሽን ታጠቢ።" }),
            mc("Every time I see a needle, I'm afraid.", ["{ባየሁ}", "{በየሁ}"], 0, "{በ} + {አየሁ} = {ባየሁ}.", { line: "መርፌ ___ ቁጥር እፈራለሁ።" })
          ])),
          A("Build the form yourself.", items("Type two words", "Fill in the verb and {ቁጥር}.", [
            ty("Every time I eat, it hurts. (በላ)", "___ ያመኛል።", "በበላሁ ቁጥር", ["በበላሁ ቁጥር ያመኛል።"], ["{በ-} and the past: {በላሁ}.", "{በበላሁ …}"], "{በበላሁ ቁጥር}."),
            ty("Every time he runs, he limps. (ሮጠ)", "___ ያነክሳል።", "በሮጠ ቁጥር", ["በሮጠ ቁጥር ያነክሳል።"], ["{በ-} and {ሮጠ}.", "{በሮ… …}"], "{በሮጠ ቁጥር}."),
            ty("Every time they come, they are late. (መጣ)", "___ ይዘገያሉ።", "በመጡ ቁጥር", ["በመጡ ቁጥር ይዘገያሉ።"], ["They: {መጡ}.", "{በመ… …}"], "{በመጡ ቁጥር}.")
          ]), true),
          A("Find the pattern, and say it in one sentence.", change("Make one sentence", "It happened on Monday, on Tuesday and today. Say it with “every time”.", "ወተት ይጠጣል። ሆዱን ያመዋል።", "Begin with {ወተት}, and use {በ… ቁጥር}.", "ወተት በጠጣ ቁጥር ሆዱን ያመዋል።", [], "{በጠጣ ቁጥር}: every time he drinks it."))
        ] },
        use: { what: "Ask for the pattern, and give a rule.", steps: [
          A("Answer and advise, aloud.", aloud("Every time", "Speak aloud, then compare.", [
            human(sp("ሄለን", "ሆድሽን መቼ ነው የሚያምሽ?", "When does your stomach hurt?", "ቡና በጠጣሁ ቁጥር ያመኛል።", "It hurts every time I drink coffee.")),
            human(ask("Ask an older man whether it hurts every time he eats.", "በበሉ ቁጥር ያምዎታል?", "Does it hurt every time you eat?")),
            vet(ask("Ask a young woman whether her dog barks every time she leaves.", "በወጣሽ ቁጥር ይጮኻል?", "Does he bark every time you go out?")),
            vet(ask("Tell her to look at the paw every time he comes home. (ተመለሰ)", "ቤት በተመለሰ ቁጥር መዳፉን እዪ።", "Every time he comes back home, look at his paw.")),
            ask("Tell a new colleague to write a note every time she gives medicine.", "መድኃኒት በሰጠሽ ቁጥር ማስታወሻ ጻፊ።", "Every time you give medicine, write a note.")
          ]), true)
        ] } },

      { title: "Both together", es: "አንድ ላይ", mixed: true, what: "Nothing new. In a real arrival nobody tells you which point you need, so here you choose. If one gives you trouble, go back to that point.",
        practice: { what: "Choose the right point yourself.", steps: [
          A("Notice a wrong form. Each answer tells you which point it belongs to.", items("Which sentence has a mistake?", "Two are fine. Tap the one that is wrong.", [
            mc("Asking permission.", ["{ባየው ቅር ይልዎታል?}", "{አየሁት ቅር ይልዎታል?}", "{ብነካው ይፈቅዳሉ?}"], 1, "Grammar 1. It needs the “if” form: {ባየው}."),
            mc("Every time.", ["{በበላሁ ቁጥር ያመኛል።}", "{እበላለሁ ቁጥር ያመኛል።}", "{በተነሣ ቁጥር ያዞረዋል።}"], 1, "Grammar 2. {በ-} and the past verb: {በበላሁ ቁጥር}.")
          ])),
          A("Choose the right point for each gap in a conversation.", gap("In the waiting room", "Two words in the box are extra.", "ሽፍን፦ አባቴ፣ አጠገብዎ ___ ቅር ይልዎታል?\nአቶ በቀለ፦ በፍጹም፤ ተቀመጪ። ሐኪም ቤት ___ ቁጥር ብቻዬን እጠብቃለሁ።\nሽፍን፦ ለምን እንደመጡ ___ ይፈቅዳሉ?\nአቶ በቀለ፦ ደረጃ ___ ቁጥር መተንፈስ ይከብደኛል።", [
            ["ብቀመጥ", "1", "{ብቀመጥ ቅር ይልዎታል?} Would you mind if I sat down?", "The “if” form, for me."], ["በመጣሁ", "2", "{በመጣሁ ቁጥር}: every time I come.", "Before {ቁጥር} comes {በ-} and the past."], ["ብጠይቅዎት", "3", "{ብጠይቅዎት ይፈቅዳሉ?} Do you allow it if I ask you?", "She asks permission again."], ["በወጣሁ", "4", "{በወጣሁ ቁጥር}: every time I go up.", "He describes a pattern."]],
            ["እቀመጣለሁ", "ስመጣ"], "{እቀመጣለሁ} only announces, and {ስመጣ} doesn't go with {ቁጥር}.", "Shifin: Father, would you mind if I sat down beside you? Ato Bekele: Not at all; sit down. Every time I come to the clinic I wait alone. Shifin: Do you allow it if I ask you why you have come? Ato Bekele: Every time I go up stairs, breathing is hard for me."), true)
        ] } }
    ],
    talk: {
      what: "Goal: use the words and both grammar points together, as you will at work. No new grammar here.",
      units: [
        human({ id: "interview-human", on: [1, 2], title: "Receive a patient", what: "Find out who the patient is, what is wrong, and when it happens.", steps: [
          A("Fill in a patient's card from what he tells you.", interview("Ato Bekele at the front desk", { setting: "The clinic, half past nine. Ato Bekele has come alone.", patient: "አቶ በቀለ", chartTitle: "Patient's card", intro: "Speak with respect. Ask aloud, listen, and fill in the card. Every time you play this, he gives different answers.",
            goals: [
              ["whether he has been treated here before.", ["ከዚህ በፊት እዚህ ታክመው ያውቃሉ?"], "Been here before", ["first time", "yes, last year", "yes, but the card is lost"], [["አይ፣ የመጀመሪያዬ ነው።", "No, it's my first time.", 0], ["አዎ፣ ባለፈው ዓመት።", "Yes, last year.", 1], ["አዎ፣ ግን ካርዴ ጠፍቶብኛል።", "Yes, but I have lost my card.", 2]]],
              ["what is hurting him.", ["ዛሬ ምን አመመዎት?"], "Complaint", ["cough and fever", "lower back pain", "swollen feet"], [["ሳልና ትኩሳት አለኝ።", "I have a cough and a fever.", 0], ["ወገቤን ያመኛል።", "My lower back hurts.", 1], ["እግሮቼ አብጠዋል።", "My feet are swollen.", 2]]],
              ["how long it has been.", ["ከጀመረዎት ስንት ጊዜ ሆነዎት?", "መቼ እንደጀመረዎት ያስታውሳሉ?"], "How long", ["three days", "about a month", "doesn't remember"], [["ሦስት ቀን ሆነኝ።", "It has been three days.", 0], ["አንድ ወር ያህል ሆነኝ።", "It has been about a month.", 1], ["መቼ እንደጀመረኝ አላስታውስም።", "I don't remember when it started.", 2]]],
              ["when it gets worse.", ["መቼ ነው የሚብስብዎት?"], "Worse", ["every time he lies down", "every time he goes out in the cold", "it is always the same"], [["በተኛሁ ቁጥር ይብስብኛል።", "It gets worse every time I lie down.", 0], ["ብርድ ውስጥ በወጣሁ ቁጥር።", "Every time I go out in the cold.", 1], ["ሁልጊዜ አንድ ዓይነት ነው።", "It is always the same.", 2]], "{ባሰ} is to get worse. Two of the answers use Grammar 2."],
              ["whether you may measure his blood pressure.", ["የደም ግፊትዎን ብለካ ቅር ይልዎታል?"], "Permission", ["yes", "yes, but on the other arm", "not now"], [["በፍጹም፤ ለኪኝ።", "Not at all; go ahead.", 0], ["ይሁን፤ ግን በሌላኛው እጄ።", "All right, but on my other arm.", 1], ["አሁን ባይሆን ይሻላል፤ ደክሞኛል።", "Better not now; I'm tired.", 2]], "If he says no, respect it, and tell the doctor."]
            ] }), true)
        ] }),
        vet({ id: "interview-vet", on: [1, 2], title: "A new animal", what: "Find out where an animal comes from, what the owner has seen, and when it happens.", steps: [
          A("Fill in an animal's card from what the owner tells you.", interview("A cat in a basket", { setting: "The animal clinic. Dawit has brought the children's cat.", patient: "ዳዊት", chartTitle: "Animal's card", intro: "He is about your age: use {አንተ}. Ask aloud, listen, and fill in the card. Every time you play this, he gives different answers.",
            goals: [
              ["how long they have had the cat.", ["ድመቷ እናንተ ጋር ከመጣች ስንት ጊዜ ሆናት?"], "With the family for", ["one week", "three years", "since birth"], [["ገና አንድ ሳምንቷ ነው።", "It's only been a week.", 0], ["ሦስት ዓመት ሆናት።", "It has been three years.", 1], ["እኛ ጋር ነው የተወለደችው።", "She was born at our place.", 2]]],
              ["whether she has ever been vaccinated.", ["ተከትባ ታውቃለች?"], "Vaccinated", ["never", "last year", "doesn't know"], [["አይ፣ ተከትባ አታውቅም።", "No, she has never been vaccinated.", 0], ["አዎ፣ ባለፈው ዓመት።", "Yes, last year.", 1], ["እርግጠኛ አይደለሁም።", "I'm not sure.", 2]]],
              ["what is the matter with her today.", ["ዛሬ ምን ሆና ነው?"], "Complaint", ["not eating", "limping", "scratching her ear"], [["ምግብ አትበላም።", "She isn't eating.", 0], ["እያነከሰች ነው።", "She is limping.", 1], ["ጆሮዋን ሁልጊዜ ትቧጭራለች።", "She scratches her ear all the time.", 2]], "{ቧጨረ} is to scratch."],
              ["when it happens.", ["መቼ መቼ ነው?"], "When", ["every time the children come near", "every time she jumps down", "at night"], [["ልጆቹ በቀረቧት ቁጥር።", "Every time the children come near her.", 0], ["ከአልጋ በዘለለች ቁጥር።", "Every time she jumps off the bed.", 1], ["ማታ ማታ ነው።", "It is at night.", 2]], "{ዘለለ} is to jump. Two of the answers use Grammar 2."],
              ["whether you may touch her.", ["ብነካት ቅር ይልሃል?"], "Permission", ["yes", "yes, but he holds her", "careful: she scratches"], [["በፍጹም፤ ንኪያት።", "Not at all; touch her.", 0], ["ይሁን፤ ግን እኔ ልያዛት።", "All right, but let me hold her.", 1], ["ተጠንቀቂ፤ ትቧጭራለች።", "Be careful; she scratches.", 2]]]
            ] }), true)
        ] }),
        { id: "answers", on: [1], title: "They ask you", what: "Answer worried people honestly, without promising too much.", steps: [
          A("Calm people, and don't say more than you know.", aloud("Worried questions", "Answer aloud, then compare.", [
            human(sp("ራሔል", "የእናቴ ሕመም ከባድ ይመስልሻል?", "Does my mother's illness seem serious to you?", "እኔ ሐኪም አይደለሁም። ዶክተር ሰብለ ካዩዋቸው በኋላ ይነግሩሻል።", "I am not a doctor. Dr. Seble will tell you after she has seen her.")),
            human(sp("አቶ በቀለ", "ወረፋው ረጅም ነው?", "Is the queue long?", "ከእርስዎ በፊት ሦስት ሰዎች አሉ። ውኃ ላምጣልዎት?", "There are three people before you. Shall I bring you water?")),
            vet(sp("ትዕግሥት", "ውሻዬ ይድናል?", "Will my dog get well?", "ዶክተሩ ካዩት በኋላ ይነግሩሻል። አይዞሽ።", "The doctor will tell you after he has seen him. Take heart.")),
            vet(sp("ዳዊት", "ድመቷን ብቻዋን መተው አለብኝ?", "Do I have to leave the cat alone?", "አንተ አጠገቧ ብትሆን ይሻላል፤ ትረጋጋለች።", "It would be better if you were beside her; it calms her.")),
            sp("ቤዛ", "ጓንት የት እንዳለ ታውቂያለሽ?", "Do you know where the gloves are?", "አዎ፣ መሳቢያው ውስጥ ነው። ነይ፣ ላሳይሽ።", "Yes, in the drawer. Come, I'll show you.")
          ]))
        ] },
        { id: "interpret", on: [1, 2], title: "Interpreting", what: "Stand between a visiting professional and the person who needs help, and put each line into the other language.", steps: [
          human(A("Carry across the questions, the permission and the pattern.", interpret("An older patient and a visiting doctor", "Speak as if you were the person: say “I”, not “she says”.", [
            ["Doctor", "ቤት ውስጥ ማን እንደሚያስታምምዎት ይንገሩኝ።", "Tell me who looks after you at home.", "am"],
            ["እማማ ወርቅነሽ", "የመጨረሻ ልጄ ናት። ሥራ በሄደች ቁጥር ግን ብቻዬን ነኝ።", "My youngest. But every time she goes to work, I am alone.", "en"],
            ["Doctor", "ከዚህ በፊት ወድቀው ያውቃሉ?", "Have you ever fallen before?", "am"],
            ["እማማ ወርቅነሽ", "ባለፈው ወርም ወድቄ ነበር፤ ለልጄ ግን አልነገርኳትም።", "I fell last month, too, but I didn't tell my daughter.", "en"],
            ["Doctor", "ስለነገሩኝ አመሰግናለሁ። ለልጅዎ ብንነግራት ይፈቅዳሉ?", "Thank you for telling me. Do you allow us to tell your daughter?", "am"]
          ]))),
          vet(A("Carry across the questions, the permission and the pattern.", interpret("An owner and a visiting vet", "Speak as if you were the person: say “I”, not “she says”.", [
            ["Vet", "ውሻው አንቺ ጋር ከመጣ ስንት ጊዜ ሆነው?", "How long has it been since the dog came to you?", "am"],
            ["ትዕግሥት", "ሁለት ዓመት ሆነው። ከዚያ በፊት የት እንደኖረ አላውቅም።", "Two years. I don't know where he lived before that.", "en"],
            ["Vet", "ሰው በቀረበው ቁጥር ምን ያደርጋል?", "What does he do every time somebody comes near him?", "am"],
            ["ትዕግሥት", "መጀመሪያ ይደበቃል፤ ከለመደ በኋላ ግን በጣም ይጫወታል።", "At first he hides, but once he gets used to them he plays a lot.", "en"],
            ["Vet", "አፉን ባየው ቅር ይልሻል? አንቺ ያዢው።", "Would you mind if I looked in his mouth? You hold him.", "am"]
          ])))
        ] },
        { id: "roleplay", on: [1, 2], title: "Role-play", what: "Lead the conversations of your first week. Decide what to say, say it aloud, then hear a model.", steps: [
          human(A("Keep a patient's secret, and stay kind.", role("The son on the phone", "You are at the front desk. Dawit, Emama's eldest son, is on a journey and phones. You may not give out what is confidential.", "ዳዊት", {
            start: ["ጤና ይስጥልኝ። እናቴ እዚያ ናቸው? ወርቅነሽ ተሰማ ይባላሉ።", "Hello. Is my mother there? Her name is Workinesh Tessema.", ["Ask softly who is speaking.", "ይቅርታ፣ ማን እንደሆኑ ልጠይቅዎት?", "who"]],
            who: ["ዳዊት ነኝ፤ የበኩር ልጃቸው። ምን ሆነው ነው?", "I'm Dawit, her first-born. What has happened to her?", ["Tell him not to worry: she is here, and Rahel is with her.", "አይጨነቁ። እዚህ ናቸው፤ ራሔልም አብራቸው ናት።", "sick"]],
            sick: ["ሕመማቸው ምንድን ነው? ከባድ ነው?", "What is her illness? Is it serious?", ["Say that you can't tell him that on the phone.", "ይቅርታ፣ ይህን በስልክ ልነግርዎት አልችልም።", "why"]],
            why: ["ልጃቸው ነኝ እኮ!", "But I'm her son!", ["Say you understand; it is confidential, and you will ask her.", "ይገባኛል። ግን የታካሚ ምስጢር ነው፤ እሳቸውን እጠይቃለሁ።", "ask"]],
            ask: ["እሺ። ታዲያ ምን ላድርግ?", "All right. So what should I do?", ["Ask if he'd mind if you wrote down his number.", "ስልክ ቁጥርዎን ብመዘግብ ቅር ይልዎታል?", "num"]],
            num: ["በፍጹም። እናቴ እንዲደውሉልኝ ንገሪያቸው።", "Not at all. Tell my mother to phone me.", ["Promise that she'll phone after the examination.", "ከምርመራው በኋላ ይደውሉልዎታል።", "end"]],
            end: ["አመሰግናለሁ። እግዚአብሔር ይስጥልኝ።", "Thank you. God bless you."]
          }), true)),
          vet(A("Find out on the phone what frightens a cat, and advise the owner.", role("A cat that won't come out", "Tigist phones the animal clinic. You answer.", "ትዕግሥት", {
            start: ["ጤና ይስጥልኝ። ድመቴ ከአልጋ ሥር አልወጣም ብላለች።", "Hello. My cat refuses to come out from under the bed.", ["Ask since when. (How long has it been since she hid?)", "ከተደበቀች ስንት ጊዜ ሆናት?", "long"], ["Ask whether she is eating.", "ምግብ ትበላለች?", "eat"]],
            long: ["ከትላንት ጀምሮ ነው።", "Since yesterday.", ["Ask whether she is eating.", "ምግብ ትበላለች?", "eat"]],
            eat: ["ትንሽ ውኃ ብቻ ጠጣች።", "She only drank a little water.", ["Ask whether anything has changed at home.", "ቤት ውስጥ የተለወጠ ነገር አለ?", "change"]],
            change: ["አዎ! የእኅቴ ልጆች ትላንት መጡ። በጮኹ ቁጥር ትሸሻለች።", "Yes! My sister's children came yesterday. Every time they shout, she runs away.", ["Say that she is probably scared, and that a quiet room would be better.", "ፈርታ ይሆናል። ጸጥ ያለ ክፍል ብትሰጫት ይሻላል።", "end"]],
            end: ["እሺ። ነገም ካልበላች ይዣት እመጣለሁ።", "All right. If she doesn't eat tomorrow either, I'll bring her."]
          }), true)),
          team(A("Explain your clinic to somebody newer than you.", role("Someone newer than you", "Beza starts at the clinic today. You have been here for one whole week, so you are the expert.", "ቤዛ", {
            start: ["ይቅርታ፣ ዛሬ የመጀመሪያ ቀኔ ነው። አንድ ነገር ብጠይቅሽ ቅር ይልሻል?", "Excuse me, it's my first day. Would you mind if I asked you something?", ["Say not at all, and that you were scared on your first day, too.", "በፍጹም! እኔም በመጀመሪያ ቀኔ ፈርቼ ነበር።", "cards"]],
            cards: ["ካርዶቹን ማን ነው የሚሰጠው?", "Who hands out the cards?", ["Say that she takes them herself, but every time she writes down her name.", "ራስሽ ትወስጃለሽ፤ ግን በወሰድሽ ቁጥር ስምሽን መዝግቢ።", "old"]],
            old: ["አንድ አዛውንት መጥተዋል። ምን ልበላቸው?", "An elderly man has come. What should I say to him?", ["Tell her: say “my father”, and always the respectful you.", "«አባቴ» በያቸው፤ ሁልጊዜም «እርስዎ» በያቸው።", "shift"]],
            shift: ["ፈረቃችን መቼ ነው የሚያልቀው?", "When does our shift end?", ["Say at six, and that Helen is on duty tonight.", "አሥራ ሁለት ሰዓት ላይ። ማታ ተረኛዋ ሄለን ናት።", "end"]],
            end: ["አመሰግናለሁ! ስንት ዓመት ልምድ አለሽ?", "Thank you! How many years of experience do you have?"]
          })))
        ] },
        { id: "write", on: [2], title: "Write it", what: "Write a short handover note about a patient or an animal.", steps: [
          human(A("Write a note that a colleague can use tonight.", write("Handover: a patient", "Write five to seven sentences for the night shift: who the patient is, what is wrong and since when, when it happens, who is with them, and what still has to be done.",
            "ታካሚዋ ወይዘሮ ወርቅነሽ ተሰማ ይባላሉ፤ ሰባ ሁለት ዓመታቸው ነው። ከአንድ ሳምንት ጀምሮ ያዞራቸዋል። ከአልጋ በተነሡ ቁጥር ይብስባቸዋል። ትላንት ቤት ውስጥ ወድቀዋል። ልጃቸው ራሔል አብራቸው ናት። ብቻቸውን እንዳይነሡ ንገሯቸው። የደም ግፊታቸውን በየሁለት ሰዓቱ ለኩ።", "The patient's name is Weyzero Workinesh Tessema; she is seventy-two. She has been dizzy for a week. It gets worse every time she gets out of bed. Yesterday she fell at home. Her daughter Rahel is with her. Tell her not to get up alone. Measure her blood pressure every two hours.",
            ["Who the patient is, with the respectful form", "Since when, and at least one “every time”", "Something that must not happen, with {እንዳይ-}", "What the night shift has to do"]))),
          vet(A("Write a note that a colleague can use tomorrow.", write("Handover: an animal", "Write five to seven sentences for your colleague: which animal it is, where it comes from, what was wrong, how it behaves, and what the owner was told.",
            "ውሻው ቦቢ ይባላል፤ ሁለት ዓመቱ ነው። ባለቤቱ ትዕግሥት ከመንገድ ላይ አገኘችው። መዳፉ ውስጥ እሾህ ገብቶ ነበር፤ ዛሬ ወጣ። ሰው በቀረበው ቁጥር ይፈራል፤ ስለዚህ ቀስ ብላችሁ ቅረቡት። ቁስሉን በየቀኑ እንድታጥብ ነገርናት። ደህና ካልሆነ በሦስት ቀን ውስጥ ትመለሳለች።", "The dog's name is Bobby; he is two years old. His owner, Tigist, found him on the street. A thorn had gone into his paw; it came out today. He is afraid every time somebody comes near him, so approach him slowly. We told her to wash the wound every day. If it isn't well, she will come back within three days.",
            ["Which animal, and whose", "What was wrong, and what was done", "At least one “every time”", "What the owner was told to do, with {እንድት-}"])))
        ] }
      ]
    }
  });
})(window.Kit);
