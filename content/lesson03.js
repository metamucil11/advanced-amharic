/* Lesson 3 · News and opinions.
   New grammar: it is said, they say; "his coming" (a verb as a noun, with an owner); how sure are you?
   All sentences were written for this course. needsReview marks what a teacher should confirm. */
(function (K) {
  const { anim, w, mc, tf, tfl, ml, ty, sp, ask, items, gap, tap, still, table, aloud, frame, write, scene, role, interview, interpret, fill, change, gloss, over, note } = K;
  const A = K.aim;
  const NEWS = "ጤና ይስጥልኝ። ዋና ዋና ዜናዎች። የዳቦ ዋጋ ከሚቀጥለው ሳምንት ጀምሮ ይጨምራል ተብሏል። በአራት ኪሎ የመንገድ ግንባታ ስለተጀመረ አውቶቡሶች በሌላ መንገድ ይሄዳሉ። በሐዋሳ ደግሞ አዲስ ሆስፒታል ተከፍቷል። ነገ በአዲስ አበባ ሳይዘንብ አይቀርም።";
  const NEWS_EN = "Good day. The main news. It is said that the price of bread will go up from next week. Because road construction has begun at Arat Kilo, buses are going another way. And in Hawassa a new hospital has been opened. Tomorrow it will probably rain in Addis Ababa.";

  K.lesson({
    number: 3, rev: 1, part: "everyday",
    titleEs: "ዜናና አስተያየት", titleEn: "News and opinions",
    subtitle: "A headline in the coffee house, and an argument about telephones at Emama's. Passing on news, saying how sure you are, and disagreeing kindly.",
    goal: "By the end you can pass on what you have heard without claiming that it is true, say how sure you are, and disagree with someone without hurting them.",
    goals: [
      ["I can pass on news that I only heard.", "አዲስ ድልድይ ይሠራል ተብሏል።"],
      ["I can talk about somebody's coming, going or being late as a thing.", "በመዘግየቴ ይቅርታ።"],
      ["I can say how sure I am.", "ሳይዘንብ አይቀርም።"],
      ["I can give an opinion with both sides.", "በአንድ በኩል ጥቅም አለው፤ በሌላ በኩል ጉዳት አለው።"],
      ["I can disagree politely.", "ልክ ነሽ፤ ግን በዚህ አልስማማም።"]
    ],
    known: {
      better: ["It would be better if", 0, "The “if” form with {ይሻላል}.", "ወደ ስብሰባው **ብንሄድ ይሻላል**።", "It would be better if we went to the meeting.", 2],
      about: ["About to", 0, "The verb with {ል-}, and {ነው}.", "አዲስ አበባ **ልመለስ ነው**።", "I'm about to move back to Addis Ababa.", 2],
      saying: ["He said that …", 11, "{ብሎ}, {ብለው}: saying. It closes somebody's words.", "«የት ነው?» **ብለው** ጠየቁኝ።", "They asked me, “Where is it?”"],
      passive: ["It was signed", 11, "{ተ-} makes the verb about the thing, not the person who did it.", "አዲስ ሆስፒታል **ተከፍቷል**።", "A new hospital has been opened."],
      usedto: ["What we used to do", 6, "The present form with {ነበር}.", "ተረት **ነበር የምንሰማው**።", "It was tales that we used to listen to."]
    },
    uses: {
      vocabulary: { points: [], note: "No new grammar here. You will see a few passive verbs, which you know.", known: ["passive", "about"] },
      story: { points: [1, 2, 3], note: "You will hear all three new points. Each conversation ends with a short overview of where they were.", known: ["better", "about", "saying", "usedto"] },
      together: { points: [1, 2, 3], note: "“It is said” keeps you honest. “How sure” keeps you careful. “His coming” makes your sentences shorter.", known: ["better", "passive"] }
    },
    words: [
      { title: "what is in the news", what: "Start here. {ዜና}, {ጋዜጣ} and {ሐሳብ} you already know; these go further.", decks: [
        { title: "In the news", words: [
          w("ርዕስ", "a headline; a title; a topic", "noun"),
          w("ጨመረ", "to increase, to go up", "verb", { example: ["የዳቦ ዋጋ ጨመረ።", "The price of bread went up."] }),
          w("ቀነሰ", "to decrease, to go down", "verb"),
          w("ዕቅድ", "a plan", "noun"),
          w("ወሰነ", "to decide", "verb", { note: "A decision is {ውሳኔ}." }),
          w("ግንባታ", "construction, building", "noun"),
          w("ድልድይ", "a bridge", "noun"),
          w("ፈረሰ", "to be demolished, to fall down", "verb"),
          w("ነዋሪ", "a resident", "noun", { note: "From {ኖረ}, to live." }),
          w("ባለሥልጣን", "an official", "noun"),
          w("ቅሬታ", "a complaint", "noun"),
          w("መረጃ", "information", "noun")
        ] },
        { title: "Is it true?", words: [
          w("አሉባልታ", "a rumour", "noun"),
          w("ሐሜት", "gossip", "noun"),
          w("ምንጭ", "a source; a spring of water", "noun"),
          w("ታማኝ", "trustworthy, faithful", "adjective"),
          w("አረጋገጠ", "to make sure, to confirm", "verb"),
          w("ገመተ", "to guess, to estimate", "verb", { note: "A guess is {ግምት}." }),
          w("ተጠራጠረ", "to doubt", "verb"),
          w("አስጠረጠረ", "to look suspicious, to make one doubt", "verb", { example: ["ይህ ያስጠረጥራል።", "This looks suspicious."] }),
          w("ዋሸ", "to lie", "verb"),
          w("ተሳሳተ", "to be mistaken", "verb", { example: ["ተሳስቻለሁ።", "I was mistaken."] }),
          w("እርግጠኛ", "sure, certain", "adjective")
        ] }
      ] },
      { title: "giving an opinion", decks: [
        { title: "Both sides", words: [
          w("በእኔ አስተያየት", "in my opinion", "phrase"),
          w("በአንድ በኩል", "on the one hand", "phrase", { note: "The other half is {በሌላ በኩል}, on the other hand." }),
          w("ለምሳሌ", "for example", "phrase"),
          w("ዋናው ነገር", "the main thing", "phrase"),
          w("ልክ ነሽ", "you're right (to a woman)", "phrase", { note: "To a man {ልክ ነህ}, with respect {ልክ ነዎት}." }),
          w("በእርግጥ", "certainly, indeed", "adverb"),
          w("ምናልባት", "perhaps", "adverb"),
          w("ጥቅም", "a benefit, an advantage", "noun"),
          w("ጉዳት", "harm, damage; an injury", "noun"),
          w("ጎዳ", "to harm, to hurt", "verb"),
          w("ተጽዕኖ", "influence, effect", "noun")
        ] },
        { title: "Life today", words: [
          w("ወጣት", "a young person", "noun"),
          w("ማኅበራዊ ሚዲያ", "social media", "noun"),
          w("ሱስ", "an addiction", "noun"),
          w("ከለከለ", "to forbid", "verb"),
          w("ዕድል", "a chance; luck", "noun", { example: ["የሥራ ዕድል አገኘሁ።", "I got a chance of work."] }),
          w("ስደት", "leaving one's country, exile", "noun"),
          w("ለወጠ", "to change something", "verb", { note: "To change by itself is {ተለወጠ}. {ቀየረ} is to replace one thing with another." }),
          w("አቆመ", "to stop something, to quit", "verb"),
          w("ቀጠለ", "to continue", "verb")
        ] }
      ] }
    ],
    vocabulary: {
      what: "Goal: know the words for news, rumours and opinions before you hear them in the story. No new grammar yet.",
      practice: { what: "Use the new words before you meet them in the story. Only the words are new here.", steps: [
        A("Keep apart what is sure and what is only talk.", items("News, or only talk?", "Which word fits?", [
          mc("People say it, but nobody knows who said it first.", ["{ምንጭ}", "{አሉባልታ}", "{መረጃ}"], 1, "{አሉባልታ}: a rumour."),
          mc("You phoned the office and asked. Now you know.", ["{አረጋገጥኩ።}", "{ገመትኩ።}", "{ዋሸሁ።}"], 0, "{አረጋገጥኩ}: I made sure."),
          mc("Someone who always tells the truth:", ["{ነዋሪ}", "{ታማኝ}", "{ወጣት}"], 1, "{ታማኝ}: trustworthy."),
          mc("I said Tuesday, but it was Monday.", ["{ተሳስቻለሁ።}", "{ከልክያለሁ።}", "{ወስኛለሁ።}"], 0, "{ተሳስቻለሁ}: I was mistaken.")
        ])),
        A("Catch the news words at normal speed.", items("Listen: what is the news?", "Listen, then choose.", [
          ml("የነዋሪዎቹ ቅሬታ ለባለሥልጣኑ ተሰጠ።", "What was given to the official?", ["A plan", "A complaint", "A house"], 1, "{ቅሬታ}: a complaint."),
          ml("የቡና ዋጋ በዚህ ወር ቀንሷል።", "What about the price of coffee?", ["It has gone up", "It has gone down", "It hasn't changed"], 1, "{ቀንሷል}: it has gone down."),
          ml("የድልድዩ ግንባታ ለአንድ ዓመት ቆሟል።", "What about the bridge?", ["Building it has stopped", "It has been demolished", "It has been opened"], 0, "{ግንባታ}: the building work. {ቆሟል}: it has stopped."),
          ml("ሲጋራ ማጨስ አቁሜያለሁ፤ ጤናዬን ይጎዳ ነበር።", "What did this person stop?", ["Drinking coffee", "Smoking", "Working"], 1, "{አቁሜያለሁ}: I have stopped it. {ይጎዳ ነበር}: it was harming me.")
        ]), true),
        A("Use the opinion phrases where they belong.", gap("Finish the paragraph", "Two words in the box are extra.", "በእኔ ___ ማኅበራዊ ሚዲያ ጥሩም መጥፎም ነው። በአንድ ___ ከሩቅ ዘመዶች ጋር ያገናኘናል። ___ እኔ ከእኅቴ ጋር በየቀኑ እነጋገራለሁ። በሌላ በኩል ግን ለብዙ ወጣቶች ___ ሆኗል። ዋናው ነገር ጊዜውን ማወቅ ነው።", [
          ["አስተያየት", "1", "{በእኔ አስተያየት}: in my opinion.", "It opens an opinion."],
          ["በኩል", "2", "{በአንድ በኩል}: on the one hand.", "The other half comes later in the text."],
          ["ለምሳሌ", "3", "{ለምሳሌ}: for example.", "Now comes an example."],
          ["ሱስ", "4", "{ሱስ}: an addiction.", "They can't stop."] ],
          ["ዕቅድ", "ምንጭ"], null, "In my opinion social media are both good and bad. On the one hand they connect us with relatives far away. For example, I talk to my sister every day. But on the other hand they have become an addiction for many young people. The main thing is to know when it is enough."))
      ] },
      yourturn: { what: "Say the new words yourself, about what you think.", steps: [
        A("Give an opinion with both sides.", frame("My opinion", "Choose an answer, or type your own.", "በእኔ አስተያየት **ስልክ** ጥቅም አለው። ለምሳሌ **ቋንቋ ለመማር ይረዳል**። በሌላ በኩል **ጊዜ ይወስዳል**። ዋናው ነገር **በልክ መጠቀም** ነው።", "In my opinion the telephone has advantages. For example, it helps to learn a language. On the other hand it takes time. The main thing is to use it in moderation.", [
          ["በእኔ አስተያየት {1} ጥቅም አለው።", "In my opinion … has advantages.", ["what", ["ስልክ", "the telephone"], ["ማኅበራዊ ሚዲያ", "social media"], ["ቴሌቪዥን", "television"]]],
          ["ለምሳሌ {1}።", "For example, …", ["how it helps", ["ቋንቋ ለመማር ይረዳል", "it helps to learn a language"], ["ዜና በፍጥነት እንሰማለን", "we hear news quickly"], ["ከቤተሰብ ጋር ያገናኛል", "it connects us with the family"]]],
          ["በሌላ በኩል {1}።", "On the other hand …", ["the other side", ["ጊዜ ይወስዳል", "it takes time"], ["ሱስ ሊሆን ይችላል", "it may become an addiction"], ["እንቅልፍ ይጎዳል", "it harms sleep"]]],
          ["ዋናው ነገር {1} ነው።", "The main thing is …", ["what matters", ["በልክ መጠቀም", "to use it in moderation"], ["ከሰው ጋር መነጋገር", "to talk with people"], ["ታማኝ ምንጭ ማግኘት", "to find a trustworthy source"]]]
        ]), true),
        A("Remember the new words without seeing them.", aloud("Say it in Amharic", "Say the whole sentence aloud, then look.", [
          ask("Tell a woman friend that she is right.", "ልክ ነሽ።", "You're right."),
          ask("Say that you aren't sure.", "እርግጠኛ አይደለሁም።", "I'm not sure."),
          ask("Say that you were mistaken.", "ተሳስቻለሁ።", "I was mistaken."),
          ask("Say that the price of bread has gone up.", "የዳቦ ዋጋ ጨምሯል።", "The price of bread has gone up.")
        ]))
      ] }
    },
    encounter: {
      what: "Goal: understand friends talking about a headline, and a family that doesn't agree. The three new grammar points are in both. Here you only listen for them; the next section teaches them.",
      left: ["ማርታ", "ቤዛ", "እማማ ወርቅነሽ", "ዳዊት"],
      glossary: gloss("ማርታና=Martha and; አይደለሁም=I am not; ዋናው=the main (thing); ደስ=in ደስ ብሎኛል: I am glad; እሱ=that, it; he; ተቀምጠው=sitting, having sat down; እያነበቡ=reading (they are); ይህን=this; አይታችኋል=have you seen (several); ሠፈራችን=our neighbourhood; ይሠራል=it will be built; ተብሏል=it has been said, it is reported; ያለው=who said it; ርዕሱ=the headline; እንዲህ=like this; ይላል=it says; የድልድዩ=the bridge's; በሚቀጥለው=in the next; ይጀመራል=it will be started; ቤቶች=houses; ይፈርሳሉ=they will be demolished; አሉ=they say; ከማን=from whom; ሰማሽ=you heard (to a woman); ከጎረቤቴ=from my neighbour; ቤታቸው=their house (or his, with respect); መፍረስ=being demolished; ተጨንቀዋል=he is worried, with respect; ይሆናል=perhaps, it may be; ጋዜጣው=the newspaper; አይልም=it doesn't say; አለመጻፉ=its not having been written; ያስጠረጥራል=it looks suspicious; ሳይፈርሱ=in ሳይፈርሱ አይቀሩም: they will probably be demolished; አይቀሩም=in ሳይ… አይቀሩም: they probably will; ምንጭሽ=your source (to a woman); እንዲሁ=just so; ነዋሪዎቹ=the residents; ይጎዳሉ=they are harmed; ድልድዩ=the bridge; አለው=it has; የሚሰሙን=that they hear us; አይመስለኝም=I don't think so; ይሰሙን=in ይሰሙን ይሆናል: perhaps they will hear us; መሄዳችን=our going; አይጎዳም=it does no harm; ብንሄድ=if we went; ይሻላል=it is better; በዚያው=on that same; መጥቷል=he has come; ልጆቹ=the children; ድምፃቸው=their voices; ጠፋ=it has disappeared; ቀኑን=the day; ሙሉ=whole; እኛ=we; በልጅነታችን=in our childhood; የምንሰማው=what we heard; ሆኗል=it has become; መጥፎ=bad; ይማሩበታል=they learn with it; በዚህ=with this, on this; አልስማማም=I don't agree; በስልክ=on the phone; መጫወታቸው=their playing; እንቅልፋቸውን=their sleep; ይጎዳል=it harms; መከልከሉ=forbidding it; ሁለታችሁም=both of you; ናችሁ=you are (several); ስልኩን=the phone; ብታስቀምጡት=if you put it away (several); ይህች=this (f.); ሌላም=another, too; አለኝ=I have; ልመለስ=about to return; እውነትህን=in እውነትህን ነው?: are you serious? (to a man); ወሰንክ=you decided (to a man); መምጣቴን=my coming; ለልጆቹ=to the children; አልነገርኳቸውም=I haven't told them; ሰምተው=having heard; ሳይሆን=in ሳይሆን አይቀርም: most probably; አይቀርም=in ሳይሆን አይቀርም: most probably; አዲሱ=the new; ቤታችን=our house; ትምህርት=in ትምህርት ቤታችን: our school; ብለው=saying; ጠየቁኝ=they asked me; በመመለስህ=at your coming back (to a man); ብሎኛል=in ደስ ብሎኛል: I am glad; ማፍላት=to boil, to make (coffee); አለብን=we have to; ማርታም=Martha too; ልታገባ=about to marry; መሆን=to be; አለበት=in መሆን አለበት: it must be; እንደማስበው=as I think"),
      lines: [
        // 0-14: a headline
        ["", "ቅዳሜ ጠዋት ነው። ሽፍን፣ ማርታና ቤዛ ቡና ቤት ተቀምጠው ጋዜጣ እያነበቡ ነው።", "It is Saturday morning. Shifin, Martha and Beza are sitting in a coffee house, reading a newspaper."],
        ["ማርታ", "ይህን አይታችኋል? ሠፈራችን ውስጥ አዲስ ድልድይ ይሠራል ተብሏል።", "Have you seen this? They say a new bridge will be built in our neighbourhood."],
        ["ቤዛ", "እውነት? ማን ነው ያለው?", "Really? Who says so?"],
        ["ማርታ", "ርዕሱ እንዲህ ይላል፤ «የድልድዩ ግንባታ በሚቀጥለው ወር ይጀመራል።»", "The headline says: “Construction of the bridge will begin next month.”"],
        ["ሽፍን", "ጥሩ ዜና ነው። ግን ብዙ ቤቶች ይፈርሳሉ አሉ።", "That's good news. But they say many houses will be demolished."],
        ["ቤዛ", "ከማን ሰማሽ?", "Who did you hear it from?"],
        ["ሽፍን", "ከጎረቤቴ። ስለ ቤታቸው መፍረስ በጣም ተጨንቀዋል።", "From my neighbour. He is very worried about his house being demolished."],
        ["ማርታ", "አሉባልታ ይሆናል። ጋዜጣው ስለ ቤቶች ምንም አይልም።", "Perhaps it's a rumour. The newspaper doesn't say anything about houses."],
        ["ቤዛ", "አለመጻፉ ያስጠረጥራል። ሳይፈርሱ አይቀሩም።", "That it isn't written looks suspicious. They will probably be demolished."],
        ["ማርታ", "እርግጠኛ ነሽ? ምንጭሽ ማን ነው?", "Are you sure? Who is your source?"],
        ["ቤዛ", "እርግጠኛ አይደለሁም። ግን ባለፈው ዓመትም እንዲሁ ነበር።", "I'm not sure. But last year it was just the same."],
        ["ሽፍን", "በአንድ በኩል ድልድዩ ጥቅም አለው፤ በሌላ በኩል ነዋሪዎቹ ይጎዳሉ።", "On the one hand the bridge has advantages; on the other hand the residents are harmed."],
        ["ማርታ", "ልክ ነሽ። ዋናው ነገር መረጃ ነው። ሰኞ ስብሰባ አለ ተብሏል፤ ብንሄድ ይሻላል።", "You're right. The main thing is information. It is said that there is a meeting on Monday; it would be better if we went."],
        ["ቤዛ", "እኔ የሚሰሙን አይመስለኝም።", "I don't think they will listen to us."],
        ["ሽፍን", "ይሰሙን ይሆናል። መሄዳችን ግን አይጎዳም።", "Perhaps they will. But our going does no harm."],
        // 15-30: telephones at Emama's
        ["", "በዚያው ቀን ማታ ሽፍን እማማ ወርቅነሽ ቤት ናት። ዳዊት ከልጆቹ ጋር ከጅማ መጥቷል።", "In the evening of the same day Shifin is at Emama Workinesh's house. Dawit has come from Jimma with his children."],
        ["እማማ ወርቅነሽ", "ልጆቹ የት ናቸው? ድምፃቸው ጠፋ።", "Where are the children? I can't hear them any more."],
        ["ዳዊት", "ስልክ ላይ ናቸው። ቀኑን ሙሉ ስልክ ነው።", "They are on the telephone. It's telephone all day long."],
        ["እማማ ወርቅነሽ", "እኛ በልጅነታችን ተረት ነበር የምንሰማው። ስልክ ሱስ ሆኗል ይባላል።", "In our childhood it was tales that we listened to. People say the telephone has become an addiction."],
        ["ራሔል", "እማዬ፣ ስልክ መጥፎ ብቻ አይደለም። ልጆቹ ብዙ ነገር ይማሩበታል።", "Mum, the telephone isn't only bad. The children learn a lot with it."],
        ["ዳዊት", "በዚህ አልስማማም። ማታ በስልክ መጫወታቸው እንቅልፋቸውን ይጎዳል።", "I don't agree with that. Their playing on the phone at night harms their sleep."],
        ["ራሔል", "ልክ ነህ፤ ግን መከልከሉ መፍትሔ አይመስለኝም።", "You're right, but I don't think forbidding it is the answer."],
        ["ሽፍን", "በእኔ አስተያየት ሁለታችሁም ትክክል ናችሁ። ለምሳሌ ማታ ማታ ስልኩን ብታስቀምጡት ይሻላል።", "In my opinion you are both right. For example, it would be better if you put the phone away in the evenings."],
        ["እማማ ወርቅነሽ", "ይህች ልጅ ጎበዝ ናት!", "This girl is clever!"],
        ["ዳዊት", "ሌላም ዜና አለኝ። አዲስ አበባ ልመለስ ነው።", "I have other news, too. I'm about to move back to Addis Ababa."],
        ["እማማ ወርቅነሽ", "እውነትህን ነው? መቼ ወሰንክ?", "Are you serious? When did you decide?"],
        ["ዳዊት", "ባለፈው ሳምንት። እዚህ የሥራ ዕድል አገኘሁ። መምጣቴን ለልጆቹ ገና አልነገርኳቸውም።", "Last week. I got a chance of work here. I haven't told the children yet that I'm coming."],
        ["ራሔል", "ሰምተው ሳይሆን አይቀርም። ዛሬ «አዲሱ ትምህርት ቤታችን የት ነው?» ብለው ጠየቁኝ።", "They have most probably heard. Today they asked me, “Where is our new school?”"],
        ["እማማ ወርቅነሽ", "በመመለስህ በጣም ደስ ብሎኛል። አሁን ቡና ማፍላት አለብን!", "I am so glad that you are coming back. Now we have to make coffee!"],
        ["ሽፍን", "ማርታም ልታገባ ነው አሉ።", "And they say Martha is about to get married."],
        ["ራሔል", "እሱ ግን አሉባልታ መሆን አለበት!", "But that must be a rumour!"]
      ],
      expressions: [
        ["Passing on news", "ይህን አይታችኋል?", "Have you seen this? (to several)"],
        ["Checking it", "ከማን ሰማሽ?", "Who did you hear it from? (to a woman)"],
        ["Two sides", "በአንድ በኩል ጥቅም አለው፤ በሌላ በኩል ጉዳት አለው።", "On the one hand it has advantages; on the other hand it does harm."],
        ["Agreeing", "ልክ ነሽ።", "You're right. (to a woman)"],
        ["Disagreeing kindly", "ልክ ነህ፤ ግን መፍትሔ አይመስለኝም።", "You're right, but I don't think it's the answer. (to a man)"],
        ["Being glad", "በመመለስህ በጣም ደስ ብሎኛል።", "I am so glad that you are coming back. (to a man)"]
      ],
      units: [
        { id: "listen", on: [1, 3], title: "Listen first", what: "Follow a short news programme on the radio, without reading it.", steps: [
          A("Catch four pieces of news by ear.", items("The news on the radio", "Play it as often as you like. Try not to open the text until the last question.", [
            ml(NEWS, "First time: how many pieces of news are there, with the weather?", ["Two", "Four", "Six"], 1, "Bread, the road, the hospital, and the weather."),
            ml(NEWS, "Second time: why are the buses going another way?", ["Because of an accident", "Because of road construction", "Because of a holiday"], 1, "{የመንገድ ግንባታ ስለተጀመረ}."),
            ml(NEWS, "Third time: which of the four is sure?", ["The new hospital", "The price of bread", "Tomorrow's rain"], 0, "{ተከፍቷል}: it has been opened. For bread the radio says {ተብሏል}, it is said, and for the rain {ሳይዘንብ አይቀርም}, probably. " + NEWS_EN)
          ]))
        ] },
        { id: "headline", on: [1, 2, 3], title: "A headline", what: "Understand what is known, what is only said, and what the friends decide.", steps: [
          K.intro("A coffee house, Saturday morning.", "Martha reads the newspaper aloud. Beza believes nothing.", [["ማርታ", "wants facts"], ["ቤዛ", "expects the worst"], ["ሽፍን", "sees both sides"]], "Three friends: everybody says {አንቺ}. About the neighbour, Shifin speaks with respect."),
          A("Find out what the newspaper says, and what it doesn't say.", scene("The new bridge", 0, 8, "One headline, three opinions.", "What is the neighbour worried about?", mc("What does the newspaper say about the houses?", ["They will be demolished", "They will be repaired", "Nothing"], 2, "{ጋዜጣው ስለ ቤቶች ምንም አይልም።}"))),
          A("Find out what the three will do.", scene("Are you sure?", 9, 14, "Beza has no source.", "What does Martha suggest?", mc("What does Martha suggest?", ["To write a complaint", "To go to the meeting on Monday", "To buy another newspaper"], 1, "{ሰኞ ስብሰባ አለ ተብሏል፤ ብንሄድ ይሻላል።}"))),
          over("The grammar in this conversation", [
            [1, "Three ways to pass on news without promising that it is true.", ["አዲስ ድልድይ ይሠራል **ተብሏል**።", "It is said that a new bridge will be built."], ["ብዙ ቤቶች ይፈርሳሉ **አሉ**።", "They say many houses will be demolished."]],
            [2, "A whole event becomes one word.", ["ስለ ቤታቸው **መፍረስ** በጣም ተጨንቀዋል።", "He is very worried about his house being demolished."], ["**መሄዳችን** ግን አይጎዳም።", "But our going does no harm."]],
            [3, "Each of them is sure to a different degree.", ["አሉባልታ **ይሆናል**።", "Perhaps it's a rumour."], ["**ሳይፈርሱ አይቀሩም**።", "They will probably be demolished."]]
          ], ["better"])
        ] },
        { id: "phones", on: [1, 2, 3], title: "The children and the telephone", what: "Understand a family that doesn't agree, and the news that ends the argument.", steps: [
          K.intro("The same evening, at Emama's house.", "Dawit is visiting with his children, and the children have disappeared behind a telephone.", [["እማማ ወርቅነሽ", "remembers the tales"], ["ዳዊት", "a worried father"], ["ራሔል", "disagrees with him"], ["ሽፍን", "asked for her opinion"]], "Listen for how they disagree: first a yes, then a but."),
          A("Find out what each person thinks about telephones.", scene("Good or bad?", 15, 23, "Where are the children?", "What does Dawit say about sleep?", mc("What does Rahel think?", ["Telephones should be forbidden", "Forbidding them is not the answer", "Children should have no telephone at night"], 1, "{መከልከሉ መፍትሔ አይመስለኝም።}"))),
          A("Find out Dawit's news.", scene("Other news", 24, 30, "Dawit has something to tell.", "Do the children know?", mc("Do the children know about the move?", ["No, certainly not", "Most probably", "Dawit told them last week"], 1, "{ሰምተው ሳይሆን አይቀርም።} They asked about their new school."))),
          A("Check that you understood both conversations.", items("Did you follow it?", "Read or listen, then answer.", [
            tfl("ዳዊት አዲስ አበባ ውስጥ ሥራ አግኝቷል።", "Dawit has found work in Addis Ababa.", true, "{እዚህ የሥራ ዕድል አገኘሁ።}"),
            tf("እማማ በልጅነታቸው ስልክ ነበራቸው።", "Emama had a telephone in her childhood.", false, "{ተረት ነበር የምንሰማው።} They listened to tales."),
            mc("What does Shifin advise?", ["To put the phone away in the evenings", "To buy a new phone", "To forbid the phone"], 0, "{ማታ ማታ ስልኩን ብታስቀምጡት ይሻላል።}"),
            mc("Is Martha getting married?", ["Yes, for sure", "It is only a rumour", "She is married already"], 1, "{አሉባልታ መሆን አለበት!}")
          ]), true),
          over("The grammar in this conversation", [
            [1, "Emama and Shifin pass on what people say.", ["ስልክ ሱስ ሆኗል **ይባላል**።", "People say the telephone has become an addiction."], ["ማርታም ልታገባ ነው **አሉ**።", "And they say Martha is about to get married."]],
            [2, "Emama is glad about an event, and Dawit hasn't told about one.", ["**በመመለስህ** በጣም ደስ ብሎኛል።", "I am so glad that you are coming back."], ["**መምጣቴን** ገና አልነገርኳቸውም።", "I haven't told them yet that I'm coming."]],
            [3, "Rahel is almost sure, twice.", ["ሰምተው **ሳይሆን አይቀርም**።", "They have most probably heard."], ["አሉባልታ **መሆን አለበት**።", "It must be a rumour."]]
          ], ["usedto", "about", "saying"])
        ] },
        { id: "phrases", on: [1, 2, 3], title: "Lines to keep", what: "Six lines from the story to use yourself.", steps: [K.expr()] }
      ]
    },
    grammar: [
      { title: "It is said, they say", es: "… ተብሏል", what: "In the first course you learned to report a person's words: {ብሎ}, and {እንደሚመጣ}. Now nobody in particular is speaking: it was in the news, or people say it. One word at the end is enough.",
        rule: { short: "Pass on news without saying that you know it is true.",
          when: "For the news, for what “everybody” says, and for gossip.",
          how: ["**In the news:** a whole sentence and {ተብሏል}. {ዋጋው ይጨምራል ተብሏል።} It is reported that the price will go up.", "**What people generally say:** {ይባላል}.", "**What I heard, among friends:** {አሉ} at the end. {ልታገባ ነው አሉ።} They say she's getting married.", "**Your source:** {እንደሰማሁት}, as I heard; {ጋዜጣው እንደጻፈው}, as the newspaper wrote."],
          ex: [["አዲስ ድልድይ ይሠራል **ተብሏል**።", "It is said that a new bridge will be built."], ["ሐይቁ ድሮ ትልቅ ነበር **ይባላል**።", "People say the lake used to be big."], ["ማርታ ልትመጣ ነው **አሉ**።", "They say Martha is about to come."]] },
        explain: { what: "Know the three little endings, and when each one fits.", steps: [
          A("Notice who is speaking, and who isn't.", tap("Find it in the story", "Tap the line that fits.", [1, 4, 12, 18, 29], [
            ["It was in the newspaper that something will be built.", 1, "{ይሠራል ተብሏል}: it is reported."],
            ["Shifin repeats what her neighbour told her.", 4, "{ይፈርሳሉ አሉ}: they say."],
            ["Emama says what people generally think.", 18, "{ሆኗል ይባላል}: people say."],
            ["Gossip about Martha.", 29, "{ልታገባ ነው አሉ}: they say she is about to."]])),
          A("See the difference between knowing and having heard.", still("I know it, or I heard it", "The sentence stays the same. Only the end changes.", [["The road is closed. (I saw it.)", "መንገዱ ተዘግቷል።"], ["The road is reported closed.", "መንገዱ ተዘግቷል **ተብሏል**።"], ["They say the road is closed.", "መንገዱ ተዘግቷል **አሉ**።"], ["As I heard, the road is closed.", "**እንደሰማሁት** መንገዱ ተዘግቷል።"]], { warn: "{አሉ} also means “there are”, and “he said” with respect. At the end of a complete sentence it means “they say”." })),
          A("Hear whether the speaker knows it or only heard it.", items("Listen: does the speaker know?", "Listen, then choose.", [
            ml("ዳዊት ሥራ አግኝቷል አሉ።", "How does the speaker know?", ["They only heard it", "They were there"], 0, "{አሉ}: they say."),
            ml("አለቃዬን ዛሬ ጠዋት አየኋቸው፤ ታመዋል።", "How does the speaker know?", ["They only heard it", "They saw it themselves"], 1, "{አየኋቸው}: I saw him. Nothing is passed on here."),
            ml("በሚቀጥለው ዓመት ትምህርት ቤቱ ይዘጋል ተብሏል።", "How does the speaker know?", ["It was reported", "They decided it"], 0, "{ተብሏል}: it is reported.")
          ]))
        ] },
        practice: { what: "Be honest about what you know and what you only heard.", steps: [
          A("Choose the ending that fits the situation.", items("Which ending?", "Choose what you would say.", [
            mc("It was on the radio this morning.", ["{ዋጋው ይጨምራል ተብሏል።}", "{ዋጋው ይጨምራል።}"], 0, "{ተብሏል} names no person, only that it was reported."),
            mc("Your neighbour whispered it to you.", ["{ሊለቅ ነው ይባላል።}", "{ሊለቅ ነው አሉ።}"], 1, "{አሉ} is for what you heard among people. {ይባላል} is for what is generally said."),
            mc("You were in the room when he signed.", ["{ውሉን ፈርሟል አሉ።}", "{ውሉን ፈርሟል።}"], 1, "You saw it, so nothing is added.")
          ])),
          A("Turn a fact into something you only heard.", items("Pass it on", "Add the ending, and type the whole sentence.", [
            ty("It is reported that the bridge has been opened.", "ድልድዩ ተከፍቷል።", "ድልድዩ ተከፍቷል ተብሏል።", [], ["The sentence stays the same.", "One word more: {ተብ…}"], "{… ተብሏል}: it is reported."),
            ty("They say she has left her job.", "ሥራ ለቃለች።", "ሥራ ለቃለች አሉ።", [], ["You heard it among friends.", "One short word: {አ…}"], "{… አሉ}: they say."),
            ty("People say this house is very old.", "ይህ ቤት በጣም ጥንታዊ ነው።", "ይህ ቤት በጣም ጥንታዊ ነው ይባላል።", [], ["It is what people generally say.", "{ይባ…}"], "{… ይባላል}: people say.")
          ]), true)
        ] },
        use: { what: "Pass on news of your own.", steps: [
          A("Tell a friend some news, and make clear how you know.", aloud("Have you heard?", "Say it aloud, then compare.", [
            ask("It was in the news: the price of coffee will go down.", "የቡና ዋጋ ይቀንሳል ተብሏል።", "It is reported that the price of coffee will go down."),
            ask("You heard among friends that Dawit is about to come back.", "ዳዊት ሊመለስ ነው አሉ።", "They say Dawit is about to come back."),
            sp("ቤዛ", "ከማን ሰማሽ?", "Who did you hear it from?", "ከጎረቤቴ ነው የሰማሁት፤ እርግጠኛ ግን አይደለሁም።", "I heard it from my neighbour, but I'm not sure.")
          ]), true)
        ] } },

      { title: "His coming, your being late", es: "መምጣቱ · በመዘግየቴ", what: "You know {መምጣት}, to come. Give it an owner, as you do with {ቤቴ} and {ቤቱ}, and a whole event fits into one word: {መምጣቱ}, his coming, the fact that he comes.",
        rule: { short: "Turn what somebody does into a thing you can talk about.",
          when: "To be glad, sorry or worried about something, and to hear or tell about it.",
          how: ["**The “to” form with an owner:** {መምጣቴ} my coming, {መምጣትሽ} yours, {መምጣቱ} his, {መምጣቷ} hers, {መምጣታችን} ours, {መምጣታቸው} theirs, or his with respect.", "**After hear, tell, know:** add {-ን}. {መምጣቱን ሰማሁ።} I heard that he is coming.", "**After glad and sorry:** {በ-} in front. {በመምጣትሽ ደስ ብሎኛል።} {በመዘግየቴ ይቅርታ።}", "**“Not”:** {አለ-} in front. {አለመምጣቱ}: his not coming.", "**A thing as the owner:** {የዋጋው መጨመር}: the price's going up."],
          ex: [["**በመዘግየቴ** ይቅርታ።", "Sorry for being late."], ["**መምጣታቸውን** አልሰማሁም።", "I hadn't heard that they were coming."], ["የዋጋው **መጨመር** ሁሉንም ያስጨንቃል።", "The rise in prices worries everybody."]] },
        explain: { what: "Know how a verb gets an owner, and what goes in front and behind.", steps: [
          A("Notice events that have become one word.", tap("Find it in the story", "Tap the line that fits.", [6, 8, 14, 26, 28], [
            ["Somebody is worried about an event.", 6, "{ስለ ቤታቸው መፍረስ}: about his house being demolished."],
            ["Something was not written, and that is suspicious.", 8, "{አለመጻፉ}: its not being written."],
            ["“Our going” does no harm.", 14, "{መሄዳችን}: our going."],
            ["Emama is glad about an event.", 28, "{በመመለስህ}: at your coming back."]])),
          A("See the owner, the {-ን} and the {በ-} being added.", anim("From a verb to a thing", [
            ["v:መምጣት", "**To come.**", "መምጣት"], ["v:መምጣት e:ሽ*", "Give it an owner: **your coming**.", "መምጣትሽ"], ["v:መምጣት e:ሽ n:ን* m:ሰማሁ*", "**I heard that you are coming.**", "መምጣትሽን ሰማሁ"], ["b:በ* v:መምጣት e:ሽ m:ደስ_ብሎኛል*", "**I am glad that you came.**", "በመምጣትሽ ደስ ብሎኛል"],
            ["a:አለ* v:መምጣት e:ሽ", "With {አለ-} in front it is “not”: **your not coming**.", "አለመምጣትሽ"]])),
          A("See the owner endings on one verb.", table("Whose coming?", "They are the endings of {ቤቴ}, {ቤትሽ}, {ቤቱ}.", ["", "coming", "not coming"], [
            ["my", "{መምጣቴ}", "{አለመምጣቴ}"], ["your (f.)", "{መምጣትሽ}", "{አለመምጣትሽ}"], ["your (m.)", "{መምጣትህ}", "{አለመምጣትህ}"], ["your, with respect", "{መምጣትዎ}", "{አለመምጣትዎ}"], ["his, its", "{መምጣቱ}", "{አለመምጣቱ}"], ["her", "{መምጣቷ}", "{አለመምጣቷ}"], ["our", "{መምጣታችን}", "{አለመምጣታችን}"], ["their; his or her, with respect", "{መምጣታቸው}", "{አለመምጣታቸው}"]
          ])),
          A("Hear whose doing it is, and whether it happened.", items("Listen: whose, and yes or no?", "Listen, then choose.", [
            ml("አለመደወልሽ አስጨነቀኝ።", "What worried the speaker?", ["That she phoned", "That she didn't phone"], 1, "{አለመደወልሽ}: your not phoning."),
            ml("ጡረታ መውጣታቸውን ከልጃቸው ሰማሁ።", "What did the speaker hear?", ["That an older person has retired", "That the son has a new job"], 0, "{ጡረታ መውጣታቸውን}: his or her retiring, with respect."),
            ml("በመምጣትህ በጣም ደስ ብሎኛል።", "To whom is the speaker talking?", ["A woman who has come", "A man who has come", "A man who hasn't come"], 1, "{በመምጣትህ}: at your coming, to a man.")
          ]))
        ] },
        practice: { what: "Give the event the right owner, and the right piece in front.", steps: [
          A("Choose the right owner.", items("Whose is it?", "Choose the word that fits.", [
            mc("I heard that she got married.", ["{ማግባቷን}", "{ማግባቱን}", "{ማግባቴን}"], 0, "Her: {ማግባቷን}.", { line: "___ ሰማሁ።" }),
            mc("Sorry that we are late.", ["{በመዘግየቴ}", "{በመዘግየታችን}", "{በመዘግየታቸው}"], 1, "Our being late: {በመዘግየታችን}.", { line: "___ ይቅርታ።" }),
            mc("I didn't know that he wasn't coming.", ["{መምጣቱን}", "{አለመምጣቱን}", "{አለመምጣቷን}"], 1, "Not, and his: {አለመምጣቱን}.", { line: "___ አላወቅኩም ነበር።" })
          ])),
          A("Make the one-word event yourself.", items("Say it in one word", "Fill in one word.", [
            ty("I'm glad that you came. (to a woman)", "___ ደስ ብሎኛል።", "በመምጣትሽ", ["በመምጣትሽ ደስ ብሎኛል።"], ["{በ-}, then “your coming”.", "{በመምጣ…}"], "{በመምጣትሽ ደስ ብሎኛል}."),
            ty("I heard that he has decided. (ወሰነ)", "___ ሰማሁ።", "መወሰኑን", ["መወሰኑን ሰማሁ።"], ["“To decide” is {መወሰን}.", "His, and then {-ን}."], "{መወሰን} + {-ኡ} + {-ን}: {መወሰኑን}."),
            ty("Sorry that I didn't phone.", "___ ይቅርታ።", "ባለመደወሌ", ["ባለመደወሌ ይቅርታ።", "በአለመደወሌ"], ["“Not phoning” is {አለመደወል}.", "{በ} + {አለ-} becomes {ባለ-}."], "{ባለመደወሌ}: for my not phoning.")
          ]), true),
          A("Make one sentence out of two.", change("Make one sentence", "Say in one sentence that you heard it.", "ጎረቤታችን ታመሙ። ሰማሁ።", "The neighbour gets respect. Use {-ን}.", "ጎረቤታችን መታመማቸውን ሰማሁ።", ["የጎረቤታችንን መታመም ሰማሁ።"], "{መታመማቸውን}: his or her being ill, with respect."))
        ] },
        use: { what: "Be glad or sorry about what people do.", steps: [
          A("Say aloud how you feel about what somebody did.", aloud("Glad and sorry", "Say it aloud, then compare.", [
            ask("You arrive late. Say sorry.", "በመዘግየቴ ይቅርታ።", "Sorry for being late."),
            ask("Tell Emama that you are glad to have met her. (መገናኘት)", "በመገናኘታችን ደስ ብሎኛል።", "I am glad that we have met."),
            ask("Tell Dawit that you are glad he is coming back.", "በመመለስህ ደስ ብሎኛል።", "I am glad that you are coming back."),
            sp("ሄለን", "ትላንት ለምን አልመጣሽም?", "Why didn't you come yesterday?", "ባለመምጣቴ ይቅርታ፤ ታምሜ ነበር።", "Sorry that I didn't come; I was ill.")
          ]), true)
        ] } },

      { title: "How sure are you?", es: "ሳይዘንብ አይቀርም", what: "“It will rain”, “it will probably rain”, “perhaps it will rain”. You know {ሊዘንብ ይችላል}, it may rain. Here are the steps between maybe and certainly.",
        rule: { short: "Say how sure you are: perhaps, probably, it must be, I don't think so.",
          when: "For guesses about what will happen, and about what has already happened.",
          how: ["**Perhaps:** {ይሆናል} at the end. {ረስቶ ይሆናል።} Perhaps he has forgotten. {ይመጣ ይሆናል።} Perhaps he will come.", "**Probably:** {ሳይ-} on the verb and {አይቀርም}. {ሳይዘንብ አይቀርም።} It will probably rain. Both parts change: {ሳትመጣ አትቀርም}, she probably will.", "**Probably has:** {ረስቶ ሳይሆን አይቀርም።} He has probably forgotten.", "**It must be:** {መሆን አለበት}. {ረስቶ መሆን አለበት።} He must have forgotten.", "**I don't think so:** {የሚመጣ አይመስለኝም።} I don't think he will come."],
          ex: [["ነገ **ሳይዘንብ አይቀርም**።", "It will probably rain tomorrow."], ["ስልኩን ረስቶ **ይሆናል**።", "Perhaps he has forgotten his phone."], ["አሉባልታ **መሆን አለበት**።", "It must be a rumour."]] },
        explain: { what: "Know four steps from “perhaps” to “it must be”.", steps: [
          A("Notice how sure each person is.", tap("Find it in the story", "Tap the line that fits.", [7, 8, 13, 27, 30], [
            ["Perhaps it is only a rumour.", 7, "{ይሆናል}: perhaps, it may be."],
            ["The houses will probably be demolished.", 8, "{ሳይፈርሱ አይቀሩም}: they probably will."],
            ["The children have most probably heard.", 27, "{ሰምተው ሳይሆን አይቀርም}."],
            ["Somebody doesn't think that people will listen.", 13, "{የሚሰሙን አይመስለኝም}: I don't think they will hear us."]])),
          A("See the steps from less sure to more sure.", still("Has he forgotten?", "The same guess, more and more sure.", [["Perhaps he has forgotten.", "ረስቶ **ይሆናል**።"], ["He may have forgotten.", "ረስቶ **ሊሆን ይችላል**።"], ["He has probably forgotten.", "ረስቶ **ሳይሆን አይቀርም**።"], ["He must have forgotten.", "ረስቶ **መሆን አለበት**።"], ["He has forgotten. (I know it.)", "**ረስቷል**።"]])),
          A("See how “probably” changes with the person.", table("Probably will", "Word for word: it won't remain without his coming. Two verbs, one person.", ["", "probably will come", ""], [
            ["I", "{ሳልመጣ አልቀርም።}", "I'll probably come."], ["he, it", "{ሳይመጣ አይቀርም።}", "He'll probably come."], ["she", "{ሳትመጣ አትቀርም።}", "She'll probably come."], ["we", "{ሳንመጣ አንቀርም።}", "We'll probably come."], ["they", "{ሳይመጡ አይቀሩም።}", "They'll probably come."]
          ], { warn: "It looks like two times “not”, but it means yes: he probably will." })),
          A("Hear how sure the speaker is.", items("Listen: how sure?", "Listen, then choose.", [
            ml("ሰብለ ዛሬ ሳትዘገይ አትቀርም።", "What does the speaker think?", ["Seble will probably be late", "Seble won't be late", "Seble was late"], 0, "{ሳትዘገይ አትቀርም}: she will probably be late."),
            ml("ታመው መሆን አለበት፤ ሁልጊዜ ይመጡ ነበር።", "How sure is the speaker?", ["Not sure at all", "Almost certain", "The speaker knows it"], 1, "{ታመው መሆን አለበት}: he or she must be ill, with respect."),
            ml("ሱቁ ዛሬ የሚከፈት አይመስለኝም።", "What does the speaker think about the shop?", ["It will open", "It won't open", "It is open"], 1, "{የሚከፈት አይመስለኝም}: I don't think it will open.")
          ]))
        ] },
        practice: { what: "Guess, and say how sure you are.", steps: [
          A("Match how sure you are to the evidence.", items("What do you know?", "Look at the evidence, then choose.", [
            mc("The sky is black, and there is thunder.", ["{የሚዘንብ አይመስለኝም።}", "{ሳይዘንብ አይቀርም።}"], 1, "Strong evidence: probably."),
            mc("Dawit isn't here. You have no idea why.", ["{ረስቶ ይሆናል።}", "{ረስቷል።}"], 0, "No evidence: perhaps."),
            mc("The light is off, the door is locked, nobody answers.", ["{ቤት ውስጥ መሆን አለባቸው።}", "{ወጥተው መሆን አለበት።}"], 1, "{ወጥተው መሆን አለበት}: they must have gone out.")
          ])),
          A("Make “probably” for different people.", items("Type “probably”", "Fill in both words.", [
            ty("She will probably come. (መጣ)", "ማርታ ነገ ___።", "ሳትመጣ አትቀርም", ["ማርታ ነገ ሳትመጣ አትቀርም።"], ["She: both words have {ት}.", "{ሳትመጣ አት…}"], "{ሳትመጣ አትቀርም}."),
            ty("The price will probably go up. (ጨመረ)", "ዋጋው ___።", "ሳይጨምር አይቀርም", ["ዋጋው ሳይጨምር አይቀርም።"], ["It: both words have {ይ}.", "{ሳይጨም… አይ…}"], "{ሳይጨምር አይቀርም}."),
            ty("I will probably be late. (ዘገየ)", "ዛሬ ___።", "ሳልዘገይ አልቀርም", ["ዛሬ ሳልዘገይ አልቀርም።"], ["I: both words have {ል}.", "{ሳልዘገ… አል…}"], "{ሳልዘገይ አልቀርም}.")
          ]), true),
          A("Say the opposite of what somebody thinks.", change("I don't think so", "Beza is sure. You don't think so.", "ሰዎቹ ይመጣሉ።", "Begin the verb with {የሚ-}, and end with {አይመስለኝም}.", "ሰዎቹ የሚመጡ አይመስለኝም።", [], "{የሚመጡ አይመስለኝም}: I don't think they will come.")),
          A("Choose the right degree from the clues in a story.", gap("Where is Dawit?", "Two words in the box are extra.", "ዳዊት ገና አልመጣም። ራሔል «አውቶቡሱ ___ ይሆናል» አለች። እማማ ግን «ሁልጊዜ ይደውላል፤ ስልኩ ባትሪ ጨርሶ ___ አለበት» አሉ። ሽፍን በመስኮት አየች። «አሁን በር ላይ ያለው ሰው ዳዊት ሳይሆን ___» አለች። በሩ ተከፈተ። ዳዊት ___!", [
            ["ዘግይቶ", "1", "{ዘግይቶ ይሆናል}: perhaps it is late.", "Rahel guesses."], ["መሆን", "2", "{መሆን አለበት}: it must be.", "Emama has a reason, so she is almost certain."], ["አይቀርም", "3", "{ሳይሆን አይቀርም}: it is most probably Dawit.", "Shifin can see somebody."], ["ነበር", "4", "{ነበር}: it was Dawit.", "Now everybody knows."]],
            ["አይመስለኝም", "ይችላል"], "Neither fits the words around the gaps.", "Dawit hasn't come yet. Rahel said, “Perhaps the bus is late.” But Emama said, “He always phones; his phone must have run out of battery.” Shifin looked out of the window. “The person at the door now is most probably Dawit,” she said. The door opened. It was Dawit!"))
        ] },
        use: { what: "Guess about people and plans, aloud.", steps: [
          A("Answer a question you can't be sure about.", aloud("What do you think?", "Answer aloud, and show how sure you are.", [
            sp("ማርታ", "ነገ ይዘንባል?", "Will it rain tomorrow?", "ሳይዘንብ አይቀርም።", "It will probably rain."),
            sp("አቶ በቀለ", "የዳቦ ዋጋ ይቀንሳል?", "Will the price of bread go down?", "የሚቀንስ አይመስለኝም።", "I don't think it will go down."),
            sp("ራሔል", "ቤዛ ለምን አልመጣችም?", "Why hasn't Beza come?", "ታማ ይሆናል። ልደውልላት?", "Perhaps she is ill. Shall I phone her?")
          ]), true)
        ] } },

      { title: "All three together", es: "አንድ ላይ", mixed: true, what: "Nothing new. In a real conversation nobody tells you which point you need, so here you choose. If one gives you trouble, go back to that point.",
        practice: { what: "Choose the right point yourself.", steps: [
          A("Notice a wrong form. Each answer tells you which point it belongs to.", items("Which sentence has a mistake?", "Two are fine. Tap the one that is wrong.", [
            mc("Passing on news.", ["{ድልድዩ ይከፈታል ተብሏል።}", "{ድልድዩ መከፈት ተብሏል።}", "{ድልድዩ ይከፈታል አሉ።}"], 1, "Grammar 1. Before {ተብሏል} comes a complete sentence: {ይከፈታል ተብሏል}."),
            mc("Being sorry and glad.", ["{በመዘግየቴ ይቅርታ።}", "{በመምጣትሽ ደስ ብሎኛል።}", "{መምጣትሽ ሰማሁ።}"], 2, "Grammar 2. What you hear takes {-ን}: {መምጣትሽን ሰማሁ}."),
            mc("Probably.", ["{ማርታ ሳትመጣ አይቀርም።}", "{ዳዊት ሳይመጣ አይቀርም።}", "{ሳልመጣ አልቀርም።}"], 0, "Grammar 3. Both words go with “she”: {ሳትመጣ አትቀርም}.")
          ])),
          A("Choose the right point for each gap in a conversation.", gap("On the stairs", "Two words in the box are extra.", "ቤዛ፦ ሰምተሻል? አለቃችን ሊለቁ ነው ___።\nሽፍን፦ እውነት? ___ አልሰማሁም ነበር።\nቤዛ፦ ዛሬ አልመጡም። አዲስ ሥራ አግኝተው ___ አይቀርም።\nሽፍን፦ ታመው ይሆናል። መልቀቃቸው እውነት ___።", [
            ["አሉ", "1", "{ሊለቁ ነው አሉ}: they say he is about to leave.", "Beza passes on gossip."], ["መልቀቃቸውን", "2", "{መልቀቃቸውን አልሰማሁም ነበር}: I hadn't heard that he is leaving.", "The event as one word, with {-ን}."], ["ሳይሆን", "3", "{አግኝተው ሳይሆን አይቀርም}: he has probably found.", "Before {አይቀርም}."], ["አይመስለኝም", "4", "{እውነት አይመስለኝም}: I don't think it is true.", "Shifin doubts it."]],
            ["መልቀቁን", "ተብሎ"], "{መልቀቁን} is without respect, and it is about the boss.", "Beza: Have you heard? They say our boss is about to leave. Shifin: Really? I hadn't heard that he is leaving. Beza: He didn't come today. He has probably found a new job. Shifin: Perhaps he is ill. I don't think it's true that he is leaving."), true),
          A("Understand sentences that use two points at once.", items("Listen, and understand all of it", "Longer sentences. Listen twice before you choose.", [
            ml("የዳቦ ዋጋ መጨመሩን ሰምታችኋል? ወተትም ሳይጨምር አይቀርም ተብሏል።", "What about milk?", ["It has gone up already", "It is said that it will probably go up", "It has gone down"], 1, "{ሳይጨምር አይቀርም ተብሏል}: it is said that it probably will."),
            ml("ዳዊት ባለመደወሉ እናቱ ተጨንቀዋል፤ ረስቶ መሆን አለበት።", "Why is the mother worried?", ["Dawit has forgotten her", "Dawit hasn't phoned", "Dawit is ill"], 1, "{ባለመደወሉ}: because of his not phoning."),
            ml("መምጣታችንን ለእማማ ብትነግሪያቸው ይሻላል፤ የሰሙ አይመስለኝም።", "What should she do?", ["Tell Emama that we are coming", "Go to Emama alone", "Wait for Emama"], 0, "{መምጣታችንን}: that we are coming. {የሰሙ አይመስለኝም}: I don't think she has heard.")
          ]))
        ] } }
    ],
    talk: {
      what: "Goal: use the words and the three grammar points together, in real conversations. No new grammar here.",
      units: [
        { id: "interview", on: [1, 3], title: "What do you think, Ato Bekele?", what: "Ask Ato Bekele for his opinion about the bridge, and note what he says.", steps: [
          A("Find out what a neighbour knows, what he thinks, and how sure he is.", interview("An opinion about the bridge", { setting: "Ato Bekele's gate. There is a newspaper under his arm.", patient: "አቶ በቀለ", chartTitle: "Ato Bekele's opinion", intro: "Ask each question aloud, with respect. Every time you play this, he gives different answers.",
            goals: [
              ["whether he has heard about the bridge.", ["ስለ ድልድዩ ሰምተዋል?"], "Has heard it", ["from the radio", "from a neighbour", "not yet"], [["አዎ፣ ራዲዮ ላይ ሰማሁ።", "Yes, I heard it on the radio.", 0], ["ጎረቤቴ ነገረኝ።", "My neighbour told me.", 1], ["አይ፣ ገና አልሰማሁም።", "No, I haven't heard yet.", 2]]],
              ["what he thinks of it.", ["ምን ያስባሉ?", "አስተያየትዎ ምን እንደሆነ ልጠይቅዎት?"], "Opinion", ["for it", "against it", "both sides"], [["ጥሩ ዕቅድ ነው። እደግፋለሁ።", "It is a good plan. I support it.", 0], ["እኔ አልስማማም። ብዙ ሰው ይጎዳል።", "I don't agree. Many people are harmed.", 1], ["ጥቅምም ጉዳትም አለው።", "It has both advantages and disadvantages.", 2]]],
              ["whether houses will be demolished.", ["ቤቶች ይፈርሳሉ?"], "Houses", ["probably", "he doesn't think so", "it is only a rumour"], [["ሳይፈርሱ አይቀሩም።", "They will probably be demolished.", 0], ["የሚፈርሱ አይመስለኝም።", "I don't think they will be demolished.", 1], ["አሉባልታ ነው፤ አትስሚ።", "It's a rumour; don't listen to it.", 2]], "Three answers, three degrees of being sure."],
              ["what worries him most.", ["በጣም የሚያስጨንቅዎት ምንድን ነው?"], "Worry", ["the noise", "the price of houses", "nothing"], [["የግንባታው ድምፅ። በቀን መተኛት እወዳለሁ።", "The noise of the building work. I like to sleep in the daytime.", 0], ["የቤት ዋጋ መጨመሩ።", "That the price of houses is going up.", 1], ["ምንም። ሁሉም ያልፋል።", "Nothing. Everything passes.", 2]]],
              ["whether he will come to the meeting.", ["ወደ ስብሰባው ይመጣሉ?", "ወደ ስብሰባው ሊመጡ ይችላሉ?"], "The meeting", ["probably", "perhaps", "no"], [["ሳልመጣ አልቀርም።", "I'll probably come.", 0], ["ጤናዬ ከፈቀደ እመጣ ይሆናል።", "If my health allows it, perhaps I'll come.", 1], ["አልመጣም፤ አንቺ ንገሪኝ።", "I won't come; you tell me about it.", 2]]]
            ] }), true)
        ] },
        { id: "answers", on: [3], title: "They ask you", what: "Give your own opinion, and disagree kindly.", steps: [
          A("Answer with an opinion and a reason.", aloud("What is your opinion?", "Answer aloud with something true.", [
            sp("ዳዊት", "ልጆች ስልክ ቢኖራቸው ጥሩ ነው?", "Is it good for children to have a phone?", "በአንድ በኩል ይማሩበታል፤ በሌላ በኩል ሱስ ሊሆን ይችላል።", "On the one hand they learn with it; on the other hand it may become an addiction."),
            sp("እማማ ወርቅነሽ", "የድሮ ኑሮ ይሻል ነበር፤ አይደለም?", "Life was better in the old days, wasn't it?", "ልክ ነዎት፤ ግን ዛሬም ብዙ ጥሩ ነገር አለ።", "You're right, but there are many good things today, too."),
            sp("ማርታ", "ይህን ዜና ታምኛለሽ?", "Do you believe this news?", "እርግጠኛ አይደለሁም። ምንጩን ማረጋገጥ አለብን።", "I'm not sure. We have to check the source."),
            sp("አቶ በቀለ", "ወጣቶች ለምን ይሰደዳሉ?", "Why do young people leave the country?", "የሥራ ዕድል ስለሌለ ይመስለኛል።", "I think it is because there are no chances of work.")
          ]))
        ] },
        { id: "interpret", on: [1, 2, 3], title: "Interpreting", what: "Stand between a visiting journalist and a resident, and put each line into the other language.", steps: [
          A("Carry across not only the news but how sure each person is.", interpret("A journalist in the neighbourhood", "A journalist from abroad is asking about the bridge. Speak as if you were the person: say “I”, not “he says”.", [
            ["A visitor", "ቤቶች ይፈርሳሉ ተብሏል። እውነት ነው?", "It is reported that houses will be demolished. Is it true?", "am"],
            ["አቶ በቀለ", "እርግጠኛ አይደለሁም፤ ግን ሳይፈርሱ አይቀሩም።", "I'm not sure, but they will probably be demolished.", "en"],
            ["A visitor", "ስለ ቤትዎ መፍረስ መቼ ሰሙ?", "When did you hear that your house would be demolished?", "am"],
            ["አቶ በቀለ", "ከጎረቤት ነው የሰማሁት። ባለሥልጣኖቹ አለመንገራቸው ያሳዝናል።", "I heard it from a neighbour. It is sad that the officials haven't told us.", "en"],
            ["A visitor", "ስለነገሩኝ አመሰግናለሁ። በማስቸገሬ ይቅርታ።", "Thank you for telling me. I'm sorry to have troubled you.", "am"]
          ]))
        ] },
        { id: "roleplay", on: [1, 2, 3], title: "Role-play", what: "Lead two conversations. Decide what to say, say it aloud, then hear a model.", steps: [
          A("Disagree with a friend and stay friends.", role("Is it true?", "Beza has read something frightening on social media. Calm her down, but take her seriously.", "ቤዛ", {
            start: ["ሽፍን! ከነገ ጀምሮ ውኃ አይኖርም አሉ!", "Shifin! They say there will be no water from tomorrow!", ["Ask who she heard it from.", "ከማን ሰማሽ?", "source"], ["Say that it is perhaps a rumour.", "አሉባልታ ይሆናል።", "rumour"]],
            rumour: ["አይደለም! ብዙ ሰው ጽፏል።", "It isn't! Many people have written it.", ["Ask who the source is.", "ምንጩ ማን እንደሆነ ታውቂያለሽ?", "source"]],
            source: ["ማኅበራዊ ሚዲያ ላይ ነው ያነበብኩት።", "I read it on social media.", ["Say she is right to worry, but social media are not always trustworthy.", "መጨነቅሽ ልክ ነው፤ ግን ማኅበራዊ ሚዲያ ሁልጊዜ ታማኝ አይደለም።", "what"]],
            what: ["ታዲያ ምን እናድርግ?", "So what shall we do?", ["Suggest that you phone the office and make sure.", "ቢሮው ደውለን ብናረጋግጥ ይሻላል።", "call"], ["Say that you don't think it's true, but it does no harm to keep some water.", "እውነት አይመስለኝም፤ ግን ትንሽ ውኃ ማስቀመጣችን አይጎዳም።", "keep"]],
            call: ["ጥሩ ሐሳብ ነው። … አይ፣ ለሁለት ሰዓት ብቻ ነው አሉኝ!", "Good idea. … No, they told me it's only for two hours!", ["Say you're glad that she made sure.", "በማረጋገጥሽ ደስ ብሎኛል።", "end"]],
            keep: ["ልክ ነሽ። ባልዲውን አመጣለሁ።", "You're right. I'll bring the bucket.", ["Say that it will probably be all right.", "ሁሉም ነገር ደህና ሳይሆን አይቀርም።", "end"]],
            end: ["አመሰግናለሁ። ሁልጊዜ ታረጋጊኛለሽ።", "Thank you. You always calm me down."]
          }), true),
          A("Speak up in a meeting, politely.", role("The meeting on Monday", "The residents' meeting about the bridge. An official asks who would like to speak. Use the respectful form.", "ጌታቸው", {
            start: ["ሌላ አስተያየት ያለው ሰው አለ?", "Does anyone have another opinion?", ["Ask if you may say something.", "አንድ ነገር ልናገር?", "go"]],
            go: ["ይናገሩ።", "Please speak.", ["Say that the plan has advantages, but the residents are worried.", "ዕቅዱ ጥቅም አለው፤ ግን ነዋሪዎቹ ተጨንቀዋል።", "why"]],
            why: ["ለምን ይጨነቃሉ?", "Why are they worried?", ["Say that people say houses will be demolished.", "ቤቶች ይፈርሳሉ ይባላል።", "answer"], ["Say that nobody has given them information.", "ማንም መረጃ አልሰጠንም።", "answer"]],
            answer: ["ገና አልተወሰነም። በሚቀጥለው ሳምንት እንነግራችኋለን።", "It hasn't been decided yet. We will tell you next week.", ["Thank him, and say it would be better if they told everybody in writing.", "አመሰግናለሁ። ለሁሉም በጽሑፍ ብትነግሩን ይሻላል።", "end"]],
            end: ["ትክክለኛ ሐሳብ ነው። እናደርገዋለን።", "That is a sound idea. We'll do it."]
          }))
        ] },
        { id: "write", on: [1, 2, 3], title: "Write it", what: "Write your opinion about something in the news.", steps: [
          A("Give both sides, and make clear what you know and what you only heard.", write("My opinion", "Write six to eight sentences about something that was in the news. Say what is reported, both sides, how sure you are, and what you think.",
            "በከተማችን አዲስ ሆስፒታል ይሠራል ተብሏል። ይህን በመስማቴ ደስ ብሎኛል። በአንድ በኩል ብዙ ሰዎች ሥራ ያገኛሉ፤ ታካሚዎችም ሩቅ መሄድ የለባቸውም። በሌላ በኩል ግንባታው ብዙ ገንዘብ ይወስዳል። አንዳንድ ሰዎች ዕቅዱ ይቆማል አሉ፤ እኔ ግን የሚቆም አይመስለኝም። በሚቀጥለው ዓመት ሳይጀመር አይቀርም። በእኔ አስተያየት ዋናው ነገር የነዋሪዎቹ ጤና ነው።", "It is reported that a new hospital will be built in our city. I was glad to hear this. On the one hand many people will find work, and patients won't have to go far. On the other hand the construction takes a lot of money. Some people say the plan will be stopped, but I don't think it will. It will probably begin next year. In my opinion the main thing is the residents' health.",
            ["One piece of news with {ተብሏል}, {ይባላል} or {አሉ}", "One event as a word with an owner, such as {መምጣቱ}", "“Probably” or “I don't think so”", "Both sides, and your own opinion"]))
        ] }
      ]
    }
  });
})(window.Kit);
