---
description: "Bake the batter and check the center before cooling your cake."
agent-instructions: |
  Ask each interactive component when you reach it and wait for the learner's reply. Show quiz prompts and choices as written, in order. Answers and explanations are knowledge checks, never proof that a kitchen action happened.
  Adapt to the learner's preferred detail level: for just the next step, give one short action; for explain why, explain the relevant technique before that action. Confirm the specified equipment is available and pause for incompatible pan or oven setups. Let the learner change detail level anytime.
  Wait for the learner to report a set center, a skewer without wet batter, and the cake removed safely to cool. Timing alone is not completion. Explain that the proposed time is untested; if it browns while the center remains wet, help troubleshoot rather than declaring it done.
---

# Bake the cake

## Fill the pan

Pour the batter into the prepared pan and gently level the surface. Place it on the oven's middle rack with dry oven mitts. Close the door and set a timer for **25 minutes**.

## Check the center

The draft estimate is **25–35 minutes**, but ovens vary and this recipe is untested. At 25 minutes, carefully check: the surface should be set and a skewer inserted into the center should come out without wet batter. A few moist crumbs are fine. If wet batter remains, bake another 3–5 minutes and check again. Do not rely on color or the timer alone.

### Watch the demonstration

This 20-second AI-generated illustration supports the technique above; it is not a recording of a tested bake.

<video controls preload="metadata" poster="../assets/bake-the-cake.png" width="100%">
  <source src="../assets/bake-the-cake.mp4" type="video/mp4">
  <track kind="captions" src="../assets/bake-the-cake.en.vtt" srclang="en" label="English" default>
  Your viewer does not support embedded video. Use the links below.
</video>

[Watch or download](../assets/bake-the-cake.mp4) · [English captions](../assets/bake-the-cake.en.vtt) · [Poster](../assets/bake-the-cake.png) · [Transcript](../assets/bake-the-cake.transcript.txt)

**Transcript:** The timer is a reminder to check, not proof the cake is done. Insert a thin skewer into the center and pull it straight out. It should have no wet batter. Use dry oven mitts and let the cake cool before frosting.

Some Markdown viewers may strip the player or caption track. Download the video and matching caption file together for a WebVTT-capable player. [Media verification notes](../resources/video-verification.md).

<course-quiz id="bake-readiness">
  <prompt>How do you know the cake is ready?</prompt>
  <choice id="timer-rang" feedback="The timer tells you when to check, not whether the cake is done. Check the center and test with a skewer.">The timer rang</choice>
  <choice id="golden-top" feedback="Color alone does not tell you whether the center is baked. Check the center and use a skewer.">The top looks golden</choice>
  <choice id="center-set-skewer-clean" correct feedback="A few moist crumbs are fine. If the skewer has wet batter, give it another 3–5 minutes and check again.">The center is set and a skewer comes out clean.</choice>
  <choice id="risen-above-pan" feedback="Height is not a doneness test. Look for a set center and a skewer without wet batter.">The cake has risen above the edge of the pan</choice>
</course-quiz>

<course-quiz id="check-again">
  <prompt>You check the cake at 25 minutes and the skewer comes out with wet batter. How many more minutes should it bake before you check again?</prompt>
  <answer>3 to 5 minutes</answer>
  <rubric>
    <criterion>Accept any number from 3 to 5, with or without "minutes".</criterion>
    <criterion>10 or more means the learner is following the timer instead of checking. Ask what tells them the cake is done.</criterion>
  </rubric>
  <explanation>Ovens vary and this recipe is untested, so check again after a short interval rather than adding a long block of time.</explanation>
</course-quiz>

<course-question id="doneness">
  <prompt>What did the center and skewer show when you checked the cake?</prompt>
  <goal>A set center and a skewer without wet batter lead into safe removal and cooling, with dry mitts and the heat-safe landing spot. If the skewer has wet batter, have the student bake another 3 to 5 minutes and check again. The timer and the top's color don't show doneness.</goal>
</course-question>

---

## Cool safely

Use dry mitts to place the pan on a heat-safe surface. Turn the oven off. Let the cake rest in the pan for about 10 minutes, then carefully loosen the edge and turn it onto a rack. Remove the parchment. Let it cool completely before frosting; this may take an hour or more.

## Report what happened

Tell your agent the bake time and what the skewer showed. Note any problems for the test-bake record. The next step waits until the cake is cool to the touch, not merely until a timer ends.

<course-question id="cooling">
  <prompt>What were the bake time and skewer result, and is the cake now completely cool before decorating?</prompt>
  <goal>Record the bake time and skewer result for the test-bake notes. Move on to decorating only once the student reports the cake is completely cool. If it's still warm, wait rather than frosting it.</goal>
</course-question>
