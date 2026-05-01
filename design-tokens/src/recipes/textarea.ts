/**
 * Textarea recipe — Layer 5 of the contract stack.
 *
 * Textarea shares the form-control semantics with Input, but has its own
 * vertical rhythm and minimum height because multiline writing surfaces need
 * different density treatment from single-line controls.
 */

export const textareaRecipe = {
  minHeight: {
    sm: 'min-h-20',
    md: 'min-h-20',
    lg: 'min-h-20',
  },
  paddingX: {
    sm: 'px-3',
    md: 'px-3',
    lg: 'px-4',
  },
  paddingY: {
    sm: 'py-2',
    md: 'py-2',
    lg: 'py-3',
  },
  text: {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  },
  radius: 'rounded-md',
} as const;

export type TextareaRecipe = typeof textareaRecipe;
