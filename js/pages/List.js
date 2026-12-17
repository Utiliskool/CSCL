import { store } from "../main.js";
import { embed } from "../util.js";
import { score } from "../score.js";
import { fetchEditors, fetchList } from "../content.js";

import Spinner from "../components/Spinner.js";
import LevelAuthors from "../components/List/LevelAuthors.js";

const roleIconMap = {
    owner: "crown",
    admin: "user-gear",
    helper: "user-shield",
    dev: "code",
    trial: "user-lock",
};

export default {
    components: { Spinner, LevelAuthors },
    template: `
        <main v-if="loading">
            <Spinner></Spinner>
        </main>
        <main v-else class="page-list">
                        <div class="list-container">
                <input
                    type="text"
                    v-model="searchQuery"
                    class="list-search"
                    placeholder="Search level(s)"
                />
                <table class="list" v-if="filteredList.length">
                    <tr v-for="{ level, err, i } in filteredList" :key="i">

                        <td class="rank">
                            <p v-if="i + 1 <= 150" class="type-label-lg">#{{ i + 1 }}</p>
                            <p v-else class="type-label-lg">Legacy</p>
                        </td>
<td class="level" :class="{ 'active': selected == i, 'error': !level }">
    <button @click="selected = i">
        <span class="type-label-lg" style="display: block;">{{ level?.name || \`Error (\${err}.json)\` }}</span>
        <span v-if="level?.verifier" class="type-label-md" style="display: block; margin-top: 8px; opacity: 0.75;">Verified by {{ level.verifier }}</span>
    </button>
</td>
                    </tr>
                </table>
                <p v-else class="type-label-lg" style="padding: 1rem;">No matching levels found.</p>
            </div>
            <div class="level-container">
                <div class="level" v-if="level">
                    <h1>{{ level.name }}</h1>
                    <LevelAuthors :author="level.author" :creators="level.creators" :verifier="level.verifier"></LevelAuthors>
                    <iframe class="video" id="videoframe" :src="video" frameborder="0"></iframe>
                    <ul class="stats">
                        <li>
                            <div class="type-title-sm">Points when completed</div>
                            <p>{{ score(selected + 1, 100, level.percentToQualify) }}</p>
                        </li>
                        <li>
                            <div class="type-title-sm">ID</div>
                            <p>{{ level.id }}</p>
                        </li>
                        <li>
                            <div class="type-title-sm">Password</div>
                            <p>{{ level.password || 'Free to Copy' }}</p>
                        </li>
                    </ul>
                    <h2>Records</h2>
                    <p v-if="selected + 1 <= 75"><strong>{{ level.percentToQualify }}%</strong> or better to qualify</p>
                    <p v-else-if="selected +1 <= 150"><strong>100%</strong> or better to qualify</p>
                    <p v-else>This level does not accept new records.</p>
                    <table class="records">
                        <tr v-for="record in level.records" class="record">
                            <td class="percent">
                                <p>{{ record.percent }}%</p>
                            </td>
                            <td class="user">
                                <a :href="record.link" target="_blank" class="type-label-lg">{{ record.user }}</a>
                            </td>
                            <td class="mobile">
                                <img v-if="record.mobile" :src="'/assets/phone-landscape' + (store.dark ? '-dark' : '') + '.svg'" alt="Mobile">
                            </td>
                            <td class="hz">
                                <p>{{ record.hz }}Hz</p>
                            </td>
                        </tr>
                    </table>
                </div>
                <div v-else class="level" style="height: 100%; justify-content: center; align-items: center;">
                    <p>Error with the level! Please notify staff, we will get on it.</p>
                </div>
            </div>
            <div class="meta-container">
                <div class="meta">
                    <div class="errors" v-show="errors.length > 0">
                        <p class="error" v-for="error of errors">{{ error }}</p>
                    </div>
                    <div class="og">
                        <p class="type-label-md">Website layout made by <a href="https://tsl.pages.dev/" target="_blank">TheShittyList</a> and some elements tooken from <a href="https://spamchallengelist.com/#//" target="_blank">The GWA SCL</a></p>
                    </div>
 <p class="type-body">
    Welcome to the CSCL! A website run by Util made for ranking the hardest control spam challenges! This website is still under development so some elements may be unpolished or broken.
</p>
<div class="discord-notice">
    <p class="type-body">
        <strong>Notice:</strong> The linked Discord is <strong>not</strong> the official CSCL Discord due to the owner not being able to have Discord. Do not annoy any staff inside of Discord as they are not the main CSCL staff.
    </p>
</div>
                    <template v-if="editors">
                        <h3>List Editors</h3>
                        <ol class="editors">
                            <li v-for="editor in editors">
                            <img :src="'assets/' + roleIconMap[editor.role] + (store.dark ? '-dark' : '') + '.svg'" :alt="editor.role">
                                <a v-if="editor.link" class="type-label-lg link" target="_blank" :href="editor.link">{{ editor.name }}</a>
                                <p v-else>{{ editor.name }}</p>
                            </li>
                        </ol>
                    </template>
                    <h3>Submission Rules</h3>
                    <p>
                        Achieved the record without using hacks (however, FPS bypass and TPS bypass is allowed, TPS bypass is allowed up to 480 TPS).
                    </p>
                    <p>
                        Achieved the record on the level that is listed on the site - please check the level ID before you submit a record.
                    </p>
                    <p>
                        You must have non-edited clicks in your completions, if there is no click audio or edited clicks it will be invalidated.
                    </p>
                    <p>
                        The recording must have a previous attempt and entire death animation shown before the completion, unless the completion is on the first attempt. Everyplay records are exempt from this.
                    </p>
                    <p>
                        The recording must also show the player hit the endwall and show the cheat indicator if played with megahack or a different mod client or the completion will be invalidated.
                    </p>
                    <p>
                        Do not use secret routes or bug routes.
                    </p>
                    <p>
                        Do not use easy modes, only a record of the unmodified level qualifies.
                    </p>
                    <p>
                        There is no legacy list, all records will be accepted no matter the rank on the list.
                    </p>
                    <p>
                        If you are caught for cheating completions you will be asked to show all mods when completing levels.
                    </p>
                    <p>
                        It is recommended to show all mods after completing a level.
                    </p>                    
                </div>
            </div>
        </main>
    `,
    data: () => ({
        list: [],
        editors: [],
        loading: true,
        selected: 0,
        errors: [],
        roleIconMap,
        store,
        searchQuery: "",
    }),
    computed: {
        level() {
            return this.list[this.selected][0];
        },
        video() {
            if (!this.level.showcase) {
                return embed(this.level.verification);
            }

            return embed(
                this.toggledShowcase
                    ? this.level.showcase
                    : this.level.verification
            );
        },
        filteredList() {
                        const query = this.searchQuery.trim().toLowerCase();
            return this.list
                .map(([level, err], i) => ({ level, err, i }))
                .filter(({ level, i }) => {
                    if (!query) return true;
                    if (!level) return false;
                    return (
                        level.name?.toLowerCase().includes(query) ||
                        level.author?.toLowerCase().includes(query) ||
                        level.verifier?.toLowerCase().includes(query) ||
                        level.creators?.some((c) => c.toLowerCase().includes(query)) ||
                        String(level.id || "").includes(query) ||
                        `#${i + 1}`.includes(query)
                    );
                });
        },
    },
    async mounted() {

        this.list = await fetchList();
        this.editors = await fetchEditors();

        if (!this.list) {
            this.errors = [
                "Failed to load list. Retry in a few minutes or notify list staff.",
            ];
        } else {
            this.errors.push(
                ...this.list
                    .filter(([_, err]) => err)
                    .map(([_, err]) => {
                        return `Failed to load level. (${err}.json)`;
                    })
            );
            if (!this.editors) {
                this.errors.push("Failed to load list editors.");
            }
        }

        this.loading = false;
    },
    methods: {
        embed,
        score,
    },
};
