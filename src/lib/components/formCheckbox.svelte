<script lang="ts">
    import { Checkbox, Label } from "bits-ui";
    import { Check } from "lucide-svelte";

    let {
        label,
        id,
        required = false,
        checked = $bindable(false)
    }: {
        label?: string,
        id?: string,
        required?: boolean,
        checked: boolean
    } = $props();
</script>

<div class="flex items-center space-x-3">
    <Checkbox.Root
        id={id}
        aria-labelledby={id + "-label"}
        class="border-muted bg-foreground data-[state=unchecked]:border-border-input data-[state=unchecked]:bg-background data-[state=unchecked]:hover:border-dark-40 peer inline-flex size-[25px] items-center justify-center rounded-md border transition-all duration-150 ease-in-out active:scale-[0.98]"
        name="hello"
        bind:checked={checked}
        {required}
    >
        {#snippet children({ checked })}
        <div class="text-background inline-flex items-center justify-center">
            {#if checked}
                <Check class="size-[15px]" />
            {/if}
        </div>
        {/snippet}
    </Checkbox.Root>
    <Label.Root
        id={id + "-label"}
        for={id}
        class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
    >
        {label}
    </Label.Root>
</div>
