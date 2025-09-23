<script lang="ts">
  interface Props {
    propFromOutside: string
  }

  let {
    propFromOutside = '',
  }: Props = $props();
</script>

<div class="outer bg-neutral-900 h-screen font-mono">
  <div class="max-w-lg mx-auto text-center">
    <h1 class="text-5xl p-8 text-sky-500">
      {propFromOutside}
    </h1>
    <p class="text-3xl">Neat. Monofonts look nerdy.</p>
  </div>
</div>