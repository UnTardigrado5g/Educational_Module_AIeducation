import neuroneUtils as utils
import math
import random

# Error Testing

def errorTesting(toTest, tester, numeroTest=1000, tolerance=1e-9):
    count = 0
    fails = []
    for i in range(numeroTest/2):
        x = [random.uniform(-1, 1),random.uniform(-1, 1)]
        if not (math.isclose(toTest(x),tester(x),rel_tol=tolerance, abs_tol=tolerance)):
            count += 1
            fails.append(x)
    for i in range(numeroTest/2):
        x = [random.uniform(-(numeroTest*100), numeroTest*100),random.uniform(-(numeroTest*100), numeroTest*100)]
        if not (math.isclose(toTest(x),tester(x),rel_tol=tolerance, abs_tol=tolerance)):
            count += 1
            fails.append(x)
    return count, fails


def testErroreSemplice(errore, numeroTest=1000, tolerance=1e-9):

    count, fails = errorTesting(errore, utils.erroreSemplice, numeroTest=numeroTest, tolerance=tolerance)

    print("TESTING : Errore Semplice")
    print("utilizzando "+str(numeroTest)+" valori casuali")
    print("tolleranza per gli errori uguale a : "+str(tolerance))
    print("Risultato del TEST:")
    if count == 0 : print("Le due funzioni restituiscono gli stessi valori")
    else:
        print("Trovati un totale di "+ str(count) +" valori sbagliati")
        print("Lista Valori Inesatti:")
        for x in fails:
            print("Per l'input:"+str(x)+" , la funzione testata restituisce "+str(errore(x))+ " al posto di"+str(
                utils.erroreSemplice(x)))

def testErroreQuadratico(errore, numeroTest=1000, tolerance=1e-9):

    count, fails = errorTesting(errore, utils.erroreQuadratico, numeroTest=numeroTest, tolerance=tolerance)

    print("TESTING : Errore Quadratico")
    print("utilizzando "+str(numeroTest)+" valori casuali")
    print("tolleranza per gli errori uguale a : "+str(tolerance))
    print("Risultato del TEST:")
    if count == 0 : print("Le due funzioni restituiscono gli stessi valori")
    else:
        print("Trovati un totale di "+ str(count) +" valori sbagliati")
        print("Lista Valori Inesatti:")
        for x in fails:
            print("Per l'input:"+str(x)+" , la funzione testata restituisce "+str(errore(x))+ " al posto di"+str(
                utils.erroreSemplice(x)))

def activationTesting(toTest, tester, numeroTest=1000, tolerance=1e-9):
    count = 0
    fails = []
    for i in range(3):
        x = i -1
        if not (math.isclose(float(toTest(x)), float(tester(x)), rel_tol=tolerance, abs_tol=tolerance)):
            count += 1
            fails.append(x)
    for i in range(numeroTest / 2 -1):
        x = random.uniform(-(numeroTest * 0.1), numeroTest * 0.1)
        if not (math.isclose(float(toTest(x)), float(tester(x)), rel_tol=tolerance, abs_tol=tolerance)):
            count += 1
            fails.append(x)
    for i in range(numeroTest / 2 -2):
        x = random.uniform(-(numeroTest * 10), numeroTest * 10)
        if not (math.isclose(float(toTest(x)), float(tester(x)), rel_tol=tolerance, abs_tol=tolerance)):
            count += 1
            fails.append(x)
    return count, fails

def testAttivazioneStep(attivazione, numeroTest=1000, tolerance=1e-9):

    count, fails = activationTesting(attivazione, utils.attivazioneStep, numeroTest=numeroTest, tolerance=tolerance)

    print("TESTING : Attivazione Step")
    print("utilizzando "+str(numeroTest)+" valori casuali")
    print("tolleranza per gli errori uguale a : "+str(tolerance))
    print("Risultato del TEST:")
    if count == 0 : print("Le due funzioni restituiscono gli stessi valori")
    else:
        print("Trovati un totale di "+ str(count) +" valori sbagliati")
        print("Lista Valori Inesatti (convertiti in numeri reali):")
        for x in fails:
            print("Per l'input:"+str(x)+" , la funzione testata restituisce "+str(float(attivazione(x)))+ " al posto di"+str(
               float(utils.attivazioneStep(x))))

def testAttivazioneLineare(attivazione, numeroTest=1000, tolerance=1e-9):

    count, fails = activationTesting(attivazione, utils.attivazioneLineare, numeroTest=numeroTest, tolerance=tolerance)

    print("TESTING : Attivazione Lineare")
    print("utilizzando "+str(numeroTest)+" valori casuali")
    print("tolleranza per gli errori uguale a : "+str(tolerance))
    print("Risultato del TEST:")
    if count == 0 : print("Le due funzioni restituiscono gli stessi valori")
    else:
        print("Trovati un totale di "+ str(count) +" valori sbagliati")
        print("Lista Valori Inesatti:")
        for x in fails:
            print("Per l'input:"+str(x)+" , la funzione testata restituisce "+str(attivazione(x))+ " al posto di"+str(
               utils.attivazioneLineare(x)))

def testAttivazioneSigmoide(attivazione, numeroTest=1000, tolerance=1e-9):

    count, fails = activationTesting(attivazione, utils.attivazioneSigmoide, numeroTest=numeroTest, tolerance=tolerance)

    print("TESTING : Attivazione Sigmoide")
    print("utilizzando "+str(numeroTest)+" valori casuali")
    print("tolleranza per gli errori uguale a : "+str(tolerance))
    print("Risultato del TEST:")
    if count == 0 : print("Le due funzioni restituiscono gli stessi valori")
    else:
        print("Trovati un totale di "+ str(count) +" valori sbagliati")
        print("Lista Valori Inesatti:")
        for x in fails:
            print("Per l'input:"+str(x)+" , la funzione testata restituisce "+str(attivazione(x))+ " al posto di"+str(
               utils.attivazioneSigmoide(x)))

def testAttivazioneTangenteIperbolica(attivazione, numeroTest=1000, tolerance=1e-9):

    count, fails = activationTesting(attivazione, utils.attivazioneTangenteIperbolica, numeroTest=numeroTest, tolerance=tolerance)

    print("TESTING : Attivazione Tangente Iperbolica")
    print("utilizzando "+str(numeroTest)+" valori casuali")
    print("tolleranza per gli errori uguale a : "+str(tolerance))
    print("Risultato del TEST:")
    if count == 0 : print("Le due funzioni restituiscono gli stessi valori")
    else:
        print("Trovati un totale di "+ str(count) +" valori sbagliati")
        print("Lista Valori Inesatti:")
        for x in fails:
            print("Per l'input:"+str(x)+" , la funzione testata restituisce "+str(attivazione(x))+ " al posto di"+str(
               utils.attivazioneTangenteIperbolica(x)))

def testAttivazioneReLU(attivazione, numeroTest=1000, tolerance=1e-9):

    count, fails = activationTesting(attivazione, utils.attivazioneReLU, numeroTest=numeroTest, tolerance=tolerance)

    print("TESTING : Attivazione ReLU")
    print("utilizzando "+str(numeroTest)+" valori casuali")
    print("tolleranza per gli errori uguale a : "+str(tolerance))
    print("Risultato del TEST:")
    if count == 0 : print("Le due funzioni restituiscono gli stessi valori")
    else:
        print("Trovati un totale di "+ str(count) +" valori sbagliati")
        print("Lista Valori Inesatti:")
        for x in fails:
            print("Per l'input:"+str(x)+" , la funzione testata restituisce "+str(attivazione(x))+ " al posto di"+str(
               utils.attivazioneReLU(x)))

