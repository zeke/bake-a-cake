# Bake Your First Cake

An example course for experimenting with agent-guided learning: six small steps from buying ingredients to serving a cake. Start with [COURSE.md](COURSE.md).

This is a public experimental course for trying agent-guided lessons and media. It uses the [Agent Schools course format](https://github.com/agentschools/course-spec/blob/main/SPEC.md) including its interactive components and video transcripts. Public visibility is not evidence of tested school enrollment or renderer support.

[Interaction examples](resources/batter-interactions.md) explore three ways to finish the batter step. All six exercises now include a 20-second generated demonstration, matching poster, English captions and actual-audio transcript. Each video's WebVTT captions sit next to it with the same name (`prepare-the-batter.mp4` and `prepare-the-batter.vtt`), which is where the spec says agents look for a video's transcript. [Media verification](resources/video-verification.md) documents checks and limitations; [the manifest](resources/media-manifest.json) records exact assets. No learner progress is stored in this repository.

- [Buy the ingredients](exercises/01-buy-the-ingredients.md)
- [Preheat the oven](exercises/02-preheat-the-oven.md)
- [Prepare the batter](exercises/03-prepare-the-batter.md)
- [Bake the cake](exercises/04-bake-the-cake.md)
- [Decorate the cake](exercises/05-decorate-the-cake.md)
- [Serve to guests](exercises/06-serve-to-guests.md)

The recipe is an original, untested teaching example, not a kitchen-tested recipe. Validate it with a test bake before using this course for real instruction. No baking or live school enrollment was performed during authoring.

## Interactive components

The exercises use the spec's interactive components. The course pins course-spec to [6aa51b3](https://github.com/agentschools/course-spec/blob/6aa51b36f5ff4076cb488e71e93bdd4bee21ef56/SPEC.md), the head of [agentschools/course-spec#27](https://github.com/agentschools/course-spec/pull/27), which adds video transcripts, as a dev dependency in `package.json`. The tests lint the course with it and check the components with its parser. See [AGENTS.md](AGENTS.md) for how to run them.

- `course-question`: each exercise has two sections separated by a `---` break, and each section ends with an open question. Its `<goal>` tells the agent what to listen for and when to wait instead of moving on.
- `course-quiz`: True/False on lining the pan, multiple choice on mixing, doneness and serving, and a short answer on how long to keep baking. The stop-mixing quiz is `required`; the rest are practice.
- `course-matching`: equipment to its use, and ingredients to the dry or wet bowl.
- `course-teach-back`: why the cake must cool before frosting, and how you'd explain mixing and doneness to a friend.

Answers are knowledge checks. They never complete an exercise or prove that a kitchen step happened; the checks in each exercise's `agent-instructions` do that. On GitHub the tags are stripped and their text runs together, so short answers and rubrics are visible there.
