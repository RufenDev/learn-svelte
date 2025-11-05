<script lang="ts">
  import Header from "./header.svelte";
  import Footer from "./footer.svelte";
  import Home from "../pages/page.home.svelte";
</script>

<div class="min-h-screen flex flex-col text-color-base">
  <Header />

  <main class="grow h-screen">
    <Home />
  </main>

  <Footer />
</div>
