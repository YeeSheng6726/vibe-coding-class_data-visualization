// Smoker Impact Chart Module

class SmokerImpactChart {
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
        const containerHeight = 350;
        const width = containerWidth - this.margin.left - this.margin.right;
        const height = containerHeight - this.margin.top - this.margin.bottom;

        // Group data by smoker status
        const smokers = data.filter(d => d.isSmoker);
        const nonSmokers = data.filter(d => !d.isSmoker);

        const groups = [
            { label: 'Non-Smokers', data: nonSmokers, class: 'smoker-no' },
            { label: 'Smokers', data: smokers, class: 'smoker-yes' }
        ];

        // Calculate statistics
        const stats = groups.map(g => ({
            label: g.label,
            class: g.class,
            mean: d3.mean(g.data, d => d.charges) || 0,
            median: d3.median(g.data, d => d.charges) || 0,
            q1: d3.quantile(g.data.map(d => d.charges).sort(d3.ascending), 0.25) || 0,
            q3: d3.quantile(g.data.map(d => d.charges).sort(d3.ascending), 0.75) || 0,
            min: d3.min(g.data, d => d.charges) || 0,
            max: d3.max(g.data, d => d.charges) || 0,
            count: g.data.length
        }));

        // Create SVG
        const svg = this.container.append('svg')
            .attr('width', containerWidth)
            .attr('height', containerHeight)
            .append('g')
            .attr('transform', `translate(${this.margin.left},${this.margin.top})`);

        // Scales
        const x = d3.scaleBand()
            .domain(stats.map(d => d.label))
            .range([0, width])
            .padding(0.3);

        const y = d3.scaleLinear()
            .domain([0, d3.max(stats, d => d.mean) * 1.1])
            .range([height, 0]);

        // Add axes
        svg.append('g')
            .attr('class', 'axis')
            .attr('transform', `translate(0,${height})`)
            .call(d3.axisBottom(x));

        svg.append('g')
            .attr('class', 'axis')
            .call(d3.axisLeft(y).tickFormat(d => '$' + (d / 1000).toFixed(0) + 'k'));

        // Add axis label
        svg.append('text')
            .attr('class', 'axis-label')
            .attr('transform', 'rotate(-90)')
            .attr('x', -height / 2)
            .attr('y', -45)
            .attr('text-anchor', 'middle')
            .text('Average Charges ($)');

        // Add bars
        const bars = svg.selectAll('.smoker-bar')
            .data(stats)
            .enter()
            .append('rect')
            .attr('class', d => `smoker-bar ${d.class}`)
            .attr('x', d => x(d.label))
            .attr('width', x.bandwidth())
            .attr('y', height)
            .attr('height', 0)
            .on('mouseover', (event, d) => this.showTooltip(event, d))
            .on('mouseout', () => this.hideTooltip());

        // Animate bars
        bars.transition()
            .duration(1000)
            .delay((d, i) => i * 200)
            .attr('y', d => y(d.mean))
            .attr('height', d => height - y(d.mean));

        // Add value labels on top of bars
        svg.selectAll('.bar-label')
            .data(stats)
            .enter()
            .append('text')
            .attr('class', 'bar-label')
            .attr('x', d => x(d.label) + x.bandwidth() / 2)
            .attr('y', d => y(d.mean) - 5)
            .attr('text-anchor', 'middle')
            .attr('fill', 'var(--text-primary)')
            .attr('font-size', '0.875rem')
            .attr('font-weight', '600')
            .style('opacity', 0)
            .text(d => '$' + (d.mean / 1000).toFixed(1) + 'k')
            .transition()
            .duration(500)
            .delay((d, i) => 1000 + i * 200)
            .style('opacity', 1);
    }

    showTooltip(event, d) {
        this.tooltip
            .style('left', (event.pageX + 10) + 'px')
            .style('top', (event.pageY - 10) + 'px')
            .classed('visible', true)
            .html(`
        <h4>${d.label}</h4>
        <p><strong>Count:</strong> ${d.count} patients</p>
        <p><strong>Mean:</strong> $${d.mean.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        <p><strong>Median:</strong> $${d.median.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        <p><strong>Range:</strong> $${(d.min / 1000).toFixed(1)}k - $${(d.max / 1000).toFixed(1)}k</p>
      `);
    }

    hideTooltip() {
        this.tooltip.classed('visible', false);
    }
}

window.SmokerImpactChart = SmokerImpactChart;
