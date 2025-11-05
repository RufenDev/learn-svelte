<script lang="ts">
  import type { LinkProps } from "./model.button";
  import RipplerEffect from "./ripple-effect.svelte";

  let {
    href = "#",
    class: className,
    disabled = false,
    loading = false,
    children,
    onclick,
  }: LinkProps = $props();
</script>

{#if disabled || loading}
  <span class={["", className]}>
    {@render children?.()}
  </span>
{:else}
  <a {href} class={["cursor-pointer underline-hover transition-colors disabled:cursor-default", className]}>
    {@render children?.()}
    <RipplerEffect />
  </a>
{/if}