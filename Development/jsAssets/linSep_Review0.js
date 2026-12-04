
document.addEventListener("DOMContentLoaded", function () {

  // Dataset A: linearly separable
  const group1A = [
    [2,3], [-1,1], [1,1], [3,4],
    [-1,0], [-1,4], [-3,3]
  ];

  const group2A = [
     [-2,-4], [4,-3], [1,-1], [0,-1],
     [-3,-2], [1,-4], [4,1]
  ];

  // Dataset B: non-linearly separable
  const group1B = [
    [-1,1], [0,-1], [1,-1], [1,1], [-1,0]
  ];

  const group2B = [
    [2,3], [-3,3], [-2,-4], [4,-3],
    [3,4], [-3,-2], [1,-4], [-1,4], [4,1]
  ];

  const sliders = {
    w1: document.getElementById("w1-slider"),
    w2: document.getElementById("w2-slider"),
    b: document.getElementById("b-slider")
  };

  const values = {
    w1: document.getElementById("w1-value"),
    w2: document.getElementById("w2-value"),
    b: document.getElementById("b-value")
  };

  const bounds = { min: -5, max: 5 };
  const button1 = document.getElementById("toggle-reveal1")
  let revealed1 = false
  const button2 = document.getElementById("toggle-reveal2")
  let revealed2 = false

  // Check whether the line separates the two groups
  function isCorrect(w1, w2, b, group1, group2) {
    const side = ([x, y]) => w1*x + w2*y + b;

    const positive = group1.every(p => side(p) > 0) &&
                     group2.every(p => side(p) < 0);

    const negative = group1.every(p => side(p) < 0) &&
                     group2.every(p => side(p) > 0);

    return positive || negative;
  }

  // Calculate the intersections between the line and graph boundaries
  function getLineSegment(w1, w2, b) {
    const { min, max } = bounds;
    const points = [];

    function addPoint(x, y) {
      if (
        x >= min - 1e-9 && x <= max + 1e-9 &&
        y >= min - 1e-9 && y <= max + 1e-9 &&
        !points.some(p =>
          Math.abs(p[0] - x) < 1e-9 &&
          Math.abs(p[1] - y) < 1e-9
        )
      ) {
        points.push([x, y]);
      }
    }

    if (Math.abs(w2) > 1e-9) {
      addPoint(min, -(w1*min + b) / w2);
      addPoint(max, -(w1*max + b) / w2);
    }

    if (Math.abs(w1) > 1e-9) {
      addPoint(-(w2*min + b) / w1, min);
      addPoint(-(w2*max + b) / w1, max);
    }

    return points.length >= 2 ? points.slice(0, 2) : [];
  }

  // Create the three Plotly traces
  function createTraces(group1, group2, initiallyHidden=false) {
    const color1 = initiallyHidden ? "grey" : "blue";
    const color2 = initiallyHidden ? "grey" : "red";

    return [
      {
        x: group1.map(p => p[0]),
        y: group1.map(p => p[1]),
        mode: "markers",
        type: "scatter",
        name: "Group 1",
        marker: { color: color1, size: 11 },
        hovertemplate: "x₁: %{x}<br>x₂: %{y}<extra></extra>"
      },
      {
        x: group2.map(p => p[0]),
        y: group2.map(p => p[1]),
        mode: "markers",
        type: "scatter",
        name: "Group 2",
        marker: { color: color2, size: 11 },
        hovertemplate: "x₁: %{x}<br>x₂: %{y}<extra></extra>"
      },
      {
        x: [],
        y: [],
        mode: "lines",
        type: "scatter",
        name: "Decision boundary",
        line: { color: "orange", width: 3 },
        hoverinfo: "skip"
      }
    ];
  }

  // Common layout
  function createLayout() {
    return {
      margin: { l: 45, r: 15, t: 20, b: 40 },
      showlegend: true,
      legend: { orientation: "h", y: -0.2 },
      xaxis: {
        title: "x₁",
        range: [bounds.min, bounds.max],
        fixedrange: true,
        zeroline: true,
        gridcolor: "#ddd"
      },
      yaxis: {
        title: "x₂",
        range: [bounds.min, bounds.max],
        fixedrange: true,
        zeroline: true,
        gridcolor: "#ddd",
        scaleanchor: "x",
        scaleratio: 1
      },
      dragmode: false
    };
  }

  // Initialize both plots
  const config = {
    responsive: true,
    displaylogo: false,
    displayModeBar: false,
    scrollZoom: false
  };

  Plotly.newPlot("plot1", createTraces(group1A, group2A, true),
                 createLayout(), config);

  Plotly.newPlot("plot2", createTraces(group1B, group2B, true),
                 createLayout(), config);

  // Update one graph
  function updatePlot(id, group1, group2, w1, w2, b) {
    const segment = getLineSegment(w1, w2, b);

    const correct = isCorrect(w1, w2, b, group1, group2);
    const color = (correct && revealed1) ? "limegreen" : "orange";

    const x = segment.map(p => p[0]);
    const y = segment.map(p => p[1]);

    Plotly.restyle(id, {
      x: [x],
      y: [y],
      "line.color": color
    }, [2]);

    const equation = document.getElementById(
      id === "plot1" ? "equation1" : "equation2"
    );

    equation.textContent =
      `${w1.toFixed(1)}x₁ + ${w2.toFixed(1)}x₂ + ${b.toFixed(1)} = 0`;
  }

  // Update both graphs using the same parameters
  function updateGraphs() {
    const w1 = Number(sliders.w1.value);
    const w2 = Number(sliders.w2.value);
    const b = Number(sliders.b.value);

    values.w1.textContent = w1.toFixed(1);
    values.w2.textContent = w2.toFixed(1);
    values.b.textContent = b.toFixed(1);

    updatePlot("plot1", group1A, group2A, w1, w2, b);
    updatePlot("plot2", group1B, group2B, w1, w2, b);
  }

  // Listen to slider changes
  Object.values(sliders).forEach(slider => {
    slider.addEventListener("input", updateGraphs);
  });

  button1.addEventListener("click", function () {
    revealed1 = !revealed1;

    const group1Color1 = revealed1 ? "blue" : "grey";
    const group2Color1 = revealed1 ? "red" : "grey";

    // Update the colors of the points in the second graph
    Plotly.restyle("plot1", {
        "marker.color": [
            group1Color1,
            group2Color1
        ]
    }, [0, 1]);

    // Update button text
    button1.textContent = revealed1 ? "Nascondi" : "Mostra";
  });

  button2.addEventListener("click", function () {
    revealed2 = !revealed2;

    const group1Color2 = revealed2 ? "blue" : "grey";
    const group2Color2 = revealed2 ? "red" : "grey";

    // Update the colors of the points in the second graph
    Plotly.restyle("plot2", {
        "marker.color": [
            group1Color2,
            group2Color2
        ]
    }, [0, 1]);

    // Update button text
    button2.textContent = revealed2 ? "Nascondi" : "Mostra";
  });

  updateGraphs();
});
