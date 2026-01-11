// Heatmap Chart Module

class HeatmapChart {
    constructor(containerId) {
        this.container = d3.select(`#${containerId}`);
        this.margin = { top: 20, right: 100, bottom: 50, left: 120 };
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

        // Create SVG
        const svg = this.container.append('svg')
            .attr('width', containerWidth)
            .attr('height', containerHeight)
            .append('g')
            .attr('transform', `translate(${this.margin.left},${this.margin.top})`);

        // Define age groups and regions
        const ageGroups = ['18-29', '30-39', '40-49', '50-59', '60-64'];
        const regions = ['northeast', 'northwest', 'southeast', 'southwest'];
        const smokerStatus = ['Non-Smoker', 'Smoker'];

        // Create row labels (region + smoker combinations)
        const rowLabels = [];
        regions.forEach(region => {
            smokerStatus.forEach(status => {
                rowLabels.push(`${region} - ${status}`);
            });
        });

        // Calculate average charges for each cell
        const heatmapData = [];
        rowLabels.forEach(rowLabel => {
            const [region, , smoker] = rowLabel.split(' ');
            const isSmoker = smoker === 'Smoker';

            ageGroups.forEach(ageGroup => {
                const cellData = data.filter(d =>
                    d.region === region &&
                    d.isSmoker === isSmoker &&
                    d.ageGroup === ageGroup
                );

                const avgCharge = cellData.length > 0 ? d3.mean(cellData, d => d.charges) : 0;

                heatmapData.push({
                    row: rowLabel,
                    col: ageGroup,
                    value: avgCharge,
                    count: cellData.length
                });
            });
        });

        // Scales
        const x = d3.scaleBand()
            .domain(ageGroups)
            .range([0, width])
            .padding(0.05);

        const y = d3.scaleBand()
            .domain(rowLabels)
            .range([0, height])
            .padding(0.05);

        const colorScale = d3.scaleSequential()
            .domain([0, d3.max(heatmapData, d => d.value)])
            .interpolator(d3.interpolateRgb('#e0f2fe', '#0c4a6e'));

        // Add axes
        svg.append('g')
            .attr('class', 'axis')
            .attr('transform', `translate(0,${height})`)
            .call(d3.axisBottom(x))
            .selectAll('text')
            .attr('font-size', '0.75rem');

        svg.append('g')
            .attr('class', 'axis')
            .call(d3.axisLeft(y))
            .selectAll('text')
            .attr('font-size', '0.7rem');

        // Add cells
        svg.selectAll('.heatmap-cell')
            .data(heatmapData)
            .enter()
            .append('rect')
            .attr('class', 'heatmap-cell')
            .attr('x', d => x(d.col))
            .attr('y', d => y(d.row))
            .attr('width', x.bandwidth())
            .attr('height', y.bandwidth())
            .attr('fill', d => d.count > 0 ? colorScale(d.value) : '#1e293b')
            .attr('opacity', 0)
            .on('mouseover', (event, d) => this.showTooltip(event, d))
            .on('mouseout', () => this.hideTooltip())
            .transition()
            .duration(600)
            .delay((d, i) => i * 10)
            .attr('opacity', 1);

        // Add color legend
        const legendWidth = 20;
        const legendHeight = height;

        const legendScale = d3.scaleLinear()
            .domain([0, d3.max(heatmapData, d => d.value)])
            .range([legendHeight, 0]);

        const legendAxis = d3.axisRight(legendScale)
            .ticks(5)
            .tickFormat(d => '$' + (d / 1000).toFixed(0) + 'k');

        const legend = svg.append('g')
            .attr('transform', `translate(${width + 20}, 0)`);

        // Create gradient for legend
        const defs = svg.append('defs');
        const linearGradient = defs.append('linearGradient')
            .attr('id', 'legend-gradient')
            .attr('x1', '0%')
            .attr('y1', '100%')
            .attr('x2', '0%')
            .attr('y2', '0%');

        linearGradient.append('stop')
            .attr('offset', '0%')
            .attr('stop-color', '#e0f2fe');

        linearGradient.append('stop')
            .attr('offset', '100%')
            .attr('stop-color', '#0c4a6e');

        legend.append('rect')
            .attr('width', legendWidth)
            .attr('height', legendHeight)
            .style('fill', 'url(#legend-gradient)');

        legend.append('g')
            .attr('transform', `translate(${legendWidth}, 0)`)
            .call(legendAxis)
            .selectAll('text')
            .attr('font-size', '0.7rem');
    }

    showTooltip(event, d) {
        this.tooltip
            .style('left', (event.pageX + 10) + 'px')
            .style('top', (event.pageY - 10) + 'px')
            .classed('visible', true)
            .html(`
        <h4>${d.row}</h4>
        <p><strong>Age Group:</strong> ${d.col}</p>
        <p><strong>Avg Charge:</strong> ${d.count > 0 ? '$' + d.value.toLocaleString(undefined, { maximumFractionDigits: 0 }) : 'N/A'}</p>
        <p><strong>Count:</strong> ${d.count} patients</p>
      `);
    }

    hideTooltip() {
        this.tooltip.classed('visible', false);
    }
}

window.HeatmapChart = HeatmapChart;
