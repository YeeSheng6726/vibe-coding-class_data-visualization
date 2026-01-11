// Radar Chart Module

class RadarChart {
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
        const width = Math.min(containerWidth, 400);
        const height = containerHeight;
        const radius = Math.min(width, height) / 2 - 60;

        // Group data by region
        const regions = ['northeast', 'northwest', 'southeast', 'southwest'];
        const metrics = [
            { key: 'avgCharge', label: 'Avg Charge', scale: 50000 },
            { key: 'avgAge', label: 'Avg Age', scale: 70 },
            { key: 'avgBMI', label: 'Avg BMI', scale: 40 },
            { key: 'smokerPct', label: 'Smoker %', scale: 100 },
            { key: 'avgChildren', label: 'Avg Children', scale: 5 }
        ];

        const radarData = regions.map(region => {
            const regionData = data.filter(d => d.region === region);
            if (regionData.length === 0) return null;

            return {
                region,
                values: [
                    d3.mean(regionData, d => d.charges) / metrics[0].scale,
                    d3.mean(regionData, d => d.age) / metrics[1].scale,
                    d3.mean(regionData, d => d.bmi) / metrics[2].scale,
                    (regionData.filter(d => d.isSmoker).length / regionData.length * 100) / metrics[3].scale,
                    d3.mean(regionData, d => d.children) / metrics[4].scale
                ]
            };
        }).filter(d => d !== null);

        // Create SVG
        const svg = this.container.append('svg')
            .attr('width', containerWidth)
            .attr('height', containerHeight)
            .append('g')
            .attr('transform', `translate(${containerWidth / 2},${height / 2})`);

        // Create scales
        const angleSlice = Math.PI * 2 / metrics.length;
        const rScale = d3.scaleLinear()
            .domain([0, 1])
            .range([0, radius]);

        // Draw grid circles
        const levels = 5;
        for (let i = 1; i <= levels; i++) {
            svg.append('circle')
                .attr('r', radius / levels * i)
                .attr('fill', 'none')
                .attr('stroke', 'var(--border-color)')
                .attr('stroke-width', 1);
        }

        // Draw axes
        metrics.forEach((metric, i) => {
            const angle = angleSlice * i - Math.PI / 2;
            const lineCoord = {
                x: rScale(1) * Math.cos(angle),
                y: rScale(1) * Math.sin(angle)
            };

            svg.append('line')
                .attr('x1', 0)
                .attr('y1', 0)
                .attr('x2', lineCoord.x)
                .attr('y2', lineCoord.y)
                .attr('stroke', 'var(--border-color)')
                .attr('stroke-width', 1);

            // Add labels
            const labelCoord = {
                x: rScale(1.15) * Math.cos(angle),
                y: rScale(1.15) * Math.sin(angle)
            };

            svg.append('text')
                .attr('class', 'radar-label')
                .attr('x', labelCoord.x)
                .attr('y', labelCoord.y)
                .attr('text-anchor', 'middle')
                .attr('dominant-baseline', 'middle')
                .text(metric.label);
        });

        // Color scale for regions
        const colorScale = d3.scaleOrdinal()
            .domain(regions)
            .range(['#667eea', '#f093fb', '#38b2ac', '#ed8936']);

        // Draw radar areas
        const radarLine = d3.lineRadial()
            .radius((d, i) => rScale(d))
            .angle((d, i) => angleSlice * i)
            .curve(d3.curveLinearClosed);

        radarData.forEach((region, idx) => {
            svg.append('path')
                .datum(region.values)
                .attr('class', 'radar-area')
                .attr('d', radarLine)
                .attr('fill', colorScale(region.region))
                .attr('stroke', colorScale(region.region))
                .attr('opacity', 0)
                .transition()
                .duration(800)
                .delay(idx * 200)
                .attr('opacity', 0.3);
        });

        // Add legend
        const legend = svg.append('g')
            .attr('class', 'legend')
            .attr('transform', `translate(${radius + 30}, ${-radius})`);

        radarData.forEach((item, i) => {
            const legendRow = legend.append('g')
                .attr('transform', `translate(0, ${i * 25})`);

            legendRow.append('rect')
                .attr('width', 15)
                .attr('height', 15)
                .attr('fill', colorScale(item.region))
                .attr('rx', 3);

            legendRow.append('text')
                .attr('x', 20)
                .attr('y', 12)
                .attr('fill', 'var(--text-secondary)')
                .attr('font-size', '0.75rem')
                .text(item.region);
        });
    }
}

window.RadarChart = RadarChart;
