// BMI Donut Chart Module

class BMIDonutChart {
    constructor(containerId) {
        this.container = d3.select(`#${containerId}`);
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
        const width = Math.min(containerWidth, containerHeight);
        const height = containerHeight;
        const radius = Math.min(width, height) / 2 - 20;

        // Group data by BMI category
        const bmiGroups = d3.rollup(
            data,
            v => v.length,
            d => d.bmiCategory
        );

        const pieData = Array.from(bmiGroups, ([category, count]) => ({
            category,
            count,
            percentage: (count / data.length * 100).toFixed(1)
        }));

        // Color scale
        const colors = {
            'Underweight': '#fbbf24',
            'Normal': '#22c55e',
            'Overweight': '#f97316',
            'Obese': '#ef4444'
        };

        // Create SVG
        const svg = this.container.append('svg')
            .attr('width', containerWidth)
            .attr('height', containerHeight)
            .append('g')
            .attr('transform', `translate(${containerWidth / 2},${height / 2})`);

        // Create pie layout
        const pie = d3.pie()
            .value(d => d.count)
            .sort(null);

        const arc = d3.arc()
            .innerRadius(radius * 0.6)
            .outerRadius(radius);

        const labelArc = d3.arc()
            .innerRadius(radius * 0.8)
            .outerRadius(radius * 0.8);

        // Add slices
        const slices = svg.selectAll('.donut-segment')
            .data(pie(pieData))
            .enter()
            .append('path')
            .attr('class', 'donut-segment')
            .attr('fill', d => colors[d.data.category])
            .attr('d', arc)
            .attr('opacity', 0)
            .on('mouseover', (event, d) => this.showTooltip(event, d.data))
            .on('mouseout', () => this.hideTooltip());

        // Animate slices
        slices.transition()
            .duration(800)
            .delay((d, i) => i * 150)
            .attr('opacity', 1)
            .attrTween('d', function (d) {
                const interpolate = d3.interpolate({ startAngle: 0, endAngle: 0 }, d);
                return function (t) {
                    return arc(interpolate(t));
                };
            });

        // Add labels
        svg.selectAll('.donut-label')
            .data(pie(pieData))
            .enter()
            .append('text')
            .attr('class', 'donut-label')
            .attr('transform', d => `translate(${labelArc.centroid(d)})`)
            .attr('text-anchor', 'middle')
            .attr('opacity', 0)
            .text(d => d.data.percentage + '%')
            .transition()
            .duration(500)
            .delay((d, i) => 800 + i * 150)
            .attr('opacity', 1);

        // Add center text
        svg.append('text')
            .attr('class', 'donut-center-text')
            .attr('y', -10)
            .text(data.length);

        svg.append('text')
            .attr('class', 'donut-center-label')
            .attr('y', 15)
            .text('Total Patients');

        // Add legend
        const legend = svg.append('g')
            .attr('class', 'legend')
            .attr('transform', `translate(${radius + 20}, ${-radius})`);

        pieData.forEach((item, i) => {
            const legendRow = legend.append('g')
                .attr('transform', `translate(0, ${i * 25})`);

            legendRow.append('rect')
                .attr('width', 15)
                .attr('height', 15)
                .attr('fill', colors[item.category])
                .attr('rx', 3);

            legendRow.append('text')
                .attr('x', 20)
                .attr('y', 12)
                .attr('fill', 'var(--text-secondary)')
                .attr('font-size', '0.75rem')
                .text(`${item.category} (${item.count})`);
        });
    }

    showTooltip(event, d) {
        this.tooltip
            .style('left', (event.pageX + 10) + 'px')
            .style('top', (event.pageY - 10) + 'px')
            .classed('visible', true)
            .html(`
        <h4>${d.category}</h4>
        <p><strong>${d.count}</strong> patients (${d.percentage}%)</p>
      `);
    }

    hideTooltip() {
        this.tooltip.classed('visible', false);
    }
}

window.BMIDonutChart = BMIDonutChart;
