import random
import math

def sigmoide(x):
    return 1/( 1 + math.exp(-x))

def genUmidita (fixedValue = -1.0):
    if 0 <= fixedValue <= 1:
        umidita = fixedValue
    else :
        umidita = random.uniform(0,0.98)
    return umidita

def genCopertura (fixedValue = -1):
    if 0 <= fixedValue <= 8:
        copertura= fixedValue
    else:
        copertura = random.randint(0, 8)
    return copertura

def genDatiGiornata (a=2.0, b=1.0, c=-0.432):
    entry = [genUmidita(), genCopertura()]
    entry.append(sigmoide(a*entry[0] + b*entry[1] + c))
    return entry

def genMultipleGiornate (number = 30, a=2.0, b=1.0, c=-0.432):
    dati = []
    for i in range(number):
        dati.append(genDatiGiornata(a,b,c))
    return dati