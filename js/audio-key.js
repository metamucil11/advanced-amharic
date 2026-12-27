/* The names of the saved sound files. Used by the page (js/speech.js) and by tools/make-audio.js,
   so both always agree on how a text is cut into pieces and what each file is called.
   There are only two real Amharic voices, Mekdes (a woman) and Ameha (a man); each also speaks a little
   higher or lower, so that people in one scene can be told apart:
     w = Mekdes, s = Mekdes higher (Shifin), v = Mekdes lower (older women); m = Ameha, n = Ameha lower (older men). */
(function (root) {
  "use strict";
  // Every speaker of the course has a voice here; tests/run-tests.js checks it.
  const CAST = {
    "You": "w", "": "w", "ሽፍን": "s", "ማርታ": "w", "ሰብለ": "w", "ሄለን": "w", "ቤዛ": "w", "Doctor": "w", "Your mother": "w", "A visitor": "w", "Vet": "m", "ራሔል": "w", "ትዕግሥት": "w", "እማማ ወርቅነሽ": "v",
    "አበበ": "m", "ጌታቸው": "n", "ዶክተር ዮናስ": "m", "ዳዊት": "m", "አቶ በቀለ": "n", "አቶ አለሙ": "n", "ሊያ": "s", "ወይዘሮ አልማዝ": "v", "ዶክተር ሰብለ": "w", "ናታን": "m"
  };
  const AudioKey = {
    CAST,
    voiceOf: speaker => Object.prototype.hasOwnProperty.call(CAST, speaker) ? CAST[speaker] : "w",
    // One piece for each sentence.
    pieces(text) {
      return String(text).replace(/፡፡/g, "።").replace(/[—–\-«»“”"()\[\]*{}]/g, " ").replace(/\s*[→…]\s*/g, "፣ ").replace(/([?!])[?!]+/g, "$1").replace(/\s+/g, " ").replace(/ +(?=[፣፤።?!,])/g, "").split(/(?<=[።?!])/).map(t => t.replace(/[።\s፣፤]+$/, "").replace(/^[\s፣፤።]+/, "").trim()).filter(t => /[ሀ-ፚ0-9፩-፼]/.test(t));
    },
    name(voice, piece) {
      let a = 0xdeadbeef, b = 0x41c6ce57; const s = voice + "|" + piece;
      for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
      a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
      return voice + (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
    }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = AudioKey;
  root.AudioKey = AudioKey;
})(typeof window !== "undefined" ? window : globalThis);
