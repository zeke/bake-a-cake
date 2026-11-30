---
description: "Combine the ingredients gently and learn what ready-to-bake batter looks like."
agent-instructions: |
  Ask each interactive component when you reach it and wait for the learner's reply. Show quiz prompts and choices as written, in order. Answers and explanations are knowledge checks, never proof that a kitchen action happened.
  The stop-mixing quiz is required: after a wrong answer, give its feedback and let the learner try again before moving on. A correct answer still doesn't verify the batter.
  Adapt to the learner's preferred detail level: for just the next step, give one short action; for explain why, explain the relevant technique before that action. Confirm the specified equipment is available and pause for incompatible pan or oven setups. Let the learner change detail level anytime.
  Ask the learner to predict when they should stop mixing before combining wet and dry. Default completion: wait for learner confirmation that all measured ingredients are incorporated and no dry flour remains after scraping the bowl. Small lumps are acceptable. Never require tasting. Alternative checks are in ../resources/batter-interactions.md; a correct quiz alone does not verify physical completion.
---

# Prepare the batter

## Measure the dry ingredients

In the first bowl, whisk together **200 g flour, 150 g sugar, 8 g baking powder, and 2 g salt**. Break up obvious dry clumps.

## Mix the wet ingredients

In the second bowl, whisk **2 large eggs, 120 ml milk, 80 ml neutral oil, and 5 ml vanilla** until evenly combined.

<course-matching id="which-bowl">
  <prompt>Which bowl does each ingredient go in?</prompt>
  <target id="dry">The dry bowl</target>
  <target id="wet">The wet bowl</target>
  <item match="dry">Flour</item>
  <item match="dry">Sugar</item>
  <item match="dry">Baking powder</item>
  <item match="dry">Salt</item>
  <item match="wet">Eggs</item>
  <item match="wet">Milk</item>
  <item match="wet">Neutral oil</item>
  <item match="wet">Vanilla</item>
</course-matching>

## Fold the batter

Before pouring, consider: what will tell you it is time to stop mixing? Tell your agent your prediction.

Pour the wet mixture into the dry mixture. Use a spatula to fold from the bottom over the top, turning the bowl as you go. Scrape the sides and bottom so hidden flour joins the mixture.

**Fold gently until no dry flour remains. A few small lumps are fine.** Do not keep beating just to make it perfectly smooth; extra mixing can make the cake tougher.

### Watch the texture

This 20-second AI-generated demonstration illustrates folding and the stopping point. It is not a recording of a tested bake.

<video controls preload="metadata" poster="../assets/prepare-the-batter.png" width="100%">
  <source src="../assets/prepare-the-batter.mp4" type="video/mp4">
  <track kind="captions" src="../assets/prepare-the-batter.en.vtt" srclang="en" label="English" default>
  Your viewer does not support embedded video. Use the links below.
</video>

[Watch or download the video](../assets/prepare-the-batter.mp4) · [English captions](../assets/prepare-the-batter.en.vtt) · [Poster](../assets/prepare-the-batter.png) · [Transcript](../assets/prepare-the-batter.transcript.txt)

Some Markdown viewers, including GitHub, may strip the player or its caption track. Download the video and caption file together, keeping their matching basenames, and open them in a player that supports WebVTT.

**Transcript:** Slide the spatula down the side of the bowl, scoop underneath, and fold the batter over itself. Turn the bowl and repeat gently, scraping the bottom to catch dry flour. Stop when the dry streaks disappear. A few small lumps are fine.

[Video provenance and verification](../resources/video-verification.md).

<course-quiz id="batter-stop-mixing" required>
  <prompt>When should you stop mixing?</prompt>
  <choice id="perfectly-smooth" feedback="A few small lumps are fine. Extra mixing can make the cake tougher; look for dry flour instead of perfect smoothness.">When the batter is perfectly smooth</choice>
  <choice id="no-dry-flour" correct feedback="A few small lumps are fine. Extra mixing can make the cake tougher. Pour wet into dry, fold from the bottom over the top, and turn the bowl as you go. How does your batter look now?">When no dry flour remains</choice>
  <choice id="five-more-minutes" feedback="Use the batter as your guide, not a fixed mixing time. Stop once no dry flour remains after checking the sides and bottom.">After five more minutes</choice>
</course-quiz>

<course-question id="mixing">
  <prompt>What do you see after gently folding and scraping the sides and bottom of the bowl?</prompt>
  <goal>No dry flour with a few small lumps is fine: move on to the final batter check. If dry flour remains, have the student fold a few more times, scrape the sides and bottom, and look again. If they ask why lumps are fine, explain that extra mixing can make the cake tougher.</goal>
</course-question>

---

## Check your batter

Scrape the bottom once more. Look for dry flour pockets. If you see any, fold a few more times and check again. Do not taste raw batter. Wash hands and tools that touched raw eggs or flour.

Tell your agent what you see or say **“My batter is ready.”** If it seems unusually dry or separated, pause and review what you added. Keep this step active until you have checked it. Once ready, proceed directly to baking.

<course-question id="batter-check">
  <prompt>After scraping the bowl, is your batter incorporated with no dry flour remaining and ready to go straight into the pan?</prompt>
  <goal>Move on to baking once the student reports the batter is ready. If it still seems dry or separated, pause and review what they added, and keep this exercise open until the batter check is resolved.</goal>
</course-question>
