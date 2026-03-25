import CategoryPanel from "./CategoryPanel.js";
import DurationInput from "./DurationInput.js";

const ShopGridItem = {

    name: "ShopGridItem",

    components: { CategoryPanel, DurationInput },

    props: {
        sortedByCat: { type: Array, required: true },
        categories: { type: Array, required: true },
        filteredShoppingList: { type: Array, required: true },
        saveState: { type: String, default: null },
        moveCategories: { type: Array, required: true },
        selectedCategoryMove: { type: Object, default: null },
        confirmVisible: { type: Boolean, required: true },
        confirmLabel: { type: String, required: true },
        organizeMode: { type: Boolean, required: true },
        showEmptyCats: { type: Boolean, required: true },
        selectedCategoryGrocery: { type: Object, default: () => ({ name: '' }) },
        isDesktop: { type: Boolean, required: true },
        isMobile: { type: Boolean, required: true },
        units: { type: Array, required: true },
    },

    emits: [
        'select-category',
        'edit-category',
        'change-save-state',
        'update-move-category',
        'run-action',
        'qty-increase',
        'qty-decrease',
        'update-expiration',
    ],

    data() {
        return {};
    },

    methods: {
        handleCategoryClick(cat) {
            this.$emit('select-category', cat);
        },
    },

    template: `
        <div v-for="(cat, index) in sortedByCat" :key="cat.id" :data-id="cat.id">
            <div class="grid-item"
                    v-if="cat.products.length != 0 || showEmptyCats"
                    :class="{ 'empty-cat': cat.products.length === 0 }">
                <div class="sort-box">
                    <div class="category-header" @click="handleCategoryClick(cat)">
                        <span class="grip" v-if="organizeMode" @click.stop><i class="bi bi-grip-horizontal"></i></span>
                        <span :class="{ 'active-header': selectedCategoryGrocery.name == cat.name }">{{ cat.name }}</span>
                        <div class="wrap">
                            <i class="bi bi-pencil-square"
                                @click.stop="$emit('edit-category', categories.find(c => c.id === cat.id))"
                                v-show="organizeMode && cat.custom">
                            </i>
                        </div>
                    </div>
                    <category-panel
                        v-if="isMobile && organizeMode && selectedCategoryGrocery.name === cat.name"
                        :mode="'mobile'"
                        :category-name="cat.name"
                        :filtered-shopping-list="filteredShoppingList"
                        :save-state="saveState"
                        :move-categories="moveCategories"
                        :selected-category-move="selectedCategoryMove"
                        :confirm-visible="confirmVisible"
                        :confirm-label="confirmLabel"
                        @update-move-category="$emit('update-move-category', $event)"
                        @change-save-state="$emit('change-save-state', $event)"
                        @run-action="$emit('run-action')">
                    </category-panel>
                </div>

                <!-- what appears when organize isn't clicked  -->
                <ul class="item-list">
                    <li v-for="product in cat.products" :key="product.id">
                        <label class="circle-check">
                            <input class="check-me-off" v-model="product.bought"
                                type="checkbox">
                            <span class="circle"></span>
                            <span class="item-name"
                                :class="{'checked': product.bought}">{{product.name}}</span>
                        </label>
                        <transition name="item-swap" mode="out-in">
                            <div class="item-count" v-if="!product.bought" :key="'qty'">
                                <i :class="product.qty === 1 ? 'bi bi-trash-fill' : 'bi bi-dash-lg'" @click="$emit('qty-decrease', product)"></i>
                                <p class="number">{{product.qty}}</p>
                                <i class="bi bi-plus-lg" @click="$emit('qty-increase', product)"></i>
                            </div>
                            <duration-input
                                v-else
                                :key="'exp'"
                                :duration="product.durationValue"
                                :unit-index="product.selectedUnit"
                                :units="units"
                                track-width="80px"
                                @update:duration="product.durationValue = $event; $emit('update-expiration', product)"
                                @update:unit-index="product.selectedUnit = $event; $emit('update-expiration', product)"
                            />
                        </transition>
                    </li>
                </ul>
            </div>
        </div>
    `,
};

export default ShopGridItem;
