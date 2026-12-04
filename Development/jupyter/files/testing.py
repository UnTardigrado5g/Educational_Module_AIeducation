import numpy as np

def _metriche_base(corretti, totale, errore_medio):
    return {
        "errore_medio": float(errore_medio),
        "numero_predizioni_corrette": int(corretti),
        "numero_totale_predizioni": int(totale),
        "accuratezza": float(corretti / totale)
    }

def valuta_neurone(neurone, X, y, soglia=0.5):

    X = np.asarray(X)
    y = np.asarray(y).reshape(-1)

    if len(X) != len(y):
        raise ValueError("X e y devono contenere lo stesso numero di esempi.")

    if len(y) == 0:
        raise ValueError("Il dataset non può essere vuoto.")

    if not np.all(np.isin(y, [0, 1])):
        raise ValueError("Le etichette devono essere 0 oppure 1.")

    # Calcolo delle predizioni del neurone
    scores = np.array([
        neurone.predizione(x) for x in X
    ], dtype=float).reshape(-1)

    if len(scores) != len(y):
        raise ValueError("Il numero di predizioni non corrisponde alle etichette.")

    predictions = (scores >= soglia).astype(int)

    # Errore medio assoluto tra output e target
    errore_medio = np.mean(np.abs(y - scores))

    # Calcolo delle metriche
    tp = np.sum((y == 1) & (predictions == 1))
    tn = np.sum((y == 0) & (predictions == 0))
    fp = np.sum((y == 0) & (predictions == 1))
    fn = np.sum((y == 1) & (predictions == 0))

    metriche = _metriche_base(
        tp + tn,
        len(y),
        errore_medio
    )

    metriche.update({
        "TP": int(tp),
        "TN": int(tn),
        "FP": int(fp),
        "FN": int(fn)
    })

    return metriche



def valuta_rete_neurale(rete, X, y, soglia=0.5):

    X = np.asarray(X)
    y = np.asarray(y)

    if len(X) != len(y):
        raise ValueError("X e y devono contenere lo stesso numero di esempi.")

    if len(y) == 0:
        raise ValueError("Il dataset non può essere vuoto.")

    # Calcolo delle predizioni della rete
    scores = np.asarray(rete.forward(X), dtype=float)

    # Gestione dell'output della rete
    if scores.ndim == 1:
        scores = scores.reshape(-1, 1)

    if scores.ndim != 2 or scores.shape[0] != len(y):
        raise ValueError("La forma dell'output della rete non è valida.")

    numero_output = scores.shape[1]

    if numero_output == 1:

        y = y.reshape(-1)

        if not np.all(np.isin(y, [0, 1])):
            raise ValueError("Le etichette binarie devono essere 0 oppure 1.")

        scores = scores.reshape(-1)
        predictions = (scores >= soglia).astype(int)

        errore_medio = np.mean(np.abs(y - scores))

        tp = np.sum((y == 1) & (predictions == 1))
        tn = np.sum((y == 0) & (predictions == 0))
        fp = np.sum((y == 0) & (predictions == 1))
        fn = np.sum((y == 1) & (predictions == 0))

        metriche = _metriche_base(
            tp + tn,
            len(y),
            errore_medio
        )

        metriche.update({
            "tipo_classificazione": "binaria",
            "TP": int(tp),
            "TN": int(tn),
            "FP": int(fp),
            "FN": int(fn)
        })

    else:
        # Conversione delle etichette in one-hot,
        # se sono fornite come numeri interi.
        if y.ndim == 1:
            if not np.all(np.isin(y, np.arange(numero_output))):
                raise ValueError("Le etichette non corrispondono agli output della rete.")

            y_encoded = np.eye(numero_output)[y.astype(int)]

        elif y.ndim == 2 and y.shape[1] == numero_output:
            y_encoded = y

        else:
            raise ValueError("Formato delle etichette multiclass non valido.")

        # La classe prevista è quella con output massimo
        predictions = np.argmax(scores, axis=1)
        expected = np.argmax(y_encoded, axis=1)

        # Errore medio assoluto sui vettori di output
        errore_medio = np.mean(np.abs(y_encoded - scores))

        # Matrice di confusione:
        # righe = classi attese
        # colonne = classi predette
        confusion = np.zeros(
            (numero_output, numero_output),
            dtype=int
        )

        for actual, predicted in zip(expected, predictions):
            confusion[actual, predicted] += 1

        corretti = np.sum(predictions == expected)

        metriche = _metriche_base(
            corretti,
            len(y),
            errore_medio
        )

        metriche.update({
            "tipo_classificazione": "multiclass",
            "matrice_confusione": confusion
        })

    return metriche





