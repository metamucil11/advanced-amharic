/* What the pictures show: the stories line by line, and then the people in the role-plays and interviews, turn by turn.
   How to write it: see the top of panels.js. A line more or less, or a word that doesn't exist, is reported by the tests. */
(function (root) {
  const { story, talk } = root.Panels;

  story("lesson01", [
    "@late~table+cup+jebena+cup s e; s happy; e happy",
    "e warm open; s happy; *coffee",
    "s warm stop; e wow; *jebena",
    "e gentle up; s calm; *house",
    "s calm tell; e listen; *plane+work",
    "e ask open; s listen; *people",
    "s happy tell; e listen; *people",
    "e proud tell; s wow; *people",
    "s wow open !; e calm; *people",
    "e sad self; s sad; *brokenheart",
    "s gentle touch; e calm; *people",
    "e calm tell; s listen; *plane+house",
    "s sad self; e sad; *heart",
    "e sad self; s gentle; *phone+heart",
    "@late~table+cup+jebena+cup s e r; r worry open >e; e tired; s worry; *pills",
    "e tired stop >r; r doubt; s worry",
    "r firm point >e; e doubt; s worry; *clinic",
    "s gentle touch >e; e think; r calm; *clinic",
    "@late~table+cup+photos+cup s e; s happy; e happy hold:photo",
    "s ask point; e happy; *photo",
    "e proud tell; s wow; *book",
    "s ask open; e think; *camera",
    "e think shrug; s calm; *mountain",
    "s wow point; e shy; *photo",
    "e laugh self !; s wow; *wedding",
    "s ask up; e warm; *wedding",
    "e warm both; s wow; *wedding+heart",
    "s ask chin; e warm; *heart",
    "e gentle tell; s warm; *book+moon",
    "@late~table+cup+photos+cup s e r; r sad self; e gentle; s sad; *heart",
    "e laugh point >r; r shy; s laugh",
    "r laugh up >e; e wow; s laugh; *clinic",
    "e laugh stop >r; r happy; s laugh; *photo",
    "s sad self >e; e gentle; r gentle; *photo+heart"
  ]);

  story("lesson02", [
    "@office s g; s tired hold:bag; g calm wave",
    "g gentle up; s calm; *clock",
    "s happy open; g calm; *clock",
    "g worry tell; s listen; *bus+work",
    "s calm shrug; g listen; *paper",
    "g calm point; s listen; *phone",
    "s ask open; g think; *bus+car",
    "g sorry shrug; s calm; *-car+bus",
    "s calm up; g calm; *ticket+paper",
    "g serious up; s listen; *week+paper",
    "s calm chin; g listen; *sun",
    "g worry tell; s calm; *stop",
    "s proud self; g calm",
    "@evening s; ^bus:560; s scared; s !!",
    "@bus v s; v laugh open >s; s tired; *clock",
    "s sorry thanks >v; v laugh; *phone+clock",
    "@bus v s; v scared cheeks; s scared; *tyre@s",
    "@road v s a; ^bus:420; a calm stop >s; v scared; s worry; *tyre",
    "s ask open >a; a calm; v worry; *clock",
    "a calm shrug >s; s worry; v worry; *tyre",
    "@road v s; ^tree:400; v tired eyes; s tired; *sun+tree",
    "s ask point; v happy; *bag+phone",
    "v happy stop; s calm; *water",
    "@road/office s g; s worry; g listen; *tyre",
    "g worry; s calm; *-moon",
    "@dusk v s a; ^bus:420; a wow; v worry; s wow; *'?",
    "a worry open >v; v think; s think; *face-k",
    "v calm point >a; a worry; s calm; *coffee",
    "a worry up >v; v happy; s calm; *moon",
    "s laugh shrug; v laugh; a happy; *book"
  ]);

  story("lesson03", [
    "@cafe~table+cup+cup+cup s m v; m read book:news; s calm; v calm",
    "m wow open >v; v wow; s listen; *bridge",
    "v doubt open >m; m calm; s listen; *'?",
    "m proud book:news >v; v listen; s listen; *news",
    "s worry tell >m; m wow; v worry; *-house",
    "v ask chin >s; s calm; m listen; *'?",
    "s worry back >v; v worry; m calm; *house",
    "m doubt book:news >s; s think; v doubt; *-house",
    "v doubt point >m; m think; s worry; *-house",
    "m ask open >v; v think; s calm; *'?",
    "v shy shrug >m; m calm; s calm; *-news",
    "s think open >m; m listen; v listen; *bridge+-house",
    "m firm up >s; s calm; v listen; *people+week",
    "v doubt cross; m calm; s calm; *people",
    "s gentle tell >v; v think; m happy",
    "@late s e d; e happy; d happy; s calm",
    "e ask open >d; d tired; s calm; *baby",
    "d tired back >e; e doubt; s calm; *phone",
    "e sad tell >d; d calm; s listen; *book+phone",
    "@late s e d r; r gentle stop >e; e doubt; d doubt; s listen; *phone+book",
    "d firm stop >r; r calm; e calm; s listen; *phone+moon",
    "r think open >d; d doubt; e calm; s listen; *-stop",
    "s gentle both >d; d think; r happy; e happy; *phone+moon",
    "e laugh point >d; s shy; d happy; r laugh",
    "d happy up >e; e wow; r wow; s wow; *house",
    "e wow cheeks >d; d happy; r happy; s happy; *'?",
    "d shy tell >e; e warm; r happy; s happy; *work+house",
    "r laugh tell >d; d wow; e laugh; s laugh; *baby+school",
    "e laugh joy >d; d warm; r happy; s happy; *coffee",
    "s happy mouth >r; r wow; e wow; d wow; *face-m+wedding",
    "r laugh stop >s; s laugh; e laugh; d laugh"
  ]);

  story("lesson04", [
    "@kitchen s e; s happy; e warm; *chicken@e",
    "e warm reach; s happy; *chicken",
    "s happy open; e happy; *'?",
    "e firm stop; s wow; *-chicken",
    "@kitchen s e r; r laugh mouth >e; e firm; s laugh; *chicken",
    "e laugh point >r; r shy; s laugh; *baby",
    "s ask open >e; e calm; r calm; *church+clock",
    "e warm tell >s; s wow; r calm; *church+wedding",
    "s worry shrug >e; e gentle; r gentle; *church",
    "r gentle give:shawl >s; s warm; e warm",
    "e gentle stop >s; s calm; r calm; *chair",
    "s ask chin >r; r calm; e calm; *shoes",
    "r calm point >s; s listen; e calm; *door+shoes",
    "e happy open >s; s happy; r happy; *injera",
    "s warm both >e; e warm; r warm; *heart",
    "@compound j r v e s; j sad; r sad; v sad; e sad; s sad",
    "@compound j r s; j serious thanks >r; r sad; s sad; *people",
    "r serious open >j; j sad; s sad; *tent",
    "j serious back >r; r calm; s calm; *house",
    "@compound j v e; v worry shrug >e; j calm; e calm; *chair+key",
    "e proud lift:key >v; v wow; j calm; *bag",
    "@compound j s; s shy give:money; j wow",
    "j warm thanks; s shy; *heart",
    "@compound j r v; r tired tell >j; j calm; v tired; *moon+injera",
    "v gentle self >j; j warm; r calm; *injera",
    "@compound j e s; e serious up >j; j listen; s sad; *-face-k",
    "s gentle self >e; e warm; j calm; *moon+face-k",
    "j warm pray >s; s warm; e warm; *heart"
  ]);

  story("lesson05", [
    "@late~table+paper+pen s e; e think; s happy; *letter",
    "e sorry shrug; s gentle; *-glasses",
    "s warm write; e calm; *pen",
    "e sad self; s sad write; *brokenheart",
    "s sad self; e sad; *'?",
    "e gentle shrug; s sad; *people",
    "s gentle write; e think; *letter",
    "e sad pray; s sad write; *heart",
    "s warm self; e calm; *letter",
    "e gentle up; s calm write; *baby+heart",
    "s ask write; e think; *letter",
    "e gentle pray; s calm write; *letter",
    "s worry touch; e cry",
    "e shy eyes; s gentle; *-brokenheart",
    "s gentle stop; e shy; *heart",
    "@homenight n e i; e warm; n laugh; i laugh",
    "n laugh joy >e; e laugh; i scared; *moon",
    "e warm open >n; n wow; i wow",
    "i laugh joy >e; e warm; n laugh; *cow",
    "e serious tell >n; n wow; i wow; *lion",
    "n ask open >e; e calm; i wow; *lion",
    "e proud up >n; n wow; i scared; *cave+lion",
    "i scared cheeks >e; e calm; n scared; *lion",
    "e wow clap >i; i scared; n scared; *fox",
    "@cave; ^fox:210; ^lion:600",
    "@homenight n e i; n scared stop >e; i scared; e calm; *fox",
    "e proud up >n; n wow; i wow; *fox+tracks",
    "e laugh tell >i; i laugh; n wow; *tracks+-lion",
    "i happy clap >e; e warm; n tired; *fox",
    "e warm up >i; i happy; n sleep; *bread",
    "@homenight n d e; d warm point >e; n sleep !zzz; e warm",
    "e laugh mouth >d; d laugh; n sleep !zzz; *bed"
  ]);

  story("lesson06", [
    "@clinic s h; s worry; h happy wave",
    "h warm reach; s shy",
    "s worry both; h gentle; *'?",
    "h gentle point; s listen; *gloves+mask",
    "s ask open; h calm; *chart",
    "h calm hold:chart; s listen; *pen",
    "s ask chin; h listen; *face-k",
    "h serious up; s listen; *heart",
    "s shy open; h warm; *'?",
    "h warm stop; s happy; *clock+moon",
    "s warm thanks; h warm; *heart",
    "@clinic r e h; r worry; e tired; h happy",
    "h gentle reach >e; e tired; r calm; *chair",
    "e calm self >h; h happy hold:chart; r calm",
    "h ask write >e; e think; r calm; *week",
    "e shy shrug >h; h calm; r calm; *week",
    "h gentle open >r; r calm; e calm; *'?",
    "r calm self >h; h listen; e warm; *house+heart",
    "h serious open >e; e calm; r worry; *people",
    "e warm back >h; h calm; r warm; *heart",
    "h gentle open >e; e tired; r worry; *'?",
    "e ill head >h; h serious; r worry; *bed",
    "h ask write >e; e think; r worry; *week",
    "e ill head >h; h serious; r worry; *week",
    "r angry point >e; e shy; h wow; r !",
    "e sorry shrug >r; r sad; h gentle; *heart",
    "h gentle give:cuff >r; r calm; e calm; *heart",
    "e laugh reach >h; h laugh; r calm; *heartbeat",
    "h calm write >r; r listen; e calm; *phone",
    "r firm self >h; h calm; e warm; *phone",
    "@clinic y t; t worry carry:dog!; y happy",
    "y happy open; t worry",
    "t gentle; y listen; *people",
    "y gentle stop; t calm; *clock",
    "t warm; y warm; *heart",
    "y ask write; t think; *needle",
    "t shy; y calm; *needle",
    "y gentle open; t worry; *'?",
    "t sad; y serious; *stairs+paw",
    "y gentle touch; t worry; *paw",
    "t gentle; y calm; *heart",
    "y serious hold:thorn; t scared; *paw",
    "t happy; y happy; *'?",
    "y calm up; t listen; *water+paw",
    "t ask; y listen; *house",
    "y serious stop; t listen; *-paw+week",
    "t laugh; y laugh; *heart"
  ]);

  story("lesson07", [
    "@clinic/pharmacy s v=coat; s calm; v calm; *phone",
    "v worry; s listen; *rx",
    "s think; v worry; *-pills",
    "@clinic s c h; s worry give:rx >c; c calm; h calm",
    "c wow head >s; s calm; h doubt; *pen",
    "h doubt up >c; c sorry; s calm; *computer",
    "c serious tell >s; s listen; h calm; *rx+pills",
    "s shy both >c; c gentle; h gentle",
    "c warm up >s; s wow; h happy; *heart",
    "h laugh clap >s; s shy; c happy",
    "s happy joy >h; h happy; c happy; *phone",
    "@clinic r e c; r worry; e tired; c calm hold:chart",
    "c gentle tell >e; e worry; r worry; *blood",
    "e worry open >c; c calm; r worry; *'?",
    "c gentle give:pills >e; e listen; r calm; *pills+injera",
    "e ask belly >c; c serious; r calm; *pills",
    "c serious stop >e; e listen; r listen; *-pills",
    "e ask open >c; c serious; r calm; *-pills",
    "c firm up >e; e listen; r listen; *pills+week",
    "c gentle open >e; e think; r calm; *'?",
    "e proud up >c; c happy; r happy; *pills+injera",
    "c warm clap >e; e happy; r happy; *lentils",
    "r worry open >c; c listen; e calm; *'?",
    "c calm tell >r; r calm; e calm; *week",
    "e worry pray >c; c calm; r worry; *'?",
    "c serious up >e; e listen; r worry; *bed+clinic",
    "e warm thanks >c; c laugh; r laugh; *coffee",
    "c laugh stop >e; e shy; r laugh; *clock",
    "@shed j y; ^cow:400; j worry; y serious",
    "@shed j y; ^cow:400; j worry open; y listen; *-milk",
    "y serious touch; j worry",
    "j scared both; y serious; *milk",
    "y calm hold:needle; j worry",
    "j ask up; y calm; *needle",
    "y calm stop; j listen; *needle+week",
    "@shed j y; j ask open; y calm; *milk",
    "y firm stop; j wow; *-milk",
    "j sad head; y gentle; *money",
    "y gentle self; j calm; *cow+milk",
    "y serious tell; j listen; *water",
    "j ask chin; y listen; *'?",
    "y calm up; j listen; *phone+week",
    "y gentle open; j think; *milk",
    "j proud up; y happy; *-milk+week",
    "y warm wave; j happy; *sun",
    "j warm pray; y warm; *cow+heart"
  ]);

  story("lesson08", [
    "@clinicnight h; h serious phone; *phone",
    "@homenight/clinicnight x h; x scared; h wow; *face-f",
    "h serious; x scared; *house",
    "x scared; h serious; *church+door",
    "h firm; x scared; *ambulance",
    "x cry; h serious; *heartbeat",
    "h firm; x scared; *-phone+door",
    "x cry; h gentle; *ambulance",
    "@clinicnight x c; x scared; c sad",
    "c gentle reach; x scared; *chair",
    "x scared both; c sad; *heart",
    "c sad self; x scared; *flatline",
    "c sad both; x cry; *brokenheart",
    "x cry cheeks; c sad; *injera",
    "x cry; c sad touch",
    "x cry self; c gentle; *phone",
    "c gentle stop; x cry; *phone",
    "x sad open; c gentle; *heart",
    "c gentle touch; x sad; *face-h",
    "@night k; k scared carry:greydog",
    "@clinicnight k y; k scared carry:greydog!; y wow; *car",
    "@clinicnight~exam+dogill k y s; y firm point >s; k scared; s wow; *bandage+oxygen",
    "s scared give:bandage >y; y serious; k scared; *blood",
    "y firm up >s; s serious; k scared; *paw",
    "k cry both >y; y serious; s sad; *heart",
    "y gentle touch >k; k sad; s serious; *heart",
    "@clinicnight k y; y sad; k scared",
    "y sad tell; k worry; *paw",
    "k worry open; y sad; *'?",
    "y sad shrug; k sad; *brokenheart",
    "k cry open; y sad; *'?",
    "y gentle open; k cry; *heart",
    "k cry self; y gentle; *heart",
    "y gentle touch; k cry; *clock",
    "@clinicnight~exam+dogill k; k cry touch; k !heart",
    "@dawn~table+cup+cup s h; s sad; h tired",
    "h gentle touch; s sad",
    "s sad self; h sad; *moon",
    "h gentle self; s cry",
    "s ask eyes; h think",
    "h gentle shrug; s calm; *people",
    "s cry both; h worry; *brokenheart",
    "h firm stop; s sad; *people",
    "s tired head; h gentle; *work+moon",
    "h warm self; s wow; *house+bed",
    "s worry open; h tired",
    "h warm stop; s warm; *face-e+coffee",
    "@dawn s; s calm; *sun"
  ]);

  // ---------- The person you talk to. The names are the ids of the exercises. ----------
  // An interview has "ask" (they listen to your question) and one picture for every answer: "2-0" is question 3, first answer.
  // rows: for every question, the three possible answers, with "/" between them
  const interview = (id, place, ask, rows) => { const n = { ask }; rows.forEach((r, i) => r.split(" / ").forEach((t, k) => { n[i + "-" + k] = t; })); return talk(id, place, n); };

  // Lesson 1
  interview("l01-to-interview-neighbour-1", "@gate k", "gentle", ["proud point / gentle back / happy self", "proud up / laugh open / sad shrug", "warm self !heart / sad shrug / warm open", "calm chin / proud thanks / tired bent", "sad chin / think touch / sad self !heart"]);
  talk("l01-to-roleplay-1", "@home~table+cup+cup k", { start: "warm open", talk: "sad self; *hospital", ill: "worry back; *bandage", long: "sad chin; *house", miss: "gentle self !heart", care: "sad shrug; *world", end: "warm thanks" });
  talk("l01-to-roleplay-2", "@street d; d phone!", { start: "ask; *face-e", who: "ask", where: "wow !?", well: "worry; *face-e", back: "sad !heart", end: "warm" });
  // Lesson 2
  interview("l02-to-interview-1", "@bus v", "worry", ["angry both / sorry head / doubt shrug", "scared cheeks / worry head / sad shrug", "worry both / worry open / worry chin", "cry cheeks / scared both / calm shrug", "worry open / firm point / tired cross"]);
  talk("l02-to-roleplay-1", "@office~desk+computer+paper g", { start: "calm open; *door", what: "gentle open", why: "ask chin !?", when: "worry chin; *clock", ask: "think open; *face-m", doc: "calm up; *paper", end: "warm wave; *face-1" });
  talk("l02-to-roleplay-2", "@street k", { start: "gentle open !?", where: "ask chin", way: "calm point", again: "happy point; *church", time: "worry up; *rain", end: "warm wave" });
  // Lesson 3
  interview("l03-to-interview-1", "@gate k; k hold:news!", "listen", ["calm / happy / wow", "proud / angry / think", "worry / calm / doubt", "tired cheeks / worry chin / gentle shrug", "firm up / doubt shrug / tired stop"]);
  talk("l03-to-roleplay-1", "@home v; v phone!", { start: "scared; *-water", rumour: "firm; *phone", source: "doubt; *phone", what: "worry !?", call: "laugh; *clock", keep: "happy; *water", end: "warm !heart" });
  talk("l03-to-roleplay-2", "@office~desk+paper+paper g", { start: "calm open", go: "gentle reach", why: "ask chin !?", answer: "serious stop; *week", end: "happy up; *idea" });
  // Lesson 4
  interview("l04-to-interview-1", "@kitchen~table+jebena+cup e", "gentle", ["warm open / happy self / laugh joy", "warm back / calm up / happy open", "serious up / gentle chin / laugh stop", "laugh open / happy point / gentle chin", "tired stop / gentle shrug / sad self !heart"]);
  talk("l04-to-roleplay-1", "@home~table+injera+cup e=fest", { start: "laugh open", gift: "wow both; *gift", eat: "warm give:injera", wait: "proud point; *face-d", more: "firm give:injera", end: "warm pray" });
  talk("l04-to-roleplay-2", "@gate j", { start: "calm open", pay: "happy both; *money", day: "calm point; *house", work: "serious both; *people", end: "warm thanks" });
  // Lesson 5
  interview("l05-to-interview-1", "@room r; r hold:book!", "listen", ["happy / laugh / serious", "warm !heart / proud / shy", "warm / laugh / think", "calm / doubt / tired", "firm / gentle / laugh"]);
  talk("l05-to-roleplay-1", "@home~table+cup+cup k", { start: "sad open", amen: "tired head; *people", food: "sad stop; *-injera", talk: "gentle self !heart", end: "warm tell" });
  talk("l05-to-roleplay-2", "@bedroom~bed n=night", { start: "ask", begin: "scared; *cow", lion: "wow; *lion", why: "ask; *fox", more: "laugh joy", end: "sleep !zzz" });
  // Lesson 6
  interview("l06-to-interview-human-1", "@clinic k", "listen", ["calm shrug / calm up / sorry both", "ill self / pain shrug / worry open", "calm open / tired open / think chin", "tired head / worry cross / tired shrug", "calm open / gentle open / firm stop"]);
  interview("l06-to-interview-vet-1", "@clinic~exam d", "listen", ["happy open / warm self / warm self !heart", "worry shrug / calm up / think chin", "worry open / worry point / think chin", "sorry shrug / think point / tired chin", "calm open / gentle self / wow stop"]);
  talk("l06-to-roleplay-1", "@street d; d phone!", { start: "worry; *face-e", who: "scared !?", sick: "worry; *face-e", why: "angry", ask: "worry !?", num: "calm; *phone", end: "warm" });
  talk("l06-to-roleplay-2", "@home t; t phone!", { start: "worry; *bed", long: "worry", eat: "sad; *water", change: "wow; *people", end: "calm; *clinic" });
  talk("l06-to-roleplay-3", "@office v=scrubs", { start: "shy both", cards: "ask open; *paper", old: "worry back; *face-k", shift: "ask open; *clock", end: "warm thanks" });
  // Lesson 7
  interview("l07-to-interview-human-1", "@clinic e", "gentle", ["laugh joy / gentle open / tired bent", "proud up / shy cheeks / sorry shrug", "happy stop / ill shrug / shy open", "happy stop / shy head / worry cheeks", "proud both / tired stop / firm up"]);
  interview("l07-to-interview-vet-1", "@compound j; j phone!", "listen", ["happy / worry / sad", "laugh / calm / worry", "firm / calm / sorry", "proud / sorry / sorry", "calm / worry / doubt"]);
  talk("l07-to-roleplay-1", "@home~table+cup+cup k", { start: "proud up; *-pills", why: "firm stop; *money", price: "shy head", harm: "worry open; *pills", check: "think chin", end: "happy up; *pills" });
  talk("l07-to-roleplay-2", "@clinic~exam+dog t", { start: "laugh joy", one: "listen up", two: "worry cheeks", three: "wow open; *moon", check: "laugh stop", end: "proud up; *phone" });
  talk("l07-to-roleplay-3", "@office~desk+paper+computer h", { start: "tired head", what: "ask open", oh: "scared cheeks; *paper+paper", do: "firm up; *needle", end: "warm thanks" });
  // Lesson 8
  interview("l08-to-interview-human-1", "@late x; x phone!", "scared", ["scared / worry / scared", "scared / cry / worry", "worry / scared / scared", "worry / scared / worry", "worry / calm / cry"]);
  interview("l08-to-interview-vet-1", "@street d; d phone!", "scared", ["scared / scared / angry", "scared / worry / sad", "worry / scared / sad", "scared / worry / calm", "firm / worry / cry"]);
  talk("l08-to-roleplay-1", "@clinicnight x", { start: "cry cheeks", alone: "sad both; *phone", water: "sad hold:water", see: "sad self; *door", end: "gentle thanks" });
  talk("l08-to-roleplay-2", "@clinic t", { start: "sad open !?", help: "worry both", joy: "sad self; *sun", fault: "cry cheeks; *brokenheart", with: "sad self !heart", end: "gentle pray; *sun" });
  talk("l08-to-roleplay-3", "@office v=scrubs", { start: "firm stop", quiet: "cry eyes", you: "sad open !?", tonight: "sad self; *moon", end: "gentle self; *face-e" });
})(typeof window === "undefined" ? globalThis : window);
