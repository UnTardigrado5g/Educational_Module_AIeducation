import math as m

## Funzioni di Attivazione

def attivazioneSigmoide(x):
    return 1/(1+m.exp(-x))

def attivazioneStep(x):
    return x>=0

def attivazioneLineare(x):
    return x

def attivazioneTangenteIperbolica(x):
    return (m.exp(2*x)-1)/(m.exp(2*x)+1)

def attivazioneReLU(x):
    return max(0, x)

# Funzioni di Errore

def erroreSemplice(label, prediction):
    return float(label) - float(prediction)

def erroreQuadratico(label, prediction):
    return (float(label) - float(prediction))**2
