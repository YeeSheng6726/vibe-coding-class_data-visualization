// KPI Cards Module

class KPICards {
    constructor() {
        this.cards = document.querySelectorAll('.kpi-card');
    }

    update(data) {
        if (!data || data.length === 0) return;

        // Calculate metrics
        const avgCharge = d3.mean(data, d => d.charges);
        const totalPatients = data.length;

        const smokers = data.filter(d => d.isSmoker);
        const nonSmokers = data.filter(d => !d.isSmoker);
        const avgSmokerCharge = d3.mean(smokers, d => d.charges) || 0;
        const avgNonSmokerCharge = d3.mean(nonSmokers, d => d.charges) || 0;
        const smokerPremium = avgNonSmokerCharge > 0
            ? ((avgSmokerCharge - avgNonSmokerCharge) / avgNonSmokerCharge * 100)
            : 0;

        const ageExtent = d3.extent(data, d => d.age);
        const ageRange = `${ageExtent[0]}-${ageExtent[1]}`;

        // Update KPI values with animation
        const kpiValues = document.querySelectorAll('.kpi-value');

        if (kpiValues[0]) {
            Animations.animateCounter(kpiValues[0], Math.round(avgCharge), false, true);
        }

        if (kpiValues[1]) {
            Animations.animateCounter(kpiValues[1], totalPatients, false, false);
        }

        if (kpiValues[2]) {
            Animations.animateCounter(kpiValues[2], Math.round(smokerPremium), true, false);
        }

        if (kpiValues[3]) {
            kpiValues[3].textContent = ageRange;
        }
    }
}

window.KPICards = KPICards;
