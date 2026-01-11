// Main Application Module
// Orchestrates the entire dashboard

class Dashboard {
    constructor() {
        this.data = [];
        this.filteredData = [];
        this.dataLoader = new DataLoader();
        this.filters = new Filters();

        // Initialize chart instances
        this.charts = {
            kpi: new KPICards(),
            histogram: new HistogramChart('histogram-chart'),
            smoker: new SmokerImpactChart('smoker-chart'),
            scatter: new ScatterPlotChart('scatter-chart'),
            bmi: new BMIDonutChart('bmi-chart'),
            radar: new RadarChart('radar-chart'),
            violin: new ViolinPlotChart('violin-chart'),
            gender: new GenderBarChart('gender-chart'),
            heatmap: new HeatmapChart('heatmap-chart')
        };
    }

    async init() {
        try {
            // Load data
            this.data = await this.dataLoader.loadData('medical-charges.csv');
            this.filteredData = this.data;

            // Set up filter callbacks
            this.filters.onChange(() => this.onFilterChange());

            // Initial render
            this.renderAll();

            // Trigger page load animations
            Animations.pageLoad();

            console.log('Dashboard initialized successfully');
            console.log(`Loaded ${this.data.length} records`);
        } catch (error) {
            console.error('Error initializing dashboard:', error);
            this.showError('Failed to load data. Please refresh the page.');
        }
    }

    renderAll() {
        // Render all charts with current filtered data
        this.charts.kpi.update(this.filteredData);
        this.charts.histogram.render(this.filteredData);
        this.charts.smoker.render(this.filteredData);
        this.charts.scatter.render(this.filteredData);
        this.charts.bmi.render(this.filteredData);
        this.charts.radar.render(this.filteredData);
        this.charts.violin.render(this.filteredData);
        this.charts.gender.render(this.filteredData);
        this.charts.heatmap.render(this.filteredData);
    }

    onFilterChange() {
        // Apply filters to data
        this.filteredData = this.filters.filterData(this.data);

        console.log(`Filtered to ${this.filteredData.length} records`);

        // Re-render all charts with fade transition
        const chartContainers = document.querySelectorAll('.chart');

        Animations.fadeUpdate(chartContainers, () => {
            this.renderAll();
        });
    }

    showError(message) {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.innerHTML = `
      <div style="text-align: center; color: var(--accent-red);">
        <h2>⚠️ Error</h2>
        <p>${message}</p>
      </div>
    `;
    }
}

// Initialize dashboard when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const dashboard = new Dashboard();
    dashboard.init();

    // Make dashboard globally accessible for debugging
    window.dashboard = dashboard;
});
