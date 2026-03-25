import DurationInput from "./DurationInput.js";
import { computeExpirationDate, getDurationValueAndUnit } from "../utils.js";

const EditItemModal = {

    name: "EditItemModal",
    emits: ['close', 'category-changed', 'name-changed'],
    components: {
        DurationInput
    },

    data: function () {
        return {
            durationValue: 1,
            selectedUnitIndex: 0,
            isEditingName: false,
            fillActive: false,
            closing: false,
            catSearch: '',
            showCatSuggestions: false,
            catHighlightedIdx: -1,
        }
    },

    props: {
        show: { type: Boolean, required: true },
        itemToEdit: { type: Object, default: null },
        productOfEditItem: { type: Object, default: null },
        categories: { type: Array, required: true },
        units: { type: Array, required: true }
    },

    methods: {
        handleClose() {
            if (this.closing) return;
            this.isEditingName = false;
            this.closing = true;
            setTimeout(() => {
                this.$emit('close');
            }, 280);
        },

        startEditingName() {
            this.isEditingName = true;
            this.$nextTick(() => {
                this.$refs.nameInput.focus();
                this.$refs.nameInput.select();
            });
        },

        stopEditingName() {
            this.isEditingName = false;

            if (!this.itemToEdit.name || !this.itemToEdit.name.trim()) {
                this.itemToEdit.name = this.productOfEditItem.name;
                return;
            }

            this.$emit('name-changed', {
                item: this.itemToEdit,
                product: this.productOfEditItem,
            });
        },

        onCategoryChange() {
            this.$emit('category-changed', {
                item: this.itemToEdit,
                product: this.productOfEditItem,
            });
        },

        onCatInput() {
            this.catHighlightedIdx = -1;
            this.showCatSuggestions = true;
        },

        onCatKeydown(e) {
            const filtered = this.filteredCats;
            if (!this.showCatSuggestions || !filtered.length) return;
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                this.catHighlightedIdx = Math.min(this.catHighlightedIdx + 1, filtered.length - 1);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                this.catHighlightedIdx = Math.max(this.catHighlightedIdx - 1, -1);
            } else if (e.key === 'Enter' && this.catHighlightedIdx >= 0) {
                e.preventDefault();
                this.pickCat(filtered[this.catHighlightedIdx]);
            } else if (e.key === 'Escape') {
                this.showCatSuggestions = false;
                this.catSearch = this.itemToEdit.category;
            }
        },

        pickCat(cat) {
            this.catSearch = cat.name;
            this.itemToEdit.category = cat.name;
            this.showCatSuggestions = false;
            this.catHighlightedIdx = -1;
            this.onCategoryChange();
        },

        hideCatSuggestions() {
            setTimeout(() => {
                this.showCatSuggestions = false;
                // Revert to current category name if input doesn't match
                if (!this.categories.find(c => c.name === this.catSearch)) {
                    this.catSearch = this.itemToEdit ? this.itemToEdit.category : '';
                }
            }, 120);
        },

        onDurationChange() {
            this.itemToEdit.expiration = computeExpirationDate(
                this.durationValue,
                this.selectedUnit
            );
        },
    },

    computed: {
        selectedUnit() {
            return this.units[this.selectedUnitIndex];
        },
        filteredCats() {
            const q = this.catSearch.trim().toLowerCase();
            if (!q) return this.categories;
            return this.categories.filter(c => c.name.toLowerCase().includes(q));
        },
    },

    watch: {
        itemToEdit: {
            immediate: true,
            handler(newVal) {
                if (!newVal) return;
                const { value, unitIndex } = getDurationValueAndUnit(newVal.expiration);
                this.durationValue = value;
                this.selectedUnitIndex = unitIndex;
                this.catSearch = newVal.category ?? '';
            }
        },
        show(val) {
            if (val) {
                this.$nextTick(() => {
                    setTimeout(() => {
                        const svgRect = this.$refs.svgRect;
                        const container = this.$refs.container;
                        if (svgRect && container) {
                            const { width, height } = container.getBoundingClientRect();
                            const r = 18;
                            const perimeter = Math.ceil(
                                2 * (width - 2 * r) + 2 * (height - 2 * r) + 2 * Math.PI * r
                            ) + 4;
                            svgRect.setAttribute('width', width - 2);
                            svgRect.setAttribute('height', height - 2);
                            svgRect.style.strokeDasharray = perimeter;
                            svgRect.style.strokeDashoffset = perimeter;
                            void svgRect.getBoundingClientRect();
                            svgRect.style.animation = 'sketch-in 0.7s cubic-bezier(0.165, 0.840, 0.440, 1.000) forwards';
                        }
                        this._fillTimer = setTimeout(() => { this.fillActive = true; }, 700);
                    }, 300);
                });
            } else {
                this.closing = false;
                this.fillActive = false;
                clearTimeout(this._fillTimer);
                const svgRect = this.$refs.svgRect;
                if (svgRect) {
                    svgRect.style.animation = 'none';
                    svgRect.style.strokeDasharray = '';
                    svgRect.style.strokeDashoffset = '';
                }
            }
        },
    },

    template: `
        <div class="modal-backdrop" :class="{ show: show }" @click.self="handleClose"></div>
        <div class="edit-item-container" ref="container" :class="{ show: show, 'fill-active': fillActive, closing: closing }">
            <svg class="modal-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <rect class="modal-svg-rect" ref="svgRect" x="1.5" y="1.5" width="calc(100% - 3px)" height="calc(100% - 3px)" rx="18" ry="18"
                    fill="none" stroke="white" stroke-width="3"
                    stroke-dasharray="9999" stroke-dashoffset="9999"/>
            </svg>

            <div v-if="itemToEdit">
                <span class="close-x" @click="handleClose">&times;</span>

                <!-- Title -->
                <div class="edit-item-header">
                    <h2 v-if="!isEditingName" class="edit-item-title truncate">
                        {{ itemToEdit.name }}
                    </h2>
                    <input
                        v-else
                        ref="nameInput"
                        type="text"
                        v-model="itemToEdit.name"
                        @blur="stopEditingName"
                        @keyup.enter="stopEditingName"
                    />
                    <i v-if="!isEditingName" class="bi bi-pencil-fill" @click="startEditingName"></i>
                </div>

                <!-- Qty slider -->
                <label for="qtySlider">
                    Qty left <span>{{ itemToEdit.qty }}%</span>
                </label>
                <input
                    type="range"
                    id="qtySlider"
                    min="0"
                    max="100"
                    step="10"
                    list="tickmarks"
                    v-model.number="itemToEdit.qty"
                    :style="{ '--slider-raw': itemToEdit.qty }"
                />
                <datalist id="tickmarks">
                    <option value="0"></option><option value="10"></option>
                    <option value="20"></option><option value="30"></option>
                    <option value="40"></option><option value="50"></option>
                    <option value="60"></option><option value="70"></option>
                    <option value="80"></option><option value="90"></option>
                    <option value="100"></option>
                </datalist>

                <!-- Category -->
                <label for="editItemCategory">Category</label>
                <div class="suggest-wrap">
                    <input
                        type="text"
                        id="editItemCategory"
                        autocomplete="off"
                        v-model="catSearch"
                        @input="onCatInput"
                        @keydown="onCatKeydown"
                        @focus="showCatSuggestions = true"
                        @blur="hideCatSuggestions"
                    />
                    <ul class="suggest-dropdown" v-if="showCatSuggestions && filteredCats.length">
                        <li
                            v-for="(cat, i) in filteredCats"
                            :key="cat.id"
                            class="suggest-item"
                            :class="{ active: i === catHighlightedIdx }"
                            @mousedown.prevent="pickCat(cat)"
                        >{{ cat.name }}</li>
                    </ul>
                </div>


                <!-- Expiration duration -->

                    <label  for="editItemExp">Expires in</label>
                    <duration-input
                        :duration="durationValue"
                        :unit-index="selectedUnitIndex"
                        :units="units"
                        @update:duration="durationValue = $event"
                        @update:unit-index="selectedUnitIndex = $event"
                        @change="onDurationChange"
                    />

            </div>
        </div>
    `,
};

export default EditItemModal;
