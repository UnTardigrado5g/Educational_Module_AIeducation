const graphs = {

    solution1: {
        type: "Segmenti",

        group1: [
            [0, 0], [0, 1], [0, 2],
            [1, 0], [1, 1], [1, 2],
            [2, 0], [2, 1], [2, 2]
        ],

        group2: [
            [0, 3], [1, 3], [2, 3], [3, 3],
            [3, 2], [3, 1], [3, 0]
        ],

        group3: [
            [4, 0], [4, 1], [4, 2], [4, 3],
            [4, 4], [3, 4], [2, 4], [1, 4],
            [0, 4], [5, 0], [5, 1], [5, 2],
            [5, 3], [5, 4], [5, 5], [4, 5],
            [3, 5], [2, 5], [1, 5], [0, 5],
            [6, 0], [6, 1], [6, 2], [6, 3],
            [6, 4], [6, 5]
        ],

        lines: [
            { x0: 3, y0: -1, x1: 3, y1: 3.01 },
            { x0: -1, y0: 3, x1: 3.01, y1: 3 }
        ],

        params: [
            { w1: 2, w2: 1, b: -1 }
        ]
    },

    solution2: {
        type: "Segmenti",

        group1: [
            [0, 0], [0, 1], [0, 2],
            [1, 0], [1, 1], [1, 2],
            [2, 0], [2, 1], [0, 3],
            [4, 0], [4, 1], [3, 0],
            [0, 4], [2, 2], [3, 1]
        ],

        group2: [
            [1, 3], [2, 3], [3, 3], [4, 2],
            [5, 1], [5, 2], [1, 4], [3, 2],
            [1, 5], [5, 0], [0, 5]
        ],

        group3: [
            [4, 3], [4, 4], [3, 4], [2, 4],
            [5, 3], [5, 4], [5, 5], [4, 5],
            [3, 5], [2, 5], [6, 0], [6, 1],
            [6, 2], [6, 3], [6, 4], [6, 5]
        ],

        lines: [
            { x0: 5, y0: -1, x1: 5, y1: 2.01 },
            { x0: 5.01, y0: 2, x1: 2.99, y1: 2 },
            { x0: 3, y0: 1.99, x1: 3, y1: 3.01 },
            { x0: 3.01, y0: 3, x1: 0.99, y1: 3 },
            { x0: 1, y0: 2.99, x1: 1, y1: 5.01 },
            { x0: 1.01, y0: 5, x1: -1, y1: 5 }
        ],

        params: [
            { w1: 2, w2: 1, b: -1 }
        ]
    },

    solution3: {
        type: "Retta",

        group1: [
            [0, 0], [0, 1], [0, 2],
            [1, 0], [1, 1], [1, 2],
            [2, 0], [2, 1], [0, 3],
            [4, 0], [4, 1], [3, 0],
            [0, 4], [2, 2], [5, 0],
            [5, 1], [3, 2], [2, 3],
            [1, 3], [6, 0], [3, 1]
        ],

        group2: [],

        group3: [
            [4, 3], [4, 4], [3, 4], [2, 4],
            [5, 3], [5, 4], [5, 5], [4, 5],
            [3, 5], [2, 5], [6, 1], [6, 2],
            [6, 3], [6, 4], [3, 3], [4, 2],
            [5, 2], [1, 4], [1, 5], [0, 5],
            [6, 5]
        ],

        lines: [
            { x0: 3, y0: 0, x1: 3, y1: 3 },
            { x0: 0, y0: 3, x1: 3, y1: 3 }
        ],

        params: [
            { w1: 4, w2: 6, b: -27 }
        ]
    }

};


// GRAPH BOUNDS

const minX = -1;
const maxX = 7;
const minY = -1;
const maxY = 6;


// PLOTLY LAYOUT

const layout = {

    margin: { l: 60, r: 20, t: 20, b: 60 },

    showlegend: false,

    xaxis: {
        title: "Amici",
        range: [minX, maxX],
        autorange: false,
        fixedrange: true,
        zeroline: true,
        zerolinecolor: "black",
        zerolinewidth: 2,
        gridcolor: "#ddd",
        dtick: 1
    },

    yaxis: {
        title: "Meteo",
        range: [minY, maxY],
        autorange: false,
        fixedrange: true,
        zeroline: true,
        zerolinecolor: "black",
        zerolinewidth: 2,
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


// CREATE POINT TRACE

function createPointTrace(points, color) {

    return {
        x: points.map(p => p[0]),
        y: points.map(p => p[1]),

        mode: "markers",
        type: "scatter",

        marker: {
            color: color,
            size: 10
        },

        hovertemplate: "(%{x}, %{y})<extra></extra>"
    };

}


// CREATE LINE TRACE FOR SEGMENTS

function createSegmentsTrace(lines) {

    const x = [];
    const y = [];

    for (const { x0, y0, x1, y1 } of lines) {

        x.push(x0, x1, null);
        y.push(y0, y1, null);

    }

    return {
        x: x,
        y: y,

        mode: "lines",
        type: "scatter",

        line: {
            color: "orange",
            width: 3
        },

        hoverinfo: "skip"
    };

}


// CLIP AN IMPLICIT LINE TO THE GRAPH BOUNDS

function getLineSegment(w1, w2, b) {

    const intersections = [];

    function addIntersection(x, y) {

        if (
            x < minX - 1e-9 || x > maxX + 1e-9 ||
            y < minY - 1e-9 || y > maxY + 1e-9
        ) {
            return;
        }

        const duplicate = intersections.some(p =>
            Math.abs(p[0] - x) < 1e-9 &&
            Math.abs(p[1] - y) < 1e-9
        );

        if (!duplicate) {
            intersections.push([
                Math.max(minX, Math.min(maxX, x)),
                Math.max(minY, Math.min(maxY, y))
            ]);
        }

    }

    // Intersections with vertical borders

    if (Math.abs(w2) > 1e-12) {

        addIntersection(
            minX,
            -(w1 * minX + b) / w2
        );

        addIntersection(
            maxX,
            -(w1 * maxX + b) / w2
        );

    }

    // Intersections with horizontal borders

    if (Math.abs(w1) > 1e-12) {

        addIntersection(
            -(w2 * minY + b) / w1,
            minY
        );

        addIntersection(
            -(w2 * maxY + b) / w1,
            maxY
        );

    }

    if (intersections.length < 2) {
        return null;
    }

    return {
        x: [intersections[0][0], intersections[1][0]],
        y: [intersections[0][1], intersections[1][1]]
    };

}


// CREATE TRACE FOR COMPLETE DECISION BOUNDARIES

function createLineTrace(params) {

    const x = [];
    const y = [];

    for (const { w1, w2, b } of params) {

        const segment = getLineSegment(w1, w2, b);

        if (segment) {

            x.push(...segment.x, null);
            y.push(...segment.y, null);

        }

    }

    return {
        x: x,
        y: y,

        mode: "lines",
        type: "scatter",

        line: {
            color: "orange",
            width: 3
        },

        hoverinfo: "skip"
    };

}


// CONSTRUCT GRAPH TRACES

function createGraphTraces(graph) {

    const traces = [

        // Group 1: red points
        createPointTrace(graph.group1, "red"),

        // Group 2: blue points
        createPointTrace(graph.group2, "blue"),

        // Group 3: green points
        createPointTrace(graph.group3, "green")

    ];

    if (graph.type === "Segmenti") {

        traces.push(createSegmentsTrace(graph.lines));

    }

    else if (graph.type === "Retta") {

        traces.push(createLineTrace(graph.params));

    }

    return traces;

}


// DRAW GRAPH

function drawGraph(graph) {

    const traces = createGraphTraces(graph);

    Plotly.react(
        "solution-graph",
        traces,
        layout,
        config
    );

}


// INITIALIZATION

document.addEventListener("DOMContentLoaded", function() {

    const selector = document.getElementById("graph-select");

    if (!selector || !document.getElementById("solution-graph")) {
        return;
    }

    selector.addEventListener("change", function() {

        drawGraph(graphs[selector.value]);

    });

    // Initial graph
    drawGraph(graphs["solution1"]);

});


