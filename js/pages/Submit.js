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
        <main class="page-submit" style="max-width: 600px; margin: 2rem auto; padding: 1.5rem;">
            <h1 style="margin-bottom: 0.5rem;">Submit a Record</h1>
            <p style="opacity: 0.8; margin-bottom: 1.5rem;">
                Include a video proof link (YouTube, Medal, Streamable, etc.). Raw footage is recommended for top levels.
            </p>

            <form v-if="!submitted" @submit.prevent="submitRecord" style="display: flex; flex-direction: column; gap: 1rem;">
                <div>
                    <label style="display: block; margin-bottom: 0.35rem; font-weight: 600;">Player Name</label>
                    <input v-model="form.player" type="text" required placeholder="e.g. your GD username"
                        style="width: 100%; padding: 0.65rem; border-radius: 6px; border: 1px solid rgba(255,255,255,0.2); background: rgba(20,20,28,0.85); color: #fff;" />
                </div>

                <div>
                    <label style="display: block; margin-bottom: 0.35rem; font-weight: 600;">Level Name</label>
                    <input v-model="form.level" type="text" required placeholder="e.g. SoundCloud Workshop"
                        style="width: 100%; padding: 0.65rem; border-radius: 6px; border: 1px solid rgba(255,255,255,0.2); background: rgba(20,20,28,0.85); color: #fff;" />
                </div>

                <div>
                    <label style="display: block; margin-bottom: 0.35rem; font-weight: 600;">Percent</label>
                    <input v-model.number="form.percent" type="number" min="1" max="100" required
                        style="width: 100%; padding: 0.65rem; border-radius: 6px; border: 1px solid rgba(255,255,255,0.2); background: rgba(20,20,28,0.85); color: #fff;" />
                </div>

                <div>
                    <label style="display: block; margin-bottom: 0.35rem; font-weight: 600;">Video Link</label>
                    <input v-model="form.video" type="url" required placeholder="https://youtu.be/..."
                        style="width: 100%; padding: 0.65rem; border-radius: 6px; border: 1px solid rgba(255,255,255,0.2); background: rgba(20,20,28,0.85); color: #fff;" />
                </div>

                <div>
                    <label style="display: block; margin-bottom: 0.35rem; font-weight: 600;">Raw Footage / Notes (optional)</label>
                    <textarea v-model="form.notes" rows="3" placeholder="CPS, clicks, raw footage link, etc."
                        style="width: 100%; padding: 0.65rem; border-radius: 6px; border: 1px solid rgba(255,255,255,0.2); background: rgba(20,20,28,0.85); color: #fff;"></textarea>
                </div>

                <button type="submit" :disabled="sending"
                    style="padding: 0.75rem 1.25rem; border-radius: 8px; border: none; background: #fff; color: #111; font-weight: 700; cursor: pointer;">
                    {{ sending ? 'Sending...' : 'Submit Record' }}
                </button>
                <p v-if="error" style="color: #ff6b6b;">{{ error }}</p>
            </form>

            <div v-else style="padding: 1.5rem; border-radius: 8px; background: rgba(20,20,28,0.85); border: 1px solid rgba(255,255,255,0.2);">
                <h2>Record Sent!</h2>
                <p style="opacity: 0.85;">Thanks—your submission has been sent to the CSCL list team for review.</p>
                <button @click="resetForm" style="margin-top: 1rem; padding: 0.5rem 1rem; border-radius: 6px; cursor: pointer;">
                    Submit Another
                </button>
            </div>
        </main>
    `,
};
