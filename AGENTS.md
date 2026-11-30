# Working on this course

This repository is an experimental agent-guided baking course. The owner has explicitly made it public. Keep credentials, product-design details and internal company information out of it.

Before changing course structure or metadata, consult the **latest canonical specification on GitHub**: https://github.com/agentschools/course-spec/blob/main/SPEC.md. The authoring guide is https://github.com/agentschools/course-spec/blob/main/skills/create-course/SKILL.md. Do not assume this document replaces that specification.

The initial format review used course-spec commit `c06dfd70a2f469d6ce0e1d023ad7316b7b986618`. COURSE.md has supported frontmatter only; six naturally ordered exercise files have stable slugs, one H1 each, tutorial sections, and checks in agent-instructions. A school supplies the default interview. Keep resource notes outside exercises/ so they do not become extra course steps.

Physical actions belong to the learner. Never claim an agent has observed a kitchen action or verified food safety from a chat answer. Report evidence honestly. A quiz is a knowledge check, not proof that baking happened. Keep quantities, pan size, temperature, and timing consistent across lessons. Preserve the recipe's untested status until a real test bake is documented.

Exercises use the interactive components (`course-question`, `course-quiz`, `course-matching`, `course-teach-back`) from the unmerged agentschools/course-spec#20, pinned by exact commit in README.md and `script/test`. Consult that snapshot's SPEC.md as well as canonical main before editing them, and update both pins together. Preserve quiz choice order and stable IDs, keep answers separate from physical completion, and preserve all existing media links.

Keep this file current when course structure or media conventions change. Celebration candidates and superseded attempts live in `assets/celebration/`; keep publication copies free of private source references and embedded generation inputs.

## Sections and components

- Run `script/test` after edits. It lints the course with the pinned course-spec via `npx` (needs network), then runs Node's built-in test runner. No dependency installation, typecheck or code linter is configured.
- Body thematic breaks delimit two sections per exercise. Each ends with a `course-question` whose `<goal>` says what the agent listens for and when to wait. The spec has no branching, so put any "stay on this step" condition in the goal.
- Never treat a question reply, quiz result or teach-back as proof of physical completion. Keep public course resources free of private source provenance.
