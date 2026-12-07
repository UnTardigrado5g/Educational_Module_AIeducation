document.addEventListener("DOMContentLoaded", function() {

    const w1Slider = document.getElementById("w1-slider");
    const w2Slider = document.getElementById("w2-slider");
    const bSlider  = document.getElementById("b-slider");

    const w1Value = document.getElementById("w1-value");
    const w2Value = document.getElementById("w2-value");
    const bValue  = document.getElementById("b-value");

    const equation = document.getElementById("equation");
    const resultPerceptron = document.getElementById("equationPerceptron");
    const resultHistory = document.getElementById("equationHistory");
    const error = document.getElementById("equationError");

    // Graph boundaries
    const minX = -1;
    const maxX = 7;
    const minY = -1;
    const maxY = 7;

    // Common layout
    const layout = {

        margin: { l: 50, r: 20, t: 20, b: 50 },
        showlegend: false,

        xaxis: {
            title: "x",
            range: [minX, maxX],
            fixedrange: true,
            zeroline: true,
            gridcolor: "#ddd",
            dtick: 1
        },

        yaxis: {
            title: "y",
            range: [minY, maxY],
            fixedrange: true,
            zeroline: true,
            gridcolor: "#ddd",
            dtick: 1,
            scaleanchor: "x",
            scaleratio: 1
        },

        dragmode: false
    };

    const config = {
        responsive: true,
        displaylogo: false,
        displayModeBar: false,
        scrollZoom: false
    };

    // Dataset
    const points = [
        [0,1,false],
        [2,1,false],
        [1,4,false],
        [4,3,true],
        [5,4,true],
        [3,5,true]
    ];

    let currentpoint = 0;
    const points_size = points.length;

    // Bounds for shading
    const bounds = [
        [minX-2, minY-2],
        [maxX+2, minY-2],
        [maxX+2, maxY+2],
        [minX-2, maxY+2]
    ];

    // Create decision boundary trace
    function createLineTrace(w1, w2, b) {

        const x = Array.from(
            { length: 501 },
            (_, i) => (minX-2) + i * ((maxX+2) - (minX-2)) / 500
        );

        let lineX;
        let lineY;

        if (Math.abs(w2) > 0.001) {

            lineX = x;

            lineY = x.map(value => {
                const result = -(w1 * value + b) / w2;

                return (result >= (minY-2) && result <= (maxY+2))
                    ? result
                    : null;
            });

        }

        else if (Math.abs(w1) > 0.001) {

            const x0 = -b / w1;

            if (x0 < (minX-2) || x0 > (maxX+2)) {
                lineX = [];
                lineY = [];
            }
            else {
                lineX = [x0, x0];
                lineY = [(minY-2), (maxY+2)];
            }

        }

        else {
            lineX = [];
            lineY = [];
        }

        return {
            x: lineX,
            y: lineY,
            mode: "lines",
            type: "scatter",
            line: {
                color: "orange",
                width: 3
            },
            hoverinfo: "skip"
        };

    }

    // Calculate half-plane polygon
    function getShadedPoints(w1, w2, b, positive) {

        const f = ([x, y]) => w1 * x + w2 * y + b;

        const shadedPoints = [];

        for (let i = 0; i < bounds.length; i++) {

            const current = bounds[i];
            const next = bounds[(i + 1) % bounds.length];

            const fc = f(current);
            const fn = f(next);

            const currentInside = positive ? fc >= 0 : fc <= 0;
            const nextInside = positive ? fn >= 0 : fn <= 0;

            if (currentInside) {
                shadedPoints.push(current);
            }

            if (currentInside !== nextInside) {

                const t = fc / (fc - fn);

                shadedPoints.push([
                    current[0] + t * (next[0] - current[0]),
                    current[1] + t * (next[1] - current[1])
                ]);

            }

        }

        return shadedPoints;

    }

    // Create half-plane trace
    function createShadeTrace(w1, w2, b, positive) {

        const shadedPoints = getShadedPoints(w1, w2, b, positive);

        if (shadedPoints.length < 3) {
            return {
                x: [],
                y: [],
                mode: "none",
                type: "scatter"
            };
        }

        return {
            x: shadedPoints.map(p => p[0]),
            y: shadedPoints.map(p => p[1]),

            mode: "lines",
            type: "scatter",
            fill: "toself",

            fillcolor: positive
                ? "rgba(173, 216, 230, 0.3)"
                : "rgba(240, 128, 128, 0.3)",

            line: {
                color: "rgba(0,0,0,0)",
                width: 0
            },

            hoverinfo: "skip"
        };

    }

    // Initial traces
    const initialTraces = [

        // Positive half-plane
        createShadeTrace(0, 0, 0, true),

        // Negative half-plane
        createShadeTrace(0, 0, 0, false),

        // All dataset points
        {
            x: points.map(p => p[0]),
            y: points.map(p => p[1]),
            mode: "markers",
            type: "scatter",
            marker: {
                color: "lightgrey",
                size: 10
            },
            hovertemplate: "(%{x}, %{y})<extra></extra>"
        },

        // Selected point
        {
            x: [],
            y: [],
            mode: "markers",
            type: "scatter",
            marker: {
                color: "blue",
                size: 13
            },
            hoverinfo: "skip"
        },

        // Decision boundary
        createLineTrace(0, 0, 0)

    ];

    // Update graph
    function updateGraph() {

        const w1 = Number(w1Slider.value);
        const w2 = Number(w2Slider.value);
        const b = Number(bSlider.value);

        w1Value.textContent = w1.toFixed(1);
        w2Value.textContent = w2.toFixed(1);
        bValue.textContent = b.toFixed(1);

        const point = points[currentpoint];

        // Expected classification
        const expected = point[2];

        // Calculate perceptron prediction
        const prob = w1 * point[0] + w2 * point[1] + b;
        const result = prob >= 0;

        // Update positive half-plane
        const shade1 = createShadeTrace(w1, w2, b, true);

        Plotly.restyle("graphError", {
            x: [shade1.x],
            y: [shade1.y]
        }, [0]);

        // Update negative half-plane
        const shade2 = createShadeTrace(w1, w2, b, false);

        Plotly.restyle("graphError", {
            x: [shade2.x],
            y: [shade2.y]
        }, [1]);

        // Update selected point
        Plotly.restyle("graphError", {
            x: [[point[0]]],
            y: [[point[1]]],
            "marker.color": [expected ? "blue" : "red"]
        }, [3]);

        // Update decision boundary
        const lineTrace = createLineTrace(w1, w2, b);

        Plotly.restyle("graphError", {
            x: [lineTrace.x],
            y: [lineTrace.y]
        }, [4]);

        // Update equation
        equation.textContent =
            `${w1.toFixed(1)}x + ${w2.toFixed(1)}y + ${b.toFixed(1)} = 0`;

        // Update expected classification
        const expectedText = expected ? "True" : "False";

        resultHistory.textContent = expectedText;

        // Update perceptron prediction
        const resultText = result ? "True" : "False";

        resultPerceptron.textContent = resultText;

        // Calculate classification error
        let errorText;

        if (expected && result)
            errorText = "int(True) - int(True) = 1 - 1 = 0";

        else if (expected && !result)
            errorText = "int(True) - int(False) = 1 - 0 = 1";

        else if (!expected && result)
            errorText = "int(False) - int(True) = 0 - 1 = -1";

        else
            errorText = "int(False) - int(False) = 0 - 0 = 0";

        error.textContent = errorText;

    }

    // Initialize Plotly graph
    Plotly.newPlot(
        "graphError",
        initialTraces,
        layout,
        config
    ).then(function () {

        // Initial graph
        updateGraph();

        // Slider listeners
        [w1Slider, w2Slider, bSlider].forEach(slider => {
            slider.addEventListener("input", updateGraph);
        });

        // Cycle through points
        const button = document.getElementById("toggle-points");

        button.addEventListener("click", function () {

            currentpoint = (currentpoint + 1) % points_size;

            updateGraph();

        });

    });

});
