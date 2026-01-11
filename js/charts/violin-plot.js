// Violin Plot Chart Module

class ViolinPlotChart {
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

        // Create SVG
        const svg = this.container.append('svg')
            .attr('width', containerWidth)
            .attr('height', containerHeight)
            .append('g')
            .attr('transform', `translate(${this.margin.left},${this.margin.top})`);

        // Group data by number of children
        const childrenGroups = d3.group(data, d => d.children);
        const childrenCounts = Array.from(childrenGroups.keys()).sort((a, b) => a - b);

        // Scales
        const x = d3.scaleBand()
            .domain(childrenCounts)
            .range([0, width])
            .padding(0.2);

        const y = d3.scaleLinear()
            .domain([0, d3.max(data, d => d.charges)])
            .range([height, 0])
            .nice();

        // Add axes
        svg.append('g')
            .attr('class', 'axis')
            .attr('transform', `translate(0,${height})`)
            .call(d3.axisBottom(x));

        svg.append('g')
            .attr('class', 'axis')
            .call(d3.axisLeft(y).tickFormat(d => '$' + (d / 1000).toFixed(0) + 'k'));

        // Add axis labels
        svg.append('text')
            .attr('class', 'axis-label')
            .attr('x', width / 2)
            .attr('y', height + 40)
            .attr('text-anchor', 'middle')
            .text('Number of Children');

        svg.append('text')
            .attr('class', 'axis-label')
            .attr('transform', 'rotate(-90)')
            .attr('x', -height / 2)
            .attr('y', -45)
            .attr('text-anchor', 'middle')
            .text('Medical Charges ($)');

        // Create gradient
        const defs = svg.append('defs');
        const gradient = defs.append('linearGradient')
            .attr('id', 'violin-gradient')
            .attr('x1', '0%')
            .attr('y1', '0%')
            .attr('x2', '0%')
            .attr('y2', '100%');

        gradient.append('stop')
            .attr('offset', '0%')
            .attr('stop-color', '#667eea')
            .attr('stop-opacity', 0.8);

        gradient.append('stop')
            .attr('offset', '100%')
            .attr('stop-color', '#764ba2')
            .attr('stop-opacity', 0.8);

        // Draw simplified violin plots (box plots with density indication)
        childrenCounts.forEach((childCount, idx) => {
            const groupData = childrenGroups.get(childCount);
            const charges = groupData.map(d => d.charges).sort(d3.ascending);

            const q1 = d3.quantile(charges, 0.25);
            const median = d3.quantile(charges, 0.5);
            const q3 = d3.quantile(charges, 0.75);
            const min = d3.min(charges);
            const max = d3.max(charges);

            const xPos = x(childCount) + x.bandwidth() / 2;
            const boxWidth = x.bandwidth() * 0.6;

            // Draw box
            svg.append('rect')
                .attr('x', xPos - boxWidth / 2)
                .attr('y', y(q3))
                .attr('width', boxWidth)
                .attr('height', y(q1) - y(q3))
                .attr('fill', 'url(#violin-gradient)')
                .attr('stroke', 'var(--border-color)')
                .attr('opacity', 0)
                .transition()
                .duration(800)
                .delay(idx * 100)
                .attr('opacity', 0.7);

            // Draw median line
            svg.append('line')
                .attr('x1', xPos - boxWidth / 2)
                .attr('x2', xPos + boxWidth / 2)
                .attr('y1', y(median))
                .attr('y2', y(median))
                .attr('stroke', 'var(--text-primary)')
                .attr('stroke-width', 2)
                .attr('opacity', 0)
                .transition()
                .duration(500)
                .delay(800 + idx * 100)
                .attr('opacity', 1);

            // Draw whiskers
            svg.append('line')
                .attr('x1', xPos)
                .attr('x2', xPos)
                .attr('y1', y(min))
                .attr('y2', y(q1))
                .attr('stroke', 'var(--border-color)')
                .attr('stroke-width', 1)
                .attr('stroke-dasharray', '3,3')
                .attr('opacity', 0)
                .transition()
                .duration(500)
                .delay(800 + idx * 100)
                .attr('opacity', 0.5);

            svg.append('line')
                .attr('x1', xPos)
                .attr('x2', xPos)
                .attr('y1', y(q3))
                .attr('y2', y(max))
                .attr('stroke', 'var(--border-color)')
                .attr('stroke-width', 1)
                .attr('stroke-dasharray', '3,3')
                .attr('opacity', 0)
                .transition()
                .duration(500)
                .delay(800 + idx * 100)
                .attr('opacity', 0.5);
        });
    }
}

window.ViolinPlotChart = ViolinPlotChart;
