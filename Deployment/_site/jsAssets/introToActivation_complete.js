document.addEventListener("DOMContentLoaded", function() {

const text = document.getElementById("function-description")
const title = document.querySelector(
    ".activation-callout .callout-title-container"
);

selectedAct = "step"

const layout = {
    margin: { l: 50, r: 20, t: 20, b: 50 },

    showlegend: false,

    xaxis: {
        title: "x",
        range: [-2, 2],
        fixedrange: true,
        zeroline: true,
        gridcolor: "#ddd"
    },

    yaxis: {
        title: "f(x)",
        range: [-2, 2],
        fixedrange: true,
        zeroline: true,
        gridcolor: "#ddd",
        scaleanchor: "x",
        scaleratio: 1,
        constrain: "domain"
    },

    dragmode: false
};

const config = {
    responsive: true,
    displaylogo: false,
    displayModeBar: false,
    scrollZoom: false
};

function getActivationData(activation) {

    const x = Array.from(
        { length: 501 },
        (_, i) => -5 + i * 10 / 200
    );

    let y = [];

    if (activation === "step") {
        y = x.map(value => {
            if (value < 0) return -1;
            if (value > 0) return 1;
            return null;
        });
    }

    else if (activation === "linear") {
        y = x.map(value => value);
    }

    else if (activation === "sigmoid") {
        y = x.map(value => 1 / (1 + Math.exp(-value)));
    }

    else if (activation === "tanh") {
        y = x.map(value => Math.tanh(value));
    }

    else if (activation === "relu") {
        y = x.map(value => Math.max(0, value));
    }

    return { x, y };
}

function createActivationTrace(activation) {

    const data = getActivationData(activation);

    const trace = {
        x: data.x,
        y: data.y,

        mode: "lines",
        type: "scatter",

        line: {
            color: "orange",
            width: 3
        },

        hoverinfo: "skip",
        connectgaps: false
    };

    return trace;
}

function updateGraph() {

    const trace = createActivationTrace(selectedAct);

    Plotly.react(
        "graphActivation",
        [trace],
        layout,
        config
    );

}

function updateText() {

    if (selectedAct == "step") {

        title.textContent = `Attivazione Step`;
        text.innerHTML = `
            La Funzione di Attivazione Step segue la formula:
            \\[
            f(x) = \\begin{cases}
            \\text{False} & x < 0 \\\\
            \\text{True} & x \\geq 0
            \\end{cases}
            \\]
        `;

    }

    else if (selectedAct == "linear") {

        title.textContent = `Attivazione Lineare`;
        text.innerHTML = `
            L'Attivazione Lineare segue la formula:
            \\[
            f(x) = x
            \\]
        `;

    }

    else if (selectedAct == "sigmoid") {

        title.textContent = `Attivazione Sigmoide`;
        text.innerHTML = `
            Il calcolo della sigmoide segue la formula:
            \\[
            \\sigma(x) = \\frac{1}{1 + e^{-x}}
            \\]
        `;

    }

    else if (selectedAct == "tanh") {

        title.textContent = `Attivazione Tangente Iperbolica`;
        text.innerHTML = `
            La formula della tangente iperbolica:
            \\[
            \\tanh(x) = \\frac{e^x - e^{-x}}{e^x + e^{-x}}
            \\]
        `;

    }

    else if (selectedAct == "relu") {

        title.textContent = `Attivazione ReLU`;
        text.innerHTML = `
            La formula per il calcolo di ReLU è:
            \\[
            \\operatorname{ReLU}(x) = \\max(0, x)
            \\]
        `;

    }

    if (window.MathJax) {
        MathJax.typesetClear([text]);
        MathJax.typesetPromise([text]);
    }

}

// Initial graph
updateGraph();
updateText();

// Update listener
const choser = document.getElementById("function-choice");

choser.addEventListener("change", function () {

    selectedAct = choser.value;

    updateGraph();
    updateText();

});

});