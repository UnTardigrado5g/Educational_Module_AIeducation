document.addEventListener("DOMContentLoaded", function () {
    const pointsTrue = [[1.0,0.0],[0.0,1.0]];
    const pointsFalse = [[0.0,0.0],[1.0,1.0]];

    const plotID_1 = "neo1";
    const plotID_2 = "neo2";
    const plotID_3 = "neo3";

    let act1 = "step";
    let act2 = "step";
    let act3 = "step";

    const sliders1 = {
      w1: document.getElementById("w1-sl1"),
      w2: document.getElementById("w2-sl1"),
      b: document.getElementById("b-sl1")
    };

    const values1 = {
      w1: document.getElementById("w1-val1"),
      w2: document.getElementById("w2-val1"),
      b: document.getElementById("b-val1")
    };

    const sliders2 = {
      w1: document.getElementById("w1-sl2"),
      w2: document.getElementById("w2-sl2"),
      b: document.getElementById("b-sl2")
    };

    const values2 = {
      w1: document.getElementById("w1-val2"),
      w2: document.getElementById("w2-val2"),
      b: document.getElementById("b-val2")
    };

    const sliders3 = {
      w1: document.getElementById("w1-sl3"),
      w2: document.getElementById("w2-sl3"),
      b: document.getElementById("b-sl3")
    };

    const values3 = {
      w1: document.getElementById("w1-val3"),
      w2: document.getElementById("w2-val3"),
      b: document.getElementById("b-val3")
    };

    const bounds = { min: -1.5, max: 1.5 };

    function isCorrect(w1, w2, b, group1, group2) {
    const side = ([x, y]) => w1*x + w2*y + b;

    const positive = group1.every(p => side(p) > 0) &&
                     group2.every(p => side(p) < 0);

    const negative = group1.every(p => side(p) < 0) &&
                     group2.every(p => side(p) > 0);

    return positive || negative;
  }

  function getLineSegment(w1, w2, b) {
    const extension = 5;
    const min = bounds.min - extension;
    const max = bounds.max + extension;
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

  function createTraces(group1, group2) {
    const color1 = "red";
    const color2 = "blue";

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
      autosize:true,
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

  // Evaluate functions

  function activate(z, activation) {
    switch (activation) {
      case "step":
        return z >= 0 ? 1 : 0;

      case "sigmoid":
        return 1 / (1 + Math.exp(-z));

      case "relu":
        return Math.max(0, z);

      case "tanh":
        return Math.tanh(z);

      case "linear":
        return z;

      default:
        console.warn("Unknown activation function:", activation);
        return z;
    }
  }

  // Evaluate points for #3
  function evaluatePoints(points, values1, values2, act1, act2) {

    // Retrieve numerical parameters
    const w1_1 = parseFloat(values1.w1.textContent);
    const w2_1 = parseFloat(values1.w2.textContent);
    const b1   = parseFloat(values1.b.textContent);

    const w1_2 = parseFloat(values2.w1.textContent);
    const w2_2 = parseFloat(values2.w2.textContent);
    const b2   = parseFloat(values2.b.textContent);



    return points.map(([x1, x2]) => {

        // Weighted sums
        const z1 = w1_1 * x1 + w2_1 * x2 + b1;
        const z2 = w1_2 * x1 + w2_2 * x2 + b2;

        // Activation functions
        const output1 = activate(z1, act1);
        const output2 = activate(z2, act2);

        return [output1, output2];
    });
  }

  // Initialize both plots
  const config = {
    responsive: true,
    displaylogo: false,
    displayModeBar: false,
    scrollZoom: false
  };

  Plotly.newPlot(plotID_1, createTraces(pointsTrue, pointsFalse), createLayout(), config);

  Plotly.newPlot(plotID_2, createTraces(pointsTrue, pointsFalse), createLayout(), config);

  const tempTrue = evaluatePoints(pointsTrue, values1, values2, act1, act2);
  const tempFalse = evaluatePoints(pointsFalse, values1, values2, act1, act2);

  Plotly.newPlot(plotID_3, createTraces(tempTrue, tempFalse), createLayout(), config)


  // Update one line
  function updateLine(id, group1, group2, w1, w2, b) {
    const segment = getLineSegment(w1, w2, b);

    const correct = isCorrect(w1, w2, b, group1, group2);
    const color = correct ? "limegreen" : "orange";

    const x = segment.map(p => p[0]);
    const y = segment.map(p => p[1]);

    Plotly.restyle(id, {
      x: [x],
      y: [y],
      "line.color": color
    }, [2]);
  }

  function updatePoints(id, group1, group2) {
    Plotly.restyle(id, {
        x: [
            group1.map(p => p[0]),
            group2.map(p => p[0])
        ],
        y: [
            group1.map(p => p[1]),
            group2.map(p => p[1])
        ]
    }, [0, 1]);
  }

  function update1(){
    const w1 = Number(sliders1.w1.value);
    const w2 = Number(sliders1.w2.value);
    const b = Number(sliders1.b.value);

    updateLine(plotID_1,pointsTrue, pointsFalse, w1, w2, b);
  }

  function update2(){
    const w1 = Number(sliders2.w1.value);
    const w2 = Number(sliders2.w2.value);
    const b = Number(sliders2.b.value);

    updateLine(plotID_2,pointsTrue, pointsFalse, w1, w2, b);
  }

  function update3(){
    const w1 = Number(sliders3.w1.value);
    const w2 = Number(sliders3.w2.value);
    const b = Number(sliders3.b.value);

    const res_true = evaluatePoints(pointsTrue, values1, values2, act1, act2)
    const res_false = evaluatePoints(pointsFalse, values1, values2, act1, act2)

    updatePoints(plotID_3, res_true, res_false)
    updateLine(plotID_3,res_true, res_false, w1, w2, b);
  }

  function updateAll(){
    update1();
    update2();
    update3();
  }

  Object.values(sliders1).forEach(slider => {
    slider.addEventListener("input", updateAll);
  });
  Object.values(sliders2).forEach(slider => {
    slider.addEventListener("input", updateAll);
  });
  Object.values(sliders3).forEach(slider => {
    slider.addEventListener("input", updateAll);
  });
  updateAll();

  document.querySelectorAll('input[type="range"]').forEach(slider => {
    slider.addEventListener("input", function() {
        const valueSpan = document.getElementById(
            slider.id.replace("-sl", "-val")
        );

        valueSpan.textContent = parseFloat(slider.value).toFixed(1);
    });
  });

  window.addEventListener("resize", function() {
    Plotly.Plots.resize("neo1");
    Plotly.Plots.resize("neo2");
    Plotly.Plots.resize("neo3");
  });

  const actSelect1 = document.getElementById("act1");
  const actSelect2 = document.getElementById("act2");
  const actSelect3 = document.getElementById("act3");

  actSelect1.addEventListener("change", function() {
    act1 = actSelect1.value;
    updateAll();
  });
  actSelect2.addEventListener("change", function() {
    act2 = actSelect2.value;
    updateAll();
  });
  actSelect3.addEventListener("change", function() {
    act3 = actSelect3.value;
    updateAll();
  });

});