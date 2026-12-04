
class neuroneModulare:

    def __init__(self, weights, bias, learningRate, activationFunction, errorFunction):
        self.weights = weights
        self.bias = bias
        self.learningRate = learningRate
        self.activationFunction = activationFunction
        self.errorFunction = errorFunction

    def modificaPesi(self, weights, verbose=False):
        if verbose:
            print("Pesi prima della modifica:")
            print(self.weights)
        self.weights = weights
        if verbose:
            print("Pesi dopo la modifica:")
            print(self.weights)

    def modificaBias(self, bias, verbose=False):
        if verbose:
            print("Bias prima della modifica:")
            print(self.bias)
        self.bias = bias
        if verbose:
            print("Bias dopo la modifica:")
            print(self.bias)

    def modificaRateoAddestramento(self, learningRate, verbose=False):
        if verbose:
            print("Rateo di Addestramento prima della modifica:")
            print(self.learningRate)
        self.learningRate = learningRate
        if verbose:
            print("Rateo di Addestramento dopo la modifica:")
            print(self.learningRate)

    def modificaAttivazione(self, activationFunction, verbose=False):
        if verbose:
            print("Funzione di Attivazione prima della modifica:")
            print(self.activationFunction)
        self.activationFunction = activationFunction
        if verbose:
            print("Funzione di Attivazione dopo la modifica:")
            print(self.activationFunction)

    def modificaErrore(self, errorFunction, verbose=False):
        if verbose:
            print("Funzione di Errore prima della modifica:")
            print(self.errorFunction)
        self.errorFunction = errorFunction
        if verbose:
            print("Funzione di Errore dopo la modifica:")
            print(self.errorFunction)

    def predizione(self, features, verbose=False):
        if verbose:
            print("----------------------------------------")
            print("PROCESSO DI PREDIZIONE DEL NEURONE:")
            print("Step 0: Dati in input")
            print(features)
        products = []
        for f, w in zip(features, self.weights):
            products.append(f * w)
        if verbose:
            print("Step 1: Moltiplicare ciascuna feature per il suo peso")
            print(products)
        sum = 0
        for p in products:
            sum += p
        sum += self.bias
        if verbose:
            print("Step 2: Sommare i prodotti assieme ed aggiungere il bias")
            print(sum)
        res = self.activationFunction(sum)
        if verbose:
            print("Step 3: Applicare la Funzione di Attivazione per ottenere la previsione del Label")
            print(res)
            print("Step 4: Restituire il risultato")
            print("----------------------------------------")
        return res

    def addestramento(self, features, label, verbose=False):
        if verbose:
            print("----------------------------------------")
            print("PROCESSO DI ADDESTRAMENTO DEL NEURONE:")
            print("Step 0: Dati di Addestramento in Input")
            print(features)
            print(label)
        prediction = self.predizione(features)
        if verbose:
            print("Step 1: Predizione del Label")
            print(prediction)
        error = self.errorFunction(label, prediction)
        if verbose:
            print("Step 2: Calcolo Errore usando la predizione ed il label fornito coi dati")
            print(error)
        corrections = []
        new_weights = []
        for w, f in zip(self.weights, features):
            corrections.append(self.learningRate * error * f)
            new_weights.append(w + self.learningRate * error * f)
        correction_bias = self.learningRate * error
        new_bias = self.bias + correction_bias
        if verbose:
            print("Step 3: Aggiornamento Pesi e Bias")
            print("Pesi e Bias prima della modifica:")
            print(self.weights)
            print(self.bias)
            print("Valori degli aggiornamenti di Pesi e Bias")
            print(corrections)
            print(correction_bias)
            print("Pesi e Bias dopo la modifica:")
            print(new_weights)
            print(new_bias)
            print("----------------------------------------")
        self.weights = new_weights
        self.bias = new_bias




