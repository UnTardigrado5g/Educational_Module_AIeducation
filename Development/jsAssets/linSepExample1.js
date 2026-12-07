document.addEventListener("DOMContentLoaded", function () {

    const graph = document.getElementById("graph2");

    const w1Slider = document.getElementById("w1-slider2");
    const w2Slider = document.getElementById("w2-slider2");
    const bSlider  = document.getElementById("b-slider2");

    const w1Value = document.getElementById("w1-value2");
    const w2Value = document.getElementById("w2-value2");
    const bValue  = document.getElementById("b-value2");

    const equation = document.getElementById("equation2");
    const button = document.getElementById("toggle-reveal");

    // Check that all required elements exist
    if (!graph || !w1Slider || !w2Slider || !bSlider ||
        !w1Value || !w2Value || !bValue || !equation || !button) {
        return;
    }

    let hidden = true;

    // Graph configuration

    const config = {
        responsive: true,
        displaylogo: false,
        displayModeBar: false,
        scrollZoom: false
    };

    const layout = {
        margin: {
            l: 45,
            r: 20,
            t: 20,
            b: 45
        },

        showlegend: false,

        xaxis: {
            range: [-5, 5],
            autorange: false,
            fixedrange: true,
            dtick: 1,
            zeroline: true,
            zerolinecolor: "black",
            zerolinewidth: 2,
            gridcolor: "#dddddd"
        },

        yaxis: {
            range: [-5, 5],
            autorange: false,
            fixedrange: true,
            dtick: 1,
            zeroline: true,
            zerolinecolor: "black",
            zerolinewidth: 2,
            gridcolor: "#dddddd",
            scaleanchor: "x",
            scaleratio: 1
        }
    };


    // Points

    const group1 = [
        [-1, 1],
        [0, -1],
        [1, -1],
        [1, 1],
        [-1, 0]
    ];

    const group2 = [
        [2, 3],
        [-3, 3],
        [-2, -4],
        [4, -3],
        [3, 4],
        [-3, -2],
        [1, -4],
        [-1, 4],
        [4, 1]
    ];


    // Convert points into Plotly traces

    function createPointTrace(points, color) {

        return {
            x: points.map(point => point[0]),
            y: points.map(point => point[1]),

            type: "scatter",
            mode: "markers",

            marker: {
                color: color,
                size: 10
            },

            hovertemplate: "(%{x}, %{y})<extra></extra>"
        };
    }


    // Calculate the intersection of the decision boundary
    // with the graph boundaries

    function getLineSegment(w1, w2, b) {

        const minX = -6;
        const maxX = 6;
        const minY = -5;
        const maxY = 5;

        const intersections = [];

        function addIntersection(x, y) {

            // Check that the intersection is inside the graph
            if (x < minX - 1e-9 || x > maxX + 1e-9 ||
                y < minY - 1e-9 || y > maxY + 1e-9) {
                return;
            }

            // Avoid duplicate intersections
            const exists = intersections.some(point =>
                Math.abs(point[0] - x) < 1e-9 &&
                Math.abs(point[1] - y) < 1e-9
            );

            if (!exists) {
                intersections.push([
                    Math.max(minX, Math.min((maxX), x)),
                    Math.max(minY, Math.min((maxY), y))
                ]);
            }
        }


        // Vertical line: w1*x + b = 0

        if (Math.abs(w2) < 1e-9) {

            if (Math.abs(w1) < 1e-9) {
                return null;
            }

            const x = -b / w1;

            if (x < minX || x > maxX) {
                return null;
            }

            return {
                x: [x, x],
                y: [minY, maxY]
            };
        }


        // Intersections with the left and right boundaries

        addIntersection(
            minX,
            -(w1 * minX + b) / w2
        );

        addIntersection(
            maxX,
            -(w1 * maxX + b) / w2
        );


        // Intersections with the bottom and top boundaries

        addIntersection(
            -(w2 * minY + b) / w1,
            minY
        );

        addIntersection(
            -(w2 * maxY + b) / w1,
            maxY
        );


        if (intersections.length < 2) {
            return null;
        }

        return {
            x: [intersections[0][0], intersections[1][0]],
            y: [intersections[0][1], intersections[1][1]]
        };
    }


    // Update graph

    function updateGraph() {

        const w1 = Number(w1Slider.value);
        const w2 = Number(w2Slider.value);
        const b = Number(bSlider.value);


        // Update slider values

        w1Value.textContent = w1.toFixed(1);
        w2Value.textContent = w2.toFixed(1);
        bValue.textContent = b.toFixed(1);


        // Determine point colors

        const p_col1 = hidden ? "gray" : "blue";
        const p_col2 = hidden ? "gray" : "red";


        // Check whether the decision boundary correctly
        // separates the two groups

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


        // Determine decision boundary color

        const color = (correct0 || correct1) ? "lime" : "orange";


        // Calculate decision boundary

        let lineTrace = {
            x: [],
            y: [],
            type: "scatter",
            mode: "lines",
            line: {
                color: color,
                width: 3
            },
            hoverinfo: "skip"
        };

        if (Math.abs(w1) > 0.001 || Math.abs(w2) > 0.001) {

            const segment = getLineSegment(w1, w2, b);

            if (segment !== null) {
                lineTrace.x = segment.x;
                lineTrace.y = segment.y;
            }
        }


        // Create graph traces

        const traces = [
            createPointTrace(group1, p_col1),
            createPointTrace(group2, p_col2),
            lineTrace
        ];


        // Update graph

        Plotly.react("graph2", traces, layout, config);


        // Update equation

        equation.textContent =
            `${w1.toFixed(1)}x + ${w2.toFixed(1)}y + ${b.toFixed(1)} = 0`;
    }


    // Sliders

    w1Slider.addEventListener("input", updateGraph);
    w2Slider.addEventListener("input", updateGraph);
    bSlider.addEventListener("input", updateGraph);


    // Reveal / hide points

    button.addEventListener("click", function () {

        hidden = !hidden;

        button.textContent = hidden ? "Mostra" : "Nascondi";

        updateGraph();
    });


    // Initial graph

    button.textContent = "Mostra";
    updateGraph();

});