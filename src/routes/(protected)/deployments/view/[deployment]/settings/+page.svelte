<script lang="ts">
    import MinecraftEnv from "$lib/components/minecraftEnv.svelte";

    const { data } = $props();
    const { deployment, pods } = data;

    let env = deployment.spec?.template.spec?.containers[0].env || [];
</script>

<MinecraftEnv {env} />