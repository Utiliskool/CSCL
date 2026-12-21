export default {
    data() {
        return {
            sending: false,
            submitted: false,
            error: '',
            form: {
                player: '',
                level: '',
                percent: 100,
                video: '',
                notes: '',
            },
        };
    },
    methods: {
        async submitRecord() {
            this.sending = true;
            this.error = '';
            try {
                const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },
                    body: JSON.stringify(this.form),
                });
                if (!res.ok) throw new Error('Submission failed');
                this.submitted = true;
            } catch (e) {
                this.error = 'Could not send record. Double-check your connection and try again.';
            } finally {
                this.sending = false;
            }
        },
        resetForm() {
            this.submitted = false;
            this.form = {
                player: '',
                level: '',
                percent: 100,
                video: '',
                notes: '',
            };
        },
    },
template: `
        <div style="width: 100%; min-height: calc(100vh - 5rem); background: var(--color-background, #1c1b1f); color: var(--color-on-background, #ffffff); display: flex; justify-content: center; padding: 3rem 1.5rem; box-sizing: border-box;">
            <div style="width: 100%; max-width: 600px; display: flex; flex-direction: column; gap: 1.25rem;">
                <div>
                    <h1 style="margin: 0 0 0.5rem 0; color: var(--color-on-background, inherit);">Submit a Record</h1>
                    <p style="margin: 0; opacity: 0.8; color: var(--color-on-background, inherit);">
                        Include a video proof link (YouTube, Medal, Streamable, etc.). Raw footage is recommended for top levels.
                    </p>
                </div>

                <form v-if="!submitted" @submit.prevent="submitRecord" style="display: flex; flex-direction: column; gap: 1rem;">
                    <div>
                        <label style="display: block; margin-bottom: 0.35rem; font-weight: 600;">Player Name</label>
                        <input v-model="form.player" type="text" required placeholder="e.g. your GD username"
                            style="width: 100%; padding: 0.65rem; border-radius: 6px; border: 1px solid rgba(128,128,128,0.35); background: var(--color-background-hover, rgba(128,128,128,0.15)); color: var(--color-on-background, inherit); box-sizing: border-box;" />
                    </div>

                    <div>
                        <label style="display: block; margin-bottom: 0.35rem; font-weight: 600;">Level Name</label>
                        <input v-model="form.level" type="text" required placeholder="e.g. wallsquiggle"
                            style="width: 100%; padding: 0.65rem; border-radius: 6px; border: 1px solid rgba(128,128,128,0.35); background: var(--color-background-hover, rgba(128,128,128,0.15)); color: var(--color-on-background, inherit); box-sizing: border-box;" />
                    </div>

                    <div>
                        <label style="display: block; margin-bottom: 0.35rem; font-weight: 600;">Percent</label>
                        <input v-model.number="form.percent" type="number" min="1" max="100" required
                            style="width: 100%; padding: 0.65rem; border-radius: 6px; border: 1px solid rgba(128,128,128,0.35); background: var(--color-background-hover, rgba(128,128,128,0.15)); color: var(--color-on-background, inherit); box-sizing: border-box;" />
                    </div>

                    <div>
                        <label style="display: block; margin-bottom: 0.35rem; font-weight: 600;">Video Link</label>
                        <input v-model="form.video" type="url" required placeholder="https://youtu.be/..."
                            style="width: 100%; padding: 0.65rem; border-radius: 6px; border: 1px solid rgba(128,128,128,0.35); background: var(--color-background-hover, rgba(128,128,128,0.15)); color: var(--color-on-background, inherit); box-sizing: border-box;" />
                    </div>

                    <div>
                        <label style="display: block; margin-bottom: 0.35rem; font-weight: 600;">Raw Footage / Notes (optional)</label>
                        <textarea v-model="form.notes" rows="3" placeholder="CPS, clicks, raw footage link, etc."
                            style="width: 100%; padding: 0.65rem; border-radius: 6px; border: 1px solid rgba(128,128,128,0.35); background: var(--color-background-hover, rgba(128,128,128,0.15)); color: var(--color-on-background, inherit); box-sizing: border-box;"></textarea>
                    </div>

                    <button type="submit" :disabled="sending"
                        style="padding: 0.75rem 1.25rem; border-radius: 8px; border: none; background: var(--color-primary, #4f8cff); color: #fff; font-weight: 700; cursor: pointer;">
                        {{ sending ? 'Sending...' : 'Submit Record' }}
                    </button>
                    <p v-if="error" style="color: #ff6b6b; margin: 0;">{{ error }}</p>
                </form>

                <div v-else style="padding: 1.5rem; border-radius: 8px; background: var(--color-background-hover, rgba(128,128,128,0.15)); border: 1px solid rgba(128,128,128,0.35);">
                    <h2 style="margin-top: 0;">Record Sent!</h2>
                    <p style="opacity: 0.85;">Thanks—your submission has been sent to the CSCL list team for review.</p>
                    <button @click="resetForm" style="margin-top: 1rem; padding: 0.5rem 1rem; border-radius: 6px; border: none; background: var(--color-primary, #4f8cff); color: #fff; cursor: pointer;">
                        Submit Another
                    </button>
                </div>
            </div>
        </div>
    `,
