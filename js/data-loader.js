// Data Loader Module
// Handles CSV loading and data preprocessing

class DataLoader {
    constructor() {
        this.rawData = [];
        this.processedData = [];
    }

    async loadData(csvPath) {
        try {
            this.rawData = await d3.csv(csvPath);
            this.processedData = this.processData(this.rawData);
            return this.processedData;
        } catch (error) {
            console.error('Error loading data:', error);
            throw error;
        }
    }

    processData(rawData) {
        return rawData.map(d => ({
            // Original fields (converted to proper types)
            age: +d.age,
            sex: d.sex,
            bmi: +d.bmi,
            children: +d.children,
            smoker: d.smoker,
            region: d.region,
            charges: +d.charges,

            // Derived fields
            ageGroup: this.getAgeGroup(+d.age),
            bmiCategory: this.getBMICategory(+d.bmi),
            chargeLevel: this.getChargeLevel(+d.charges),
            isSmoker: d.smoker === 'yes'
        }));
    }

    getAgeGroup(age) {
        if (age < 30) return '18-29';
        if (age < 40) return '30-39';
        if (age < 50) return '40-49';
        if (age < 60) return '50-59';
        return '60-64';
    }

    getBMICategory(bmi) {
        if (bmi < 18.5) return 'Underweight';
        if (bmi < 25) return 'Normal';
        if (bmi < 30) return 'Overweight';
        return 'Obese';
    }

    getChargeLevel(charge) {
        if (charge < 10000) return 'Low';
        if (charge < 20000) return 'Medium';
        if (charge < 40000) return 'High';
        return 'Very High';
    }

    // Statistical helpers
    getMean(data, accessor) {
        return d3.mean(data, accessor);
    }

    getMedian(data, accessor) {
        return d3.median(data, accessor);
    }

    getExtent(data, accessor) {
        return d3.extent(data, accessor);
    }

    groupBy(data, key) {
        return d3.group(data, d => d[key]);
    }

    rollup(data, reducer, key) {
        return d3.rollup(data, reducer, d => d[key]);
    }
}

// Export for use in other modules
window.DataLoader = DataLoader;
