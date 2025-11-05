<script lang="ts">
  import type { ButtonProps } from "./model.button";
  import RipplerEffect from "./ripple-effect.svelte";

  let {
    class: className,
    type = "button",
    disabled = false,
    loading = false,
    children,
    onclick,
  }: ButtonProps = $props();
</script>

<button
  {type}
  {onclick}
  disabled={disabled || loading}
  class={["cursor-pointer underline-hover transition-colors disabled:cursor-default", className]}
>
  {@render children?.()}
  <RipplerEffect />
</button>
