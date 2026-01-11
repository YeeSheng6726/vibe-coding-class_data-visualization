// Scatter Plot Chart Module

class ScatterPlotChart {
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

        // Scales
        const x = d3.scaleLinear()
            .domain(d3.extent(data, d => d.age))
            .range([0, width])
            .nice();

        const y = d3.scaleLinear()
            .domain([0, d3.max(data, d => d.charges)])
            .range([height, 0])
            .nice();

        const size = d3.scaleLinear()
            .domain(d3.extent(data, d => d.bmi))
            .range([3, 12]);

        // Add axes
        svg.append('g')
            .attr('class', 'axis')
            .attr('transform', `translate(0,${height})`)
            .call(d3.axisBottom(x).ticks(10));

        svg.append('g')
            .attr('class', 'axis')
            .call(d3.axisLeft(y).tickFormat(d => '$' + (d / 1000).toFixed(0) + 'k'));

        // Add axis labels
        svg.append('text')
            .attr('class', 'axis-label')
            .attr('x', width / 2)
            .attr('y', height + 40)
            .attr('text-anchor', 'middle')
            .text('Age (years)');

        svg.append('text')
            .attr('class', 'axis-label')
            .attr('transform', 'rotate(-90)')
            .attr('x', -height / 2)
            .attr('y', -45)
            .attr('text-anchor', 'middle')
            .text('Medical Charges ($)');

        // Add grid lines
        svg.append('g')
            .attr('class', 'grid')
            .attr('opacity', 0.1)
            .call(d3.axisLeft(y)
                .tickSize(-width)
                .tickFormat(''));

        // Add points
        const points = svg.selectAll('.scatter-point')
            .data(data)
            .enter()
            .append('circle')
            .attr('class', d => `scatter-point ${d.isSmoker ? 'smoker-yes' : 'smoker-no'}`)
            .attr('cx', d => x(d.age))
            .attr('cy', d => y(d.charges))
            .attr('r', 0)
            .attr('opacity', 0.7)
            .on('mouseover', (event, d) => this.showTooltip(event, d))
            .on('mouseout', () => this.hideTooltip());

        // Animate points
        points.transition()
            .duration(600)
            .delay((d, i) => i * 2)
            .attr('r', d => size(d.bmi));

        // Add legend
        const legend = svg.append('g')
            .attr('class', 'legend')
            .attr('transform', `translate(${width - 120}, 20)`);

        const legendData = [
            { label: 'Smoker', class: 'smoker-yes' },
            { label: 'Non-Smoker', class: 'smoker-no' }
        ];

        legendData.forEach((item, i) => {
            const legendRow = legend.append('g')
                .attr('transform', `translate(0, ${i * 25})`);

            legendRow.append('circle')
                .attr('class', `scatter-point ${item.class}`)
                .attr('r', 6)
                .attr('opacity', 0.7);

            legendRow.append('text')
                .attr('x', 15)
                .attr('y', 5)
                .attr('fill', 'var(--text-secondary)')
                .attr('font-size', '0.75rem')
                .text(item.label);
        });
    }

    showTooltip(event, d) {
        this.tooltip
            .style('left', (event.pageX + 10) + 'px')
            .style('top', (event.pageY - 10) + 'px')
            .classed('visible', true)
            .html(`
        <h4>${d.sex === 'male' ? '👨' : '👩'} ${d.age} years old</h4>
        <p><strong>Charges:</strong> $${d.charges.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        <p><strong>BMI:</strong> ${d.bmi.toFixed(1)} (${d.bmiCategory})</p>
        <p><strong>Smoker:</strong> ${d.isSmoker ? 'Yes' : 'No'}</p>
        <p><strong>Region:</strong> ${d.region}</p>
        <p><strong>Children:</strong> ${d.children}</p>
      `);
    }

    hideTooltip() {
        this.tooltip.classed('visible', false);
    }
}

window.ScatterPlotChart = ScatterPlotChart;
