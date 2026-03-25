const AddCatModal = {

    name: "AddCatModal",
    emits: ['close', 'submit'],

    data() {
        return {
            name: '',
            nameError: false,
            fillActive: false,
            closing: false,
        };
    },

    props: {
        show: { type: Boolean, required: true },
    },

    methods: {
        handleClose() {
            if (this.closing) return;
            this.closing = true;
            setTimeout(() => {
                this.$emit('close');
            }, 280);
        },

        handleSubmit() {
            if (!this.name.trim()) {
                this.nameError = true;
                setTimeout(() => { this.nameError = false; }, 600);
                return;
            }
            this.$emit('submit', this.name.trim());
            setTimeout(() => this.handleClose(), 150);
        },

        resetForm() {
            this.name = '';
            this.nameError = false;
        },
    },

    watch: {
        show(val) {
            if (val) {
                this.closing = false;
                this.$nextTick(() => {
                    setTimeout(() => {
                        const rect = this.$refs.svgRect;
                        if (rect) {
                            const len = Math.ceil(rect.getTotalLength()) + 2;
                            rect.style.strokeDasharray = len;
                            rect.style.strokeDashoffset = len;
                            void rect.getBoundingClientRect();
                            rect.style.animation = 'sketch-in 0.7s cubic-bezier(0.165, 0.840, 0.440, 1.000) forwards';
                        }
                        this._fillTimer = setTimeout(() => { this.fillActive = true; }, 700);
                    }, 300);
                });
                this.$nextTick(() => {
                    setTimeout(() => {
                        const input = this.$refs.nameInput;
                        if (input) input.focus();
                    }, 400);
                });
            } else {
                this.resetForm();
                this.closing = false;
                this.fillActive = false;
                clearTimeout(this._fillTimer);
                const rect = this.$refs.svgRect;
                if (rect) {
                    rect.style.animation = 'none';
                    rect.style.strokeDasharray = '';
                    rect.style.strokeDashoffset = '';
                }
            }
        },
    },

    template: `
        <div class="modal-backdrop" :class="{ show: show }" @click.self="handleClose"></div>
        <div class="edit-cat-container" :class="{ show: show, 'fill-active': fillActive, closing: closing }">
            <svg class="modal-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <rect class="modal-svg-rect" ref="svgRect" x="1.5" y="1.5" width="calc(100% - 3px)" height="calc(100% - 3px)" rx="18" ry="18"
                    fill="none" stroke="white" stroke-width="3"
                    stroke-dasharray="9999" stroke-dashoffset="9999"/>
            </svg>

            <span class="close-x" @click="handleClose">&times;</span>

            <div class="edit-cat-body">
                <label for="add-cat-name">Category Name</label>
                <input
                    type="text"
                    id="add-cat-name"
                    ref="nameInput"
                    v-model="name"
                    :class="{ 'input-error': nameError }"
                    placeholder="e.g. Pet Food"
                    @keydown.enter.prevent="handleSubmit"
                />
                <div class="edit-cat-actions">
                    <button class="btn" @click="handleSubmit">
                        <i class="bi bi-plus-lg"></i> Add Category
                    </button>
                </div>
            </div>
        </div>
    `,
};

export default AddCatModal;
