import numpy as np
import reteUtils as utils
import time

## ACTIVATIONS DICTIONARY FOR BACKPROPAGATION (DERIVATIVE) FUNCTIONS

ACTIVATIONS = {
    "sigmoide": (
        utils.attivazioneSigmoide,
        utils.derivataSigmoide
    ),
    "relu": (
        utils.attivazioneReLU,
        utils.derivataReLU
    ),
    "tanh": (
        utils.attivazioneTangenteIperbolica,
        utils.derivataTangenteIperbolica
    ),
    "lineare": (
        utils.attivazioneLineare,
        utils.derivataLineare
    )
}

ERROR_FUNCTIONS = {
    "quadratico": (
        utils.erroreQuadratico,
        utils.derivataErroreQuadratico
    ),
    "assoluto": (
        utils.erroreAssoluto,
        utils.derivataErroreAssoluto
    )
}

## LAYER DEFINITION
class Layer:

    def __init__(self, numeroInput, numeroNeuroni, attivazione, derivata, inizializzazione="xavier"):
        self.input_size = numeroInput
        self.neuron_count = numeroNeuroni

        self.activation_function = attivazione
        self.activation_derivative = derivata

        if inizializzazione == "he":
            scale = np.sqrt(2 / numeroInput)
        elif inizializzazione == "xavier":
            scale = np.sqrt(2 / (numeroInput + numeroNeuroni))
        else:
            raise ValueError("Metodo di Inizializzazione Sconosciuto")

        self.weights = np.random.randn(
            numeroInput, numeroNeuroni
        ) * scale

        # Initialize biases
        self.biases = np.zeros((1, numeroNeuroni))

        # Variables used during forward/backward propagation
        self.input = None
        self.z = None
        self.output = None

        # Gradients
        self.grad_weights = None
        self.grad_biases = None

    def forward(self, inputs):
        self.input = inputs

        # Weighted sum + bias
        self.z = np.dot(inputs, self.weights) + self.biases

        # Apply activation function
        self.output = self.activation_function(self.z)

        return self.output

    def backward(self, output_gradient):

        # Gradient with respect to the weighted sum
        z_gradient = (
                output_gradient *
                self.activation_derivative(self.z)
        )

        # Calculate gradients for weights and biases
        batch_size = self.input.shape[0]

        self.grad_weights = np.dot(
            self.input.T, z_gradient
        ) / batch_size

        self.grad_biases = np.sum(
            z_gradient, axis=0, keepdims=True
        ) / batch_size

        # Gradient to pass to the previous layer
        input_gradient = np.dot(
            z_gradient, self.weights.T
        )

        return input_gradient

    def update_parameters(self, learning_rate):

        self.weights -= learning_rate * self.grad_weights
        self.biases -= learning_rate * self.grad_biases

## NEURAL NETWORK DEFINITION

class ReteNeurale:

    def __init__(self, numeroInput, configurazioneLayer, configurazioneAttivazioni, funzione_errore="quadratico",
        rateoAddestramento=0.01):

        if len(configurazioneAttivazioni) != len(configurazioneLayer):
            raise ValueError("Il numero di Layer ed il numero di Funzioni di Attivazione devono essere uguali")

        for act in configurazioneAttivazioni:
            if act not in ACTIVATIONS:
                if act == "step": raise ValueError("La attivazione Step non è utilizzabile con la Rete Neurale")
                else : raise ValueError("attivazione non riconosciuta: "+act)

        if funzione_errore not in ERROR_FUNCTIONS:
            if funzione_errore == "semplice": raise ValueError("Errore Semplice non è utilizzabile con la Rete Neurale")
            else : raise ValueError("errore non riconosciuto: "+funzione_errore)
                

        self.layers = []
        previous_quantity_neurons = numeroInput
        for n, a in zip(configurazioneLayer, configurazioneAttivazioni):
            activation, derivative = ACTIVATIONS[a]

            layer = Layer(
                numeroInput=previous_quantity_neurons,
                numeroNeuroni=n,
                attivazione=activation,
                derivata=derivative
            )

            self.layers.append(layer)
            previous_quantity_neurons = n

        self.error_function, self.error_derivative = ERROR_FUNCTIONS[funzione_errore]

        self.rateoAddestramento = rateoAddestramento

        self.outputSize = configurazioneLayer[-1]

        self.history = []

    def forward(self, inputs):
        output = inputs

        for layer in self.layers:
            output = layer.forward(output)

        return output

    def calculate_loss(self, predictions, targets):
        return self.error_function(predictions, targets)

    def backward(self, predictions, targets):

        # Gradient of the loss with respect to the predictions
        gradient = self.error_derivative(predictions, targets)

        # Start from the output layer and move backwards
        for layer in reversed(self.layers):
            gradient = layer.backward(gradient)


    def update_parameters(self):

        for layer in self.layers:
            layer.update_parameters(self.rateoAddestramento)

    def train_on_batch(self, inputs, targets):

        # Forward propagation
        predictions = self.forward(inputs)

        # Calculate loss
        loss = self.calculate_loss(predictions, targets)

        # Backpropagation
        self.backward(predictions, targets)

        # Update weights and biases
        self.update_parameters()

        return loss

    def predizione(self, inputs):

        return self.forward(inputs)

    def addestramento(self, inputs, targets, epoche=1, dimensione_batch=1, verboso=False):

        inputs = np.array(inputs)
        targets = np.array(targets)

        if targets.ndim == 1:
            targets = np.eye(self.outputSize)[targets.astype(int)]

        start = time.perf_counter()

        dataset_size = inputs.shape[0]

        self.history = []

        for epoch in range(epoche):

            # Shuffle training examples
            indices = np.random.permutation(dataset_size)

            inputs = inputs[indices]
            targets = targets[indices]

            epoch_loss = 0

            # Divide dataset into batches
            for start in range(0, dataset_size, dimensione_batch):
                end = start + dimensione_batch

                batch_inputs = inputs[start:end]
                batch_targets = targets[start:end]

                loss = self.train_on_batch(
                    batch_inputs,
                    batch_targets
                )

                epoch_loss += loss * len(batch_inputs)

            # Average loss across the epoch
            epoch_loss /= dataset_size

            self.history.append(epoch_loss)

            if verboso:
                print(
                    f"Epoca {epoch + 1}/{epoche} - Errore: {epoch_loss:.6f}"
                )

        end = time.perf_counter() - start

        return end, self.history