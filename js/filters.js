// Filters Module
// Handles all filtering logic and UI interactions

class Filters {
    constructor() {
        this.activeFilters = {
            region: ['all'],
            smoker: 'all',
            ageMin: 18,
            ageMax: 64,
            bmiMin: 0,
            bmiMax: 100
        };

        this.callbacks = [];
        this.initializeUI();
    }

    initializeUI() {
        // Region filter
        const regionSelect = document.getElementById('filter-region');
        if (regionSelect) {
            regionSelect.addEventListener('change', (e) => {
                const selected = Array.from(e.target.selectedOptions).map(opt => opt.value);
                this.activeFilters.region = selected.includes('all') ? ['all'] : selected;
                this.notifyChange();
            });
        }

        // Smoker toggle buttons
        const toggleButtons = document.querySelectorAll('.toggle-btn');
        toggleButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                toggleButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.activeFilters.smoker = e.target.dataset.value;
                this.notifyChange();
            });
        });

        // Age range sliders
        const ageMin = document.getElementById('age-min');
        const ageMax = document.getElementById('age-max');
        const ageLabel = document.getElementById('age-range-label');

        const updateAgeRange = () => {
            const min = parseInt(ageMin.value);
            const max = parseInt(ageMax.value);

            // Ensure min doesn't exceed max
            if (min > max) {
                ageMin.value = max;
                this.activeFilters.ageMin = max;
            } else {
                this.activeFilters.ageMin = min;
            }

            if (max < min) {
                ageMax.value = min;
                this.activeFilters.ageMax = min;
            } else {
                this.activeFilters.ageMax = max;
            }

            ageLabel.textContent = `${this.activeFilters.ageMin} - ${this.activeFilters.ageMax}`;
            this.notifyChange();
        };

        if (ageMin) ageMin.addEventListener('input', updateAgeRange);
        if (ageMax) ageMax.addEventListener('input', updateAgeRange);

        // Reset button
        const resetBtn = document.getElementById('reset-filters');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.reset());
        }
    }

    filterData(data) {
        return data.filter(d => {
            // Region filter
            const regionMatch = this.activeFilters.region.includes('all') ||
                this.activeFilters.region.includes(d.region);

            // Smoker filter
            const smokerMatch = this.activeFilters.smoker === 'all' ||
                (this.activeFilters.smoker === 'yes' && d.isSmoker) ||
                (this.activeFilters.smoker === 'no' && !d.isSmoker);

            // Age filter
            const ageMatch = d.age >= this.activeFilters.ageMin &&
                d.age <= this.activeFilters.ageMax;

            return regionMatch && smokerMatch && ageMatch;
        });
    }

    onChange(callback) {
        this.callbacks.push(callback);
    }

    notifyChange() {
        this.callbacks.forEach(cb => cb(this.activeFilters));
    }

    reset() {
        this.activeFilters = {
            region: ['all'],
            smoker: 'all',
            ageMin: 18,
            ageMax: 64
        };

        // Reset UI
        const regionSelect = document.getElementById('filter-region');
        if (regionSelect) {
            regionSelect.value = 'all';
        }

        const toggleButtons = document.querySelectorAll('.toggle-btn');
        toggleButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.value === 'all') {
                btn.classList.add('active');
            }
        });

        const ageMin = document.getElementById('age-min');
        const ageMax = document.getElementById('age-max');
        const ageLabel = document.getElementById('age-range-label');

        if (ageMin) ageMin.value = 18;
        if (ageMax) ageMax.value = 64;
        if (ageLabel) ageLabel.textContent = '18 - 64';

        this.notifyChange();
    }

    getActiveFilters() {
        return { ...this.activeFilters };
    }
}

window.Filters = Filters;
