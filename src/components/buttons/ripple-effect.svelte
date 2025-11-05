<script lang="ts">
  let ripplers = $state<
    {
      x: number;
      y: number;
      size: number;
      id: string;
    }[]
  >([]);

  const DURATION = 800;

  const handleMouseDown = (e: MouseEvent) => {
    const container = e.currentTarget as HTMLDivElement;
    e.preventDefault();

    const size =
      container.clientWidth > container.clientHeight
        ? container.clientWidth
        : container.clientHeight;

    const x = e.layerX - size / 2;
    const y = e.layerY - size / 2;
    const id = crypto.randomUUID();
    ripplers.push({ x, y, size, id });

    setTimeout(() => {
      ripplers = ripplers.filter((rippler) => rippler.id !== id);
    }, DURATION);
  };
</script>

<div
  onmousedown={handleMouseDown}
  role="presentation"
  class="absolute inset-0 z-10 overflow-hidden"
>
  {#each ripplers as rippler (rippler.id)}
    <span
      class="pointer-events-none absolute rounded-full bg-text/40 animate-ripple transform-[scale(0)]"
      style={`top: ${rippler.y}px; left: ${rippler.x}px; width: ${rippler.size}px; height: ${rippler.size}px; animation-duration: ${DURATION}ms;`}
    ></span>
  {/each}
</div>
