// Histogram Chart Module

class HistogramChart {
    constructor(containerId) {
        this.container = d3.select(`#${containerId}`);
        this.margin = { top: 20, right: 30, bottom: 50, left: 60 };
        this.tooltip = d3.select('#tooltip');
    }

    render(data) {
        if (!data || data.length === 0) {
            this.container.html('<div class="chart-empty"><p>No data available</p></div>');
            return;
        }

        this.container.html('');

        const containerWidth = this.container.node().getBoundingClientRect().width;
        const containerHeight = 400;
        const width = containerWidth - this.margin.left - this.margin.right;
        const height = containerHeight - this.margin.top - this.margin.bottom;

        // Create SVG
        const svg = this.container.append('svg')
            .attr('width', containerWidth)
            .attr('height', containerHeight)
            .append('g')
            .attr('transform', `translate(${this.margin.left},${this.margin.top})`);

        // Create gradient
        const defs = svg.append('defs');
        const gradient = defs.append('linearGradient')
            .attr('id', 'histogram-gradient')
            .attr('x1', '0%')
            .attr('y1', '0%')
            .attr('x2', '100%')
            .attr('y2', '0%');

        gradient.append('stop')
            .attr('offset', '0%')
            .attr('stop-color', '#667eea');

        gradient.append('stop')
            .attr('offset', '100%')
            .attr('stop-color', '#764ba2');

        // Set up scales
        const x = d3.scaleLinear()
            .domain([0, d3.max(data, d => d.charges)])
            .range([0, width]);

        // Create histogram
        const histogram = d3.histogram()
            .value(d => d.charges)
            .domain(x.domain())
            .thresholds(20);

        const bins = histogram(data);

        const y = d3.scaleLinear()
            .domain([0, d3.max(bins, d => d.length)])
            .range([height, 0]);

        // Add X axis
        svg.append('g')
            .attr('class', 'axis')
            .attr('transform', `translate(0,${height})`)
            .call(d3.axisBottom(x).ticks(10).tickFormat(d => '$' + (d / 1000).toFixed(0) + 'k'));

        // Add Y axis
        svg.append('g')
            .attr('class', 'axis')
            .call(d3.axisLeft(y));

        // Add axis labels
        svg.append('text')
            .attr('class', 'axis-label')
            .attr('x', width / 2)
            .attr('y', height + 40)
            .attr('text-anchor', 'middle')
            .text('Medical Charges ($)');

        svg.append('text')
            .attr('class', 'axis-label')
            .attr('transform', 'rotate(-90)')
            .attr('x', -height / 2)
            .attr('y', -45)
            .attr('text-anchor', 'middle')
            .text('Number of Patients');

        // Add bars
        const bars = svg.selectAll('rect')
            .data(bins)
            .enter()
            .append('rect')
            .attr('class', 'histogram-bar')
            .attr('x', d => x(d.x0) + 1)
            .attr('width', d => Math.max(0, x(d.x1) - x(d.x0) - 2))
            .attr('y', height)
            .attr('height', 0)
            .on('mouseover', (event, d) => this.showTooltip(event, d))
            .on('mouseout', () => this.hideTooltip());

        // Animate bars
        bars.transition()
            .duration(1000)
            .delay((d, i) => i * 30)
            .attr('y', d => y(d.length))
            .attr('height', d => height - y(d.length));
    }

    showTooltip(event, d) {
        const percentage = ((d.length / 1339) * 100).toFixed(1);

        this.tooltip
            .style('left', (event.pageX + 10) + 'px')
            .style('top', (event.pageY - 10) + 'px')
            .classed('visible', true)
            .html(`
        <h4>$${(d.x0 / 1000).toFixed(0)}k - $${(d.x1 / 1000).toFixed(0)}k</h4>
        <p><strong>${d.length}</strong> patients (${percentage}%)</p>
      `);
    }

    hideTooltip() {
        this.tooltip.classed('visible', false);
    }
}

window.HistogramChart = HistogramChart;
