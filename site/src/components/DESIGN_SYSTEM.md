# Red Lemon Article Design System

Use the primitives in `LearningPrimitives.jsx` for new articles. They encode the site's learning rhythm and keep articles visually consistent.

## Article Rhythm

1. Start with `ArticleHero`: one plain-language promise, not a marketing headline.
2. Introduce the mental model in short paragraphs.
3. Use `LearningCallout` for the single idea the reader should keep in working memory.
4. Place every interactive explanation inside `DemoPanel`.
5. Use `SegmentControl` when the reader chooses between modes.
6. Use `LessonButton` for actions. Keep one primary action visible per demo state.

## Visual Rules

- Prefer text, diagrams, and controls that directly teach the concept.
- Avoid decorative motion. If motion teaches state, it must still work with reduced motion.
- Keep controls at least 40px tall unless they are inline text links.
- Use `wm-*` color utilities and CSS variables instead of raw slate/blue classes in new components.
- Do not nest UI cards inside cards. A `DemoPanel` may contain controls, legends, and diagrams, but repeated inner cards should be small and clearly related.

## Accessibility Rules

- Every interactive control must be keyboard reachable and have visible focus.
- Do not hide focusable controls offscreen without `inert`.
- Use real buttons for actions and links for navigation.
- Label icon-only buttons with `aria-label`.
- Give diagrams a nearby text explanation or legend.
