import random

def genMeteo (fixedValue = -1):
    if 0 <= fixedValue <= 5:
        meteo = fixedValue
    else :
        meteo = random.randint(0, 5)
    return meteo

def genAmici (fixedValue = -1):
    if fixedValue < 0:
        amici = random.randint(0,10)
    else :
        amici = fixedValue
    return amici

def genTransito (fixedValue = -1):
    if fixedValue < 0:
        transit = random.randint(5, 60)
    else :
        transit = fixedValue
    return transit

def genElemento(a=1, b=3, c=-8):
    entry = [genAmici(), genMeteo()]
    if a*entry[0] + b*entry[1] + c >= 0:
        entry.append(True)
    else :
        entry.append(False)
    return entry

def genStorico (number = 50, a=1, b=3, c=-8):
    storico = []
    for i in range(number):
        storico.append(genElemento(a,b,c))
    return storico
