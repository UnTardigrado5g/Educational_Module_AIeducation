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


def erroreQuadratico(label, prediction):
    return (np.asarray(label) - np.asarray(prediction))**2


def derivataErroreQuadratico(label, prediction):
    return 2 * (np.asarray(prediction) - np.asarray(label))

