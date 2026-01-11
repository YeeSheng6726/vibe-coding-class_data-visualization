// Gender Bar Chart Module

class GenderBarChart {
    constructor(containerId) {
        this.container = d3.select(`#${containerId}`);
        this.margin = { top: 20, right: 30, bottom: 50, left: 100 };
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

        // Group data by gender
        const maleData = data.filter(d => d.sex === 'male');
        const femaleData = data.filter(d => d.sex === 'female');

        const metrics = [
            {
                label: 'Avg Charges',
                male: d3.mean(maleData, d => d.charges),
                female: d3.mean(femaleData, d => d.charges)
            },
            {
                label: 'Count',
                male: maleData.length,
                female: femaleData.length
            },
            {
                label: 'Avg BMI',
                male: d3.mean(maleData, d => d.bmi),
                female: d3.mean(femaleData, d => d.bmi)
            },
            {
                label: 'Smoker %',
                male: (maleData.filter(d => d.isSmoker).length / maleData.length * 100),
                female: (femaleData.filter(d => d.isSmoker).length / femaleData.length * 100)
            }
        ];

        // Create SVG
        const svg = this.container.append('svg')
            .attr('width', containerWidth)
            .attr('height', containerHeight)
            .append('g')
            .attr('transform', `translate(${this.margin.left},${this.margin.top})`);

        // Scales
        const y = d3.scaleBand()
            .domain(metrics.map(d => d.label))
            .range([0, height])
            .padding(0.3);

        const maxValue = d3.max(metrics, d => Math.max(d.male, d.female));
        const x = d3.scaleLinear()
            .domain([0, maxValue])
            .range([0, width / 2 - 10]);

        // Add axes
        svg.append('g')
            .attr('class', 'axis')
            .attr('transform', `translate(${width / 2},0)`)
            .call(d3.axisLeft(y));

        // Draw male bars (left side)
        svg.selectAll('.male-bar')
            .data(metrics)
            .enter()
            .append('rect')
            .attr('class', 'gender-bar male')
            .attr('x', d => width / 2 - x(d.male))
            .attr('y', d => y(d.label))
            .attr('width', 0)
            .attr('height', y.bandwidth())
            .on('mouseover', (event, d) => this.showTooltip(event, d, 'Male'))
            .on('mouseout', () => this.hideTooltip())
            .transition()
            .duration(800)
            .delay((d, i) => i * 150)
            .attr('width', d => x(d.male));

        // Draw female bars (right side)
        svg.selectAll('.female-bar')
            .data(metrics)
            .enter()
            .append('rect')
            .attr('class', 'gender-bar female')
            .attr('x', width / 2 + 10)
            .attr('y', d => y(d.label))
            .attr('width', 0)
            .attr('height', y.bandwidth())
            .on('mouseover', (event, d) => this.showTooltip(event, d, 'Female'))
            .on('mouseout', () => this.hideTooltip())
            .transition()
            .duration(800)
            .delay((d, i) => i * 150)
            .attr('width', d => x(d.female));

        // Add value labels
        svg.selectAll('.male-label')
            .data(metrics)
            .enter()
            .append('text')
            .attr('class', 'bar-label')
            .attr('x', d => width / 2 - x(d.male) - 5)
            .attr('y', d => y(d.label) + y.bandwidth() / 2)
            .attr('text-anchor', 'end')
            .attr('dominant-baseline', 'middle')
            .attr('fill', 'var(--text-secondary)')
            .attr('font-size', '0.75rem')
            .style('opacity', 0)
            .text(d => this.formatValue(d.label, d.male))
            .transition()
            .duration(500)
            .delay((d, i) => 800 + i * 150)
            .style('opacity', 1);

        svg.selectAll('.female-label')
            .data(metrics)
            .enter()
            .append('text')
            .attr('class', 'bar-label')
            .attr('x', d => width / 2 + 10 + x(d.female) + 5)
            .attr('y', d => y(d.label) + y.bandwidth() / 2)
            .attr('text-anchor', 'start')
            .attr('dominant-baseline', 'middle')
            .attr('fill', 'var(--text-secondary)')
            .attr('font-size', '0.75rem')
            .style('opacity', 0)
            .text(d => this.formatValue(d.label, d.female))
            .transition()
            .duration(500)
            .delay((d, i) => 800 + i * 150)
            .style('opacity', 1);

        // Add gender labels
        svg.append('text')
            .attr('x', width / 4)
            .attr('y', -5)
            .attr('text-anchor', 'middle')
            .attr('fill', 'var(--text-primary)')
            .attr('font-weight', '600')
            .text('Male');

        svg.append('text')
            .attr('x', width / 2 + 10 + width / 4)
            .attr('y', -5)
            .attr('text-anchor', 'middle')
            .attr('fill', 'var(--text-primary)')
            .attr('font-weight', '600')
            .text('Female');
    }

    formatValue(label, value) {
        if (label === 'Avg Charges') {
            return '$' + (value / 1000).toFixed(1) + 'k';
        } else if (label === 'Avg BMI') {
            return value.toFixed(1);
        } else if (label === 'Smoker %') {
            return value.toFixed(1) + '%';
        }
        return Math.round(value);
    }

    showTooltip(event, d, gender) {
        const value = gender === 'Male' ? d.male : d.female;
        this.tooltip
            .style('left', (event.pageX + 10) + 'px')
            .style('top', (event.pageY - 10) + 'px')
            .classed('visible', true)
            .html(`
        <h4>${gender} - ${d.label}</h4>
        <p><strong>Value:</strong> ${this.formatValue(d.label, value)}</p>
      `);
    }

    hideTooltip() {
        this.tooltip.classed('visible', false);
    }
}

window.GenderBarChart = GenderBarChart;
