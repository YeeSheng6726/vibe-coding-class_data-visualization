# Medical Charges Dashboard - Visualization Plan

## 📊 Dataset Overview

**File**: `medical-charges.csv`  
**Total Records**: ~1,339 entries

### Data Attributes

| Field | Type | Description | Values |
|-------|------|-------------|--------|
| `age` | Numeric | Patient age | 18-64 years |
| `sex` | Categorical | Patient gender | male, female |
| `bmi` | Numeric | Body Mass Index | ~15-54 |
| `children` | Numeric | Number of dependents | 0-5 |
| `smoker` | Categorical | Smoking status | yes, no |
| `region` | Categorical | Geographic region | northeast, northwest, southeast, southwest |
| `charges` | Numeric | Medical insurance charges | $1,121 - $63,770 |

---

## 🎯 Dashboard Objectives

1. **Explore Cost Drivers**: Identify which factors most significantly impact medical charges
2. **Demographic Analysis**: Understand distribution patterns across age, gender, and region
3. **Risk Factor Impact**: Visualize the dramatic effect of smoking on costs
4. **Interactive Exploration**: Enable users to filter and drill down into specific segments

---

## 📐 Proposed Visualizations

### 1. **Hero KPI Cards** (Top Section)
**Animation**: Anime.js counter animations on page load

- **Average Charge**: $13,270
- **Total Patients**: 1,339
- **Smoker Premium**: +260% average cost
- **Age Range**: 18-64 years

**Tech Stack**:
- HTML/CSS cards with gradient backgrounds
- Anime.js for number counting animation
- Micro-interactions on hover

---

### 2. **Charges Distribution Histogram** 
**Chart Type**: Interactive Histogram with D3.js  
**Animation**: Bars rise from bottom with staggered delays (anime.js)

**Purpose**: Show the distribution of medical charges across the dataset

**Features**:
- X-axis: Charge ranges (buckets: $0-10k, $10k-20k, $20k-30k, etc.)
- Y-axis: Number of patients
- Color coding: Gradient from low to high charges
- Hover: Show exact count and percentage
- Click: Filter dashboard by that charge range

**D3.js Elements**:
- `d3.histogram()` for binning
- `d3.scaleLinear()` for axes
- `d3.axisBottom()` and `d3.axisLeft()`

---

### 3. **Smoker vs Non-Smoker Impact** 
**Chart Type**: Grouped Bar Chart + Box Plot  
**Animation**: Bars slide in from left, box plots fade in

**Purpose**: Demonstrate the dramatic cost difference between smokers and non-smokers

**Layout**:
- Two grouped bars showing average charges
- Overlaid box plots showing quartiles, median, and outliers
- Color coding: Green (non-smoker), Red (smoker)

**Interactivity**:
- Tooltip showing: mean, median, Q1, Q3, min, max
- Toggle between bar/box view

---

### 4. **Age vs Charges Scatter Plot**
**Chart Type**: Interactive Scatter Plot with Regression Line  
**Animation**: Points appear with ripple effect (anime.js)

**Purpose**: Explore correlation between age and medical charges

**Features**:
- X-axis: Age (18-64)
- Y-axis: Charges
- Point size: BMI (larger circles = higher BMI)
- Point color: Smoker status (red/green)
- Regression line with D3.js curve fitting
- Brush selection to zoom into age ranges

**D3.js Elements**:
- `d3.scaleLinear()` for both axes
- `d3.brush()` for selection
- Custom force simulation for overlap prevention (optional)

---

### 5. **BMI Category Breakdown**
**Chart Type**: Donut Chart with D3.js  
**Animation**: Segments draw clockwise with anime.js path animation

**Purpose**: Show distribution across BMI categories

**Categories**:
- Underweight: BMI < 18.5
- Normal: 18.5-24.9
- Overweight: 25-29.9
- Obese: 30+

**Features**:
- Click segment to filter other charts
- Center displays category name and count
- Smooth color gradient across segments

---

### 6. **Regional Comparison Radar Chart**
**Chart Type**: Multi-axis Radar Chart  
**Animation**: Polygon grows from center (anime.js scale animation)

**Purpose**: Compare average metrics across 4 regions

**Axes** (5 metrics per region):
- Average Charge
- Average Age
- Average BMI
- Smoker Percentage
- Average Children

**Features**:
- 4 overlapping polygons (one per region)
- Toggle regions on/off
- Hover for exact values

---

### 7. **Children Impact Violin Plot**
**Chart Type**: Violin Plot (D3.js custom)  
**Animation**: Violins expand from center line

**Purpose**: Show charge distribution for each number of children (0-5)

**Features**:
- X-axis: Number of children
- Y-axis: Charges
- Width: Density of charges at that level
- Median line marked
- Color gradient by density

---

### 8. **Gender Comparison Split Bar**
**Chart Type**: Diverging Stacked Bar Chart  
**Animation**: Bars expand from center axis

**Purpose**: Compare male vs female across different dimensions

**Metrics**:
- Average charges
- Count by region
- BMI distribution
- Smoker ratio

**Layout**: Butterfly chart (male left, female right)

---

### 9. **Heat Map: Region × Smoker × Age Groups**
**Chart Type**: Interactive Heatmap  
**Animation**: Cells fade in row by row (anime.js)

**Purpose**: Multi-dimensional analysis of charges

**Axes**:
- X: Age groups (18-29, 30-39, 40-49, 50-59, 60-64)
- Y: Region + Smoker status combinations (8 rows)
- Color intensity: Average charge

**Features**:
- Tooltip with detailed breakdown
- Click to highlight row/column
- Color scale: Cool (low) to warm (high)

---

### 10. **Sunburst Hierarchy Chart**
**Chart Type**: Interactive Sunburst Diagram  
**Animation**: Arcs draw from inner to outer rings (anime.js)

**Purpose**: Explore nested categorical relationships

**Hierarchy**:
```
Root
├── Region
│   ├── Smoker Status
│   │   ├── Age Groups
│   │   │   └── Individual Records
```

**Features**:
- Click to zoom into segments
- Breadcrumb navigation
- Arc size represents total charges
- Colors represent average charge

---

## 🎨 Dashboard Design Specifications

### Color Palette
```css
:root {
  /* Primary Gradient */
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  
  /* Accent Colors */
  --accent-teal: #38b2ac;
  --accent-orange: #ed8936;
  --accent-red: #fc8181;
  --accent-green: #68d391;
  
  /* Charge Scale (Sequential) */
  --charge-low: #e0f2fe;
  --charge-medium: #7dd3fc;
  --charge-high: #0284c7;
  --charge-extreme: #0c4a6e;
  
  /* Smoker Status */
  --smoker-yes: #ef4444;
  --smoker-no: #22c55e;
  
  /* Background */
  --bg-dark: #1a202c;
  --bg-card: #2d3748;
  --bg-hover: #4a5568;
  
  /* Text */
  --text-primary: #f7fafc;
  --text-secondary: #cbd5e0;
}
```

### Typography
- **Headings**: `'Outfit', sans-serif` (Google Fonts)
- **Body**: `'Inter', sans-serif` (Google Fonts)
- **Numbers**: `'JetBrains Mono', monospace` (for data displays)

### Dashboard Layout

```
┌─────────────────────────────────────────────────────────────┐
│  🏥 Medical Charges Analytics Dashboard                     │
│  [Filters: Region ▼] [Smoker ▼] [Age Range ═══════]        │
├─────────────────────────────────────────────────────────────┤
│  [KPI 1]      [KPI 2]      [KPI 3]      [KPI 4]            │
├──────────────────────────────┬──────────────────────────────┤
│                              │                              │
│  Histogram (Full Width)      │  Smoker Impact               │
│                              │  (Box + Bar)                 │
├──────────────────────────────┼──────────────────────────────┤
│                              │                              │
│  Age vs Charges Scatter      │  BMI Donut                   │
│  (Large - 60%)               │  (Small - 40%)               │
│                              │                              │
├──────────────────────────────┴──────────────────────────────┤
│  Regional Radar (50%)        │  Children Violin (50%)       │
├──────────────────────────────┼──────────────────────────────┤
│  Gender Split Bar            │  Heatmap                     │
├──────────────────────────────┴──────────────────────────────┤
│  Sunburst Hierarchy (Full Width)                            │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔧 Technical Implementation

### Technology Stack

#### Core Libraries
- **D3.js v7** - Data visualization and DOM manipulation
- **Anime.js v3** - Animation engine
- **HTML5/CSS3** - Structure and styling
- **Vanilla JavaScript** - Logic and interactivity

#### D3.js Modules to Use
```javascript
import {
  select,
  selectAll,
  scaleLinear,
  scaleOrdinal,
  scaleBand,
  scaleSequential,
  axisBottom,
  axisLeft,
  histogram,
  bin,
  max,
  min,
  mean,
  median,
  extent,
  group,
  rollup,
  brush,
  zoom,
  line,
  area,
  arc,
  pie,
  hierarchy,
  partition,
  interpolateViridis,
  schemeCategory10
} from 'd3';
```

#### Anime.js Animation Patterns

**1. Page Load Sequence**
```javascript
// Staggered entrance for all chart containers
anime({
  targets: '.chart-container',
  opacity: [0, 1],
  translateY: [40, 0],
  delay: anime.stagger(150),
  duration: 800,
  easing: 'easeOutCubic'
});
```

**2. KPI Counter Animation**
```javascript
// Number counting effect
anime({
  targets: '.kpi-value',
  innerHTML: [0, actualValue],
  round: 1,
  duration: 2000,
  easing: 'easeOutExpo'
});
```

**3. Chart Element Entrance**
```javascript
// Histogram bars rising
anime({
  targets: '.bar',
  height: [0, actualHeight],
  delay: anime.stagger(50, {start: 500}),
  duration: 1000,
  easing: 'easeOutElastic(1, .6)'
});
```

**4. Scatter Plot Points**
```javascript
// Ripple effect for scatter points
anime({
  targets: '.scatter-point',
  scale: [0, 1],
  opacity: [0, 1],
  delay: anime.stagger(5),
  duration: 600,
  easing: 'easeOutBack'
});
```

**5. Donut Slice Drawing**
```javascript
// SVG path animation for donut
anime({
  targets: '.donut-segment path',
  strokeDashoffset: [anime.setDashoffset, 0],
  duration: 1500,
  delay: anime.stagger(200),
  easing: 'easeInOutSine'
});
```

**6. Hover Micro-interactions**
```javascript
// Scale on hover
element.addEventListener('mouseenter', () => {
  anime({
    targets: element,
    scale: 1.05,
    duration: 300,
    easing: 'easeOutQuad'
  });
});
```

---

## 📂 Project Structure

```
vibe-coding-class_data-visualization/
│
├── index.html              # Main dashboard page
├── medical-charges.csv     # Data source
├── VISUALIZATION_PLAN.md   # This file
│
├── css/
│   ├── main.css           # Global styles, variables
│   ├── layout.css         # Grid system, responsive
│   └── charts.css         # Chart-specific styling
│
├── js/
│   ├── main.js            # App initialization, state management
│   ├── data-loader.js     # CSV parsing with D3
│   ├── filters.js         # Filter logic and UI
│   ├── animations.js      # Centralized anime.js animations
│   │
│   └── charts/
│       ├── kpi-cards.js
│       ├── histogram.js
│       ├── smoker-impact.js
│       ├── scatter-plot.js
│       ├── bmi-donut.js
│       ├── radar-chart.js
│       ├── violin-plot.js
│       ├── gender-bar.js
│       ├── heatmap.js
│       └── sunburst.js
│
└── lib/
    ├── d3.v7.min.js
    └── anime.min.js
```

---

## 🎬 Animation Timeline

### Initial Page Load (0-3s)
```
0.0s: Page loads, show loading spinner
0.5s: Data loaded, hide spinner
0.7s: KPI cards fade in
1.0s: KPI numbers count up
1.5s: Chart containers stagger in
2.0s: Chart elements start drawing
3.0s: All charts rendered
```

### User Interactions
- **Filter Change**: 
  - Fade out affected charts (200ms)
  - Update data
  - Animate changes (800ms)
  
- **Hover**: 
  - Scale element (300ms)
  - Show tooltip with slide-in (200ms)
  
- **Click**: 
  - Ripple effect from click point
  - Cross-filter other charts (500ms)

---

## 🎯 Key Features & Interactions

### 1. **Global Filters** (Top Bar)
- **Region**: Multi-select dropdown
- **Smoker Status**: Toggle buttons
- **Age Range**: Dual-handle slider
- **BMI Range**: Dual-handle slider
- **Number of Children**: Checkbox group

**Behavior**: 
- All charts react to filter changes
- Smooth transitions between states
- Display active filter badges
- "Reset Filters" button

### 2. **Cross-Filtering**
- Click any chart element to filter others
- Example: Click "Northeast" in radar → all charts show only northeast data
- Visual feedback showing active selections
- Breadcrumb trail of filters

### 3. **Tooltips**
- Follow cursor with smooth easing
- Show relevant data point details
- Include visual indicators (mini charts if applicable)
- Dark theme with glassmorphism effect

### 4. **Export Capabilities**
- Download charts as PNG/SVG
- Export filtered data as CSV
- Share dashboard state via URL parameters

### 5. **Responsive Design**
- Mobile: Single column, stacked charts
- Tablet: Two-column layout
- Desktop: Full grid layout as shown
- Touch-friendly interactions on mobile

---

## 🚀 Implementation Phases

### Phase 1: Foundation (Day 1)
- [x] Analyze dataset
- [ ] Set up project structure
- [ ] Create HTML skeleton
- [ ] Implement CSS design system
- [ ] Load D3.js and Anime.js
- [ ] Build data loading pipeline
- [ ] Create reusable chart base class

### Phase 2: Core Visualizations (Day 2-3)
- [ ] KPI Cards with animations
- [ ] Histogram
- [ ] Scatter plot
- [ ] Smoker impact chart
- [ ] BMI donut chart

### Phase 3: Advanced Charts (Day 4)
- [ ] Radar chart
- [ ] Violin plot
- [ ] Gender comparison
- [ ] Heatmap
- [ ] Sunburst diagram

### Phase 4: Interactivity (Day 5)
- [ ] Implement global filters
- [ ] Cross-filtering logic
- [ ] Tooltips system
- [ ] Hover effects
- [ ] Click interactions

### Phase 5: Polish & Animation (Day 6)
- [ ] Coordinate all anime.js transitions
- [ ] Smooth data updates
- [ ] Loading states
- [ ] Error handling
- [ ] Performance optimization

### Phase 6: Testing & Deployment (Day 7)
- [ ] Cross-browser testing
- [ ] Mobile responsiveness
- [ ] Accessibility (ARIA labels, keyboard navigation)
- [ ] Documentation
- [ ] Final polish

---

## 📊 Data Preprocessing Needs

### Computed Fields
```javascript
// Add these derived fields when loading data
const processData = (rawData) => {
  return rawData.map(d => ({
    ...d,
    age: +d.age,
    bmi: +d.bmi,
    children: +d.children,
    charges: +d.charges,
    
    // Derived fields
    ageGroup: getAgeGroup(+d.age),
    bmiCategory: getBMICategory(+d.bmi),
    chargeLevel: getChargeLevel(+d.charges),
    isSmoker: d.smoker === 'yes'
  }));
};

const getAgeGroup = (age) => {
  if (age < 30) return '18-29';
  if (age < 40) return '30-39';
  if (age < 50) return '40-49';
  if (age < 60) return '50-59';
  return '60-64';
};

const getBMICategory = (bmi) => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

const getChargeLevel = (charge) => {
  if (charge < 10000) return 'Low';
  if (charge < 20000) return 'Medium';
  if (charge < 40000) return 'High';
  return 'Very High';
};
```

---

## 🎨 Design Principles

1. **Visual Hierarchy**: Most important insights (smoker impact) featured prominently
2. **Progressive Disclosure**: Start with overview, allow drill-down
3. **Consistency**: Unified color scheme and interaction patterns
4. **Performance**: Smooth 60fps animations, optimized for 1,339 data points
5. **Accessibility**: WCAG 2.1 AA compliant, keyboard navigable
6. **Responsiveness**: Mobile-first approach with graceful enhancement

---

## 🔍 Key Insights to Highlight

Based on preliminary data analysis, the dashboard should emphasize:

1. **Smokers pay ~260% more** on average ($32k vs $8k)
2. **Age positively correlates** with charges (older = more expensive)
3. **BMI shows moderate impact**, especially for smokers
4. **Regional variation** is relatively minor compared to smoking status
5. **Children count** has minimal direct impact on charges
6. **Gender differences** are subtle in most categories

---

## 📈 Success Metrics

The dashboard will be successful if it:
- ✅ Loads and renders all charts in < 3 seconds
- ✅ Maintains 60fps during animations
- ✅ Allows users to discover the "smoking premium" within 10 seconds
- ✅ Enables filtering to any patient segment in 3 clicks or less
- ✅ Works smoothly on mobile devices (iOS/Android)
- ✅ Receives positive feedback on aesthetics and usability

---

## 🛠️ Future Enhancements

- **Machine Learning**: Add predictive model for charge estimation
- **Comparison Mode**: Compare two patient profiles side-by-side
- **Time Series**: If data had timestamps, show trends over time
- **Export Reports**: Generate PDF summary reports
- **Data Upload**: Allow users to upload their own CSV with same schema
- **3D Visualizations**: Experimental Three.js integration for scatter plots

---

## 📚 Resources & References

### D3.js
- [Official Gallery](https://observablehq.com/@d3/gallery)
- [Histogram Tutorial](https://d3-graph-gallery.com/histogram.html)
- [Scatter Plot Best Practices](https://www.data-to-viz.com/graph/scatter.html)

### Anime.js
- [Documentation](https://animejs.com/documentation/)
- [Stagger Examples](https://animejs.com/documentation/#cssSelector)
- [SVG Path Animation](https://animejs.com/documentation/#motionPath)

### Color Theory
- [ColorBrewer](https://colorbrewer2.org/) - Data-driven palettes
- [Coolors](https://coolors.co/) - Gradient generator

---

## 🎯 Next Steps

1. Review and approve this plan
2. Set up development environment
3. Begin Phase 1 implementation
4. Iterate based on feedback

---

**Created**: January 11, 2026  
**Author**: Antigravity Assistant  
**Project**: Vibe Coding Class - Data Visualization  
**Version**: 1.0
