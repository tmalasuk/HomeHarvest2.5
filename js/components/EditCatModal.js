const EditCatModal = {

    name: "EditCatModal",

    data: function () {
        return {
            fillActive: false,
            closing: false,
        }
    },

    props: {
        show: { type: Boolean, required: true },
        categoryName: { type: String, default: '' },
    },

    emits: ['close', 'save', 'delete', 'update:categoryName'],

    methods: {
        handleClose() {
            if (this.closing) return;
            this.closing = true;
            setTimeout(() => {
                this.$emit('close');
            }, 280);
        },
        handleSave() {
            this.$emit('save');
            setTimeout(() => this.handleClose(), 150);
        },
        handleDelete() {
            this.$emit('delete');
            setTimeout(() => this.handleClose(), 150);
        },
    },

    watch: {
        show(val) {
            if (val) {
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
            } else {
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
                <label for="cat-name">Name</label>
                <input
                    type="text"
                    id="cat-name"
                    :value="categoryName"
                    @input="$emit('update:categoryName', $event.target.value)"
                />
                <div class="edit-cat-actions">
                    <button class="btn edit-delete" @click="handleDelete">Delete</button>
                    <button class="btn" @click="handleSave">
                        <i class="bi bi-floppy"></i> Save
                    </button>
                </div>
            </div>
        </div>
    `,
};

export default EditCatModal;
