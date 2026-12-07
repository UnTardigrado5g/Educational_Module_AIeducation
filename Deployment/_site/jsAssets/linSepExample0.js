document.addEventListener("DOMContentLoaded", function() {

    const graph = document.getElementById("graph");

    const w1Slider = document.getElementById("w1-slider");
    const w2Slider = document.getElementById("w2-slider");
    const bSlider  = document.getElementById("b-slider");

    const w1Value = document.getElementById("w1-value");
    const w2Value = document.getElementById("w2-value");
    const bValue  = document.getElementById("b-value");

    const equation = document.getElementById("equation");

    // Coordinate limits
    const minX = -6;
    const maxX = 6;
    const minY = -5;
    const maxY = 5;

    // DATASET

    const group1 = [
        [-4, -3],
        [-3, -1],
        [-2, -2],
        [-1, 1]
    ];

    const group2 = [
        [1, 2],
        [2, 1],
        [3, 3],
        [4, 2]
    ];

    // LAYOUT DEFINITION

    const layout = {
        margin: { l: 50, r: 20, t: 20, b: 50 },

        showlegend: false,

        xaxis: {
            title: "x",
            range: [minX, maxX],
            fixedrange: true,
            autorange: false,
            zeroline: true,
            gridcolor: "#ddd",
            dtick: 1
        },

        yaxis: {
            title: "y",
            range: [minY, maxY],
            fixedrange: true,
            autorange: false,
            zeroline: true,
            gridcolor: "#ddd",
            dtick: 1,
            scaleanchor: "x",
            scaleratio: 1
        },

        dragmode: false
    };

    // PLOTLY CONFIGURATION

    const config = {
        responsive: true,
        displaylogo: false,
        displayModeBar: false,
        scrollZoom: false
    };

    // CONSTRUCT DECISION BOUNDARY

    function createLineTrace(w1, w2, b, color) {

        const intersections = [];

        function addIntersection(x, y) {

            if (
                x < (minX) - 1e-9 || x > (maxX) + 1e-9 ||
                y < (minY) - 1e-9 || y > (maxY) + 1e-9
            ) {
                return;
            }

            // Avoid adding duplicate intersections
            const alreadyExists = intersections.some(p =>
                Math.abs(p[0] - x) < 1e-9 &&
                Math.abs(p[1] - y) < 1e-9
            );

            if (!alreadyExists) {
                intersections.push([
                    Math.max(minX, Math.min((maxX), x)),
                    Math.max(minY, Math.min((maxY), y))
                ]);
            }
        }

        // Find intersections with vertical borders
        if (Math.abs(w2) > 1e-12) {

            addIntersection(
                (minX),
                -(w1 * (minX) + b) / w2
            );

            addIntersection(
                (maxX),
                -(w1 * (maxX) + b) / w2
            );

        }

        // Find intersections with horizontal borders
        if (Math.abs(w1) > 1e-12) {

            addIntersection(
                -(w2 * (minY) + b) / w1,
                (minY)
            );

            addIntersection(
                -(w2 * (maxY) + b) / w1,
                (maxY)
            );

        }

        // A line crossing the plotting area has two endpoints
        let lineX = [];
        let lineY = [];

        if (intersections.length >= 2) {

            lineX = [
                intersections[0][0],
                intersections[1][0]
            ];

            lineY = [
                intersections[0][1],
                intersections[1][1]
            ];

        }

        return {
            x: lineX,
            y: lineY,
            mode: "lines",
            type: "scatter",
            line: {
                color: color,
                width: 3
            },
            hoverinfo: "skip"
        };
    }

    // INITIAL TRACES

    const initialTraces = [

        // Group 1
        {
            x: group1.map(p => p[0]),
            y: group1.map(p => p[1]),
            mode: "markers",
            type: "scatter",
            marker: {
                color: "blue",
                size: 10
            },
            hovertemplate: "(%{x}, %{y})<extra></extra>"
        },

        // Group 2
        {
            x: group2.map(p => p[0]),
            y: group2.map(p => p[1]),
            mode: "markers",
            type: "scatter",
            marker: {
                color: "red",
                size: 10
            },
            hovertemplate: "(%{x}, %{y})<extra></extra>"
        },

        // Decision boundary
        {
            x: [],
            y: [],
            mode: "lines",
            type: "scatter",
            line: {
                color: "orange",
                width: 3
            },
            hoverinfo: "skip"
        }

    ];

    // UPDATE FUNCTION

    function updateGraph() {

        const w1 = Number(w1Slider.value);
        const w2 = Number(w2Slider.value);
        const b = Number(bSlider.value);

        // Update displayed slider values

        w1Value.textContent = w1.toFixed(1);
        w2Value.textContent = w2.toFixed(1);
        bValue.textContent = b.toFixed(1);

        // Check linear separation

        let correct0 = true;
        let correct1 = true;

        // Check group 1
        for (const [x, y] of group1) {

            const result = w1 * x + w2 * y + b;

            if (result >= 0) {
                correct0 = false;
            }

            if (result <= 0) {
                correct1 = false;
            }
        }

        // Check group 2
        for (const [x, y] of group2) {

            const result = w1 * x + w2 * y + b;

            if (result <= 0) {
                correct0 = false;
            }

            if (result >= 0) {
                correct1 = false;
            }
        }

        // Determine boundary colour

        const color = (correct0 || correct1)
            ? "lime"
            : "orange";

        // Construct decision boundary

        const lineTrace = createLineTrace(w1, w2, b, color);

        // Update decision boundary trace (trace index 2)

        Plotly.restyle("graph", {
            x: [lineTrace.x],
            y: [lineTrace.y],
            "line.color": [color]
        }, [2]);

        // Update equation

        equation.textContent =
            `${w1.toFixed(1)}x + ${w2.toFixed(1)}y + ${b.toFixed(1)} = 0`;

    }

    // PLOTLY INITIALIZATION

    Plotly.newPlot(
        "graph",
        initialTraces,
        layout,
        config
    ).then(function() {

        // Initial update
        updateGraph();

        // Slider listeners
        w1Slider.addEventListener("input", updateGraph);
        w2Slider.addEventListener("input", updateGraph);
        bSlider.addEventListener("input", updateGraph);

    });

});
