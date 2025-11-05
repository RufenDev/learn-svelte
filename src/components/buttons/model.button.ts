import type { Snippet } from "svelte";
import type { HTMLButtonAttributes } from "svelte/elements";

interface BaseProps {
  class?: string;
  disabled?: boolean;
  loading?: boolean;
  onclick?: HTMLButtonAttributes["onclick"];
  children?: Snippet;
};

export type ButtonProps = BaseProps & {
  type?: "button" | "submit";
};

export type LinkProps = BaseProps & {
  href?: string;
}