document.addEventListener("DOMContentLoaded", function () {

    const bounds = [-5, 5]

    const v_shape = {
         group1 : [
            [-3, 4],
            [-2, 2], [-2, 3],
            [-1, 1], [-1, 4],
            [0,-2], [0, 0], [0, 1], [0, 2], [0,4],
            [1, 0], [1, 2], [1, 3],
            [2, 2], [2, 3],
            [3, 5]
        ],
         group2 : [
            [-3, 3],[-3, -1], [-3, -4],
            [-2, 0], [-2, -1], [-2, -3], [-2, -5],
            [-1, -1], [-1, -4],
            [0,-3], [0, -4],
            [1, -2], [1, -3],
            [2, 1], [2, -3],
            [3, -4]
        ],
         lines : [
            [[-3.75, 5], [1.25,-5]],
            [[3.75, 5], [-1.25,-5]]
        ]
    };

    const square = {
        lines: [
            [[2.5, 5], [2.5, -5]],
            [[-2.5, 5], [-2.5, -5]],
            [[5, 2.5], [-5, 2.5]],
            [[5, -2.5], [-5, -2.5]]
        ],
        group1: [
            [2,2],[2,1],[2,-1],
            [1,1],[1,0],[1,-2],
            [0,0],[0,-2],
            [-1,2],[-1,0],[-1,-1],
            [-2,1],[-2,-1],[-2,-2]
        ],
        group2:[
            [4,4],[4,-2],
            [3,3],[3,1],[3,0],[3,-2],
            [2,4],[2,-3],
            [1,3],[1,-4],
            [0,3],[0,-3],
            [-1,4],[-1,-3],
            [-2,3],[-2,-4],
            [-3,2],[-3,-3],[-3,-4],
            [-4,1],[-4,-3]
        ]
    }

    const selector = document.getElementById("selector");
    let currentSelection = "V-shape";

    // Config for plots
    const config = {
        responsive: true,
        displaylogo: false,
        displayModeBar: false,
        scrollZoom: false
    };

    // Point Trace
    function createPointTrace(points, color, names="Dati"){
        return {
            x : points.map(p => p[0]),
            y: points.map(p => p[1]),
            mode: "markers",
            type: "scatter",
            name: names,
            marker: { color: color, size: 11 },
            hovertemplate: "x₁: %{x}<br>x₂: %{y}<extra></extra>"
        }
    }

    // Line Trace
    function createLineTrace(points, color="orange", names="retta"){
        return {
            x : [points[0][0], points[1][0]],
            y : [points[0][1], points[1][1]],
            mode : "lines",
            type: "scatter",
            name: names,
            line: {
                color: color,
                width: 3
            },
            hoverinfo: "skip"
        }
    }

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

    function createTraces(){

        if (currentSelection === "V-shape"){
            pointTraces = [
                createPointTrace(v_shape.group1, color = "red", names = "Gruppo 1"),
                createPointTrace(v_shape.group2, color = "blue", names = "Gruppo 2")
            ]
            lineTraces = [
                createLineTrace(v_shape.lines[0], color="orange", names = "Prima Retta"),
                createLineTrace(v_shape.lines[1], color="orange", names = "Seconda Retta")
            ]

        } else if(currentSelection === "square"){
            pointTraces = [
                createPointTrace(square.group1, color = "red", names="Gruppo 1"),
                createPointTrace(square.group2, color = "blue", names = "Gruppo 2")
            ]
            lineTraces = [
                createLineTrace(square.lines[0], color="orange", names = "Prima Retta"),
                createLineTrace(square.lines[1], color="orange", names = "Seconda Retta"),
                createLineTrace(square.lines[2], color="orange", names = "Terza Retta"),
                createLineTrace(square.lines[3], color="orange", names = "Quarta Retta")
            ]
        }
        return [...pointTraces, ...lineTraces]

    }

    function updateGraph(){
        traces = createTraces();
        Plotly.react("plot", traces, createLayout(), config);
    }

    selector.addEventListener("change", function(){
            currentSelection = selector.value;

            updateGraph();
        }
    );

    Plotly.newPlot("plot", createTraces(),createLayout(), config);

});