<script lang="ts">
  import { Cake, Sun, Moon } from "svelte-heros-v2";
  import { themeHandler } from "../custom-runes/themeHandler.svelte";
  import Button from "../components/buttons/button.svelte";
  import Link from "../components/buttons/link.svelte";

  const themeStore = themeHandler();
</script>

<header
  class="sticky top-0 z-10 flex flex-row items-center justify-between p-5 backdrop-blur-md"
>
  <a href="/" class="group flex flex-row items-center gap-2">
    <Cake class="size-6 transition-all text-primary" />
    <span class="transition-colors group-hover:text-primary"> Svelte App </span>
  </a>

  <nav class="flex flex-row items-center gap-5">
    <Link href="/">Home</Link>
    <Link href="/about">About</Link>

    <Button onclick={themeStore.toggleTheme} class="size-6">
      <Sun
        class={[
          "absolute inset-0 transition-opacity",
          themeStore.theme === "dark" && "opacity-0",
        ]}
      />
      <Moon
        class={[
          "absolute inset-0 transition-opacity",
          themeStore.theme === "light" && "opacity-0",
        ]}
      />
    </Button>
  </nav>
</header>
