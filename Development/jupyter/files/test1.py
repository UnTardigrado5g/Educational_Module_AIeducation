import time

import retiNeurali as neunet
import neuroneModulare as neuron
import reteUtils as utils
import numpy as np
from mnist_input import MNIST_Dati as mnist
import testing as test

## Test Testing

data = mnist(selezione=0)
X, Y = data.multipliDati()
Y = np.eye(10)[Y.astype(int)]

network_1 = neunet.ReteNeurale(
        numeroInput=784,
        configurazioneLayer=[16, 16, 10],
        configurazioneAttivazioni=["relu", "relu", "sigmoide"],
        rateoAddestramento=0.01
    )

network_2 = neunet.ReteNeurale(
        numeroInput=784,
        configurazioneLayer=[32, 32, 10],
        configurazioneAttivazioni=["relu", "relu", "sigmoide"],
        rateoAddestramento=0.01
    )

X, Y = data.multipliDati(selezione="test")
Y = np.eye(10)[Y.astype(int)]

time, history = network_1.addestramento(X, Y, 1, 1, False)
print(f"Elapsed time for network 1: {time:.2f}")
results = test.valuta_rete_neurale(network_1, X, Y)
for item in results: print(str(item)+ ": " + str(results[item]))

print("")

time, history = network_2.addestramento(X, Y, 1, 1, False)
print(f"Elapsed time for network 2: {time:.2f}")
results = test.valuta_rete_neurale(network_2, X, Y)
for item in results: print(str(item)+ ": " + str(results[item]))










## TESTING FUNCTIONS

def testLayer():
    layer = neunet.Layer(
        numeroInput=3,
        numeroNeuroni=4,
        attivazione=utils.attivazioneReLU,
        derivata=utils.derivataReLU,
        inizializzazione="he"
    )

    # Generate 5 random input samples
    X = np.random.randn(5, 3)

    # Forward propagation
    output = layer.forward(X)

    print("Input shape:", X.shape)
    print("Output shape:", output.shape)
    print("Output:")
    print(output)

    output_gradient = np.ones_like(output)

    # Backpropagation
    input_gradient = layer.backward(output_gradient)

    print("Input gradient shape:", input_gradient.shape)
    print("Weight gradient shape:", layer.grad_weights.shape)
    print("Bias gradient shape:", layer.grad_biases.shape)

    print("Parameters before update:")
    print(layer.weights)
    print(layer.biases)

    layer.update_parameters(0.01)

    print("Parameters after update:")
    print(layer.weights)
    print(layer.biases)

def testReteNeurale():
    print("=== NEURAL NETWORK TEST ===")

    # 1. Create the network
    network = neunet.ReteNeurale(
        numeroInput = 2,
        configurazioneLayer=[4, 1],
        configurazioneAttivazioni=[ "relu", "sigmoide"],
        rateoAddestramento=0.1
    )

    print("\nNetwork architecture:")
    for i, layer in enumerate(network.layers):
        print(f"Layer {i + 1}: {layer.input_size} -> {layer.neuron_count}")

    # 2. Prepare XOR dataset
    X = np.array([
        [0, 0],
        [0, 1],
        [1, 0],
        [1, 1]
    ])

    y = np.array([
        [0],
        [1],
        [1],
        [0]
    ])

    # 3. Train the network
    print("\nTraining...")
    network.addestramento(
        X,
        y,
        epochs=100,
        dimensione_batch=1,
        verboso=True
    )

    # 4. Evaluate predictions
    predictions = network.predizione(X)
    classifications = (predictions >= 0.5).astype(int)

    print("\nResults:")
    print("Input\tExpected\tPrediction\tClassification")

    for i in range(len(X)):
        print(
            f"{X[i]}\t{y[i][0]}\t\t"
            f"{predictions[i][0]:.4f}\t\t"
            f"{classifications[i][0]}"
        )

    # 5. Calculate accuracy
    accuracy = np.mean(classifications == y) * 100

    print(f"\nAccuracy: {accuracy:.2f}%")
    print(f"Final loss: {network.history[-1]:.6f}")

    if accuracy == 100:
        print("\nTest PASSED!")
    else:
        print("\nTest NOT PASSED. Try training for more epochs.")

def testComparazioneMNIST():

    print("TEST: NN vs Neuoron \n")

    # Dataset & Config
    dataset = mnist(selezione=0)
    Xs, Ys = dataset.multipliDati()

    tXs, tYs = dataset.multipliDati(selezione="test")

    learning_rate = 0.1
    digit = 3

    Ys_f = (Ys == digit).astype(float)
    tYs_f = (tYs == digit).astype(int)

    print(f"Target digit: {digit}")
    print(f"Training samples: {len(Xs)}")
    print(f"Test samples: {len(tXs)}")
    print(f"Input features: {Xs.shape[1]}")

    # Neurone

    print("\nSIMPLE NEURON TURN:\n")

    init_w = np.random.randn(Xs.shape[1]) * 0.01
    init_b = 1.0
    activation = utils.attivazioneSigmoide
    err = utils.erroreSemplice

    neu_single = neuron.neuroneModulare(init_w, init_b,learning_rate, activation, err)

    start = time.perf_counter()
    indices = np.random.permutation(len(Xs))

    for i in indices:
        neu_single.addestramento(Xs[i], float(Ys_f[i]))


    neuron_time = time.perf_counter() - start

    neuron_scores = np.array([
        neu_single.predizione(x) for x in tXs
    ]).reshape(-1)

    neuron_predictions = (neuron_scores >= 0.5).astype(int)

    print(f"Elapsed time in training: {neuron_time}")

    # Network

    print("\nNEURAL NETWORK TURN:\n")

    network = neunet.ReteNeurale(
        numeroInput= 784,
        configurazioneLayer=[64, 1],
        configurazioneAttivazioni=["relu", "sigmoide"],
        rateoAddestramento=0.01
    )

    start = time.perf_counter()

    network.addestramento(
        Xs.copy(),
        Ys_f.reshape(-1, 1),
        200,
        32,
        verboso=False
    )

    network_time = time.perf_counter() - start

    network_scores = network.forward(tXs).reshape(-1)
    network_predictions = (network_scores >= 0.5).astype(int)
    print(f"Elapsed time in training: {network_time}")

    def calculate_metrics(expected, predicted):
        tp = np.sum((expected == 1) & (predicted == 1))
        tn = np.sum((expected == 0) & (predicted == 0))
        fp = np.sum((expected == 0) & (predicted == 1))
        fn = np.sum((expected == 1) & (predicted == 0))

        accuracy = (tp + tn) / len(expected)
        precision = tp / (tp + fp) if tp + fp else 0
        recall = tp / (tp + fn) if tp + fn else 0

        f1 = (
            2 * precision * recall / (precision + recall)
            if precision + recall else 0
        )

        return accuracy, precision, recall, f1, tp, tn, fp, fn

    neuron_metrics = calculate_metrics(
        tYs_f, neuron_predictions
    )
    network_metrics = calculate_metrics(
        tYs_f, network_predictions
    )

    print("\n=== COMPARISON RESULTS ===")

    print(
        f"{'Metric':<15}"
        f"{'Single Neuron':<18}"
        f"{'Neural Network':<18}"
    )

    names = ["Accuracy", "Precision", "Recall", "F1-score"]

    for i, name in enumerate(names):
        print(
            f"{name:<15}"
            f"{neuron_metrics[i] * 100:<18.2f}"
            f"{network_metrics[i] * 100:<18.2f}"
        )

    print("\n=== TRAINING TIME ===")
    print(f"Single neuron:  {neuron_time:.2f} seconds")
    print(f"Neural network: {network_time:.2f} seconds")

    print("\n=== CONFUSION MATRIX ===")
    print("                 Single Neuron    Neural Network")
    print(
        f"True positives:  {neuron_metrics[4]:<17}"
        f"{network_metrics[4]}"
    )
    print(
        f"True negatives:  {neuron_metrics[5]:<17}"
        f"{network_metrics[5]}"
    )
    print(
        f"False positives: {neuron_metrics[6]:<17}"
        f"{network_metrics[6]}"
    )
    print(
        f"False negatives: {neuron_metrics[7]:<17}"
        f"{network_metrics[7]}"
    )

def testMNIST_Multiclass():

    print("TEST: Neural Network - MNIST Multiclass\n")

    # Dataset & Config
    dataset = mnist(selezione=0)
    Xs, Ys = dataset.multipliDati()

    tXs, tYs = dataset.multipliDati(selezione="test")

    num_classes = 10
    learning_rate = 0.01
    epochs = 200
    batch_size = 32

    # One-hot encoding
    Ys_encoded = np.eye(num_classes)[Ys.astype(int)]
    tYs_encoded = np.eye(num_classes)[tYs.astype(int)]

    print(f"Training samples: {len(Xs)}")
    print(f"Test samples: {len(tXs)}")
    print(f"Input features: {Xs.shape[1]}")
    print(f"Number of classes: {num_classes}")

    # Neural Network
    print("\nNEURAL NETWORK TRAINING:\n")

    network = neunet.ReteNeurale(
        numeroInput=784,
        configurazioneLayer=[16, 16, 10],
        configurazioneAttivazioni=["relu", "relu", "sigmoide"],
        rateoAddestramento=learning_rate
    )

    start = time.perf_counter()

    network.addestramento(
        Xs.copy(),
        Ys_encoded.copy(),
        epochs,
        batch_size,
        verboso=False
    )

    network_time = time.perf_counter() - start

    # Predictions
    scores = network.forward(tXs)

    # Select the output neuron with the highest activation
    predictions = np.argmax(scores, axis=1)

    print(f"Elapsed time in training: {network_time:.2f} seconds")

    # Metrics
    accuracy = np.mean(predictions == tYs) * 100

    # Confusion matrix
    confusion = np.zeros((num_classes, num_classes), dtype=int)

    for expected, predicted in zip(tYs, predictions):
        confusion[int(expected), int(predicted)] += 1

    # Per-class metrics
    precision = []
    recall = []
    f1 = []

    for digit in range(num_classes):

        tp = confusion[digit, digit]
        fp = np.sum(confusion[:, digit]) - tp
        fn = np.sum(confusion[digit, :]) - tp

        p = tp / (tp + fp) if tp + fp else 0
        r = tp / (tp + fn) if tp + fn else 0

        score = (
            2 * p * r / (p + r)
            if p + r else 0
        )

        precision.append(p)
        recall.append(r)
        f1.append(score)

    macro_precision = np.mean(precision) * 100
    macro_recall = np.mean(recall) * 100
    macro_f1 = np.mean(f1) * 100

    # Results
    print("\n=== CLASSIFICATION RESULTS ===")

    print(f"Accuracy:          {accuracy:.2f}%")
    print(f"Macro Precision:   {macro_precision:.2f}%")
    print(f"Macro Recall:      {macro_recall:.2f}%")
    print(f"Macro F1-score:    {macro_f1:.2f}%")

    print("\n=== PER-CLASS RESULTS ===")

    print(
        f"{'Digit':<10}"
        f"{'Precision':<15}"
        f"{'Recall':<15}"
        f"{'F1-score':<15}"
    )

    for digit in range(num_classes):
        print(
            f"{digit:<10}"
            f"{precision[digit] * 100:<15.2f}"
            f"{recall[digit] * 100:<15.2f}"
            f"{f1[digit] * 100:<15.2f}"
        )

    # Confusion matrix
    print("\n=== CONFUSION MATRIX ===")
    print("Rows = Expected digits | Columns = Predicted digits\n")

    print("       " + " ".join(f"{i:5}" for i in range(num_classes)))

    for digit in range(num_classes):
        print(
            f"{digit:5}  "
            + " ".join(f"{value:5}" for value in confusion[digit])
        )

    print("\n=== TRAINING TIME ===")
    print(f"Neural Network: {network_time:.2f} seconds")



