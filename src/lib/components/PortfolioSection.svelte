<script lang="ts">
	import BasicSection0 from './BasicSection0.svelte';
	import { portfolios } from '$lib/data/portfolio';
</script>

<BasicSection0 title="Portfolio">
	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:w-[90%]">
		{#each portfolios as portfolio, index (index)}
			<a
				href={portfolio.href}
				rel="external"
				target="_blank"
				class="group flex flex-col gap-4 overflow-hidden p-5 font-sans"
			>
				<div class="aspect-video overflow-hidden rounded-2xl">
					<img
						src={portfolio.img.src}
						alt={portfolio.img.alt}
						loading="lazy"
						class="h-full w-full object-cover"
					/>
				</div>
				<div class="flex flex-col gap-2">
					<h3 class="truncate text-lg font-bold md:text-[26px]">{portfolio.title}</h3>
					<p class="whitespace-pre-wrap text-[#f3f3f3] md:text-[20px]">
						{portfolio.short_description}
					</p>
				</div>
			</a>
		{/each}
	</div>
</BasicSection0>
