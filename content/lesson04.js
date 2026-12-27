/* Lesson 4 · Church, holidays, community.
   New grammar: the place where, the day when (-በት); no matter what; until, as soon as.
   All sentences were written for this course. needsReview marks what a teacher should confirm. */
(function (K) {
  const { anim, w, mc, tf, tfl, ml, ty, sp, ask, items, order, gap, tap, still, table, aloud, frame, write, scene, role, interview, interpret, fill, change, gloss, over, note } = K;
  const A = K.aim;
  const MESKEL = "በልጅነቴ በጣም የምወደው በዓል መስቀል ነበር። የደመራው ዋዜማ ሁላችንም እንጨት እንሰበስብ ነበር። ደመራው የሚበራበት ቦታ ከቤታችን አጠገብ ነበር። ካህናቱ እስኪመጡ ድረስ ልጆች እንዘፍን ነበር። እሳቱ እንደተነሣ ወዲያው ሁሉም እልል ይሉ ነበር። ምንም ያህል ቢበርድ ማንም ቤቱ አይቀርም ነበር።";
  const MESKEL_EN = "In my childhood the holiday I loved most was Meskel. On the eve of the bonfire we all used to collect wood. The place where the bonfire was lit was beside our house. Until the priests came, we children used to sing. As soon as the fire rose, everybody used to cry out for joy. However cold it was, nobody used to stay at home.";
  const EMAMA = { who: "እማማ ወርቅነሽ" };

  K.lesson({
    number: 4, rev: 1, part: "everyday",
    titleEs: "በዓልና ማኅበር", titleEn: "Church, holidays, community",
    subtitle: "The eve of Genna at Emama's house, and a neighbourhood that stands together when somebody dies. Places and days that matter, and promises that hold whatever happens.",
    goal: "By the end you can take part in a holiday and in the life of a neighbourhood: talk about the places and days that matter, say what happens first and what must wait, and promise to help whatever happens.",
    goals: [
      ["I can talk about the place where, and the day when, something happened.", "ያገባሁበት ቤተክርስቲያን እዚህ ነው።"],
      ["I can say that something holds no matter what.", "ምንም ቢሆን እረዳሻለሁ።"],
      ["I can say until when, and as soon as.", "እስክመጣ ድረስ ጠብቂኝ።"],
      ["I can greet people on a holiday, and answer the greeting.", "እንኳን አደረሰሽ! እንኳን አብሮ አደረሰን!"],
      ["I can offer help to a family in mourning.", "ማታ ማታ እኔ ከእሳቸው ጋር እቀመጣለሁ።"]
    ],
    known: {
      who: ["The man who works here", 11, "{የ-} or {የሚ-} joins a description to a person or a thing.", "ከቤተክርስቲያን **የመጡ** ሰዎች ናቸው።", "They are people who have come from the church."],
      never: ["Have you ever …?", 10, "A verb like {ገብቼ}, with {አላውቅም}, I never have.", "ቅዳሴ **ገብቼ አላውቅም**።", "I have never been to the liturgy."],
      may: ["Could, and may", 0, "The verb with {ል-}, and {ቻለ}.", "መዋጮ **ልሰጥ እችላለሁ**?", "Could I give a contribution?", 2],
      passive: ["It was signed", 11, "{ተ-} makes the verb about the thing.", "ቤቱ **ተቆልፏል**።", "The house has been locked."],
      must: ["Have to, must not", 8, "The “to” form with {አለብኝ}; the “not” is {የለባቸውም}.", "ለብቻቸው መሆን **የለባቸውም**።", "He must not be alone."]
    },
    uses: {
      vocabulary: { points: [], note: "No new grammar here. The names of the holidays you know from the first course; these words are for what people do.", known: ["passive", "who"] },
      story: { points: [1, 2, 3], note: "You will hear all three new points. Each conversation ends with a short overview of where they were.", known: ["never", "may", "must", "passive"] },
      together: { points: [1, 2, 3], note: "“The place where” is how memories begin. “Until” and “as soon as” put a day in order. “No matter what” is how neighbours promise.", known: ["must", "never"] }
    },
    words: [
      { title: "church and holidays", what: "Start here. {ጾም}, {ጸሎት} and the names of the holidays you already know.", decks: [
        { title: "At church", words: [
          w("ቅዳሴ", "the liturgy, Mass", "noun"),
          w("ካህን", "a priest, a member of the clergy", "noun", { note: "Several: {ካህናት}. {ቄስ} is the everyday word." }),
          w("ዲያቆን", "a deacon", "noun"),
          w("ዝማሬ", "a hymn, holy singing", "noun"),
          w("ስብከት", "a sermon", "noun"),
          w("ሻማ", "a candle", "noun"),
          w("ነጠላ", "a thin white shawl", "noun", { note: "Worn to church, wrapped differently for joy and for mourning." }),
          w("አወለቀ", "to take off (shoes, clothes)", "verb"),
          w("ተሳለመ", "to greet a church or a cross by kissing it", "verb"),
          w("በረከት", "a blessing", "noun"),
          w("ስእለት", "a vow, a promise to God", "noun")
        ] },
        { title: "A holiday at home", words: [
          w("ዋዜማ", "the eve of a holiday", "noun"),
          w("አከበረ", "to celebrate; to honour", "verb"),
          w("እንኳን አደረሰሽ", "happy holiday! (to a woman)", "phrase", { note: "Word for word: good that it brought you here. To several {እንኳን አደረሳችሁ}, with respect {እንኳን አደረሰዎት}. The answer: {እንኳን አብሮ አደረሰን}." }),
          w("ድግስ", "a feast", "noun"),
          w("ጋበዘ", "to invite", "verb"),
          w("ተሰበሰበ", "to gather, to come together", "verb"),
          w("አረደ", "to slaughter", "verb"),
          w("ጾም ፈታ", "to break the fast", "verb"),
          w("ቄጤማ", "the long grass spread on the floor for a holiday", "noun"),
          w("ጠላ", "home-made beer", "noun"),
          w("ደመራ", "the Meskel bonfire", "noun"),
          w("አበራ", "to light, to switch on", "verb")
        ] }
      ] },
      { title: "neighbours", decks: [
        { title: "Standing together", words: [
          w("እድር", "a neighbourhood association that helps with funerals", "noun"),
          w("እቁብ", "a savings circle", "noun", { note: "Everybody pays in every week or month, and one person after another gets the whole sum." }),
          w("ማኅበር", "an association; a religious circle of friends", "noun"),
          w("አባል", "a member", "noun", { note: "Several: {አባላት}." }),
          w("አዋጣ", "to contribute money together", "verb"),
          w("መዋጮ", "a contribution", "noun"),
          w("ተባበረ", "to work together, to cooperate", "verb"),
          w("አበደረ", "to lend", "verb"),
          w("ተበደረ", "to borrow", "verb"),
          w("ቆለፈ", "to lock", "verb"),
          w("ድንኳን", "a tent", "noun")
        ] },
        { title: "Grief and time", words: [
          w("ኀዘን", "grief, mourning", "noun"),
          w("ለቅሶ", "a wake, a visit to people in mourning; weeping", "noun"),
          w("ቀብር", "a funeral, a burial", "noun"),
          w("አለፈ", "to pass, to go by", "verb"),
          w("በቃ", "to be enough", "verb"),
          w("ተቀበለ", "to receive, to welcome", "verb"),
          w("ወዲያው", "at once, immediately", "adverb"),
          w("ቢያንስ", "at least", "adverb"),
          w("እንደምንም", "somehow, with some effort", "adverb"),
          w("በተራ", "in turn, one after another", "adverb")
        ] }
      ] }
    ],
    vocabulary: {
      what: "Goal: know the words for church, feasts and neighbours before you hear them in the story. No new grammar yet.",
      practice: { what: "Use the new words before you meet them in the story. Only the words are new here.", steps: [
        A("Know who does what at church and at a feast.", items("What is it?", "Choose the word.", [
          mc("You take these off at the door of the church: shoes. The verb is …", ["{አበራ}", "{አወለቀ}", "{አረደ}"], 1, "{አወለቀ}: to take off."),
          mc("The evening before a holiday:", ["{ዋዜማ}", "{ድግስ}", "{ስእለት}"], 0, "{ዋዜማ}: the eve."),
          mc("A young man who helps the priest:", ["{አባል}", "{ዲያቆን}", "{ካህን}"], 1, "{ዲያቆን}: a deacon."),
          mc("It lies on the floor and makes the house smell of a holiday:", ["{ቄጤማ}", "{ነጠላ}", "{ድንኳን}"], 0, "{ቄጤማ}: the long green grass.")
        ])),
        A("Know how neighbours help each other with money and time.", items("Listen: what is it for?", "Listen, then choose.", [
          ml("በየወሩ አንድ ሺ ብር እናዋጣለን፤ ገንዘቡን በተራ እንወስዳለን።", "What are they talking about?", ["{እቁብ}", "{እድር}", "{ለቅሶ}"], 0, "Everybody pays in, and one after another takes it: {እቁብ}."),
          ml("ሰው ሲሞት ድንኳንና ወንበር ያመጣሉ፤ ምግብም ይሠራሉ።", "What are they talking about?", ["{እቁብ}", "{እድር}", "{ቅዳሴ}"], 1, "Help when somebody has died: {እድር}."),
          ml("ከጓደኛዬ አምስት መቶ ብር ተበደርኩ።", "Who has to give money back?", ["The speaker", "The friend"], 0, "{ተበደርኩ}: I borrowed. {አበደርኩ} would be I lent."),
          ml("ቢያንስ አሥር ሰው ይመጣል፤ ይህ ዳቦ አይበቃም።", "What is the trouble?", ["Too few guests", "Too little bread", "Too much bread"], 1, "{አይበቃም}: it isn't enough.")
        ]), true),
        A("Use the holiday words in one short text.", gap("Finish the paragraph", "Two words in the box are extra.", "ዛሬ የፋሲካ ___ ነው። እናቴ ጎረቤቶቻችንን ሁሉ ___። ማታ ቤተክርስቲያን እንሄዳለን፤ ከ___ በኋላ ደግሞ ___ እንፈታለን። በጣም ደስ ይላል።", [
          ["ዋዜማ", "1", "{ዋዜማ}: the eve.", "The holiday itself is tomorrow."],
          ["ጋብዛለች", "2", "{ጋብዛለች}: she has invited.", "The neighbours will come and eat."],
          ["ቅዳሴው", "3", "{ከቅዳሴው በኋላ}: after the liturgy.", "What happens in the church?"],
          ["ጾም", "4", "{ጾም እንፈታለን}: we will break the fast.", "Then everybody may eat meat again."] ],
          ["ተበድራለች", "እድሩ"], null, "Today is the eve of Easter. My mother has invited all our neighbours. In the evening we'll go to church, and after the liturgy we'll break the fast. It is a great pleasure."))
      ] },
      yourturn: { what: "Say the new words yourself, about your own holidays.", steps: [
        A("Describe a holiday in your family.", frame("A holiday at our house", "Choose an answer, or type your own.", "በጣም የምወደው በዓል **ገና** ነው። **በእናቴ ቤት** እንሰበሰባለን። **ድግሱን** ሁላችንም አብረን እንሠራለን። በዚያ ቀን ሁልጊዜ **እንዘምራለን**።", "The holiday I love most is Christmas. We gather at my mother's house. We all make the feast together. On that day we always sing hymns.", [
          ["በጣም የምወደው በዓል {1} ነው።", "The holiday I love most is …", ["which", ["ገና", "Christmas"], ["ፋሲካ", "Easter"], ["አዲስ ዓመት", "New Year"]]],
          ["{1} እንሰበሰባለን።", "We gather …", ["where", ["በእናቴ ቤት", "at my mother's house"], ["በአያቴ ቤት", "at my grandparents' house"], ["ቤተክርስቲያን ውስጥ", "at church"]]],
          ["{1} ሁላችንም አብረን እንሠራለን።", "We all make … together.", ["what", ["ድግሱን", "the feast"], ["ዳቦውን", "the bread"], ["ቡናውን", "the coffee"]]],
          ["በዚያ ቀን ሁልጊዜ {1}።", "On that day we always …", ["what you do", ["እንዘምራለን", "sing hymns"], ["ስጦታ እንሰጣለን", "give presents"], ["ሻማ እናበራለን", "light candles"]]]
        ]), true),
        A("Give the greetings without stopping to think.", aloud("Greetings and offers", "Say it aloud, then look.", [
          ask("It is a holiday. Greet a woman friend.", "እንኳን አደረሰሽ!", "Happy holiday!"),
          ask("Now greet Emama, with respect.", "እንኳን አደረሰዎት!", "Happy holiday!"),
          sp("ራሔል", "እንኳን አደረሰሽ!", "Happy holiday!", "እንኳን አብሮ አደረሰን!", "And to all of us together!"),
          ask("Say that you want to contribute, too.", "እኔም ማዋጣት እፈልጋለሁ።", "I want to contribute, too.")
        ]))
      ] }
    },
    encounter: {
      what: "Goal: understand a family getting ready for Genna, and neighbours helping when somebody has died. The three new grammar points are in both. Here you only listen for them; the next section teaches them.",
      left: ["እማማ ወርቅነሽ", "ራሔል", "አቶ አለሙ", "ቤዛ"],
      glossary: gloss("የገና=of Genna, Ethiopian Christmas; አይደለሁም=I am not; ደስ=in ደስ ይለናል: we are glad; እግዚአብሔር=God; ወርቅነሽን=Workinesh (whom she helps); ለመርዳት=to help; መጥታለች=she has come; እንደደረስሽ=as soon as you arrived (to a woman); ሰጠሁሽ=I gave you (to a woman); አብሮ=together; አደረሰን=it brought us here; አደረሰሽ=it brought you here (to a woman); ቢሆን=in ምንም ቢሆን: whatever happens; እረዳዎታለሁ=I will help you, with respect; ቄጤማው=the long grass; የሚነጠፈው=where it is spread; እንግዶቹ=the guests; የሚቀመጡበት=where they sit; ዶሮውን=the chicken; እስከ=until; አይነካውም=nobody touches it; እማዬ=Mum; ጾሙ=the fast; እስኪያልቅ=until it ends; ይነካዋል=will touch it; በልጅነትሽ=in your childhood (to a woman); አትጠብቂም=you don't wait (to a woman); ቅዳሴው=the liturgy; ይጀምራል=it begins; ያገባሁበት=where I got married; እንሄዳለን=we will go; ሌሊቱን=the night; ሙሉ=whole; ይቆያል=it lasts; ገብቼ=having gone in; አላውቅም=in ገብቼ አላውቅም: I have never been in; እሰጥሻለሁ=I will give you (to a woman); ቆመን=standing (we); የምንጸልየው=how we pray; ከደከመሽ=if you get tired (to a woman); ተቀመጪ=sit down (to a woman); ቢመጣ=in ማንም ቢመጣ: whoever comes; ትቀበለዋለች=she (the church) receives him; ጫማዬን=my shoes; የማወልቀው=where I take off; በሩ=the door; ሰዎች=people; የሚያስቀምጡበት=where they put; ቦታ=a place; ዲያቆኑ=the deacon; ያሳይሻል=he will show you (to a woman); እንደተመለስን=as soon as we have come back; እንበላለን=we will eat; ዳዊትም=Dawit too; ይመጣል=he comes; የዛሬን=today's; አልረሳም=I won't forget; በሄድኩበት=in በሄድኩበት ሁሉ: everywhere I went; ተቀበሉኝ=they received me; የእድሩ=of the idir; ተሰበሰቡ=they gathered; የአቶ=Mr. …'s; በቀለ=Bekele (a name); ወንድም=brother; አርፈዋል=he has passed away, with respect; ሁላችሁም=all of you; እንደሰማችሁ=as soon as you heard (several); ስለመጣችሁ=because you came (several); ቀብሩ=the funeral; ከቀኑ=in the day (of the clock); ድንኳኑ=the tent; የሚተከልበት=where it is put up; ተወስኗል=it has been decided; ያህል=in ምንም ያህል: however many; ይበቃል=it is enough; ወንበሮቹ=the chairs; ያሉበት=where they are; ተቆልፏል=it has been locked; ቁልፉ=the key; የትም=in የትም ብሄድ: wherever I go; ብሄድ=in የትም ብሄድ: wherever I go; ከቦርሳዬ=from my bag; አይወጣም=it doesn't go out; ልሰጥ=that I give; እችላለሁ=I can; ልጄ=my child; ቢረዳ=in ማንም ቢረዳ: whoever helps; ይለናል=in ደስ ይለናል: we are glad; በኀዘን=in grief; ምግቡን=the food; እስክንጨርስ=until we finish; አንተኛም=we won't sleep; አመጣለሁ=I will bring; እንደጨረስኩ=as soon as I have finished; እመጣለሁ=I will come; ሦስተኛው=the third; እስኪያልፍ=until it has passed; ለብቻቸው=alone, with respect; መሆን=to be; የለባቸውም=he must not, with respect; ከእሳቸው=with him, with respect; እቀመጣለሁ=I will sit; የሚኖረኝ=that I have; በዚያ=at that; ይስጥልን=may he give it back for us: thank you; እንቆማለን=we stand; ቤተሰብ=family; ድረስ=until"),
      lines: [
        // 0-14: the eve of Genna
        ["", "የገና ዋዜማ ነው። ሽፍን እማማ ወርቅነሽን ለመርዳት መጥታለች።", "It is the eve of Genna. Shifin has come to help Emama Workinesh."],
        ["እማማ ወርቅነሽ", "እንኳን አደረሰሽ፣ ልጄ! እንደደረስሽ ወዲያው ሥራ ሰጠሁሽ፤ ይቅርታ።", "Happy holiday, my child! I gave you work as soon as you arrived; I'm sorry."],
        ["ሽፍን", "እንኳን አብሮ አደረሰን! ምንም ቢሆን እረዳዎታለሁ። ቄጤማው የት ነው የሚነጠፈው?", "Happy holiday to us all! Whatever it is, I'll help you. Where is the long grass spread?"],
        ["እማማ ወርቅነሽ", "እንግዶቹ የሚቀመጡበት ክፍል ውስጥ። ዶሮውን ግን እስከ ነገ ድረስ ማንም አይነካውም!", "In the room where the guests sit. But the chicken, nobody touches it until tomorrow!"],
        ["ራሔል", "እማዬ፣ ጾሙ እስኪያልቅ ድረስ ማን ይነካዋል?", "Mum, who will touch it until the fast is over?"],
        ["እማማ ወርቅነሽ", "በልጅነትሽ ጾሙ እስኪያልቅ አትጠብቂም ነበር!", "In your childhood you didn't wait until the fast was over!"],
        ["ሽፍን", "ቅዳሴው መቼ ይጀምራል?", "When does the liturgy begin?"],
        ["እማማ ወርቅነሽ", "ማታ ሦስት ሰዓት ላይ። ያገባሁበት ቤተክርስቲያን እንሄዳለን። ሌሊቱን ሙሉ ይቆያል።", "At nine in the evening. We'll go to the church where I got married. It lasts all night."],
        ["ሽፍን", "እኔ ቅዳሴ ገብቼ አላውቅም። ምን ማድረግ አለብኝ?", "I have never been to the liturgy. What do I have to do?"],
        ["ራሔል", "ነጠላ እሰጥሻለሁ። ቅዳሴው እስኪያልቅ ድረስ ቆመን ነው የምንጸልየው።", "I'll give you a shawl. We pray standing until the liturgy is over."],
        ["እማማ ወርቅነሽ", "ከደከመሽ ተቀመጪ። ማንም ቢመጣ ቤተክርስቲያን ትቀበለዋለች።", "If you get tired, sit down. Whoever comes, the church receives him."],
        ["ሽፍን", "ጫማዬን የት ነው የማወልቀው?", "Where do I take off my shoes?"],
        ["ራሔል", "በሩ ላይ፤ ሰዎች ጫማ የሚያስቀምጡበት ቦታ አለ። ዲያቆኑ ያሳይሻል።", "At the door; there is a place where people put their shoes. The deacon will show you."],
        ["እማማ ወርቅነሽ", "ከቤተክርስቲያን እንደተመለስን ወዲያው እንበላለን። ዳዊትም ይመጣል።", "As soon as we have come back from church, we'll eat. Dawit is coming, too."],
        ["ሽፍን", "የዛሬን ቀን አልረሳም። በሄድኩበት ሁሉ እንደ ቤተሰብ ተቀበሉኝ።", "I won't forget this day. Everywhere I went, people received me like family."],
        // 15-27: the idir
        ["", "ከሁለት ሳምንት በኋላ የእድሩ አባላት ተሰበሰቡ። የአቶ በቀለ ወንድም አርፈዋል።", "Two weeks later the members of the idir gathered. Ato Bekele's brother has passed away."],
        ["አቶ አለሙ", "ሁላችሁም እንደሰማችሁ ወዲያው ስለመጣችሁ አመሰግናለሁ። ቀብሩ ነገ ከቀኑ ስድስት ሰዓት ነው።", "I thank you all for coming as soon as you heard. The funeral is tomorrow at noon."],
        ["ራሔል", "ድንኳኑ የሚተከልበት ቦታ ተወስኗል?", "Has the place been decided where the tent will be put up?"],
        ["አቶ አለሙ", "አዎ፣ እኔ ግቢ ውስጥ። ምንም ያህል ሰው ቢመጣ ይበቃል።", "Yes, in my compound. However many people come, it is big enough."],
        ["ቤዛ", "ወንበሮቹ ያሉበት ቤት ተቆልፏል። ቁልፉ ማን ጋር ነው?", "The house where the chairs are has been locked. Who has the key?"],
        ["እማማ ወርቅነሽ", "እኔ ጋር ነው። የትም ብሄድ ከቦርሳዬ አይወጣም!", "I have it. Wherever I go, it never leaves my bag!"],
        ["ሽፍን", "እኔ አባል አይደለሁም፤ ግን መዋጮ ልሰጥ እችላለሁ?", "I'm not a member, but could I give a contribution?"],
        ["አቶ አለሙ", "ልጄ፣ ማንም ቢረዳ ደስ ይለናል። በኀዘን ጊዜ ጎረቤት ሁሉ ዘመድ ነው።", "My child, we are glad whoever helps. In times of grief every neighbour is a relative."],
        ["ራሔል", "ምግቡን እስክንጨርስ ድረስ ዛሬ ሌሊት አንተኛም።", "We won't sleep tonight until we have finished the food."],
        ["ቤዛ", "እኔ እንጀራ አመጣለሁ። ሥራ እንደጨረስኩ ወዲያው እመጣለሁ።", "I'll bring injera. I'll come as soon as I have finished work."],
        ["እማማ ወርቅነሽ", "ሦስተኛው ቀን እስኪያልፍ ድረስ አቶ በቀለ ለብቻቸው መሆን የለባቸውም።", "Until the third day has passed, Ato Bekele must not be alone."],
        ["ሽፍን", "ማታ ማታ እኔ ከእሳቸው ጋር እቀመጣለሁ። ጊዜ የሚኖረኝ በዚያ ሰዓት ነው።", "In the evenings I'll sit with him. That is the time of day when I'm free."],
        ["አቶ አለሙ", "እግዚአብሔር ይስጥልን። እድር ማለት ይህ ነው፤ ምንም ቢመጣ አብረን እንቆማለን።", "God bless you. This is what idir means: whatever comes, we stand together."]
      ],
      expressions: [
        ["Holiday greetings", "እንኳን አደረሰሽ!", "Happy holiday! (to a woman)"],
        ["Holiday greetings", "እንኳን አብሮ አደረሰን!", "Happy holiday to us all! (the answer)"],
        ["Offering help", "ምንም ቢሆን እረዳዎታለሁ።", "Whatever it is, I'll help you. (with respect)"],
        ["Being new to something", "ምን ማድረግ አለብኝ?", "What do I have to do?"],
        ["Promising to come", "ሥራ እንደጨረስኩ ወዲያው እመጣለሁ።", "I'll come as soon as I have finished work."],
        ["Standing by people", "ለብቻቸው መሆን የለባቸውም።", "He must not be alone. (with respect)"]
      ],
      units: [
        { id: "listen", on: [1, 3], title: "Listen first", what: "Follow Emama's memory of Meskel, without reading it.", steps: [
          A("Follow a memory from the eve to the fire.", items("Emama remembers Meskel", "Play it as often as you like. Try not to open the text until the last question.", [
            ml(MESKEL, "First time: what is it about?", ["A wedding", "A bonfire on a holiday", "A cold winter"], 1, "{ደመራ}: the Meskel bonfire.", EMAMA),
            ml(MESKEL, "Second time: what did the children do until the priests came?", ["They sang", "They slept", "They collected flowers"], 0, "{ካህናቱ እስኪመጡ ድረስ ልጆች እንዘፍን ነበር።}", EMAMA),
            ml(MESKEL, "Third time: who stayed at home when it was cold?", ["The children", "The old people", "Nobody"], 2, "{ምንም ያህል ቢበርድ ማንም ቤቱ አይቀርም ነበር።} " + MESKEL_EN, EMAMA)
          ]))
        ] },
        { id: "genna", on: [1, 2, 3], title: "The eve of Genna", what: "Understand what has to be ready, and what Shifin has to know before the liturgy.", steps: [
          K.intro("Emama's house, the sixth of January, late afternoon.", "The house smells of onions and butter, but nobody may taste anything yet.", [["እማማ ወርቅነሽ", "in command"], ["ራሔል", "teased by her mother"], ["ሽፍን", "her first Genna"]], "Genna is on 7 January. Before it there is a long fast without meat, milk or eggs."),
          A("Find out what may not be touched, and why.", scene("Don't touch the chicken", 0, 5, "There is a lot to do.", "Where is the long grass spread?", mc("Why does nobody touch the chicken?", ["It isn't cooked", "The fast isn't over", "The guests have eaten it"], 1, "{ጾሙ እስኪያልቅ ድረስ}: until the fast is over."))),
          A("Find out how to behave at the liturgy.", scene("My first liturgy", 6, 14, "Shifin has questions.", "What should she do if she gets tired?", mc("Which church do they go to?", ["The nearest one", "The one where Emama got married", "The biggest one in the city"], 1, "{ያገባሁበት ቤተክርስቲያን}: the church where I got married."))),
          over("The grammar in this conversation", [
            [1, "The place where: sitting, marrying, putting shoes.", ["**ያገባሁበት** ቤተክርስቲያን እንሄዳለን።", "We'll go to the church where I got married."], ["እንግዶቹ **የሚቀመጡበት** ክፍል", "the room where the guests sit"]],
            [2, "Shifin promises, and Emama reassures her.", ["**ምንም ቢሆን** እረዳዎታለሁ።", "Whatever it is, I'll help you."], ["**ማንም ቢመጣ** ቤተክርስቲያን ትቀበለዋለች።", "Whoever comes, the church receives him."]],
            [3, "What must wait, and what comes at once.", ["ጾሙ **እስኪያልቅ ድረስ** ማን ይነካዋል?", "Who will touch it until the fast is over?"], ["ከቤተክርስቲያን **እንደተመለስን ወዲያው** እንበላለን።", "As soon as we have come back from church, we'll eat."]]
          ], ["never", "must"])
        ] },
        { id: "idir", on: [1, 2, 3], title: "The neighbours come together", what: "Understand how the neighbours share out the work when somebody has died.", steps: [
          K.intro("Ato Alemu's compound, in the evening.", "Ato Alemu is the head of the idir. There are twenty hours until the funeral.", [["አቶ አለሙ", "head of the idir"], ["ራሔል", "cooks"], ["ቤዛ", "looks for chairs"], ["እማማ ወርቅነሽ", "has the key"], ["ሽፍን", "not a member"]], "When somebody dies, the neighbours bring a tent, chairs and food, and for days the family is not left alone."),
          A("Find out where the tent goes, and who has the key.", scene("The tent and the chairs", 15, 20, "First the things.", "Where is the key?", mc("Where will the tent be put up?", ["In Ato Bekele's compound", "At the church", "In Ato Alemu's compound"], 2, "{እኔ ግቢ ውስጥ}, says Ato Alemu."))),
          A("Find out what each person promises to do.", scene("Who does what", 21, 27, "Then the people.", "What does Shifin offer?", mc("What does Shifin offer to do?", ["To bring injera", "To sit with Ato Bekele in the evenings", "To cook all night"], 1, "{ማታ ማታ እኔ ከእሳቸው ጋር እቀመጣለሁ።}"))),
          A("Check that you understood both evenings.", items("Did you follow it?", "Read or listen, then answer.", [
            tfl("ሽፍን ከዚህ በፊት ቅዳሴ ገብታ ታውቃለች።", "Shifin has been to the liturgy before.", false, "{ቅዳሴ ገብቼ አላውቅም።}"),
            tf("ቀብሩ ነገ ቀትር ላይ ነው።", "The funeral is tomorrow at noon.", true, "{ከቀኑ ስድስት ሰዓት} is twelve noon."),
            mc("When does Beza come?", ["At once", "As soon as she has finished work", "On the third day"], 1, "{ሥራ እንደጨረስኩ ወዲያው እመጣለሁ።}"),
            mc("Is Shifin a member of the idir?", ["Yes", "No, but she contributes"], 1, "{እኔ አባል አይደለሁም፤ ግን መዋጮ ልሰጥ እችላለሁ?}")
          ]), true),
          over("The grammar in this conversation", [
            [1, "Where the tent goes, where the chairs are, the hour when Shifin is free.", ["ወንበሮቹ **ያሉበት** ቤት ተቆልፏል።", "The house where the chairs are has been locked."], ["ድንኳኑ **የሚተከልበት** ቦታ ተወስኗል?", "Has the place been decided where the tent will be put up?"]],
            [2, "However many, wherever, whoever, whatever.", ["**የትም ብሄድ** ከቦርሳዬ አይወጣም!", "Wherever I go, it never leaves my bag!"], ["**ምንም ቢመጣ** አብረን እንቆማለን።", "Whatever comes, we stand together."]],
            [3, "Promises with a time.", ["ምግቡን **እስክንጨርስ ድረስ** አንተኛም።", "We won't sleep until we have finished the food."], ["ሥራ **እንደጨረስኩ ወዲያው** እመጣለሁ።", "I'll come as soon as I have finished work."]]
          ], ["may", "passive"])
        ] },
        { id: "phrases", on: [1, 2, 3], title: "Lines to keep", what: "Six lines from the story to use yourself.", steps: [K.expr()] }
      ]
    },
    grammar: [
      { title: "The place where, the day when", es: "ያገባሁበት ቀን", what: "You know {የሚሠራ ሰው}, the man who works. Add {-በት} to such a verb and it means “where”, “when” or “with which”: {የተወለድኩበት ቤት}, the house I was born in.",
        rule: { short: "Describe a place or a time by what happens there or then.",
          when: "For the places and days that matter: where you were born, the day you met, the hour when the shop opens.",
          how: ["**Past:** {የ-} + verb + {-በት}. {የተወለድኩበት ከተማ}: the city where I was born.", "**Now, or always:** {የም-} or {የሚ-} + verb + {-በት}. {የምንጸልይበት ቤት}: the house where we pray.", "**The person is in the verb:** {ያገባሁበት} I, {ያገባችበት} she, {ያገቡበት} they, or you with respect.", "**It comes before** the place or the time: {ያገባሁበት ቀን}.", "**Everywhere:** {በሄድኩበት ሁሉ}, everywhere I went."],
          ex: [["**የተወለድኩበት** ቤት አሁን የለም።", "The house where I was born is gone now."], ["ያ ቀን **የተገናኘንበት** ቀን ነው።", "That is the day when we met."], ["ሱቁ **የሚከፈትበት** ሰዓት ስንት ነው?", "What time does the shop open?"]] },
        explain: { what: "Know the little ending that means where or when, and how the person stays in the verb.", steps: [
          A("Notice places and times described by a verb.", tap("Find it in the story", "Tap the line that fits.", [3, 7, 12, 17, 26], [
            ["The room where the guests sit.", 3, "{የሚቀመጡበት ክፍል}."],
            ["The church where Emama got married.", 7, "{ያገባሁበት ቤተክርስቲያን}."],
            ["The place where people put their shoes.", 12, "{የሚያስቀምጡበት ቦታ}."],
            ["The place where the tent goes up.", 17, "{የሚተከልበት ቦታ}."]])),
          A("See how the description is built in front of the place.", anim("From a sentence to a place", [
            ["v:ተወለድኩ", "**I was born.**", "ተወለድኩ"], ["p:የ* v:ተወለድኩ", "**Who was born**, or **which I was born**. You know this {የ-}.", "የተወለድኩ"], ["p:የ v:ተወለድኩ e:በት*", "**Where I was born.**", "የተወለድኩበት"], ["p:የ v:ተወለድኩ e:በት m:ከተማ*", "**The city where I was born.** The place comes last.", "የተወለድኩበት ከተማ"],
            ["p:የምን* v:ኖር e:በት m:ከተማ", "For now: **the city where we live**.", "የምንኖርበት ከተማ"]])),
          A("See the past and the present for every person.", table("Where … live, where … lived", "Everything in front of {-በት} you know already.", ["", "the house where … lived", "the house where … live now"], [
            ["I", "{የኖርኩበት ቤት}", "{የምኖርበት ቤት}"], ["you (f.)", "{የኖርሽበት ቤት}", "{የምትኖሪበት ቤት}"], ["you, with respect", "{የኖሩበት ቤት}", "{የሚኖሩበት ቤት}"], ["he", "{የኖረበት ቤት}", "{የሚኖርበት ቤት}"], ["she", "{የኖረችበት ቤት}", "{የምትኖርበት ቤት}"], ["we", "{የኖርንበት ቤት}", "{የምንኖርበት ቤት}"]
          ], { warn: "With “there is”: {ያለበት}, {ያለችበት}, {ያሉበት}. {መጽሐፉ ያለበት ቦርሳ}: the bag the book is in." })),
          A("Hear what is being described.", items("Listen: a place or a time?", "Listen, then choose.", [
            ml("የምሠራበት ሆስፒታል ከዚህ ሩቅ ነው።", "What is far away?", ["The place where the speaker works", "The place where the speaker was born", "The place where the speaker lives"], 0, "{የምሠራበት}: where I work."),
            ml("ወንድሜ የተመረቀበት ቀን ዝናብ ነበር።", "What is described?", ["The city the brother lives in", "The day the brother graduated", "The brother's school"], 1, "{የተመረቀበት ቀን}: the day when he graduated."),
            ml("እማማ ገንዘብ የሚያስቀምጡበት ሣጥን ጠፋ።", "What is lost?", ["The money", "The box where she keeps her money", "The key to the box"], 1, "{የሚያስቀምጡበት ሣጥን}: the box in which she keeps it, with respect.")
          ]))
        ] },
        practice: { what: "Describe places and days, for different people.", steps: [
          A("Decide: past or now, and whose?", items("Which one is right?", "Choose the words that fit.", [
            mc("the school where I learned Amharic", ["{አማርኛ የምማርበት ትምህርት ቤት}", "{አማርኛ የተማርኩበት ትምህርት ቤት}"], 1, "Past: {የተማርኩበት}."),
            mc("the café where we always meet", ["{ሁልጊዜ የምንገናኝበት ቡና ቤት}", "{ሁልጊዜ የሚገናኙበት ቡና ቤት}"], 0, "We, and always: {የምንገናኝበት}."),
            mc("the day when she was born", ["{የተወለደችበት ቀን}", "{የተወለደበት ቀን}"], 0, "She: {የተወለደችበት}.")
          ])),
          A("Build the description yourself.", items("Type the missing word", "One word with {-በት}.", [
            ty("The house where I grew up is in Gondar. (አደገ)", "___ ቤት ጎንደር ነው።", "ያደግኩበት", ["ያደግሁበት", "ያደግኩበት ቤት ጎንደር ነው።"], ["Past, and I.", "{የ} + {አደግኩ} = {ያደግኩ}, then {-በት}."], "{ያደግኩበት ቤት}: the house where I grew up."),
            ty("What is the time when the liturgy begins? (ይጀምራል)", "ቅዳሴው ___ ሰዓት ስንት ነው?", "የሚጀምርበት", ["ቅዳሴው የሚጀምርበት ሰዓት ስንት ነው?"], ["Now or always, so {የሚ-}.", "{የሚጀም…በት}"], "{የሚጀምርበት ሰዓት}: the hour when it begins."),
            ty("This is the church where they got married. (አገባ, with respect)", "ይህ እማማ ___ ቤተክርስቲያን ነው።", "ያገቡበት", ["ይህ እማማ ያገቡበት ቤተክርስቲያን ነው።"], ["Past, with respect: {አገቡ}.", "{ያገቡ} and {-በት}."], "{ያገቡበት}: where she got married, with respect.")
          ]), true),
          A("Join two sentences into one description.", change("Make one sentence", "Say it in one sentence, beginning with the description.", "እዚህ ከተማ ውስጥ እኖራለሁ። ከተማው ቆንጆ ነው።", "Begin: {የም…በት ከተማ}.", "የምኖርበት ከተማ ቆንጆ ነው።", [], "{የምኖርበት ከተማ}: the city where I live."))
        ] },
        use: { what: "Talk about the places and days of your own life.", steps: [
          A("Tell somebody about your own places, aloud.", aloud("My places", "Answer aloud with something true, then compare.", [
            sp("አቶ በቀለ", "የተወለድሽበት ከተማ የት ነው?", "Where is the city you were born in?", "የተወለድኩበት ከተማ ዴንቨር ነው።", "The city where I was born is Denver."),
            sp("ራሔል", "የምትሠሪበት ቦታ ምን ይመስላል?", "What is the place like where you work?", "የምሠራበት ቦታ ትልቅ ሆስፒታል ነው።", "The place where I work is a big hospital."),
            ask("Ask what time the bank opens. (ባንክ)", "ባንኩ የሚከፈትበት ሰዓት ስንት ነው?", "What time does the bank open?")
          ]), true)
        ] } },

      { title: "No matter what", es: "ምንም ቢሆን", what: "You know {ምንም} and {ማንም} with a “not”: nothing, nobody. With the “if” form they turn around and become very big: whatever, whoever, wherever.",
        rule: { short: "Say that something holds whatever happens, whoever comes, wherever you go.",
          when: "To promise, to reassure, and to say that nothing can change it.",
          how: ["**A question word with {-ም}, then the “if” form:** {ምንም ቢሆን} whatever happens, {ማንም ቢመጣ} whoever comes, {የትም ብሄድ} wherever I go, {መቼም ብትደውዪ} whenever you phone.", "**However much:** {ምንም ያህል ቢከብድ}, however hard it is.", "**Whatever you say:** {ምንም ብትዪ}.", "The “if” form changes with the person, as always: {ብሄድ}, {ብትሄጂ}, {ቢሄድ}, {ቢሄዱ}."],
          ex: [["**ምንም ቢሆን** እመጣለሁ።", "Whatever happens, I'll come."], ["**የትም ብትሄጂ** አስታውስሻለሁ።", "Wherever you go, I'll remember you."], ["**ምንም ያህል ቢርቅ** በእግር እሄዳለሁ።", "However far it is, I'll go on foot."]] },
        explain: { what: "Know how to say whatever, whoever, wherever and however.", steps: [
          A("Notice the big words in the story.", tap("Find it in the story", "Tap the line that fits.", [2, 10, 18, 20, 27], [
            ["Shifin will help, whatever it is.", 2, "{ምንም ቢሆን}: whatever it may be."],
            ["Whoever comes is welcome.", 10, "{ማንም ቢመጣ}: whoever comes."],
            ["However many people come, there is room.", 18, "{ምንም ያህል ሰው ቢመጣ}: however many people come."],
            ["Wherever Emama goes, the key goes, too.", 20, "{የትም ብሄድ}: wherever I go."]])),
          A("See the question word turn into “no matter”.", table("From a question to “no matter”", "The question word gets {-ም}, and the verb goes into the “if” form.", ["the question", "no matter", ""], [
            ["{ምን?}", "{ምንም ቢሆን}", "whatever happens"], ["{ማን?}", "{ማንም ቢጠይቅሽ}", "whoever asks you"], ["{የት?}", "{የትም ብሆን}", "wherever I am"], ["{መቼ?}", "{መቼም ብትመጪ}", "whenever you come"], ["{ምን ያህል?}", "{ምንም ያህል ቢከፍሉኝ}", "however much they pay me"]
          ], { warn: "{ምንም የለም} is “there is nothing”. {ምንም ቢኖር} is “whatever there is”. The verb decides." })),
          A("Hear which “no matter” it is.", items("Listen: no matter what?", "Listen, then choose.", [
            ml("ማንም ቢደውል የለችም በይ።", "What is the order?", ["Tell only the boss that she's out", "Tell everybody who phones that she's out", "Don't answer the phone"], 1, "{ማንም ቢደውል}: whoever phones."),
            ml("ምንም ያህል ብበላ አልወፍርም።", "What is special about this person?", ["They never eat", "They eat a lot and don't get fat", "They eat little and get fat"], 1, "{ምንም ያህል ብበላ}: however much I eat. {ወፈረ} is to get fat."),
            ml("የትም ብትሆኚ ደውዪልኝ።", "When should she phone?", ["When she is at home", "Only in the evening", "From wherever she is"], 2, "{የትም ብትሆኚ}: wherever you are.")
          ]))
        ] },
        practice: { what: "Make promises that hold whatever happens.", steps: [
          A("Choose the question word that fits.", items("Which one fits?", "Choose the word for the gap.", [
            mc("Wherever you live, we are your family.", ["{ማንም}", "{የትም}", "{ምንም}"], 1, "Where: {የትም}.", { line: "___ ብትኖሪ ቤተሰቦችሽ ነን።" }),
            mc("Whoever knocks, don't open.", ["{ማንም}", "{መቼም}", "{የትም}"], 0, "Who: {ማንም}.", { line: "___ ቢመጣ በሩን አትክፈቺ።" }),
            mc("However tired I am, I pray.", ["{ምንም ያህል}", "{ማንም}", "{መቼም}"], 0, "How much: {ምንም ያህል}.", { line: "___ ቢደክመኝ እጸልያለሁ።" })
          ])),
          A("Build the whole phrase: the word and the “if” form.", items("Type both words", "Fill in two words.", [
            ty("Whatever happens, don't worry. (ሆነ)", "___ አትጨነቂ።", "ምንም ቢሆን", ["ምንም ቢሆን አትጨነቂ።"], ["What: {ምን} and {-ም}.", "{ምንም ቢ…}"], "{ምንም ቢሆን}."),
            ty("Wherever I go, I take this photo with me. (ሄደ)", "___ ይህን ፎቶ እይዛለሁ።", "የትም ብሄድ", ["የትም ብሄድ ይህን ፎቶ እይዛለሁ።"], ["Where: {የት} and {-ም}.", "I: {ብ…}"], "{የትም ብሄድ}."),
            ty("Whoever asks you, don't tell. (ጠየቀ)", "___ አትንገሪ።", "ማንም ቢጠይቅሽ", ["ማንም ቢጠይቅሽ አትንገሪ።", "ማንም ቢጠይቅ"], ["Who: {ማን} and {-ም}.", "He asks you: {ቢጠይቅ} and {-ሽ}."], "{ማንም ቢጠይቅሽ}.")
          ]), true),
          A("Turn a small promise into a big one.", change("Whatever happens", "Make the promise hold however much it rains.", "ካልዘነበ እመጣለሁ።", "Use {ምንም ያህል}, and the “if” form of {ዘነበ}.", "ምንም ያህል ቢዘንብ እመጣለሁ።", [], "Before: I'll come unless it rains. Now: however much it rains, I'll come."))
        ] },
        use: { what: "Make promises to people who matter.", steps: [
          A("Promise something aloud, and mean it.", aloud("I promise", "Say it aloud, then compare.", [
            ask("Tell Emama that you'll come tomorrow, whatever happens.", "ምንም ቢሆን ነገ እመጣለሁ፣ እማማ።", "Whatever happens, I'll come tomorrow, Emama."),
            ask("Tell a woman friend to phone you, whenever it is.", "መቼም ቢሆን ደውዪልኝ።", "Phone me, whenever it is."),
            sp("ራሔል", "ውጭ አገር ስትሄጂ ትረሺናለሽ።", "When you go abroad, you'll forget us.", "የትም ብሄድ አልረሳችሁም።", "Wherever I go, I won't forget you.")
          ]), true)
        ] } },

      { title: "Until, and as soon as", es: "እስኪ… · እንደ… ወዲያው", what: "Two words that put a day in order. One says how long to wait, the other says that there is no waiting at all.",
        rule: { short: "Say how long something goes on, and what happens at once.",
          when: "For waiting, for promises with a time, and for telling what came straight after.",
          how: ["**Until:** {እስክ-} or {እስኪ-} on the present verb without its long ending, often with {ድረስ}. {እስኪመጣ ድረስ}: until he comes.", "**By person:** {እስክመጣ} I, {እስክትመጪ} you, {እስኪመጣ} he, {እስክትመጣ} she, {እስክንመጣ} we, {እስኪመጡ} they, or you with respect.", "**As soon as:** {እንደ-} on the past verb, then {ወዲያው}. {እንደደረስኩ ወዲያው ደወልኩ።} As soon as I arrived, I phoned."],
          watch: "{እንደ-} has several jobs. With {አላውቅም} it puts a question inside: {መቼ እንደመጣ አላውቅም}. With {ወዲያው} it means as soon as: {እንደመጣ ወዲያው}.",
          ex: [["**እስክመጣ ድረስ** ጠብቂኝ።", "Wait for me until I come."], ["ቤት **እንደገባሁ ወዲያው** ተኛሁ።", "As soon as I got home, I went to sleep."], ["ቅዳሴው **እስኪያልቅ** ቆምን።", "We stood until the liturgy was over."]] },
        explain: { what: "Know which verb form each of them needs.", steps: [
          A("Notice what must wait, and what comes at once.", tap("Find it in the story", "Tap the line that fits.", [4, 9, 13, 23, 24], [
            ["Nobody touches the chicken until something is over.", 4, "{ጾሙ እስኪያልቅ ድረስ}: until the fast is over."],
            ["They will eat as soon as they are back.", 13, "{እንደተመለስን ወዲያው}: as soon as we have come back."],
            ["They won't sleep until the food is ready.", 23, "{እስክንጨርስ ድረስ}: until we finish."],
            ["Beza will come straight after work.", 24, "{እንደጨረስኩ ወዲያው}: as soon as I have finished."]])),
          A("See the two built side by side.", anim("Wait, or don't wait", [
            ["v:ይመጣል", "**He comes.**", "ይመጣል"], ["p:እስኪ* v:መጣ", "The long ending falls away: **until he comes**.", "እስኪመጣ"], ["p:እስኪ v:መጣ s:ድረስ* m:ጠብቂ*", "**Wait until he comes.**", "እስኪመጣ ድረስ ጠብቂ"],
            ["v:መጣ", "**He came.**", "መጣ"], ["p:እንደ* v:መጣ s:ወዲያው*", "The past verb stays whole: **as soon as he came**.", "እንደመጣ ወዲያው"], ["p:እንደ v:መጣ s:ወዲያው m:በላ*", "**As soon as he came, he ate.**", "እንደመጣ ወዲያው በላ"]])),
          A("See both for every person.", table("Until … come, as soon as … came", "", ["", "until … come(s)", "as soon as … came"], [
            ["I", "{እስክመጣ}", "{እንደመጣሁ}"], ["you (f.)", "{እስክትመጪ}", "{እንደመጣሽ}"], ["you (m.)", "{እስክትመጣ}", "{እንደመጣህ}"], ["you, with respect", "{እስኪመጡ}", "{እንደመጡ}"], ["he", "{እስኪመጣ}", "{እንደመጣ}"], ["she", "{እስክትመጣ}", "{እንደመጣች}"], ["we", "{እስክንመጣ}", "{እንደመጣን}"]
          ])),
          A("Hear whether there is waiting or not.", items("Listen: wait, or at once?", "Listen, then choose.", [
            ml("ዶክተሩ እስኪመጡ ድረስ እዚህ ተቀመጪ።", "What should she do?", ["Leave as soon as the doctor comes", "Sit here until the doctor comes", "Fetch the doctor"], 1, "{እስኪመጡ ድረስ}: until he comes, with respect."),
            ml("ደብዳቤውን እንዳነበበች ወዲያው አለቀሰች።", "What did the letter do?", ["It made her cry at once", "It made her wait", "It made her laugh"], 0, "{እንዳነበበች ወዲያው}: as soon as she had read it. {እንደ} + {አነበበች} = {እንዳነበበች}."),
            ml("እስክደውልልህ አትምጣ።", "When may he come?", ["At once", "After the speaker has phoned", "Never"], 1, "{እስክደውልልህ}: until I phone you.")
          ]))
        ] },
        practice: { what: "Put events in order, with waiting and without.", steps: [
          A("Decide: until, or as soon as?", items("Which one fits?", "Choose for the gap.", [
            mc("Don't open the present until the guests have come.", ["{እስኪመጡ}", "{እንደመጡ}"], 0, "Waiting: {እስኪመጡ}.", { line: "እንግዶቹ ___ ስጦታውን አትክፈቺ።" }),
            mc("As soon as it stopped raining, we went out.", ["{እስኪያቆም}", "{እንዳቆመ}"], 1, "No waiting: {እንዳቆመ ወዲያው}.", { line: "ዝናቡ ___ ወዲያው ወጣን።" }),
            mc("She works until it gets dark.", ["{እስኪመሽ}", "{እንደመሸ}"], 0, "How long: {እስኪመሽ}.", { line: "___ ድረስ ትሠራለች።" })
          ])),
          A("Build the form yourself.", items("Type the missing word", "One word: {እስክ-}, {እስኪ-} or {እንደ-}.", [
            ty("Wait here until I come back. (ተመለሰ)", "___ ድረስ እዚህ ጠብቂ።", "እስክመለስ", ["እስክመለስ ድረስ እዚህ ጠብቂ።"], ["Until, and I.", "{እስክ} + {መለስ}."], "{እስክመለስ}: until I come back. The {ተ-} disappears."),
            ty("As soon as I heard, I came. (ሰማ)", "___ ወዲያው መጣሁ።", "እንደሰማሁ", ["እንደሰማሁ ወዲያው መጣሁ።"], ["As soon as, with the past.", "{እንደ} + {ሰማሁ}."], "{እንደሰማሁ ወዲያው}."),
            ty("We won't eat until she comes. (መጣ)", "___ ድረስ አንበላም።", "እስክትመጣ", ["እስክትመጣ ድረስ አንበላም።"], ["Until, and she.", "{እስክት…}"], "{እስክትመጣ}: until she comes.")
          ]), true),
          A("Follow a whole holiday, hour by hour.", gap("Emama's Easter", "Two words in the box are extra.", "ጾሙ ___ ድረስ እማማ ሥጋ አይበሉም። የፋሲካ ሌሊት ቅዳሴው ___ ወዲያው ወደ ቤት ይመለሳሉ። እንግዶቹ ___ ድረስ ዶሮው ይሞቃል። ሁሉም ___ ወዲያው ጾሙን ይፈታሉ።", [
            ["እስኪያልቅ", "1", "{እስኪያልቅ ድረስ}: until it ends.", "She waits for the end of the fast."], ["እንዳለቀ", "2", "{እንዳለቀ ወዲያው}: as soon as it is over.", "No waiting now."], ["እስኪመጡ", "3", "{እስኪመጡ ድረስ}: until they come.", "The guests are still on the way."], ["እንደተሰበሰቡ", "4", "{እንደተሰበሰቡ ወዲያው}: as soon as they have gathered.", "Everybody is there."]],
            ["እስክመጣ", "እንደመጣሁ"], "Both are about “I”.", "Until the fast is over, Emama eats no meat. On Easter night, as soon as the liturgy is over, she goes back home. Until the guests come, the chicken is kept warm. As soon as everybody has gathered, they break the fast."))
        ] },
        use: { what: "Make arrangements with real people.", steps: [
          A("Arrange when to wait and when to come, aloud.", aloud("Wait for me", "Say it aloud, then compare.", [
            ask("Ask Rahel to wait until you have finished.", "እስክጨርስ ድረስ ጠብቂኝ።", "Wait for me until I have finished."),
            ask("Promise to phone as soon as you arrive.", "እንደደረስኩ ወዲያው እደውላለሁ።", "I'll phone as soon as I arrive."),
            sp("እማማ ወርቅነሽ", "ልጄ፣ አሁን ልትሄጂ ነው?", "My child, are you about to go now?", "አይ፣ እማማ፤ ራሔል እስክትመጣ ድረስ እዚህ እሆናለሁ።", "No, Emama; I'll be here until Rahel comes.")
          ]), true)
        ] } },

      { title: "All three together", es: "አንድ ላይ", mixed: true, what: "Nothing new. In a real conversation nobody tells you which point you need, so here you choose. If one gives you trouble, go back to that point.",
        practice: { what: "Choose the right point yourself.", steps: [
          A("Notice a wrong form. Each answer tells you which point it belongs to.", items("Which sentence has a mistake?", "Two are fine. Tap the one that is wrong.", [
            mc("Places and days.", ["{የተወለድኩበት ቤት}", "{የተወለድኩ ቤት}", "{የምኖርበት ቤት}"], 1, "Grammar 1. A place needs {-በት}: {የተወለድኩበት ቤት}."),
            mc("No matter what.", ["{ምንም ቢሆን እመጣለሁ።}", "{የትም ብሄድ እደውላለሁ።}", "{ማንም መጣ በሩን አትክፈቺ።}"], 2, "Grammar 2. The verb needs the “if” form: {ማንም ቢመጣ}."),
            mc("Until, and as soon as.", ["{እስክመጣ ድረስ ጠብቂ።}", "{እስኪመጣ ወዲያው በላን።}", "{እንደመጣ ወዲያው በላን።}"], 1, "Grammar 3. {ወዲያው} goes with {እንደ-}: {እንደመጣ ወዲያው}.")
          ])),
          A("Choose the right point for each gap in an invitation.", gap("Come to our house", "Two words in the box are extra.", "ራሔል፦ ነገ እናቴ የተወለዱ___ ቀን ነው። ትመጫለሽ?\nሽፍን፦ ምንም ___ እመጣለሁ! ስንት ሰዓት?\nራሔል፦ ሥራ ___ ወዲያው ነይ። ግን ለእናቴ አትንገሪ።\nሽፍን፦ እሺ፤ ነገ ___ ድረስ ምንም አልናገርም።", [
            ["በት", "1", "{የተወለዱበት ቀን}: the day when she was born, with respect.", "A day needs a little ending."], ["ቢሆን", "2", "{ምንም ቢሆን}: whatever happens.", "A big promise."], ["እንደጨረስሽ", "3", "{እንደጨረስሽ ወዲያው}: as soon as you have finished.", "{ወዲያው} comes after it."], ["እስኪደርስ", "4", "{ነገ እስኪደርስ ድረስ}: until tomorrow comes.", "She has to keep quiet that long."]],
            ["ነበር", "እስክትጨርሺ"], "{እስክትጨርሺ ወዲያው} doesn't go together.", "Rahel: Tomorrow is my mother's birthday. Will you come? Shifin: Whatever happens, I'll come! What time? Rahel: Come as soon as you have finished work. But don't tell my mother. Shifin: All right; I won't say anything until tomorrow comes."), true),
          A("Understand sentences that use two points at once.", items("Listen, and understand all of it", "Longer sentences. Listen twice before you choose.", [
            ml("ቤተክርስቲያኑ ምንም ያህል ቢርቅ እናቴ ያገባችበት ስለሆነ እዚያ ነው የምትሄደው።", "Why does the mother go to that church?", ["It is the nearest", "She got married there", "Her friends go there"], 1, "{ያገባችበት ስለሆነ}: because it is where she got married."),
            ml("ድንኳኑ እስኪተከል ድረስ እንግዶቹ በምንበላበት ክፍል ውስጥ ይቀመጣሉ።", "Where are the guests for now?", ["In the tent", "In the dining room", "Outside"], 1, "{በምንበላበት ክፍል}: in the room where we eat."),
            ml("የትም ብትሆን እንደሰማህ ወዲያው ደውልልኝ።", "What should he do?", ["Phone at once when he hears", "Come home when he hears", "Wait for a phone call"], 0, "{እንደሰማህ ወዲያው}: as soon as you hear, to a man.")
          ]))
        ] } }
    ],
    talk: {
      what: "Goal: use the words and the three grammar points together, in real conversations. No new grammar here.",
      units: [
        { id: "interview", on: [1, 3], title: "Holidays long ago", what: "Ask Emama about the holidays of her childhood, and note what she says.", steps: [
          A("Find out five things about a holiday long ago.", interview("When Emama was a girl", { setting: "Emama's kitchen, two days before a holiday.", patient: "እማማ ወርቅነሽ", chartTitle: "Emama's childhood", intro: "Ask each question aloud, with respect. Every time you play this, she gives different answers.",
            goals: [
              ["which holiday she loved most.", ["በልጅነትዎ በጣም የሚወዱት በዓል የትኛው ነበር?"], "Favourite holiday", ["Meskel", "Genna", "Timket"], [["መስቀል ነበር። ደመራውን በጣም እወድ ነበር።", "It was Meskel. I loved the bonfire very much.", 0], ["ገና። ሌሊቱን ሙሉ እንዘምር ነበር።", "Genna. We used to sing hymns all night.", 1], ["ጥምቀት። ውኃ ይረጩብን ነበር!", "Timket. They used to splash us with water!", 2]]],
              ["where the family used to gather.", ["ቤተሰቡ የሚሰበሰብበት ቦታ የት ነበር?"], "Where", ["at her grandfather's house", "at the church", "under a big tree"], [["አያቴ ቤት ነበር።", "It was at my grandfather's house.", 0], ["ቤተክርስቲያኑ ግቢ ውስጥ።", "In the churchyard.", 1], ["አንድ ትልቅ ዛፍ ሥር እንሰበሰብ ነበር።", "We used to gather under a big tree.", 2]], "{የሚሰበሰብበት ቦታ}: Grammar 1."],
              ["until when they had to fast.", ["እስከ መቼ ነው የምትጾሙት?", "ጾሙ እስኪያልቅ ድረስ ምን ትበሉ ነበር?"], "Fasting", ["until the liturgy was over", "until three in the afternoon", "children didn't fast"], [["ቅዳሴው እስኪያልቅ ድረስ ምንም አንበላም ነበር።", "We ate nothing until the liturgy was over.", 0], ["እስከ ዘጠኝ ሰዓት ነበር።", "It was until three in the afternoon.", 1], ["ልጆች አይጾሙም ነበር።", "Children didn't fast.", 2]]],
              ["what they did as soon as they were home.", ["ቤት እንደገባችሁ ወዲያው ምን ታደርጉ ነበር?"], "At home", ["ate chicken stew", "visited the neighbours", "went to sleep"], [["ዶሮ ወጥ እንበላ ነበር!", "We used to eat chicken stew!", 0], ["ጎረቤቶቻችንን እንጠይቅ ነበር።", "We used to visit our neighbours.", 1], ["እንደገባን ወዲያው እንተኛ ነበር፤ ደክሞን ነበርና።", "As soon as we got in we used to go to sleep, because we were tired.", 2]]],
              ["what has changed today.", ["ዛሬ ምን ተለውጧል?"], "Changed", ["people are in a hurry", "nothing important", "the children are far away"], [["ሰው ሁሉ ይቸኩላል።", "Everybody is in a hurry.", 0], ["ዋናው ነገር አልተለወጠም።", "The main thing hasn't changed.", 1], ["ልጆቼ ሩቅ ናቸው፤ ግን ይደውላሉ።", "My children are far away, but they phone.", 2]]]
            ] }), true)
        ] },
        { id: "answers", on: [1, 2], title: "They ask you", what: "Answer the questions people will ask about your own customs and faith.", steps: [
          A("Talk about your customs openly and politely.", aloud("Questions about you", "Answer aloud with something true.", [
            sp("አቶ አለሙ", "እናንተ አገር እድር አለ?", "Is there an idir in your country?", "የለም፤ ግን ሰው ሲሞት ጎረቤቶች ምግብ ያመጣሉ።", "There isn't, but when somebody dies the neighbours bring food."),
            sp("ራሔል", "ገናን የምታከብሩበት ቀን መቼ ነው?", "What is the day on which you celebrate Christmas?", "እኛ ጋ ታኅሣሥ ሃያ አምስት ነው።", "With us it is on 25 December."),
            sp("እማማ ወርቅነሽ", "ቤተክርስቲያን ትሄጃለሽ?", "Do you go to church?", "አልፎ አልፎ እሄዳለሁ፤ ዝማሬውን እወዳለሁ።", "I go now and then; I love the singing."),
            sp("ቤዛ", "ለምን አማርኛ ትማሪያለሽ?", "Why are you learning Amharic?", "ምንም ያህል ቢከብድ ከጓደኞቼ ጋር መነጋገር እፈልጋለሁ።", "However hard it is, I want to talk with my friends.")
          ]))
        ] },
        { id: "interpret", on: [1, 2, 3], title: "Interpreting", what: "Stand between a visitor and Rahel at the church gate, and put each line into the other language.", steps: [
          A("Carry across the rules of a church without sounding strict.", interpret("At the church gate", "A visitor would like to see the church. Speak as if you were the person: say “I”, not “she says”.", [
            ["A visitor", "መግባት እንችላለን?", "Can we go in?", "am"],
            ["ራሔል", "አዎ፤ ማንም ቢመጣ እንኳን ደህና መጣ። ጫማችሁን በሩ ላይ አውልቁ።", "Yes; whoever comes is welcome. Take off your shoes at the door.", "en"],
            ["A visitor", "ሴቶች የሚቆሙበት ቦታ የት ነው?", "Where is the place where the women stand?", "am"],
            ["ራሔል", "በቀኝ በኩል ነው። ቅዳሴው እስኪያልቅ ድረስ ፎቶ ባታነሡ ይሻላል።", "It is on the right. It would be better if you didn't take photos until the liturgy is over.", "en"],
            ["A visitor", "ቅዳሴው እንዳለቀ ወዲያው እንወጣለን። አመሰግናለሁ።", "We'll leave as soon as the liturgy is over. Thank you.", "am"]
          ]))
        ] },
        { id: "roleplay", on: [1, 2, 3], title: "Role-play", what: "Lead two conversations. Decide what to say, say it aloud, then hear a model.", steps: [
          A("Be a good guest on a holiday, from the greeting to the goodbye.", role("A guest on the holiday", "It is Genna, and you arrive at Emama's house with a small present. Speak with respect.", "እማማ ወርቅነሽ", {
            start: ["ነይ፣ ነይ! እንኳን አደረሰሽ!", "Come in, come in! Happy holiday!", ["Answer the greeting.", "እንኳን አብሮ አደረሰን!", "gift"]],
            gift: ["ይህ ምንድን ነው? ለምን አስቸገርሽ?", "What is this? Why did you trouble yourself?", ["Say it is only a small present.", "ትንሽ ስጦታ ነው፣ እማማ።", "eat"]],
            eat: ["እግዚአብሔር ይስጥልኝ። አሁን ብዪ! ጠላም አለ።", "God bless you. Now eat! There is home-made beer, too.", ["Say it is delicious, but it is enough for you.", "በጣም ይጣፍጣል፤ ግን በቃኝ።", "more"], ["Say you'll wait until everybody has come.", "ሁሉም እስኪመጡ ድረስ እጠብቃለሁ።", "wait"]],
            wait: ["ጎበዝ ልጅ! … እነሆ፣ ዳዊት መጣ። አሁን ብዪ።", "What a well-behaved girl! … Look, Dawit has come. Now eat.", ["Say it is delicious, and thank her for inviting you.", "በጣም ይጣፍጣል። ስለጋበዙኝ አመሰግናለሁ።", "more"]],
            more: ["በዓል ነው እኮ! ትንሽ ጨምሪ።", "But it's a holiday! Take a little more.", ["Accept a little, for her sake.", "እሺ፣ ለእርስዎ ብዬ ትንሽ እጨምራለሁ።", "end"], ["Refuse kindly: you'll come again tomorrow, whatever happens.", "ይቅርታ፣ በቃኝ፤ ምንም ቢሆን ነገም እመጣለሁ።", "end"]],
            end: ["ከዓመት ዓመት ያድርሰን፣ ልጄ!", "May it bring us from year to year, my child!"]
          }), true),
          A("Find out how the neighbourhood helps itself, and join in.", role("Joining the idir", "You have lived here for two years, and you would like to become a member. Ask Ato Alemu how it works.", "አቶ አለሙ", {
            start: ["ልጄ፣ ምን ልርዳሽ?", "My child, what can I do for you?", ["Say you would like to become a member of the idir.", "የእድሩ አባል መሆን እፈልጋለሁ።", "pay"]],
            pay: ["ደስ ይለናል! በየወሩ መቶ ብር ነው መዋጮው።", "We'd be glad! The contribution is a hundred birr a month.", ["Ask on which day it is paid. (the day when one pays)", "የሚከፈልበት ቀን መቼ ነው?", "day"], ["Ask what a member has to do.", "አባል ምን ማድረግ አለበት?", "work"]],
            day: ["ወር በገባ በአምስት። ስብሰባው እኔ ቤት ነው።", "On the fifth of the month. The meeting is at my house.", ["Ask what a member has to do.", "አባል ምን ማድረግ አለበት?", "work"]],
            work: ["ሰው ሲሞት ሁሉም ይመጣል፤ በተራ ይሠራል።", "When somebody dies everybody comes, and works in turn.", ["Promise to come as soon as they call you, wherever you are.", "የትም ብሆን እንደጠራችሁኝ ወዲያው እመጣለሁ።", "end"]],
            end: ["እንኳን ደህና መጣሽ! ከዛሬ ጀምሮ የእኛ ነሽ።", "Welcome! From today you are one of us."]
          }))
        ] },
        { id: "write", on: [1, 2, 3], title: "Write it", what: "Write about a day in the year that matters to you.", steps: [
          A("Describe a holiday so that somebody from another country can see it.", write("The day I love most", "Write six to eight sentences about a holiday in your family: where you gather, what must wait, what happens at once, and what never changes.",
            "በጣም የምወደው ቀን የአያቴ የልደት ቀን ነው። የምንሰበሰብበት ቦታ አያቴ ያደጉበት ቤት ነው። ሁሉም እስኪመጡ ድረስ ማንም ምግቡን አይነካውም። አያቴ እንደተቀመጡ ወዲያው ሻማዎቹን እናበራለን። ከዚያ በኋላ የድሮ ታሪክ ይነግሩናል። ምንም ያህል ሥራ ቢኖረኝ በዚያ ቀን እሄዳለሁ። የትም ብሆን ያን ቤት አልረሳም።", "The day I love most is my grandfather's birthday. The place where we gather is the house he grew up in. Nobody touches the food until everybody has come. As soon as my grandfather has sat down, we light the candles. After that he tells us old stories. However much work I have, I go there on that day. Wherever I am, I don't forget that house.",
            ["A place or a day with {-በት}", "One “until” and one “as soon as”", "One “no matter”", "Four or more new words from this lesson"]))
        ] }
      ]
    }
  });
})(window.Kit);
