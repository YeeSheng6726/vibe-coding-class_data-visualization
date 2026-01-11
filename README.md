# Medical Charges Analytics Dashboard

An interactive data visualization dashboard built with D3.js and Anime.js to explore medical insurance charges data.

## 🎯 Features

- **Interactive Visualizations**: 9 different chart types including histograms, scatter plots, radar charts, and heatmaps
- **Real-time Filtering**: Filter data by region, smoker status, and age range
- **Smooth Animations**: Beautiful entrance animations and transitions powered by Anime.js
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Key Insights**: Instantly see the impact of smoking, age, BMI, and other factors on medical costs

## 📊 Visualizations

1. **KPI Cards** - Key metrics at a glance
2. **Histogram** - Distribution of medical charges
3. **Smoker Impact** - Cost comparison between smokers and non-smokers
4. **Scatter Plot** - Age vs charges correlation (size = BMI)
5. **BMI Donut Chart** - Distribution by BMI categories
6. **Radar Chart** - Multi-metric regional comparison
7. **Violin Plot** - Charge distribution by number of children
8. **Gender Comparison** - Male vs female metrics
9. **Heatmap** - Multi-dimensional analysis

## 🚀 Deployment

### Netlify (Recommended)

1. **Connect your repository** to Netlify
2. **Build settings**:
   - Build command: (leave empty)
   - Publish directory: `.`
3. **Deploy!**

The dashboard is a static site with no build process required.

### Manual Deployment

Simply upload all files to any static hosting service:
- GitHub Pages
- Vercel
- AWS S3
- Any web server

## 📁 Project Structure

```
├── index.html              # Main HTML file
├── medical-charges.csv     # Dataset
├── README.md              # This file
├── css/
│   ├── main.css           # Global styles
│   ├── layout.css         # Grid layout
│   └── charts.css         # Chart styles
└── js/
    ├── main.js            # App initialization
    ├── data-loader.js     # Data loading
    ├── filters.js         # Filter logic
    ├── animations.js      # Anime.js animations
    └── charts/
        ├── kpi-cards.js
        ├── histogram.js
        ├── smoker-impact.js
        ├── scatter-plot.js
        ├── bmi-donut.js
        ├── radar-chart.js
        ├── violin-plot.js
        ├── gender-bar.js
        └── heatmap.js
```

## 🛠️ Technologies

- **D3.js v7** - Data visualization
- **Anime.js v3** - Animation engine
- **Vanilla JavaScript** - No frameworks
- **CSS3** - Modern styling with CSS Grid and Flexbox
- **Google Fonts** - Outfit, Inter, JetBrains Mono

## 📈 Dataset

The dashboard uses a medical insurance dataset with 1,339 records containing:
- Age (18-64 years)
- Sex (male/female)
- BMI (Body Mass Index)
- Number of children (0-5)
- Smoker status (yes/no)
- Region (northeast, northwest, southeast, southwest)
- Medical charges ($1,121 - $63,770)

## 🎨 Key Insights

- **Smokers pay ~260% more** on average than non-smokers
- **Age positively correlates** with medical charges
- **BMI shows moderate impact** on costs
- **Regional variation** is minimal compared to smoking status

## 💡 Usage

1. Open `index.html` in a modern web browser
2. Use the filters at the top to explore different data segments
3. Hover over chart elements for detailed tooltips
4. Click the "Reset Filters" button to return to the full dataset

## 🔧 Development

No build process required! Just edit the files and refresh your browser.

For local development:
```bash
# Option 1: Python
python -m http.server 8000

# Option 2: Node.js
npx http-server

# Option 3: VS Code Live Server extension
```

Then open `http://localhost:8000` in your browser.

## 📝 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created with ❤️ using D3.js and Anime.js

---

**Live Demo**: Deploy to Netlify to see it in action!
