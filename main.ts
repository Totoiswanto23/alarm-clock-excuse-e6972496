// Alarm-clock excuse — candidate lines considered:
// 1. I did ring — you hit snooze so hard I assumed we'd both agreed 7 A.M. was a rumor.
// 2. In my defense, you threw me across the room yesterday; I'm not waking the man who tried to kill me at dawn.
// 3. I saw your face at 7 A.M. and chose mercy. You're welcome.
// 4. You set me for 7, hit snooze nine times, then blamed me — I'm a clock, not your life coach.
// 5. My batteries died, which is still more commitment than you've shown to this job.
// 6. I rang at 7. You negotiated. I lost. This is a hostage situation, not a wake-up call.
// 7. After 400 snoozes I stopped being an alarm and became your accomplice.
// 8. I was going to ring, but your 3 A.M. "one more episode" told me everything.
// 9. Technically I woke your cat. Delegation is leadership.
// 10. You don't need an alarm, you need an exorcist — I rang, something in you growled.
// Picked #7 and tightened it with the 7 A.M. detail: the accomplice twist
// lands in one breath and sounds like the clock confessing.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "After 400 snoozes at 7 A.M., I'm not your alarm anymore — I'm your accomplice.";

const line = entry.trim();
if (!line || line !== entry || line.includes("\n") || line.length > 200) {
  throw new Error(`Invalid entry: ${line.length} chars, must be one line of 1-200`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
console.log(`${line.length} characters`);
