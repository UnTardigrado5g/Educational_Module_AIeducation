document.addEventListener("DOMContentLoaded", function () {
    const grafico = document.getElementById("grafico-separazione");
    const selettore = document.getElementById("dimensioni");

    const text = document.getElementById("text0")
    const title = document.querySelector(
        ".modText0 .callout-title-container"
    );

    // Due classi di punti.
    const classeA = {
      x: [-2, -1, 0, 1, 2],
      y: [-3, -2, -1, 0, 1],
      z: [-2, 1, -1, 2, 0],
      w: [0.1, 0.3, 0.5, 0.7, 0.9]
    };

    const classeB = {
      x: [-2, -1, 0, 1, 2],
      y: [0, 1, 2, 3, 4],
      z: [1, -2, 2, -1, 3],
      w: [0.9, 0.7, 0.5, 0.3, 0.1]
    };

    function disegnaGrafico(dimensioni) {
      let dati;
      let layout;

      if (dimensioni === 2) {
        dati = [
          {
            x: classeA.x,
            y: classeA.y,
            mode: "markers",
            type: "scatter",
            name: "Classe A",
            marker: { size: 10, color: "#2878B5" }
          },
          {
            x: classeB.x,
            y: classeB.y,
            mode: "markers",
            type: "scatter",
            name: "Classe B",
            marker: { size: 10, color: "#E87532" }
          },
          {
            x: [-6, 6],
            y: [-6, 6],
            mode: "lines",
            type: "scatter",
            name: "Retta separatrice",
            line: { color: "#222222", width: 3 }
          }
        ];

        layout = {
          title: "Separazione lineare in 2D",
          xaxis: { title: "x₁", range: [-3.5, 3.5] },
          yaxis: {
            title: "x₂",
            range: [-4, 5],
            scaleanchor: "x",
            scaleratio: 1
          },
          margin: { t: 60, l: 55, r: 20, b: 55 },
          legend: { orientation: "h", y: -0.2 }
        };

      } else if (dimensioni === 3) {
        dati = [
          {
            x: classeA.x,
            y: classeA.y,
            z: classeA.z,
            mode: "markers",
            type: "scatter3d",
            name: "Classe A",
            marker: { size: 5, color: "#2878B5" }
          },
          {
            x: classeB.x,
            y: classeB.y,
            z: classeB.z,
            mode: "markers",
            type: "scatter3d",
            name: "Classe B",
            marker: { size: 5, color: "#E87532" }
          },
          {
            // Vertici del piano y = x
            x: [-3, 3, 3, -3],
            y: [-3, 3, 3, -3],
            z: [-3, -3, 3, 3],
            i: [0, 0],
            j: [1, 2],
            k: [2, 3],
            type: "mesh3d",
            name: "Piano separatore",
            color: "#808080",
            opacity: 0.45,
            hoverinfo: "skip",
            showlegend: true
          }
        ];

        layout = {
          title: "Separazione lineare in 3D",
          scene: {
            xaxis: { title: "x₁", range: [-3.5, 3.5] },
            yaxis: { title: "x₂", range: [-4, 5] },
            zaxis: { title: "x₃", range: [-3.5, 3.5] },
            aspectmode: "cube"
          },
          margin: { t: 60, l: 0, r: 0, b: 20 },
          legend: { orientation: "h" }
        };
      } else if (dimensioni === 4){
        dati = [
        {
          x: classeA.x,
          y: classeA.y,
          z: classeA.z,
          mode: "markers",
          type: "scatter3d",
          name: "Classe A",
          marker: {
            size: 6,
            color: classeA.w,
            colorscale: "Viridis",
            cmin: 0,
            cmax: 1,
            showscale: true,
            colorbar: {
              title: { text: "x₄" },
              x: 1.02
            },
            line: { color: "#333333", width: 0.5 }
          }
        },
        {
          x: classeB.x,
          y: classeB.y,
          z: classeB.z,
          mode: "markers",
          type: "scatter3d",
          name: "Classe B",
          marker: {
            size: 6,
            color: classeB.w,
            colorscale: "Viridis",
            cmin: 0,
            cmax: 1,
            showscale: false,
            line: { color: "#333333", width: 0.5 }
          }
        },
        {
          // La stessa superficie della modalità 3D.
          type: "surface",
          x: [
            [-10, -10],
            [10, 10]
          ],
          y: [
            [-10, -10],
            [10, 10]
          ],
          z: [
            [-10, 10],
            [-10, 10]
          ],
          surfacecolor:[
            [0,0],
            [1,1]
          ],
          colorscale: "Viridis",
          cmin: 0,
          cmax: 1,
          showscale: false,

          opacity: 0.75,
          name: "Piano di riferimento",
          hoverinfo: "skip"
        }
      ];

      layout = {
        title: "Visualizzazione 4D: colore = x₄",
        scene: {
          xaxis: { title: "x₁", range: [-3.5, 3.5] },
          yaxis: { title: "x₂", range: [-4, 5] },
          zaxis: { title: "x₃", range: [-3.5, 3.5] },
          aspectmode: "cube"
        },
        margin: { t: 60, l: 0, r: 80, b: 30 },
        legend: { orientation: "h" },
        annotations: [
          {
            text: "Il colore rappresenta x₄",
            xref: "paper",
            yref: "paper",
            x: 0,
            y: 1.05,
            showarrow: false
          }
        ]
      }
      }

      Plotly.react(grafico, dati, layout, {
        responsive: true,
        displaylogo: false
      });

    };


    function updateText(dimensioni){
        if (dimensioni === 2){
        title.textContent = `Separazione Lineare nel Piano Cartesiano`;
        text.innerHTML = `
            Come abbiamo già visto in molti grafici, la Retta è in grado di separare linearmente insiemi di punti in 2
            dimensioni, ovvero nel piano cartesiano. <br>
            L'equazione in forma implicita della retta è: <br>
            \\[
            ax + by + c = 0
            \\]
        `;
        } else if (dimensioni === 3){
        title.textContent = `Separazione Lineare nello spazio 3D`;
        text.innerHTML = `
            Quando introduciamo una terza dimensione la retta smette di essere uno strumento adatto per separe lo spazio
             "a metà". <br>
            Se utilizziamo invece un piano, possiamo separare i due insiemi di punti anche nello spazio 3D (ovvero con
            3 dimensioni).
            Come per la retta, anche il piano nello spazio ha una equazione implicita. <br>
            \\[
            ax + by + cz + d = 0
            \\]
            `;
        } else if (dimensioni === 4){
        title.textContent = `Separazione Lineare in 4 Dimensioni`;
        text.innerHTML = `
            Uno dei problemi principali nel discutere questo argomento è la difficoltà nel rappresentarlo graficamente.
            <br>
            Nel grafico soprastante, la quarta dimensione è rappresentata usando il colore. <br> <br>

            Per separare due insiemi di punti in 4 dimensioni, usiamo quello che è noto come un iper-piano in 4
            dimensioni. Il termine iper-piano corrisponde ad un generico luogo geometrico (insieme di punti) che separa
            uno spazio di n-dimensioni in due "metà". In 4 dimensioni, un iper-piano ha la seguente equazione implicita:
             <br>
            \\[
            w_0x_0 + w_1x_1 + w_2x_2 + w_3x_3 + b = 0
            \\]
            <br>
            Nota che, non avendo una scelta ragionevole per la quarta coordinata (le prime tre sono x, y e z), abbiamo
            cambiato i simboli che utilizziamo per riferirci sia alle coordinate che ai parametri.
            `;
        }

        if (window.MathJax) {
            MathJax.typesetPromise([text]);
        }

    };

    // Disegna inizialmente il grafico 2D.
    disegnaGrafico(2);
    updateText(2);

    // Aggiorna il grafico quando cambia la selezione.
    selettore.addEventListener("change", function () {
      disegnaGrafico(Number(selettore.value));
      updateText(Number(selettore.value))
    });

    // Ridisegna il grafico se la finestra cambia dimensione.
    window.addEventListener("resize", function () {
      Plotly.Plots.resize(grafico);
    });

});