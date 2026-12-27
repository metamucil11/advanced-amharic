/* Lesson 7 · Tests, results, medicines, going home. People, animals, and the team.
   New grammar: little by little (እየ… መጣ / ሄደ); it has to be done (passive "to" form with አለበት).
   MEDICAL CONTENT: needs review by a native-speaking clinician or a qualified interpreter before use at work.
   Doses and times are examples for language practice, not advice. All sentences were written for this course. */
(function (K) {
  const { anim, w, mc, tf, tfl, ml, ty, sp, ask, items, order, gap, tap, still, table, aloud, frame, write, scene, role, interview, interpret, fill, change, gloss, over, note, human, vet, team } = K;
  const A = K.aim;

  K.lesson({
    number: 7, rev: 1, part: "hospital",
    titleEs: "ምርመራና መድኃኒት", titleEn: "Tests, medicines, going home",
    subtitle: { both: "Emama's results, a farmer's sick cow, and a phone call from the pharmacy. Explaining what must be done, and making sure it was understood.",
      human: "Emama's results, and a phone call from the pharmacy. Explaining what must be done, and making sure it was understood.",
      vet: "A farmer's sick cow, and a phone call from the pharmacy. Explaining what must be done, and making sure it was understood." },
    goal: { both: "By the end you can explain a result in plain words, say how and when a medicine is taken or given, describe whether things are getting better or worse, and check that you were understood.",
      human: "By the end you can explain a result in plain words, say how and when a medicine is taken, describe whether things are getting better or worse, and check that you were understood.",
      vet: "By the end you can explain to an owner or a farmer what is wrong, say how and when a medicine is given, describe whether things are getting better or worse, and check that you were understood." },
    goals: [
      ["I can say that something is getting better or worse, little by little.", "እየተሻለኝ ነው።"],
      ["I can say what has to be done, without naming who does it.", "በየቀኑ መወሰድ አለበት።"],
      ["I can explain a test result in plain words.", "የደም ማነስ አለብዎት።", "human"],
      ["I can explain how and when to take a medicine.", "ከምግብ በኋላ አንድ ክኒን ይውሰዱ።", "human"],
      ["I can explain to a farmer what has to be done for a sick animal.", "ወተቱ መደፋት አለበት።", "vet"],
      ["I can explain how to give an animal its medicine.", "ከምግቡ ጋር ቀላቅለህ ስጠው።", "vet"],
      ["I can check that I was understood, without hurting anybody.", "በትክክል እንደነገርኩዎት እንዳረጋግጥ ይንገሩኝ።"],
      ["I can clear up a question with a colleague or the pharmacy.", "መጠኑ እንደገና መታየት አለበት።", "team"]
    ],
    known: {
      respect: ["Speaking with respect", 0, "The “they” form for one person.", "በባዶ ሆድ **እንዳይወስዱት**።", "Don't take it on an empty stomach."],
      mind: ["Would you mind if I", 0, "The “if” form with {ቅር ይልዎታል?}", "አንድ ነገር **ብጠይቅዎት ቅር ይልዎታል**?", "Would you mind if I asked you something?", 6],
      every: ["Every time", 0, "{በ-} on the past verb, then {ቁጥር}.", "**በታለበች ቁጥር** ትራገጣለች።", "Every time she is milked, she kicks.", 6],
      sothat: ["So that, so that not", 0, "{እንዲ-} and {እንዳይ-}.", "**እንዳይረሱት** ይጻፉት።", "Write it down so that you don't forget.", 5],
      soon: ["As soon as", 0, "{እንደ-} on the past verb, then {ወዲያው}.", "**እንደተሻለዎት ወዲያው** እንዳያቆሙ።", "Don't stop as soon as you feel better.", 4],
      sure: ["How sure are you?", 0, "{ይሆናል}, {ሳይ… አይቀርም}, {መሆን አለበት}.", "ስሕተት **መሆን አለበት**።", "It must be a mistake.", 3],
      must: ["Have to", 8, "The “to” form with {አለብዎት}.", "ማረፍ **አለብዎት**።", "You have to rest."]
    },
    uses: {
      vocabulary: { points: [], note: "No new grammar here. Learn the medicines and the team first, then the side you work on.", known: ["respect", "sothat"] },
      story: { points: [1, 2], note: "Both new points are in every conversation. Each one ends with a short overview of where they were.", known: ["mind", "every", "sothat", "soon", "sure", "must"] },
      together: { points: [1, 2], note: "“Little by little” tells how it is going. “It has to be done” says what is next, without blaming anybody.", known: ["mind", "sothat", "soon"] }
    },
    words: [
      { title: "medicines, and working together", what: "Start here, whichever side you work on.", decks: [
        { title: "Medicines", words: [
          w("ማዘዣ", "a prescription; an order", "noun"),
          w("መድኃኒት ቤት", "a pharmacy", "noun"),
          w("መጠን", "a dose; an amount", "noun"),
          w("እንክብል", "a capsule", "noun"),
          w("ሽሮፕ", "a syrup", "noun"),
          w("ቅባት", "an ointment; fat", "noun"),
          w("ጠብታ", "drops", "noun", { example: ["የዓይን ጠብታ", "eye drops"] }),
          w("ፋሻ", "a bandage", "noun"),
          w("ዋጠ", "to swallow", "verb"),
          w("በባዶ ሆድ", "on an empty stomach", "phrase"),
          w("የጎንዮሽ ጉዳት", "a side effect", "noun"),
          w("አለርጂ", "an allergy", "noun")
        ] },
        team({ title: "Between colleagues", words: [
          w("ላቦራቶሪ", "a laboratory", "noun"),
          w("ናሙና", "a sample", "noun"),
          w("አዘዘ", "to order, to prescribe", "verb"),
          w("አስቸኳይ", "urgent", "adjective"),
          w("ቀላቀለ", "to mix; to mix up", "verb"),
          w("አስታወሰ", "to remember; to remind", "verb"),
          w("ክትትል", "follow-up, keeping watch", "noun"),
          w("ደጋግሞ", "again and again", "adverb")
        ] })
      ] },
      { title: "results and care", what: "The side you work on.", decks: [
        human({ title: "Tests and results", words: [
          w("የደም ምርመራ", "a blood test", "noun"),
          w("ሽንት", "urine", "noun"),
          w("ራጅ", "an X-ray", "noun"),
          w("የደም ማነስ", "anaemia, a lack of blood", "noun"),
          w("የስኳር በሽታ", "diabetes", "noun"),
          w("ልብ", "the heart", "noun"),
          w("ሳንባ", "the lungs", "noun"),
          w("ኩላሊት", "a kidney", "noun"),
          w("ጉበት", "the liver", "noun"),
          w("ቀዶ ሕክምና", "an operation, surgery", "noun"),
          w("ብረት", "iron", "noun")
        ] }),
        human({ title: "Going home", words: [
          w("አገገመ", "to recover", "verb"),
          w("ድካም", "tiredness, weakness", "noun"),
          w("ጎመን", "cabbage, kale", "noun"),
          w("ምስር", "lentils", "noun"),
          w("ጨው", "salt", "noun"),
          w("እንቅስቃሴ", "movement, exercise", "noun"),
          w("ተደገፈ", "to lean on, to hold on to", "verb"),
          w("ከባሰ", "if it gets worse", "phrase", { note: "From {ባሰ}, to get worse." }),
          w("ሐኪም አማከረ", "to consult a doctor", "verb")
        ] }),
        vet({ title: "On the farm", words: [
          w("ከብት", "cattle", "noun"),
          w("ጥጃ", "a calf", "noun"),
          w("ጡት", "an udder; a breast", "noun"),
          w("አለበ", "to milk", "verb"),
          w("መኖ", "fodder, animal feed", "noun"),
          w("መንጋ", "a herd, a flock", "noun"),
          w("በረት", "a cattle shed", "noun"),
          w("አረገዘ", "to be pregnant", "verb", { example: ["ላሟ አርግዛለች።", "The cow is pregnant."] }),
          w("ተራገጠ", "to kick", "verb"),
          w("ደፋ", "to pour away", "verb"),
          w("ጋጠ", "to graze", "verb")
        ] }),
        vet({ title: "After the treatment", words: [
          w("ተላላፊ", "contagious, infectious", "adjective"),
          w("ለየ", "to separate, to keep apart", "verb"),
          w("መግል", "pus", "noun"),
          w("ስፌት", "stitches; sewing", "noun"),
          w("የአንገት መከላከያ", "a collar that stops an animal licking a wound, a cone", "noun"),
          w("ማደንዘዣ", "an anaesthetic", "noun"),
          w("ማምከን", "to sterilise, to neuter", "verb"),
          w("ክሊኒክ ቆየ", "to stay at the clinic", "verb"),
          w("የምግብ ፍላጎት", "appetite", "noun")
        ] })
      ] }
    ],
    vocabulary: {
      what: "Goal: know the words for medicines, for your colleagues and for your own side before you hear them in the story. No new grammar yet.",
      practice: { what: "Use the new words before you meet them in the story. Only the words are new here.", steps: [
        A("Know the forms a medicine can come in.", items("Which medicine?", "Choose the word.", [
          mc("You put it on the skin:", ["{ሽሮፕ}", "{ቅባት}", "{እንክብል}"], 1, "{ቅባት}: an ointment."),
          mc("Two of them go into each eye:", ["{ጠብታ}", "{ክኒን}", "{ፋሻ}"], 0, "{ጠብታ}: drops."),
          mc("The doctor writes it, and the pharmacy reads it:", ["{መጠን}", "{ማዘዣ}", "{አለርጂ}"], 1, "{ማዘዣ}: a prescription."),
          mc("You take the medicine before breakfast:", ["{በባዶ ሆድ}", "{ከምግብ ጋር}", "{ከምሳ በኋላ}"], 0, "{በባዶ ሆድ}: on an empty stomach.")
        ])),
        human(A("Understand simple results and advice, at normal speed.", items("Listen: what did they tell the patient?", "Listen, then choose.", [
          ml("የደም ምርመራው የደም ማነስ እንዳለብዎት ያሳያል።", "What does the test show?", ["Diabetes", "Anaemia", "An allergy"], 1, "{የደም ማነስ}: anaemia."),
          ml("ሳንባዎን ለማየት ራጅ እንፈልጋለን።", "What do they want to look at?", ["The lungs", "The heart", "The liver"], 0, "{ሳንባዎን}: your lungs."),
          ml("ለሦስት ቀን ጨው ይቀንሱ።", "What should the patient do?", ["Eat more salt", "Eat less salt", "Eat no bread"], 1, "{ጨው ይቀንሱ}: reduce salt."),
          ml("ከባሰብዎት ወዲያው ይመለሱ።", "When should the patient come back?", ["In a week", "If it gets worse", "When the medicine is finished"], 1, "{ከባሰብዎት}: if it gets worse for you.")
        ]), true)),
        vet(A("Understand a farmer and give simple advice, at normal speed.", items("Listen: on the farm", "Listen, then choose.", [
          ml("ላሟ አርግዛለች፤ በሚቀጥለው ወር ትወልዳለች።", "What about the cow?", ["She has a calf", "She will calve next month", "She is ill"], 1, "{አርግዛለች}: she is pregnant."),
          ml("ጥጃው ከትላንት ጀምሮ አይጠባም።", "What is the trouble?", ["The calf isn't suckling", "The calf is limping", "The calf is lost"], 0, "{አይጠባም}: he isn't suckling. {ጠባ} is to suckle."),
          ml("በሽታው ተላላፊ ነው፤ ከመንጋው ለያት።", "What should the farmer do?", ["Sell the cow", "Keep the cow apart", "Milk the cow"], 1, "{ለያት}: separate her, to a man."),
          ml("ስፌቱን እንዳይልስ የአንገት መከላከያ ያስፈልገዋል።", "What does the dog need?", ["A cone", "A vaccine", "An anaesthetic"], 0, "{የአንገት መከላከያ}: a cone around the neck.")
        ]), true)),
        team(A("Use the words between colleagues in one short text.", gap("A message from the laboratory", "Two words in the box are extra.", "ሄለን፣ የወይዘሮ ወርቅነሽ የደም ___ ደርሶናል። ግን ስማቸው በትክክል አልተጻፈም፤ ከሌላ ታካሚ ጋር እንዳይ___ እንፈራለን። ውጤቱ ___ ነው፤ ዛሬ ማየት አለባችሁ። ዶክተር ሌላ ምርመራ ___ ንገሪን።", [
          ["ናሙና", "1", "{ናሙና}: a sample.", "What did the laboratory get?"],
          ["ቀላቀል", "2", "{እንዳይቀላቀል}: so that it isn't mixed up.", "Two patients, one name."],
          ["አስቸኳይ", "3", "{አስቸኳይ}: urgent.", "It can't wait until tomorrow."],
          ["ካዘዙ", "4", "{ካዘዙ}: if she orders.", "What does a doctor do with a test?"] ],
          ["ማስታወስ", "ደጋግሞ"], null, "Helen, Weyzero Workinesh's blood sample has reached us. But her name isn't written correctly; we are afraid it might be mixed up with another patient's. The result is urgent; you have to look at it today. If the doctor orders another test, tell us.")))
      ] },
      yourturn: { what: "Say the new words yourself, as you will need them at work.", steps: [
        A("Give the four facts of a medicine.", frame("A medicine in four sentences", "Choose an answer, or type your own.", "ይህ መድኃኒት **ለደም ግፊት** ነው። በቀን **አንድ ጊዜ** ይውሰዱ። **ከምግብ በኋላ** ይዋጣል። **ለሦስት ወር** ይቀጥላል።", "This medicine is for blood pressure. Take it once a day. It is swallowed after a meal. It goes on for three months.", [
          ["ይህ መድኃኒት {1} ነው።", "This medicine is …", ["what for", ["ለደም ግፊት", "for blood pressure"], ["ለሳል", "for a cough"], ["ለሕመም", "for pain"]]],
          ["በቀን {1} ይውሰዱ።", "Take it … a day.", ["how often", ["አንድ ጊዜ", "once"], ["ሁለት ጊዜ", "twice"], ["ሦስት ጊዜ", "three times"]]],
          ["{1} ይዋጣል።", "It is swallowed …", ["when", ["ከምግብ በኋላ", "after a meal"], ["በባዶ ሆድ", "on an empty stomach"], ["ከመተኛትዎ በፊት", "before you sleep"]]],
          ["{1} ይቀጥላል።", "It goes on for …", ["how long", ["ለሦስት ወር", "three months"], ["ለአሥር ቀን", "ten days"], ["ለአምስት ቀን", "five days"]]]
        ]), true),
        A("Ask the questions that keep people safe.", aloud("Before you give a medicine", "Say it aloud, then look.", [
          human(ask("Ask an older woman whether she has an allergy.", "አለርጂ አለብዎት?", "Do you have an allergy?")),
          human(ask("Ask her what other medicines she takes.", "ሌላ ምን መድኃኒት ይወስዳሉ?", "What other medicines do you take?")),
          vet(ask("Ask a farmer whether the cow is pregnant.", "ላሟ አርግዛለች?", "Is the cow pregnant?")),
          vet(ask("Ask an owner what other medicine he gives the dog. (a man)", "ሌላ ምን መድኃኒት ትሰጠዋለህ?", "What other medicine do you give him?")),
          ask("Ask a colleague whether it is urgent.", "አስቸኳይ ነው?", "Is it urgent?")
        ]))
      ] }
    },
    encounter: {
      what: { both: "Goal: understand a talk about results, a visit to a farm, and a call that prevents a mistake. Both new grammar points are in each conversation. Here you only listen for them; the next section teaches them.",
        human: "Goal: understand a talk about results, and a call that prevents a mistake. Both new grammar points are in each conversation. Here you only listen for them; the next section teaches them.",
        vet: "Goal: understand a visit to a farm, and a call that prevents a mistake. Both new grammar points are in each conversation. Here you only listen for them; the next section teaches them." },
      left: ["ዶክተር ሰብለ", "ዶክተር ዮናስ", "ሄለን"],
      glossary: gloss("ሄለን=Helen (a name); ተደወለ=it rang; አነሣች=she picked up; ይስጥልኝ=in ጤና ይስጥልኝ: hello; in እግዚአብሔር ይስጥልኝ: God bless you; አይደለሁም=I am not; እስክደውልልሽ=until I phone you (to a woman); ብጠይቅዎት=if I asked you, with respect; ቅር=in ቅር ይልዎታል?: would you mind?; ይልዎታል=in ቅር ይልዎታል?: would you mind?; እላለሁ=I say; ስጠይቅ=when I ask; ቁጥር=in በ… ቁጥር: every time; እደውላለሁ=I will phone; በባዶ=on an empty; እንደሚወስዱት=that you take it, with respect; ከአልጋ=from the bed; ሲነሡ=when you get up, with respect; ይበሉ=in ቀስ ይበሉ: go slowly, with respect; እግዚአብሔር=God; ቢጠጡ=if you drank, with respect; ዮናስ=Yonas (a name); ታማለች=she is ill; አየሁ=I saw; አትሞትም=she won't die; ይበቃል=it is enough; አይበቃም=it isn't enough; ይገባኛል=I understand; ይደውሉልኝ=phone me, with respect; እንደሚያደርጉት=that you do with it, with respect; እደፋዋለሁ=I will pour it away; እጠብቃለሁ=I will wait; ተመልሼ=coming back (I); አያታለሁ=I will see her; ከብቶቼ=my cattle; ዶክተር=doctor; የእማማ=Emama's; የአቶ=of Mr. …; ውጤቱን=the result; ደርሷል=it has arrived; ምርመራው=the test; እንዳለብዎት=that you have (an illness), with respect; ያሳያል=it shows; ማነስ=in የደም ማነስ: a lack of blood; የሚያዞርዎት=that you feel dizzy; ለዚህ=for this reason; እየባሰ=getting worse and worse; እየባሰብኝ=getting worse for me; የሄደው=that it went on (getting); ይድናል=it gets well; መወሰድ=to be taken; ያለበት=that has to; በቀን=a day; ይዋጣል=it is swallowed; እንዳይወስዱት=don't take it, with respect; ያቅለሸልሽዎታል=it makes you feel sick; እንደተሻለኝ=as soon as I feel better; ላቁመው=shall I stop it; እንዳያቆሙ=don't stop, with respect; ለሦስት=for three; መቀጠል=to be continued; በትክክል=correctly, exactly; እንደነገርኩዎት=that I told you; እንዳረጋግጥ=so that I make sure; ይንገሩኝ=please tell me; ክኒኑን=the tablet; እወስዳለሁ=I take; አልወስደውም=I don't take it; ቢሻለኝም=even if I feel better; አላቆምም=I won't stop; ጎመንና=kale and; መብላት=to eat; ያለብዎት=that you have to; ይጨምሩ=add, take more, with respect; እየተሻለኝ=getting better for me; እንደሆነ=that it is; እንዴት=how; አውቃለሁ=I know; ድካሙ=the tiredness; እየቀነሰ=getting less and less; ይሄዳል=it goes on (getting); ማዞሩም=the dizziness, too; ተመልሰው=coming back, with respect; ይምጡ=please come; አያድርገውና=God forbid; ከባሰብኝስ=and if it gets worse for me?; ከወደቁ=if you fall, with respect; ወዲያውኑ=immediately; ይመለሱ=come back, with respect; የአለሙ=of Alemu; በረት=the shed; ላሟ=the cow; ላሜ=my cow; ወተቷ=her milk; እየቀነሰ=getting less and less; መጣ=it came: it has been getting; ከሦስት=from three; ጀምሮ=since; ጡቷ=her udder; አብጧል=it has swollen; በታለበች=in በታለበች ቁጥር: every time she is milked; ትራገጣለች=she kicks; ልየው=let me look at it; ሙቀት=heat; ወተቱም=the milk, too; መግል=pus; ኢንፌክሽን=an infection; ነው፤=it is; መውሰድ=to take; አይቻልም=it isn't possible, it can't be done; ትሞታለች=she will die; ትድናለች=she will get well; መርፌ=an injection; እሰጣታለሁ=I give her; ለአምስት=for five; መሰጠት=to be given; ወተቱስ=and the milk?; መጠጣት=to be drunk; የለበትም=it must not; መደፋት=to be poured away; ከመጨረሻው=after the last; ከባድ=hard, heavy; ጥጃውስ=and the calf?; ከሌላ=from another; ላም=a cow; መጠጣት=to drink; ይችላል=he can; ጡቷ፣=her udder; ከመታለቧ=in ከመታለቧ በፊት: before she is milked; መታጠብ=to be washed; እጅም=hands, too; ከሌሎቹ=from the others; መለየት=to be separated; አለባት=she must; እየተሻላት=getting better for her; ከሆነ=if it is; እንዴት=how; ትበላለች=she eats; ትጀምራለች=she begins; እብጠቱም=the swelling, too; ይቀንሳል=it goes down; ካልተሻላት=if she doesn't get better; ደውልልኝ=phone me (to a man); መድኃኒት=medicine; ከመድኃኒት=from the pharmacy; ደወሉ=they phoned; ታዟል=it has been prescribed; ማዘዣው=the prescription; ግልጽ=clear; መጠኑ=the dose; እየከበደ=getting harder and harder; ማንበብ=reading; ሆነብኝ=it became for me; አምስት=five; ነው=it is; አምሳ=fifty; እንደገና=again; መታየት=to be looked at; ባትሰጡት=if you didn't give it; እጠይቃለሁ=I'll ask; ደግነቱ=luckily; ጠየቃችሁ=you asked (several); አምስት=five; ጽሕፈቴ=my handwriting; እየተበላሸ=getting worse and worse; መጥቷል=it has been getting; ይቅርታ=sorry; ማዘዣ=a prescription; ሁሉ=every; በኮምፒውተር=on the computer; መጻፍ=to be written; ሐሳብ=an idea; ለታካሚው=to the patient; ስሙና=his name and; መጠኑ=the dose; ደጋግሞ=again and again; መነበብ=to be read; አለበት=it must; ተማርኩ=I learned; እየለመድሽ=getting used to it (to a woman); ነሽ=you are (to a woman); በጠየቅሽ=in በጠየቅሽ ቁጥር: every time you ask; ሕይወት=a life; ታድኛለሽ=you save (to a woman); እየፈራሁ=getting afraid; ነበር=it was; አሁን=now; ቀለለኝ=it became easier for me; ወዲያ=in ወዲያው: at once; ይህ=this; ጥሩ=good; ከምግብ=in ከምግብ በኋላ: after food; የያዘ=that contains; የብረት=of iron; እንክብሎቹ=the capsules; ክኒን=a tablet; ደስ=in ደስ ይላል: it is a joy; ይላል=it says; in ደስ ይላል: it is a joy; ኪሳራ=a loss; ነገ=tomorrow; እሺ=all right"),
      lines: [
        // 0-10: the pharmacy phones (team)
        ["", "ጠዋት ነው። ከመድኃኒት ቤት ስልክ ተደወለ። ሽፍን አነሣች።", "It is morning. A phone call came from the pharmacy. Shifin answered it."],
        ["ቤዛ", "ጤና ይስጥልኝ፣ ከመድኃኒት ቤት ነው። አንድ ማዘዣ ግልጽ አይደለም። መጠኑ አምስት ነው ወይስ አምሳ?", "Hello, this is the pharmacy. One prescription isn't clear. Is the dose five or fifty?"],
        ["ሽፍን", "እርግጠኛ አይደለሁም። መጠኑ እንደገና መታየት አለበት። እስክደውልልሽ ድረስ ባትሰጡት ይሻላል።", "I'm not sure. The dose has to be looked at again. It would be better if you didn't give it until I phone you."],
        ["ሽፍን", "ዶክተር፣ አንድ ነገር ብጠይቅዎት ቅር ይልዎታል? ይህ አምስት ነው ወይስ አምሳ?", "Doctor, would you mind if I asked you something? Is this a five or a fifty?"],
        ["ዶክተር ሰብለ", "አምስት ነው! ደግነቱ ጠየቃችሁ። ጽሕፈቴ እየተበላሸ መጥቷል።", "It's a five! Luckily you asked. My handwriting has been getting worse and worse."],
        ["ሄለን", "ማዘዣ ሁሉ በኮምፒውተር መጻፍ አለበት፤ ሁልጊዜ እላለሁ።", "Every prescription has to be written on the computer; I always say so."],
        ["ዶክተር ሰብለ", "ልክ ነሽ። ሽፍን፣ መድኃኒት ከመሰጠቱ በፊት ስሙና መጠኑ ደጋግሞ መነበብ አለበት።", "You're right. Shifin, before a medicine is given, the name and the dose have to be read again and again."],
        ["ሽፍን", "ገባኝ። ስጠይቅ ግን እየፈራሁ ነበር።", "I understand. But I was getting afraid as I asked."],
        ["ዶክተር ሰብለ", "በጠየቅሽ ቁጥር ሕይወት ታድኛለሽ።", "Every time you ask, you save a life."],
        ["ሄለን", "ሥራውን እየለመድሽው ነው!", "You're getting used to the work!"],
        ["ሽፍን", "አሁን ቀለለኝ። ለመድኃኒት ቤቱ እደውላለሁ።", "Now I feel lighter. I'll phone the pharmacy."],
        // 11-27: Emama's results (human)
        ["", "ከሰዓት በኋላ የእማማ ወርቅነሽ የምርመራ ውጤት ደርሷል።", "In the afternoon Emama Workinesh's test result has arrived."],
        ["ዶክተር ሰብለ", "እናቴ፣ የደም ምርመራው የደም ማነስ እንዳለብዎት ያሳያል። የሚያዞርዎት ለዚህ ነው።", "Mother, the blood test shows that you have anaemia. That is why you feel dizzy."],
        ["እማማ ወርቅነሽ", "ለዚህ ነው እየባሰብኝ የሄደው? ይድናል?", "Is that why it has been getting worse and worse? Can it be cured?"],
        ["ዶክተር ሰብለ", "አዎ። ይህን የብረት ክኒን በየቀኑ መውሰድ አለብዎት። በቀን አንድ፣ ከምግብ በኋላ።", "Yes. You have to take this iron tablet every day. One a day, after a meal."],
        ["እማማ ወርቅነሽ", "በባዶ ሆድስ?", "And on an empty stomach?"],
        ["ዶክተር ሰብለ", "በባዶ ሆድ እንዳይወስዱት፤ ያቅለሸልሽዎታል።", "Don't take it on an empty stomach; it makes you feel sick."],
        ["እማማ ወርቅነሽ", "እንደተሻለኝ ወዲያው ላቁመው?", "Shall I stop it as soon as I feel better?"],
        ["ዶክተር ሰብለ", "አይ፣ እንዳያቆሙ። ለሦስት ወር መቀጠል አለበት።", "No, don't stop. It has to be continued for three months."],
        ["ዶክተር ሰብለ", "በትክክል እንደነገርኩዎት እንዳረጋግጥ፣ እንዴት እንደሚወስዱት ይንገሩኝ።", "So that I can make sure I told you correctly, please tell me how you will take it."],
        ["እማማ ወርቅነሽ", "ክኒኑን በቀን አንድ ጊዜ፣ ከምግብ በኋላ እወስዳለሁ። ቢሻለኝም አላቆምም።", "I take the tablet once a day, after a meal. Even if I feel better, I won't stop."],
        ["ዶክተር ሰብለ", "በጣም ጥሩ! ጎመንና ምስርም ይጨምሩ።", "Very good! And take more kale and lentils, too."],
        ["ራሔል", "እየተሻላት እንደሆነ እንዴት አውቃለሁ?", "How will I know that she is getting better?"],
        ["ዶክተር ሰብለ", "ድካሙ እየቀነሰ ይሄዳል፤ ማዞሩም። ከአንድ ወር በኋላ ተመልሰው ይምጡ።", "The tiredness will get less and less, and the dizziness, too. Please come back in a month."],
        ["እማማ ወርቅነሽ", "አያድርገውና ከባሰብኝስ?", "And if, God forbid, it gets worse?"],
        ["ዶክተር ሰብለ", "እንደገና ከወደቁ ወዲያውኑ ይመለሱ። ከአልጋ ሲነሡ ቀስ ይበሉ።", "If you fall again, come back immediately. Go slowly when you get out of bed."],
        ["እማማ ወርቅነሽ", "እግዚአብሔር ይስጥልኝ። ከክኒኑ በኋላ ቡና መጠጣት እችላለሁ?", "God bless you. Can I drink coffee after the tablet?"],
        ["ዶክተር ሰብለ", "ከሁለት ሰዓት በኋላ ቢጠጡ ይሻላል።", "It would be better if you drank it two hours later."],
        // 28-45: the cow (vet)
        ["", "ዶክተር ዮናስ የአቶ አለሙ በረት ውስጥ ናቸው። አንዲት ላም ታማለች።", "Dr. Yonas is in Ato Alemu's cattle shed. A cow is ill."],
        ["አቶ አለሙ", "ዶክተር፣ ከሦስት ቀን ጀምሮ ወተቷ እየቀነሰ መጣ። በታለበች ቁጥር ትራገጣለች።", "Doctor, for three days her milk has been getting less and less. Every time she is milked, she kicks."],
        ["ዶክተር ዮናስ", "ጡቷን ልየው። አብጧል፤ ሙቀትም አለው።", "Let me look at her udder. It is swollen, and it is hot, too."],
        ["አቶ አለሙ", "ወተቱም ውስጥ መግል አየሁ። ትሞታለች?", "I saw pus in the milk, too. Will she die?"],
        ["ዶክተር ዮናስ", "አትሞትም፤ ትድናለች። የጡት ኢንፌክሽን ነው። መርፌ እሰጣታለሁ።", "No, she will get well. It is an infection of the udder. I'll give her an injection."],
        ["አቶ አለሙ", "አንድ መርፌ ይበቃል?", "Is one injection enough?"],
        ["ዶክተር ዮናስ", "አይበቃም። መድኃኒቱ ለአምስት ቀን መሰጠት አለበት።", "It isn't enough. The medicine has to be given for five days."],
        ["አቶ አለሙ", "ወተቱስ?", "And the milk?"],
        ["ዶክተር ዮናስ", "መጠጣት አይቻልም፤ መደፋት አለበት። ከመጨረሻው መርፌ በኋላም ለሦስት ቀን።", "It can't be drunk; it has to be poured away. Also for three days after the last injection."],
        ["አቶ አለሙ", "ከባድ ኪሳራ ነው! ጥጃውስ?", "That's a heavy loss! And the calf?"],
        ["ዶክተር ዮናስ", "ይገባኛል። ጥጃው የሌላ ላም ወተት መጠጣት ይችላል።", "I understand. The calf can drink another cow's milk."],
        ["ዶክተር ዮናስ", "ጡቷ ከመታለቧ በፊት መታጠብ አለበት፤ እጅም። ከሌሎቹም መለየት አለባት።", "Her udder has to be washed before she is milked, and your hands, too. And she has to be kept apart from the others."],
        ["አቶ አለሙ", "እየተሻላት ከሆነ እንዴት አውቃለሁ?", "How will I know if she is getting better?"],
        ["ዶክተር ዮናስ", "መብላት ትጀምራለች፤ እብጠቱም እየቀነሰ ይሄዳል። በሁለት ቀን ውስጥ ካልተሻላት ይደውሉልኝ።", "She'll begin to eat, and the swelling will get less and less. If she isn't better within two days, phone me."],
        ["ዶክተር ዮናስ", "በትክክል እንደነገርኩዎት እንዳረጋግጥ፣ ወተቱን ምን እንደሚያደርጉት ይንገሩኝ።", "So that I can make sure I told you correctly, please tell me what you will do with the milk."],
        ["አቶ አለሙ", "እደፋዋለሁ፤ ከመጨረሻው መርፌ በኋላም ሦስት ቀን እጠብቃለሁ።", "I'll pour it away, and I'll wait three days after the last injection, too."],
        ["ዶክተር ዮናስ", "በጣም ጥሩ። ነገ ተመልሼ አያታለሁ።", "Very good. I'll come back and see her tomorrow."],
        ["አቶ አለሙ", "ከብቶቼ ቤተሰቤ ናቸው። እግዚአብሔር ይስጥልኝ።", "My cattle are my family. God bless you."]
      ],
      expressions: [
        ["With colleagues", "መጠኑ እንደገና መታየት አለበት።", "The dose has to be looked at again.", "team"],
        ["Explaining a result", "የሚያዞርዎት ለዚህ ነው።", "That is why you feel dizzy.", "human"],
        ["Explaining a medicine", "በቀን አንድ፣ ከምግብ በኋላ።", "One a day, after a meal.", "human"],
        ["When to come back", "እንደገና ከወደቁ ወዲያውኑ ይመለሱ።", "If you fall again, come back immediately.", "human"],
        ["Explaining a treatment", "መድኃኒቱ ለአምስት ቀን መሰጠት አለበት።", "The medicine has to be given for five days.", "vet"],
        ["Bad news about money", "ይገባኛል።", "I understand.", "vet"],
        ["When to phone", "በሁለት ቀን ውስጥ ካልተሻላት ይደውሉልኝ።", "If she isn't better within two days, phone me.", "vet"],
        ["Checking you were understood", "በትክክል እንደነገርኩዎት እንዳረጋግጥ …", "So that I can make sure I told you correctly, …"]
      ],
      units: [
        team({ id: "pharmacy", on: [1, 2], title: "Five or fifty?", what: "Understand how one question prevents a mistake.", steps: [
          K.intro("The nurses' room, early in the morning. The telephone rings.", "On the line is Beza, who now works at the pharmacy.", [["ቤዛ", "at the pharmacy"], ["ሽፍን", "three weeks at the clinic"], ["ዶክተር ሰብለ", "wrote the prescription"], ["ሄለን", "has said it before"]], "Shifin says {አንቺ} to Beza and Helen, and speaks to the doctor with respect."),
          A("Find out what isn't clear, and what Shifin does.", scene("One call", 0, 10, "A prescription that nobody can read.", "Which dose is right?", mc("What does Shifin tell the pharmacy to do first?", ["To give the smaller dose", "To wait until she phones", "To send the patient home"], 1, "{እስክደውልልሽ ድረስ ባትሰጡት ይሻላል።}"))),
          over("The grammar in this conversation", [
            [1, "Something changes little by little.", ["ጽሕፈቴ **እየተበላሸ መጥቷል**።", "My handwriting has been getting worse and worse."], ["ሥራውን **እየለመድሽው ነው**።", "You're getting used to the work."]],
            [2, "Rules, without blaming anybody.", ["መጠኑ እንደገና **መታየት አለበት**።", "The dose has to be looked at again."], ["ማዘዣ ሁሉ በኮምፒውተር **መጻፍ አለበት**።", "Every prescription has to be written on the computer."]]
          ], ["mind", "every"])
        ] }),
        human({ id: "results", on: [1, 2], title: "Emama's results", what: "Understand what Emama has, how she takes her medicine, and when she must come back.", steps: [
          K.intro("The doctor's room, half past two.", "Dr. Seble takes her time. She explains, and then she lets Emama explain.", [["ዶክተር ሰብለ", "the doctor"], ["እማማ ወርቅነሽ", "wants to know if it can be cured"], ["ራሔል", "writes everything down"]], "Listen for how the doctor checks that she was understood. She says that she is checking herself, not Emama."),
          A("Find out what is wrong, and how to take the tablet.", scene("The blood test", 11, 18, "First the result, then the medicine.", "Why is she dizzy?", mc("How long must she take it?", ["Until she feels better", "One month", "Three months"], 2, "{ለሦስት ወር መቀጠል አለበት።}"))),
          A("Find out what else helps, and when to come back at once.", scene("Going home", 19, 27, "Now Emama explains it in her own words.", "When must she come back at once?", mc("When must she come back at once?", ["If she falls again", "If she drinks coffee", "If she forgets a tablet"], 0, "{እንደገና ከወደቁ ወዲያውኑ ይመለሱ።}"))),
          A("Check that you could explain it to the family.", items("Tell Dawit on the phone", "Dawit asks. Choose the right answer. His mother has allowed it.", [
            mc("What does she have?", ["Anaemia", "Diabetes", "A heart problem"], 0, "{የደም ማነስ}."),
            mc("When does she take the tablet?", ["Before breakfast", "After a meal", "Before she sleeps"], 1, "{ከምግብ በኋላ}."),
            mc("What should she eat more of?", ["Bread and butter", "Kale and lentils", "Meat and salt"], 1, "{ጎመንና ምስርም ይጨምሩ።}"),
            mc("How will the family see that it works?", ["She is less and less tired", "She sleeps more and more", "She is hungry"], 0, "{ድካሙ እየቀነሰ ይሄዳል}.")
          ]), true),
          over("The grammar in this conversation", [
            [1, "It has been getting worse, and it will get better.", ["ለዚህ ነው **እየባሰብኝ የሄደው**?", "Is that why it has been getting worse and worse?"], ["ድካሙ **እየቀነሰ ይሄዳል**።", "The tiredness will get less and less."]],
            [2, "What has to be done with the tablet.", ["ለሦስት ወር **መቀጠል አለበት**።", "It has to be continued for three months."]]
          ], ["sothat", "soon", "must"])
        ] }),
        vet({ id: "cow", on: [1, 2], title: "A sick cow", what: "Understand what is wrong with the cow, and what must happen to the milk.", steps: [
          K.intro("A cattle shed at the edge of the city, seven in the morning.", "Ato Alemu keeps six cows. The milk pays for his children's school.", [["ዶክተር ዮናስ", "the vet"], ["አቶ አለሙ", "the farmer"], ["ላሟ", "doesn't want to be touched"]], "Two older men: both of them speak with respect."),
          A("Find out what is wrong with the cow.", scene("Less and less milk", 28, 34, "First the complaint, then the examination.", "What did Ato Alemu see in the milk?", mc("What is wrong with the cow?", ["She is pregnant", "Her udder is infected", "She has broken a leg"], 1, "{የጡት ኢንፌክሽን ነው።}"))),
          A("Find out what happens to the milk, the calf and the other cows.", scene("What must be done", 35, 45, "Now the hard part.", "How long must the milk be thrown away?", mc("How long must the milk be poured away?", ["Five days in all", "Until three days after the last injection", "Until the calf is big"], 1, "{ከመጨረሻው መርፌ በኋላም ለሦስት ቀን።}"))),
          A("Check that you could explain it to the farmer's son.", items("Tell the son", "He comes home in the evening and asks. Choose the right answer.", [
            mc("May we sell the milk?", ["Yes", "No", "Only the morning milk"], 1, "{መጠጣት አይቻልም፤ መደፋት አለበት።}"),
            mc("What must be washed before milking?", ["The udder and the hands", "The shed", "The calf"], 0, "{ጡቷ … መታጠብ አለበት፤ እጅም።}"),
            mc("Where should she stand?", ["With the herd", "Apart from the others", "Beside the calf"], 1, "{ከሌሎቹም መለየት አለባት።}"),
            mc("When do we phone the vet?", ["If she isn't better in two days", "When she eats", "Every evening"], 0, "{በሁለት ቀን ውስጥ ካልተሻላት ይደውሉልኝ።}")
          ]), true),
          over("The grammar in this conversation", [
            [1, "The milk gets less, and later the swelling.", ["ወተቷ **እየቀነሰ መጣ**።", "Her milk has been getting less and less."], ["እብጠቱም **እየቀነሰ ይሄዳል**።", "The swelling will get less and less, too."]],
            [2, "What has to be done with the medicine and the milk.", ["መድኃኒቱ ለአምስት ቀን **መሰጠት አለበት**።", "The medicine has to be given for five days."], ["መጠጣት አይቻልም፤ **መደፋት አለበት**።", "It can't be drunk; it has to be poured away."]]
          ], ["every", "sothat", "sure"])
        ] }),
        { id: "phrases", on: [1, 2], title: "Lines to keep", what: "Lines from the story to use at work.", steps: [K.expr()] }
      ]
    },
    grammar: [
      { title: "Little by little", es: "እየተሻለ መጣ", what: "In the first course {እየበላ ነው} meant he is eating, now. With a verb of change, the same {እየ-} shows a slow movement. Then {መጣ}, came, or {ሄደ}, went, says that it has been going on for a while.",
        rule: { short: "Say that something is changing slowly, for better or worse.",
          when: "For how an illness is going, for prices, for learning: everything that doesn't change in a day.",
          how: ["**Now, and still changing:** {እየ-} + past verb + {ነው}. {እየተሻለኝ ነው።} I'm getting better.", "**Up to now:** … {መጣ} or {መጥቷል}. {እየባሰ መጥቷል።} It has been getting worse and worse.", "**From now on:** … {ይሄዳል}. {እየቀነሰ ይሄዳል።} It will get less and less.", "**Whose illness it is** stands at the end of the verb: {እየተሻለኝ} for me, {እየተሻለዎት} for you with respect, {እየተሻለው} for him, {እየተሻላት} for her."],
          ex: [["**እየተሻለኝ ነው**።", "I'm getting better."], ["ሕመሙ **እየባሰ መጥቷል**።", "The pain has been getting worse and worse."], ["እብጠቱ **እየቀነሰ ይሄዳል**።", "The swelling will get less and less."]] },
        explain: { what: "Know three ways to say that something changes slowly.", steps: [
          A("Notice what changes, and in which direction.", tap("Find it in the story", "Lines from all the conversations. Tap the line that fits.", [4, 9, 13, 23, 29], [
            ["The doctor's handwriting.", 4, "{እየተበላሸ መጥቷል}: it has been getting worse."],
            ["Shifin and her new work.", 9, "{እየለመድሽው ነው}: you're getting used to it."],
            ["What will happen to Emama's tiredness.", 23, "{እየቀነሰ ይሄዳል}: it will get less and less."],
            ["The cow's milk, up to now.", 29, "{እየቀነሰ መጣ}: it has been getting less."]])),
          A("See the three being built.", anim("Slowly, slowly", [
            ["v:ተሻለኝ", "**I felt better.** It is finished.", "ተሻለኝ"], ["p:እየ* v:ተሻለኝ s:ነው*", "**I'm getting better.** It is still going on.", "እየተሻለኝ ነው"], ["v:ባሰ", "**It got worse.**", "ባሰ"], ["p:እየ* v:ባሰ s:መጥቷል*", "**It has been getting worse and worse.** From then until now.", "እየባሰ መጥቷል"], ["p:እየ v:ቀነሰ s:ይሄዳል*", "**It will get less and less.** From now on.", "እየቀነሰ ይሄዳል"]])),
          A("See who is getting better.", table("Getting better, getting worse", "The person is at the end, as in {ራበኝ}, I'm hungry.", ["", "getting better", "getting worse"], [
            ["I", "{እየተሻለኝ ነው}", "{እየባሰብኝ ነው}"], ["you, with respect", "{እየተሻለዎት ነው}", "{እየባሰብዎት ነው}"], ["he", "{እየተሻለው ነው}", "{እየባሰበት ነው}"], ["she", "{እየተሻላት ነው}", "{እየባሰባት ነው}"], ["the cough, the wound", "{እየተሻለ ነው}", "{እየባሰ ነው}"]
          ], { warn: "Getting better comes to you: {እየተሻለኝ}. Getting worse comes upon you: {እየባሰብኝ}, with {-ብ-}." })),
          A("Hear in which direction it goes.", items("Listen: better or worse?", "Listen, then choose.", [
            ml("ሳሌ እየቀነሰ ነው፤ ሌሊትም እተኛለሁ።", "How is it going?", ["Better", "Worse"], 0, "{እየቀነሰ ነው}: it is getting less."),
            human(ml("እግሬ እያበጠ መጥቷል፤ ጫማ ማድረግ አልችልም።", "How is it going?", ["Better", "Worse"], 1, "{እያበጠ መጥቷል}: it has been swelling more and more. {እየ} + {አበጠ} = {እያበጠ}.")),
            vet(ml("ውሻው እየከሳ መጥቷል፤ ምግብ አይበላም።", "What has the owner noticed?", ["He is getting thinner and thinner", "He is getting fatter", "He sleeps more"], 0, "{እየከሳ መጥቷል}: he has been getting thinner. {ከሳ} is to lose weight.")),
            ml("አማርኛ መናገር እየቀለለኝ ይሄዳል።", "What does the speaker expect?", ["That Amharic will get easier", "That Amharic will get harder"], 0, "{እየቀለለኝ ይሄዳል}: it will get easier for me.")
          ]))
        ] },
        practice: { what: "Say how things are going, for different people.", steps: [
          A("Choose the ending that fits the time.", items("Up to now, or from now on?", "Choose for the gap.", [
            mc("Since Monday the pain has been getting worse.", ["{እየባሰ መጥቷል}", "{እየባሰ ይሄዳል}"], 0, "Up to now: {መጥቷል}.", { line: "ከሰኞ ጀምሮ ሕመሙ ___።" }),
            mc("With this medicine the cough will get less.", ["{እየቀነሰ መጣ}", "{እየቀነሰ ይሄዳል}"], 1, "From now on: {ይሄዳል}.", { line: "በዚህ መድኃኒት ሳሉ ___።" }),
            mc("Ask Ato Bekele whether he's getting better.", ["{እየተሻለዎት ነው?}", "{እየተሻለህ ነው?}"], 0, "With respect: {እየተሻለዎት}.", { line: "አባቴ፣ ___" })
          ])),
          A("Build it yourself.", items("Type both words", "Fill in two words.", [
            ty("I'm getting better.", "___።", "እየተሻለኝ ነው", [], ["{እየ-} and {ተሻለኝ}.", "{እየተሻለኝ …}"], "{እየተሻለኝ ነው}."),
            ty("The price has been getting higher and higher. (ጨመረ)", "ዋጋው ___።", "እየጨመረ መጥቷል", ["እየጨመረ መጣ", "ዋጋው እየጨመረ መጥቷል።"], ["Up to now.", "{እየጨመረ መ…}"], "{እየጨመረ መጥቷል}."),
            ty("The swelling will get less and less. (ቀነሰ)", "እብጠቱ ___።", "እየቀነሰ ይሄዳል", ["እብጠቱ እየቀነሰ ይሄዳል።"], ["From now on.", "{እየቀነሰ ይ…}"], "{እየቀነሰ ይሄዳል}.")
          ]), true),
          A("Follow an illness from day to day.", gap("Four phone calls", "Two words in the box are extra.", "ሰኞ፦ «እናቴ ታማለች። ትኩሳቷ እየጨመረ ___።»\nሮብ፦ «መድኃኒት ጀምራለች። ዶክተሩ ትኩሳቱ እየቀነሰ ___ አሉ።»\nዓርብ፦ «ዛሬ ሾርባ ጠጣች። እየተሻላት ___!»\nእሑድ፦ «___! ቡና እያፈላች ነው።»", [
            ["መጥቷል", "1", "{እየጨመረ መጥቷል}: it has been going up.", "From the beginning until Monday."], ["ይሄዳል", "2", "{እየቀነሰ ይሄዳል}: it will go down.", "The doctor speaks about the days to come."], ["ነው", "3", "{እየተሻላት ነው}: she is getting better.", "Now, and not finished yet."], ["ተሽሏታል", "4", "{ተሽሏታል}: she is better.", "Now it is finished."]],
            ["ብሷታል", "ነበር"], "{ብሷታል} is “she got worse”.", "Monday: “My mother is ill. Her fever has been going up and up.” Wednesday: “She has started the medicine. The doctor said the fever will go down little by little.” Friday: “Today she had some soup. She is getting better!” Sunday: “She is well! She is making coffee.”"))
        ] },
        use: { what: "Ask how it is going, and answer.", steps: [
          A("Talk about an illness over time, aloud.", aloud("How is it going?", "Speak aloud, then compare.", [
            sp("ማርታ", "ጉንፋንሽ እንዴት ነው?", "How is your cold?", "እየተሻለኝ ነው፤ አመሰግናለሁ።", "I'm getting better, thank you."),
            human(ask("Ask an older woman whether the pain is getting worse.", "ሕመሙ እየባሰብዎት ነው?", "Is the pain getting worse for you?")),
            human(ask("Tell her that the dizziness will get less and less.", "ማዞሩ እየቀነሰ ይሄዳል።", "The dizziness will get less and less.")),
            vet(ask("Ask a farmer whether the cow is getting better.", "ላሟ እየተሻላት ነው?", "Is the cow getting better?")),
            vet(ask("Tell an owner that the wound is healing little by little. (ዳነ)", "ቁስሉ እየዳነ ነው።", "The wound is healing."))
          ]), true)
        ] } },

      { title: "It has to be done", es: "መወሰድ አለበት", what: "“You have to take it”, {መውሰድ አለብዎት}, is what a doctor says to a patient. “It has to be taken” talks about the medicine, as a label does. Here the verb turns to the thing, as in {ተፈረመ}, it was signed.",
        rule: { short: "Say what has to happen to a thing, without saying who must do it.",
          when: "On labels, in written instructions and rules, and when you talk about a thing. To a patient, face to face, say {መውሰድ አለብዎት}; there {መወሰድ አለበት} sounds like a printed label.",
          how: ["**The passive “to” form and {አለበት}:** {መውሰድ}, to take, becomes {መወሰድ}, to be taken. {መወሰድ አለበት}: it has to be taken.", "**Must not:** {መወሰድ የለበትም}.", "**The person at the end is the thing:** {አለበት} for it or him, {አለባት} for her, {አለባቸው} for several.", "**Learn the pairs by ear:** {መስጠት}, {መሰጠት}; {ማጠብ}, {መታጠብ}; {ማየት}, {መታየት}; {መጻፍ}, {መጻፍ} (written the same, said with a long {ጻ})."],
          watch: "{መጻፍ}, to write and to be written, look the same. Listen: in the passive the middle sound is held longer.",
          ex: [["በየቀኑ **መወሰድ አለበት**።", "It has to be taken every day."], ["ቁስሉ **መታጠብ አለበት**።", "The wound has to be washed."], ["በባዶ ሆድ **መወሰድ የለበትም**።", "It must not be taken on an empty stomach."]] },
        explain: { what: "Know the pairs: to do it, and to be done.", steps: [
          A("Notice what has to happen to each thing.", tap("Find it in the story", "Lines from all the conversations. Tap the line that fits.", [2, 5, 18, 34, 36], [
            ["Something has to be looked at again.", 2, "{መታየት አለበት}: it has to be looked at."],
            ["Something has to be continued for three months.", 18, "{መቀጠል አለበት}: it has to be continued."],
            ["Something has to be given for five days.", 34, "{መሰጠት አለበት}: it has to be given."],
            ["Something has to be poured away.", 36, "{መደፋት አለበት}: it has to be poured away."]])),
          A("See the sentence turn from the person to the thing.", anim("From you to it", [
            ["v:መውሰድ s:አለብዎት", "**You have to take it.** The person is you.", "መውሰድ አለብዎት"], ["v:መወሰድ* s:አለብዎት", "The verb changes: **to be taken**.", "መወሰድ"], ["v:መወሰድ s:አለበት*", "**It has to be taken.** Now it is about the medicine.", "መወሰድ አለበት"], ["v:መወሰድ s:የለበትም*", "**It must not be taken.**", "መወሰድ የለበትም"]])),
          A("Learn the pairs you need at work.", table("To do it, to be done", "Say each pair aloud. In the second one the middle sound is longer.", ["", "to do it", "to be done"], [
            ["take", "{መውሰድ}", "{መወሰድ}"], ["give", "{መስጠት}", "{መሰጠት}"], ["wash", "{ማጠብ}", "{መታጠብ}"], ["look at", "{ማየት}", "{መታየት}"], ["change", "{መቀየር}", "{መቀየር}"], ["open", "{መክፈት}", "{መከፈት}"], ["keep apart", "{መለየት}", "{መለየት}"], ["drink", "{መጠጣት}", "{መጠጣት}"], ["continue", "{መቀጠል}", "{መቀጠል}"]
          ], { teacher: true, warn: "Where both look the same, only the sound and the sentence tell you. The computer voice may not show the difference: ask your teacher." })),
          A("Hear what has to be done, and what must not.", items("Listen: must, or must not?", "Listen, then choose.", [
            human(ml("ይህ ክኒን ከወተት ጋር መወሰድ የለበትም።", "What about this tablet?", ["It has to be taken with milk", "It must not be taken with milk"], 1, "{መወሰድ የለበትም}: it must not be taken.")),
            human(ml("ፋሻው በየሁለት ቀኑ መቀየር አለበት።", "What about the bandage?", ["It has to be changed every two days", "It must stay on for two days"], 0, "{መቀየር አለበት}: it has to be changed.")),
            vet(ml("ውሻው ለአሥር ቀን መታጠብ የለበትም።", "What about the dog?", ["He has to be bathed for ten days", "He must not be bathed for ten days"], 1, "{መታጠብ የለበትም}: he must not be washed.")),
            vet(ml("ጥጃው በቀን ሦስት ጊዜ ወተት መሰጠት አለበት።", "What about the calf?", ["It has to be given milk three times a day", "It must not get milk"], 0, "{መሰጠት አለበት}: it has to be given.")),
            ml("ናሙናው ዛሬ መላክ አለበት፤ አስቸኳይ ነው።", "What about the sample?", ["It has to be sent today", "It has been sent today"], 0, "{መላክ አለበት}: it has to be sent.")
          ]))
        ] },
        practice: { what: "Turn what you say to a person into what a label says.", steps: [
          A("Choose the sentence about the thing, not about the person.", items("Which one is about the thing?", "Choose what a label or a written rule says.", [
            mc("The medicine has to be taken after a meal.", ["{መድኃኒቱን መውሰድ አለብዎት።}", "{መድኃኒቱ ከምግብ በኋላ መወሰድ አለበት።}"], 1, "{መወሰድ አለበት}: it has to be taken."),
            mc("The gloves have to be changed.", ["{ጓንቶቹ መቀየር አለባቸው።}", "{ጓንቶቹ መቀየር አለብን።}"], 0, "Several things: {አለባቸው}."),
            mc("The door must not be opened.", ["{በሩ መከፈት የለበትም።}", "{በሩ መከፈት አለበት።}"], 0, "{የለበትም}: it must not.")
          ])),
          A("Build the rule yourself.", items("Type both words", "Fill in two words.", [
            ty("The wound has to be washed every day. (ማጠብ)", "ቁስሉ በየቀኑ ___።", "መታጠብ አለበት", ["ቁስሉ በየቀኑ መታጠብ አለበት።"], ["To be washed: {መታ…}", "{መታጠብ አለ…}"], "{መታጠብ አለበት}."),
            ty("This medicine must not be given to children. (መስጠት)", "ይህ መድኃኒት ለልጆች ___።", "መሰጠት የለበትም", ["ይህ መድኃኒት ለልጆች መሰጠት የለበትም።"], ["To be given: {መሰ…}", "Must not: {የለ…}"], "{መሰጠት የለበትም}."),
            ty("The prescription has to be looked at again. (ማየት)", "ማዘዣው እንደገና ___።", "መታየት አለበት", ["ማዘዣው እንደገና መታየት አለበት።"], ["To be looked at: {መታ…}", "{መታየት አለ…}"], "{መታየት አለበት}.")
          ]), true),
          A("Turn what a doctor says into what a label says.", change("For the label", "A doctor says this to a patient. Write it for the label, about the tablet.", "ክኒኑን በየቀኑ መውሰድ አለብዎት።", "Two words change.", "ክኒኑ በየቀኑ መወሰድ አለበት።", [], "{ክኒኑን} loses its {-ን}, because now the tablet is the subject: {ክኒኑ … መወሰድ አለበት}."))
        ] },
        use: { what: "Say what has to happen to a tablet, a bandage or a sample.", steps: [
          A("Explain it aloud to somebody who has never done it.", aloud("What has to be done?", "Speak aloud, then compare.", [
            human(sp("ራሔል", "ክኒኑ መቼ ነው የሚወሰደው?", "When is the tablet taken?", "በየቀኑ ከምግብ በኋላ መወሰድ አለበት።", "It has to be taken every day after a meal.")),
            human(sp("አቶ በቀለ", "ፋሻው እስከ መቼ ይቆያል?", "How long does the bandage stay on?", "ከሁለት ቀን በኋላ መቀየር አለበት።", "It has to be changed after two days.")),
            vet(sp("አቶ አለሙ", "ወተቱን መሸጥ እችላለሁ?", "Can I sell the milk?", "አይቻልም፤ መደፋት አለበት።", "It isn't possible; it has to be poured away.")),
            vet(sp("ትዕግሥት", "ስፌቱ መቼ ይወጣል?", "When do the stitches come out?", "ከአሥር ቀን በኋላ መውጣት አለበት።", "They have to come out after ten days.")),
            ask("Tell a colleague that the sample must not be mixed up.", "ናሙናው መቀላቀል የለበትም።", "The sample must not be mixed up.")
          ]), true)
        ] } },

      { title: "Both together", es: "አንድ ላይ", mixed: true, what: "Nothing new. In a real conversation nobody tells you which point you need, so here you choose. If one gives you trouble, go back to that point.",
        practice: { what: "Choose the right point yourself.", steps: [
          A("Notice a wrong form. Each answer tells you which point it belongs to.", items("Which sentence has a mistake?", "Two are fine. Tap the one that is wrong.", [
            mc("How it is going.", ["{እየተሻለኝ ነው።}", "{እየተሻልኩ ነው።}", "{እየባሰብኝ ነው።}"], 1, "Grammar 1. Getting better comes to you: {እየተሻለኝ}."),
            mc("What has to be done.", ["{መድኃኒቱ መወሰድ አለበት።}", "{መድኃኒቱ መውሰድ አለብዎት።}", "{መድኃኒቱን መውሰድ አለብዎት።}"], 1, "Grammar 2. Either {መድኃኒቱ መወሰድ አለበት} or {መድኃኒቱን መውሰድ አለብዎት}.")
          ])),
          A("Choose the right point for each gap in a letter from the clinic.", gap("A letter to the family", "Two words in the box are extra.", "ውድ ራሔል፣ እናትሽ ___ ነው፤ ደስ ይበልሽ። ግን መድኃኒቱ ገና መቋረጥ ___። በየቀኑ ከምግብ በኋላ ___ አለበት። ድካሙ እየቀነሰ ___። ጥያቄ ካለሽ ደውዪልን።", [
            ["እየተሻላቸው", "1", "{እየተሻላቸው ነው}: she is getting better, with respect.", "Good news about her health."], ["የለበትም", "2", "{መቋረጥ የለበትም}: it must not be interrupted.", "{ገና}: not yet."], ["መወሰድ", "3", "{መወሰድ አለበት}: it has to be taken.", "The sentence is about the medicine."], ["ይሄዳል", "4", "{እየቀነሰ ይሄዳል}: it will get less and less.", "From now on."]],
            ["መውሰድ", "እየባሳቸው"], "{መውሰድ} would need {አለባት}, and the news is good.", "Dear Rahel, your mother is getting better; be glad. But the medicine must not be interrupted yet. It has to be taken every day after a meal. The tiredness will get less and less. If you have a question, phone us."), true)
        ] } }
    ],
    talk: {
      what: "Goal: use the words and both grammar points together, as you will at work. No new grammar here.",
      units: [
        human({ id: "interview-human", on: [1], title: "One month later", what: "Find out how a patient has been doing since the last visit.", steps: [
          A("Find out whether the treatment is working, without blaming.", interview("Emama comes back", { setting: "The doctor's room, a month later. Emama has come with a bag of lentils for the nurses.", patient: "እማማ ወርቅነሽ", chartTitle: "Follow-up", intro: "Speak with respect. If she forgot her medicine, don't be angry: ask why. Every time you play this, she gives different answers.",
            goals: [
              ["how she has been.", ["እንዴት ሆኑ? እየተሻለዎት ነው?"], "How she is", ["much better", "a little better", "worse"], [["በጣም ተሽሎኛል!", "I'm much better!", 0], ["ቀስ በቀስ እየተሻለኝ ነው።", "I'm getting better little by little.", 1], ["እየባሰብኝ ነው መሰለኝ።", "I think it's getting worse.", 2]], "{እየተሻለኝ ነው}: Grammar 1."],
              ["whether she takes the tablet every day.", ["ክኒኑን በየቀኑ ይወስዳሉ?"], "Tablets", ["every day", "sometimes forgets", "stopped"], [["አዎ፣ አንድም ቀን አልረሳሁም።", "Yes, I haven't forgotten a single day.", 0], ["አንዳንድ ጊዜ እረሳለሁ።", "Sometimes I forget.", 1], ["ሲሻለኝ አቆምኩት።", "I stopped it when I felt better.", 2]]],
              ["whether it upsets her stomach.", ["ሆድዎን ያስቸግረዎታል?", "ያቅለሸልሽዎታል?"], "Side effects", ["none", "nausea", "constipation"], [["ምንም ችግር የለውም።", "It causes no trouble.", 0], ["በወሰድኩት ቁጥር ያቅለሸልሸኛል።", "Every time I take it I feel sick.", 1], ["ሆዴ ይደርቃል።", "I get constipated.", 2]], "Word for word {ሆዴ ይደርቃል} is “my stomach dries up”."],
              ["whether she has fallen again.", ["እንደገና ወድቀው ያውቃሉ?"], "Falls", ["no", "once, not hurt", "nearly"], [["አይ፣ አልወደቅኩም።", "No, I haven't fallen.", 0], ["አንድ ጊዜ፤ ግን አልተጎዳሁም።", "Once, but I wasn't hurt.", 1], ["ልወድቅ ነበር፤ ራሔል ያዘችኝ።", "I nearly fell; Rahel held me.", 2]]],
              ["what she eats.", ["ምን ይበላሉ?", "ጎመንና ምስር ይበላሉ?"], "Food", ["kale and lentils", "little appetite", "fasting"], [["ጎመንና ምስር በየቀኑ!", "Kale and lentils every day!", 0], ["ምግብ አይበላኝም።", "I have no appetite.", 1], ["ጾም ላይ ነኝ።", "I'm fasting.", 2]], "If she is fasting, tell the doctor, and never tell her to stop: ask what the priest and the doctor say."]
            ] }), true)
        ] }),
        vet({ id: "interview-vet", on: [1], title: "How is the cow?", what: "Phone the farmer after two days, and find out how the cow is.", steps: [
          A("Find out on the phone whether the treatment is working.", interview("A call to the farm", { setting: "On the telephone. In the background somebody is shouting at a hen.", patient: "አቶ አለሙ", chartTitle: "Follow-up", intro: "Speak with respect. If he sold the milk, he needs help, not shame. Every time you play this, he gives different answers.",
            goals: [
              ["how the cow is.", ["ላሟ እንዴት ሆነች? እየተሻላት ነው?"], "How she is", ["getting better", "no change", "worse"], [["እየተሻላት ነው፤ ዛሬ ሣር በላች።", "She is getting better; today she ate grass.", 0], ["ምንም ለውጥ የለም።", "There's no change.", 1], ["እየባሰባት ነው፤ አትነሣም።", "She is getting worse; she won't get up.", 2]], "{እየተሻላት ነው}: Grammar 1. If she won't get up, go today."],
              ["whether she eats.", ["መኖ ትበላለች?"], "Appetite", ["eats well", "eats a little", "eats nothing"], [["አዎ፣ በደንብ ትበላለች።", "Yes, she eats well.", 0], ["ትንሽ ትንሽ።", "A little at a time.", 1], ["ምንም አትበላም።", "She eats nothing.", 2]]],
              ["what he does with the milk.", ["ወተቱን ምን ያደርጉታል?"], "Milk", ["pours it away", "gives it to the calf", "sold some"], [["እደፋዋለሁ፤ ልብ ያማል ግን።", "I pour it away, though it hurts my heart.", 0], ["ለጥጃው እሰጠዋለሁ።", "I give it to the calf.", 1], ["ይቅርታ … ትላንት ትንሽ ሸጥኩ።", "I'm sorry … yesterday I sold a little.", 2]], "Say again calmly: {መደፋት አለበት}."],
              ["how many injections she has had.", ["ስንት መርፌ ተሰጣት?"], "Injections", ["both", "one", "none"], [["ሁለቱም ተሰጥተዋል።", "Both have been given.", 0], ["አንድ ብቻ።", "Only one.", 1], ["ገና ምንም።", "None yet.", 2]]],
              ["whether another cow is ill.", ["ሌላ የታመመች ላም አለች?"], "Others", ["no", "perhaps one", "doesn't know"], [["አይ፣ ሌሎቹ ደህና ናቸው።", "No, the others are well.", 0], ["አንዷ ወተቷ እየቀነሰ ነው።", "One of them is giving less and less milk.", 1], ["አላየሁም፤ አሁን አያለሁ።", "I haven't looked; I'll look now.", 2]]]
            ] }), true)
        ] }),
        { id: "answers", on: [2], title: "They ask you", what: "Answer practical questions about medicines clearly, and check that you were understood.", steps: [
          A("Give one clear answer to each question.", aloud("Questions about medicines", "Answer aloud, then compare.", [
            human(sp("አቶ በቀለ", "ክኒን ብረሳ ምን ላድርግ?", "What shall I do if I forget a tablet?", "ሁለት እንዳይወስዱ። በሚቀጥለው ሰዓት አንድ ብቻ ይውሰዱ።", "Don't take two. Take only one at the next time.")),
            human(sp("ራሔል", "የጎንዮሽ ጉዳት አለው?", "Does it have side effects?", "ሊያቅለሸልሽ ይችላል። ስለዚህ ከምግብ ጋር መወሰድ አለበት።", "It may cause nausea. So it has to be taken with food.")),
            vet(sp("ትዕግሥት", "ቦቢ ክኒኑን ይተፋዋል!", "Bobby spits the tablet out!", "ከሥጋ ጋር ቀላቅለሽ ስጪው።", "Mix it with meat and give it to him.")),
            vet(sp("አቶ አለሙ", "መርፌውን እኔ ልሰጣት እችላለሁ?", "Can I give her the injection myself?", "መጀመሪያ ላሳይዎት። ሰዓቱም መጻፍ አለበት።", "Let me show you first. And the time has to be written down.")),
            sp("ቤዛ", "ይህ ማዘዣ የማን እንደሆነ ታውቂያለሽ?", "Do you know whose prescription this is?", "እርግጠኛ አይደለሁም። ስሙ እንደገና መታየት አለበት።", "I'm not sure. The name has to be looked at again.")
          ]))
        ] },
        { id: "interpret", on: [1, 2], title: "Interpreting", what: "Carry a result and the instructions across, without adding or losing anything.", steps: [
          human(A("Interpret numbers and times exactly.", interpret("Results from a visiting doctor", "Numbers, times and “not” matter most. If you aren't sure, ask the speaker to repeat it.", [
            ["Doctor", "የደም ምርመራው የስኳር በሽታ እንዳለብዎት ያሳያል።", "The blood test shows that you have diabetes.", "am"],
            ["አቶ በቀለ", "ይድናል? ወይስ እየባሰ ይሄዳል?", "Can it be cured? Or will it get worse and worse?", "en"],
            ["Doctor", "አይድንም፤ ግን በመድኃኒትና በምግብ መቆጣጠር ይቻላል።", "It can't be cured, but it can be controlled with medicine and food.", "am"],
            ["አቶ በቀለ", "ክኒኑን ስንት ጊዜ መውሰድ አለብኝ?", "How many times do I have to take the tablet?", "en"],
            ["Doctor", "በቀን ሁለት ጊዜ፣ ከቁርስና ከእራት ጋር። በባዶ ሆድ መውሰድ የለብዎትም።", "Twice a day, with breakfast and supper. You must not take it on an empty stomach.", "am"]
          ]))),
          vet(A("Interpret numbers and times exactly.", interpret("A visiting vet explains", "Numbers, times and “not” matter most. If you aren't sure, ask the speaker to repeat it.", [
            ["Vet", "ቀዶ ሕክምናው ጥሩ ነበር። ውሻው ከማደንዘዣው እየነቃ ነው።", "The operation went well. The dog is waking up from the anaesthetic.", "am"],
            ["ትዕግሥት", "እግዚአብሔር ይመስገን! ዛሬ ወደ ቤት መሄድ ይችላል?", "Thank God! Can he go home today?", "en"],
            ["Vet", "አዎ። ግን ለአሥር ቀን መሮጥ የለበትም፤ ስፌቱም መታጠብ የለበትም።", "Yes. But he mustn't run for ten days, and the stitches must not be washed.", "am"],
            ["ትዕግሥት", "ስፌቱን ቢልሰውስ?", "And what if he licks the stitches?", "en"],
            ["Vet", "ለዚህ ነው የአንገት መከላከያ የሚያስፈልገው። ሌሊትም መውለቅ የለበትም።", "That's why he needs the cone. It must not be taken off at night either.", "am"]
          ])))
        ] },
        { id: "roleplay", on: [1, 2], title: "Role-play", what: "Lead the conversations of a working day. Decide what to say, say it aloud, then hear a model.", steps: [
          human(A("Find out why a patient stopped a medicine, and win them back.", role("“I stopped it”", "Ato Bekele has high blood pressure. He feels well, so he stopped his tablets. Don't scold: ask, explain, and agree on something.", "አቶ በቀለ", {
            start: ["ልጄ፣ ደህና ነኝ። ክኒኑንም አቁሜያለሁ።", "My child, I'm well. I've stopped the tablet, too.", ["Ask softly why he stopped.", "ለምን እንዳቆሙ ብጠይቅዎት ቅር ይልዎታል?", "why"]],
            why: ["ምንም አያመኝም! በዚያ ላይ ዋጋው እየጨመረ መጥቷል።", "Nothing hurts! Besides, the price has been getting higher and higher.", ["Say you understand; but blood pressure doesn't hurt, and it does harm.", "ይገባኛል። ግን የደም ግፊት ሳያም ይጎዳል።", "harm"], ["Ask whether the price is the main trouble.", "ዋናው ችግር ዋጋው ነው?", "price"]],
            price: ["እውነቱን ለመናገር፣ አዎ።", "To tell the truth, yes.", ["Say there is a cheaper one, and you'll ask the doctor.", "ርካሽ የሆነ አለ፤ ዶክተሯን እጠይቃለሁ።", "harm"]],
            harm: ["ታዲያ ሕይወቴን ሙሉ ልውሰደው?", "So shall I take it my whole life?", ["Say that he has to take it every day, and must not stop it without the doctor.", "በየቀኑ መውሰድ አለብዎት፤ ያለ ሐኪም ማቆም የለብዎትም።", "check"]],
            check: ["እሺ፣ ገባኝ።", "All right, I understand.", ["Ask him, so that you can be sure you explained it well, to tell you how he'll take it.", "በትክክል እንደነገርኩዎት እንዳረጋግጥ፣ እንዴት እንደሚወስዱት ይንገሩኝ።", "end"]],
            end: ["በየቀኑ አንድ፣ ከቁርስ በኋላ። ሳልጠይቅም አላቆምም!", "One every day, after breakfast. And I won't stop without asking!"]
          }), true)),
          vet(A("Send a dog home after an operation, and make sure the owner has understood.", role("Bobby goes home", "Bobby has had an operation. Tigist is happy and in a hurry. Slow her down: three rules, and then let her repeat them.", "ትዕግሥት", {
            start: ["ቦቢ! ና፣ ወደ ቤት እንሂድ!", "Bobby! Come, let's go home!", ["Say you're glad, and that there are three things to tell her.", "እኔም ደስ ብሎኛል። ሦስት ነገር ልንገርሽ።", "one"]],
            one: ["እሺ፣ እየሰማሁ ነው።", "All right, I'm listening.", ["One: he must not run for ten days.", "አንደኛ፣ ለአሥር ቀን መሮጥ የለበትም።", "two"]],
            two: ["ለቦቢ ከባድ ነው! ሁለተኛውስ?", "That's hard for Bobby! And the second?", ["Two: the cone must not be taken off.", "ሁለተኛ፣ የአንገት መከላከያው መውለቅ የለበትም።", "three"]],
            three: ["ሌሊትም?", "At night, too?", ["Say yes; and three: the tablet has to be given with food, twice a day.", "አዎ። ሦስተኛ፣ ክኒኑ በቀን ሁለት ጊዜ ከምግብ ጋር መሰጠት አለበት።", "check"]],
            check: ["ገባኝ፣ ገባኝ።", "I've got it, I've got it.", ["So that you can be sure you told her correctly, ask her to repeat it.", "በትክክል እንደነገርኩሽ እንዳረጋግጥ ድገሚልኝ።", "end"]],
            end: ["አይሮጥም፤ መከላከያው አይወልቅም፤ ክኒን ሁለት ጊዜ። ከባሰበትስ እደውላለሁ!", "He won't run; the cone stays on; the tablet twice. And if he gets worse, I'll phone!"]
          }), true)),
          team(A("Clear up a dangerous mistake without blaming anybody.", role("Two patients, one name", "You notice that a sample has the wrong label. Helen wrote it, and she is tired. Speak as you would like to be spoken to.", "ሄለን", {
            start: ["ኧረ፣ ዛሬ ሥራው እየበዛ ነው!", "Oh dear, the work is getting more and more today!", ["Ask if she'd mind if you showed her something.", "አንድ ነገር ባሳይሽ ቅር ይልሻል?", "what"]],
            what: ["በፍጹም። ምንድን ነው?", "Not at all. What is it?", ["Say that the name on the sample must be looked at again.", "ናሙናው ላይ ያለው ስም እንደገና መታየት አለበት።", "oh"]],
            oh: ["ወይኔ! ሁለት ወርቅነሾች አሉ። ቀላቅዬ ይሆናል።", "Oh no! There are two Workineshes. Perhaps I mixed them up.", ["Say that it can happen to anybody, and it hasn't been sent yet.", "በማንም ሊያጋጥም ይችላል። ገና አልተላከም።", "do"], ["Suggest taking a new sample.", "አዲስ ናሙና ብንወስድ ይሻላል።", "do"]],
            do: ["አዎ፣ አዲስ እንውሰድ። ዶክተሯስ?", "Yes, let's take a new one. And the doctor?", ["Say that the doctor has to be told, and that you'll go together.", "ለዶክተሯ መነገር አለበት። አብረን እንሄዳለን።", "end"]],
            end: ["አመሰግናለሁ፣ ሽፍን። ከአንቺ ጋር መሥራት እየቀለለኝ ነው።", "Thank you, Shifin. Working with you makes it easier and easier for me."]
          })))
        ] },
        { id: "write", on: [1, 2], title: "Write it", what: "Write instructions that somebody can put on the kitchen wall.", steps: [
          human(A("Write instructions that are short, kind and impossible to misunderstand.", write("For the kitchen wall", "Write six short sentences for a patient who is going home: what the medicine is for, when it has to be taken, what must not be done, how they will notice that they are getting better, and when to come back.",
            "ይህ ክኒን ለደም ማነስ ነው። በቀን አንድ ጊዜ፣ ከምግብ በኋላ መወሰድ አለበት። በባዶ ሆድ መወሰድ የለበትም። ሲሻልዎት እንዳያቆሙ። ድካምዎ ቀስ በቀስ እየቀነሰ ይሄዳል። ከወደቁ ወይም ከባሰብዎት ወዲያውኑ ይመለሱ።", "This tablet is for anaemia. It has to be taken once a day, after a meal. It must not be taken on an empty stomach. Don't stop when you feel better. Your tiredness will get less and less. If you fall, or if it gets worse, come back immediately.",
            ["One thing that has to be done, and one that must not", "How often, and when, in exact words", "“Little by little”", "When to come back"]))),
          vet(A("Write instructions that are short, kind and impossible to misunderstand.", write("For the wall of the shed", "Write six short sentences for a farmer or an owner: what is wrong, what has to be given and how often, what must not be done, how they will notice that the animal is getting better, and when to phone.",
            "ላሟ የጡት ኢንፌክሽን አለባት። መርፌው ለአምስት ቀን፣ በቀን አንድ ጊዜ መሰጠት አለበት። ወተቱን መጠጣት ወይም መሸጥ አይቻልም፤ መደፋት አለበት። ከመታለቧ በፊት ጡቷ መታጠብ አለበት። እብጠቱ ቀስ በቀስ እየቀነሰ ይሄዳል። በሁለት ቀን ውስጥ ካልተሻላት ይደውሉልን።", "The cow has an infection of the udder. The injection has to be given once a day for five days. The milk can't be drunk or sold; it has to be poured away. Before she is milked, her udder has to be washed. The swelling will get less and less. If she isn't better within two days, phone us.",
            ["One thing that has to be done, and one that must not", "How often, and for how long, in exact words", "“Little by little”", "When to phone"])))
        ] }
      ]
    }
  });
})(window.Kit);
