document.addEventListener("DOMContentLoaded", function() {

    const w1Slider = document.getElementById("w1-slider");
    const w2Slider = document.getElementById("w2-slider");
    const bSlider  = document.getElementById("b-slider");

    const w1Value = document.getElementById("w1-value");
    const w2Value = document.getElementById("w2-value");
    const bValue  = document.getElementById("b-value");

    const equation = document.getElementById("equation");
    const pointText = document.getElementById("equationPoint");
    const eqDistance = document.getElementById("equationDistance");
    const probability = document.getElementById("equationProbability");

    minX = -1;
    minY = -1;
    maxX = 7;
    maxY = 7;

    extension = 2

    const points = [
        [0,1],
        [2,1],
        [1,4],
        [4,3],
        [5,4],
        [3,5]
    ];

    currentpoint=0;
    const points_size = points.length;

    // LAYOUT DEFINITION
    const layout = {
        margin: { l: 50, r: 20, t: 20, b: 50 },

        showlegend: false,

        xaxis: {
            title: "x",
            range: [minX, maxX],
            autorange: false,
            fixedrange: true,
            zeroline: true,
            gridcolor: "#ddd",
            constrain: "range"
        },

        yaxis: {
            title: "f(x)",
            range: [minY, maxY],
            autorange: false,
            fixedrange: true,
            zeroline: true,
            gridcolor: "#ddd",
            scaleanchor: "x",
            scaleratio: 1,
            constrain: "range"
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

    // CONSTRUCT LINE TRACE
    function createLineTrace(w1, w2, b) {

        const x = Array.from(
            { length: 501 },
            (_, i) => (minX - extension) + i * ((maxX + extension) - (minX - extension)) / 500
        );

        let lineX;
        let lineY;

        if (Math.abs(w2) > 0.001) {

            lineX = x;

            lineY = x.map(value => {
                const result = -(w1 * value + b) / w2;

                return (result >= minY && result <= maxY)
                    ? result
                    : null;
            });

        }

        else if (Math.abs(w1) > 0.001) {

            const x0 = -b / w1;

            if (x0 < minX || x0 > maxX) {
                lineX = [];
                lineY = [];
            }
            else {
                lineX = [x0, x0];
                lineY = [minY, maxY];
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

    // CONSTRUCT DISTANCE TRACE

    function createDistanceTrace(point, w1, w2, b) {

        const prob = w1 * point[0] + w2 * point[1] + b;
        const denom = w1 * w1 + w2 * w2;

        if (denom < 1e-12) {
            return {
                x: [],
                y: [],
                mode: "lines",
                type: "scatter"
            };
        }

        const xq = point[0] - w1 * prob / denom;
        const yq = point[1] - w2 * prob / denom;

        return {
            x: [point[0], xq],
            y: [point[1], yq],
            mode: "lines",
            type: "scatter",
            line: {
                color: "red",
                width: 2,
                dash: "dash"
            },
            hoverinfo: "skip"
        };

    }

    // INITIAL TRACE
    const initialTraces = [

        // All points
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
        },

        // Distance segment
        {
            x: [],
            y: [],
            mode: "lines",
            type: "scatter",
            line: {
                color: "red",
                width: 2,
                dash: "dash"
            },
            hoverinfo: "skip"
        }

    ];

    // COMPLETE UPDATE FUNCTION
    function updateGraph() {

        const w1 = Number(w1Slider.value);
        const w2 = Number(w2Slider.value);
        const b = Number(bSlider.value);

        w1Value.textContent = w1.toFixed(1);
        w2Value.textContent = w2.toFixed(1);
        bValue.textContent = b.toFixed(1);

        const point = points[currentpoint];

        // Update selected point
        Plotly.restyle("graphDistance", {
            x: [[point[0]]],
            y: [[point[1]]]
        }, [1]);

        // Update decision boundary
        const lineTrace = createLineTrace(w1, w2, b);

        Plotly.restyle("graphDistance", {
            x: [lineTrace.x],
            y: [lineTrace.y]
        }, [2]);

        // Calculate probability and distance
        const prob = w1 * point[0] + w2 * point[1] + b;
        const denom = w1 * w1 + w2 * w2;

        let dist = null;

        // Update distance segment
        const distanceTrace = createDistanceTrace(point, w1, w2, b);

        Plotly.restyle("graphDistance", {
            x: [distanceTrace.x],
            y: [distanceTrace.y]
        }, [3]);

        if (denom > 1e-12) {
            dist = Math.abs(prob) / Math.sqrt(denom);
        }

        // Update equations
        equation.textContent =
            `${w1.toFixed(1)}x + ${w2.toFixed(1)}y + ${b.toFixed(1)} = 0`;

        pointText.textContent =
            `(${point[0]},${point[1]})`;

        eqDistance.textContent =
            denom > 1e-12
            ? `|${w1}·${point[0]} + ${w2}·${point[1]} + ${b}| / √(${w1}² + ${w2}²) = ${dist.toFixed(2)}`
            : "Distanza non definita: entrambi i pesi sono nulli";

        probability.textContent =
            `${w1}·${point[0]} + ${w2}·${point[1]} + ${b} = ${prob.toFixed(2)}`;

    }

    // PLOTLY INITIALIZATION
    Plotly.newPlot(
        "graphDistance",
        initialTraces,
        layout,
        config
    ).then(function (){
        updateGraph();

        [w1Slider, w2Slider, bSlider].forEach(slider => {
            slider.addEventListener("input", updateGraph);
        });

        const button = document.getElementById("toggle-points");

        button.addEventListener("click", function () {

            currentpoint = (currentpoint + 1) % points_size;

            updateGraph();

        });

    })

});