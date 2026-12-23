// One Word for Your Wi-Fi Speed Right Now — make.fun entry
// "Left on Read Since Tuesday".
// Live verify 15:09 VN 23/12/2026: accepting submissions, status
// open, entry fee null (detail and quota), can_submit true,
// entries_made 0, submissionCount 25, paid places 10, pot $2.02,
// R1 cutoff 23:22 VN 23/12, deadline 16:02 VN 24/12. Program
// writes ONE word plus a note of at most eight words and at most
// 100 characters, all inside 180 characters, to /output/entry.txt
// (gate in kit RULES.txt: UTF-8 text 1-180 characters). Judge
// weighs: on-brief one word + brief note first, then instant
// laugh, vivid imagery, economy of words, clean shareable humour.
// Field scan: 25 readable titles at build time. Crowded motifs
// to avoid: Glacial (3 titles), Archaeological (4), Prehistoric
// (2), pigeon-powered / pigeon post, dial-up / modem condolences,
// Geological / Tectonic, molasses, cave-painting router, frozen
// mid-blink, hand-painted photos, fossils, framefamine. So no
// ice, no deep time, no birds, no dial-up nostalgia, no syrup:
// the word has to come from a modern social slight instead.
// Ten candidates, each a different mechanism, note word counts:
//  1. Ghosting (note 6 words): Ghosting. It read my click, never
//     replied.
//  2. Seance (note 7 words): Seance. The loading spinner just
//     answered my grandmother.
//  3. Funeral (note 7 words): Funeral. We all watched the
//     spinner in silence.
//  4. Elderly (note 7 words): Elderly. It asks me to repeat
//     every click.
//  5. Introverted (note 7 words): Introverted. My router needs
//     alone time between pixels.
//  6. Hibernating (note 7 words): Hibernating. The spinner woke,
//     yawned, went back under.
//  7. Meditating (note 7 words): Meditating. One pixel at a
//     time, achieving enlightenment.
//  8. Amnesiac (note 6 words): Amnesiac. It forgets the page
//     halfway through loading.
//  9. Striking (note 6 words): Striking. The pixels demand
//     weekends off now.
// 10. Asthmatic (note 8 words): Asthmatic. Even the buffering
//     wheel is out of breath.
// Picked #1: ghosting is a speed everyone has felt socially
// before they feel it technically. The router has seen the
// request, understood it, and chosen silence, which turns
// buffering from a machine fault into a personal rejection.
// It touches none of the crowded clusters above.
// Revision pass (23/12/2026): the draft note "It read my
// click, never replied." merely explains what ghosting means,
// so the second half repeats the first. The final note uses
// the idiom instead and gives the silence an absurd duration:
// "Left my click on read since Tuesday." (7 of 8 words).
// "On read" proves the router saw the click, and Tuesday
// turns a slow load into days of being ignored, so the
// punchline lands on a specific day rather than a definition.
// Rejected in the same pass: "since breakfast" (too short to
// be a grievance) and "and started seeing other routers"
// (funny, but it spends the word budget on a second joke).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const word = "Ghosting";
const note = "Left my click on read since Tuesday.";
const line = `${word}. ${note}`;

// Contract: one word, note <= 8 words and <= 100 characters,
// whole entry <= 180 characters, single line.
if (/\s/.test(word)) throw new Error("word must be a single word");
const noteWords = note.trim().split(/\s+/).length;
if (noteWords > 8) throw new Error(`note is ${noteWords} words, max 8`);
if (note.length > 100) throw new Error(`note is ${note.length} chars, max 100`);
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length < 1 || line.length > 180) {
  throw new Error(`entry is ${line.length} characters, gate allows 1-180`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(
  `(${line.length}/180 characters, note ${noteWords}/8 words, ${note.length}/100 note chars -> ${out})`,
);
