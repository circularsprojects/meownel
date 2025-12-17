<script lang="ts">
    import type { V1EnvVar } from '@kubernetes/client-node';
    import FormInput from '$lib/components/formInput.svelte';
    import FormCheckbox from '$lib/components/formCheckbox.svelte';

    let { env }: { env: V1EnvVar[] } = $props();

    /* General Options (https://docker-minecraft-server.readthedocs.io/en/latest/variables/#general-options) */
    let MEMORY = env.find(e => e.name === 'MEMORY')?.value;
    let MEOWICE_FLAGS = env.find(e => e.name === 'USE_MEOWICE_FLAGS')?.value?.toLowerCase() === 'true';

    /* Server Options (https://docker-minecraft-server.readthedocs.io/en/latest/variables/#server) */
    let TYPE = env.find(e => e.name === 'TYPE')?.value;
    let VERSION = env.find(e => e.name === 'VERSION')?.value;
    let MOTD = env.find(e => e.name === 'MOTD')?.value;
    let DIFFICULTY = env.find(e => e.name === 'DIFFICULTY')?.value;
    let ICON = env.find(e => e.name === 'ICON')?.value;
    let MAX_PLAYERS = env.find(e => e.name === 'MAX_PLAYERS')?.value;
    let SEED = env.find(e => e.name === 'SEED')?.value;
    let MODE = env.find(e => e.name === 'MODE')?.value;
    let PORT = env.find(e => e.name === 'SERVER_PORT')?.value;
    let EXEC_DIRECTLY = env.find(e => e.name === 'EXEC_DIRECTLY')?.value?.toLowerCase() === 'true';

    /* Modpack Options */
    let MODPACK_PLATFORM = env.find(e => e.name === 'MODPACK_PLATFORM')?.value;
    let MODRINTH_MODPACK = env.find(e => e.name === 'MODRINTH_MODPACK')?.value;

    let extraEnv = $state("");

</script>

<div class="flex flex-col justify-evenly gap-8">
    <div class="flex flex-col gap-4">
        <h2 class="text-2xl font-semibold">General Options</h2>
        <FormInput
            label="Memory Allocation"
            id="memory"
            placeholder="e.g. 2G, 2048M (default: 1G)"
            value={MEMORY || ''}
        />

        <FormCheckbox
            label="Use Meowice Flags"
            id="meowice-flags"
            checked={MEOWICE_FLAGS}
        />
    </div>

    <div class="flex flex-col gap-4">
        <h2 class="text-2xl font-semibold">Server Options</h2>
        <FormInput
            label="Type"
            id="type"
            placeholder="e.g. VANILLA, PAPER, FABRIC, FORGE, NEOFORGE (default: VANILLA)"
            value={TYPE || ''}
        />

        <FormInput
            label="Version"
            id="version"
            placeholder="e.g. LATEST, 1.19.4, 1.20.1 (default: LATEST)"
            value={VERSION || ''}
        />

        <FormInput
            label="MOTD"
            id="motd"
            placeholder=""
            value={MOTD || ''}
        />

        <FormInput
            label="Difficulty"
            id="difficulty"
            placeholder="e.g. peaceful, easy, normal, hard (default: easy)"
            value={DIFFICULTY || ''}
        />

        <FormInput
            label="Icon"
            id="icon"
            placeholder="URL or path to an image"
            value={ICON || ''}
        />

        <FormInput
            label="Max Players"
            id="max-players"
            placeholder="default: 20"
            value={MAX_PLAYERS || ''}
        />

        <FormInput
            label="Seed"
            id="seed"
            placeholder=""
            value={SEED || ''}
        />

        <FormInput
            label="Mode"
            id="mode"
            placeholder="e.g. survival, creative, adventure, spectator (default: survival)"
            value={MODE || ''}
        />

        <FormInput
            label="Server Port"
            id="server-port"
            placeholder="default: 25565"
            value={PORT || ''}
        />

        <FormCheckbox
            label="Execute server jar directly"
            id="exec-directly"
            checked={EXEC_DIRECTLY}
        />
    </div>

    <div class="flex flex-col gap-4">
        <h2 class="text-2xl font-semibold">Modpack Options</h2>
        <FormInput
            label="Modpack Platform"
            id="modpack-platform"
            placeholder="e.g. MODRINTH, AUTO_CURSEFORGE, CURSEFORGE"
            value={MODPACK_PLATFORM || ''}
        />

        <FormInput
            label="Modrinth Modpack"
            id="modrinth-modpack"
            placeholder="Modrinth modpack ID or slug"
            value={MODRINTH_MODPACK || ''}
        />
    </div>

    <div class="flex flex-col gap-4">
        <h2 class="text-2xl font-semibold">Additional Variables</h2>
        <div class="flex flex-col gap-2">
            <label for="env">
                Additional Environment Variables <span class="text-sm text-muted">(one per line)</span>
            </label>
            <textarea
                id="env"
                placeholder="EULA=true"
                class="p-2 rounded-xl border border-border text-white w-full focus:border-primary outline-none duration-200 resize-none h-32"
                bind:value={extraEnv}>
            </textarea>
        </div>
    </div>

    <div class="flex flex-row gap-4">
        <button 
            type="submit" 
            class="bg-primary text-white p-2 rounded-xl w-full hover:bg-primary-hover transition duration-200"
        >
            Revert Changes
        </button>

        <button 
            type="submit" 
            class="bg-primary text-white p-2 rounded-xl w-full hover:bg-primary-hover transition duration-200"
        >
            Save Changes
        </button>
    </div>
</div>