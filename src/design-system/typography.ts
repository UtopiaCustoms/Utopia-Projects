export const typographyStyles = {
  displayXl: "type-display-xl",
  displayLarge: "type-display-large",
  h1: "type-h1",
  h2: "type-h2",
  h3: "type-h3",
  h4: "type-h4",
  bodyLarge: "type-body-large",
  body: "type-body",
  small: "type-small",
  caption: "type-caption",
  button: "type-button",
} as const;

export type TypographyStyle = keyof typeof typographyStyles;
