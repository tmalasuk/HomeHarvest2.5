
import { getSuggestions } from '../ingredientCategories.js';

const AddItemModal = {

    name: "AddItemModal",
    emits: ['close', 'submit'],
    data: function () {
        return {
            name: '',
            quantity: 1,
            fillActive: false,
            closing: false,
            suggestions: [],
            highlightedIdx: -1,
            showSuggestions: false,
        }
    },

    props: {
        show: { type: Boolean, required: true },
        categories: { type: Array, required: true },
        modalMode: { type: String, required: true },
    },

    methods: {
        resetForm() {
            this.name = '';
            this.quantity = 1;
            this.suggestions = [];
            this.highlightedIdx = -1;
            this.showSuggestions = false;
        },

        handleClose() {
            if (this.closing) return;
            this.closing = true;
            setTimeout(() => {
                this.resetForm();
                this.$emit('close');
            }, 280);
        },

        handleSubmit() {
            if (!this.name.trim()) return;
            if (this.quantity < 1) return;

            setTimeout(() => {
                this.$emit('submit', {
                    name: this.name.trim(),
                    quantity: this.quantity,
                    mode: this.modalMode
                });
                this.resetForm();
            }, 150);
        },

        onNameInput() {
            this.highlightedIdx = -1;
            this.suggestions = getSuggestions(this.name);
            this.showSuggestions = this.suggestions.length > 0;
        },

        onNameKeydown(e) {
            if (!this.showSuggestions) return;
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                this.highlightedIdx = Math.min(this.highlightedIdx + 1, this.suggestions.length - 1);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                this.highlightedIdx = Math.max(this.highlightedIdx - 1, -1);
            } else if (e.key === 'Enter' && this.highlightedIdx >= 0) {
                e.preventDefault();
                this.pickSuggestion(this.suggestions[this.highlightedIdx]);
            } else if (e.key === 'Escape') {
                this.showSuggestions = false;
            }
        },

        pickSuggestion(suggestion) {
            this.name = this.capFirst(suggestion);
            this.showSuggestions = false;
            this.suggestions = [];
            this.highlightedIdx = -1;
        },

        capFirst(s) {
            return s.charAt(0).toUpperCase() + s.slice(1);
        },

        hideSuggestions() {
            // Small delay so mousedown on a suggestion fires before blur hides the list
            setTimeout(() => { this.showSuggestions = false; }, 120);
        },
    },

    computed: {
        qtyLabel() {
            return this.modalMode === 'pantry' ? 'Adding' : 'Quantity';
        },
        submitLabel() {
            return this.modalMode === 'pantry' ? 'Pantry' : 'List';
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
        <div class="add-item-backdrop" :class="{ show: show }" @click.self="handleClose"></div>
        <div class="add-item-container" ref="container" :class="{ show: show, 'fill-active': fillActive, closing: closing }">
            <svg class="modal-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <rect class="modal-svg-rect" ref="svgRect" x="1.5" y="1.5" width="calc(100% - 3px)" height="calc(100% - 3px)" rx="18" ry="18"
                    fill="none" stroke="white" stroke-width="3"
                    stroke-dasharray="9999" stroke-dashoffset="9999"/>
            </svg>

            <form @submit.prevent="handleSubmit">
                <span class="close-x" @click="handleClose">&times;</span>
                <label for="addItemName">Name</label>
                <div class="suggest-wrap">
                    <input
                        type="text"
                        name="addItemName"
                        placeholder="Milk"
                        v-model="name"
                        autocomplete="off"
                        @input="onNameInput"
                        @keydown="onNameKeydown"
                        @blur="hideSuggestions"
                    />
                    <ul class="suggest-dropdown" v-if="showSuggestions && suggestions.length">
                        <li
                            v-for="(s, i) in suggestions"
                            :key="s"
                            class="suggest-item"
                            :class="{ active: i === highlightedIdx }"
                            @mousedown.prevent="pickSuggestion(s)"
                        >{{ capFirst(s) }}</li>
                    </ul>
                </div>

                <div class="qty mb-4">
                    <label for="addItemQty">{{ qtyLabel }}</label>
                    <input
                        type="number"
                        name="qty"
                        class="ms-auto"
                        min="1"
                        v-model.number="quantity"
                    />
                </div>

                <button class="btn" type="submit">
                    <i class="bi bi-arrow-left-circle"></i>
                    <span> Add To {{ submitLabel }}</span>
                </button>

            </form>
        </div>
    `,
};

export default AddItemModal;
