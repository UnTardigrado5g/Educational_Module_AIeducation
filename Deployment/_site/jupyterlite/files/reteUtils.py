import math as m
import numpy as np

## Funzioni di Attivazione e Derivate

## SIGMOIDE:

def attivazioneSigmoide(x):
    x = np.clip(x, -500, 500)
    return 1 / (1 + np.exp(-x))

def derivataSigmoide(x):
    s = attivazioneSigmoide(x)
    return s * (1 - s)

## STEP

def attivazioneStep(x):
    return (np.asarray(x) >= 0).astype(float)

def derivataStep(x):
    return np.zeros_like(x, dtype=float)

## LINEARE

def attivazioneLineare(x):
    return x

def derivataLineare(x):
    return np.ones_like(x, dtype=float)

## TANGENTE IPERBOLICA

def attivazioneTangenteIperbolica(x):
    return np.tanh(x)

def derivataTangenteIperbolica(x):
    t = np.tanh(x)
    return 1 - t**2

## ReLU

def attivazioneReLU(x):
    return np.maximum(0, x)

def derivataReLU(x):
    return (np.asarray(x) > 0).astype(float)

# Funzioni di Errore

def erroreSemplice(label, prediction):
    return np.asarray(label) - np.asarray(prediction)

def derivataErroreSemplice(label, prediction):
    return -np.ones_like(np.asarray(prediction))


def erroreAssoluto(predictions, targets):
    return np.mean(
        np.sum(np.abs(predictions - targets), axis=1)
    )

def derivataErroreAssoluto(predictions, targets):
    return np.sign(predictions - targets)


def erroreQuadratico(predictions, targets):
    return np.mean(
        np.sum(0.5 * (predictions - targets) ** 2, axis=1)
    )

def derivataErroreQuadratico(predictions, targets):
    return predictions - targets

