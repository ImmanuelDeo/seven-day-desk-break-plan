// Writes the seven-day desk-break plan to /output/entry.txt (<=1000 chars).
import { writeFileSync, mkdirSync } from "node:fs";

const plan = `7-Day Desk-Break Plan - 5 min or less, no equipment.
When: mid-morning & mid-afternoon (10:30, 15:00). Sit tall, feet flat. Stop if anything hurts.

Mon Reset: look 20 ft 20 s (20-20-20). 10 shoulder rolls back. Chin tucks x5, hold 3 s. 5 breaths, 4 s in / 6 s out.
Tue Neck & eyes: ear to shoulder 20 s each side. Look 20 ft 20 s. 5 chin tucks. 5 box breaths (4-4-4-4).
Wed Upper back: clasp hands, push palms forward, round back 15 s, release x3. Squeeze shoulder blades 10 s x3. 5 slow breaths.
Thu Hips: stand, hands on hips, gentle back bend 10 s x2. Seated figure-4 20 s each side. Sit tall. 5 box breaths.
Fri Wrists & eyes: arms out, pull fingers back 15 s each hand. Look 20 ft 20 s. 10 shoulder rolls. 5 slow breaths.
Sat Full reset: reach overhead 15 s. Seated cat-cow x8. Neck tilts 20 s each side. 5 box breaths.
Sun Light day: 20-20-20 eyes. 10 slow breaths. Sit tall, relax shoulders, note how you feel.
Breathe out longer than in. Sip water after each break.`;

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, plan, "utf8");
console.log("wrote", `${out}/entry.txt`, plan.length, "chars");
