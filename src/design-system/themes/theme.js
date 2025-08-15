import { tokens } from "../tokens/tokens";

export const defaultTheme = {
  color: {
    text: {
      primary: tokens.color.neutral[900],
      secondary: tokens.color.neutral[600],
      inverse: tokens.color.neutral[0],
    },
    bg: {
      canvas: tokens.color.neutral[50],
      surface: tokens.color.neutral[0],
      subtle: tokens.color.neutral[100],
    },
    border: {
      default: tokens.color.neutral[200],
      strong: tokens.color.neutral[300],
      focus: tokens.color.brand[500],
    },
    intent: {
      primary: tokens.color.brand[500],
      primaryHover: tokens.color.brand[600],
      neutral: tokens.color.neutral[900],
      success: tokens.color.success[500],
      warning: tokens.color.warning[500],
      danger: tokens.color.danger[500],
    },
  },
  space: tokens.space,
  radius: tokens.radius,
  shadow: tokens.shadow,
  type: tokens.type,
};
