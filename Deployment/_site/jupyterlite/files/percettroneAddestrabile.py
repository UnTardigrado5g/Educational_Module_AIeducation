
class PercettroneAddestrabile :

    def __init__(self, a=1, b=1, c=1, rate=0.05):
        self.a = a
        self.b = b
        self.c = c
        self.rate = rate

    def modificaParametri(self, a, b, c):
        self.a = a
        self.b = b
        self.c = c

    def valutaPunto(self, xp, yp):

        sum = xp*self.a + yp*self.b + self.c
        return sum >= 0

    def addestraPunto(self, xp, yp, label, verbose=False):

        if verbose :
            print("Addestrando sul punto:("+str(xp)+","+str(yp)+")")
        result = self.valutaPunto(xp, yp)
        error = int(label) - int(result)
        if verbose :
            print("Risultato dello Storico:"+str(label))
            print("Risultato del Percettrone: "+str(result))
            print("Errore del Percettrone:"+str(error))
        if error != 0:
            if verbose :
                print("Aggiornamento Necessario")
                print("Parametri pre-aggiornamento: a="+str(self.a)+", b="+str(self.b)+", c="+str(self.c))
            self.a = self.a + self.rate * error * xp
            self.b = self.b + self.rate * error * yp
            self.c = self.c + self.rate * error
            if verbose :
                print("Parametri post-aggiornamento: a="+str(self.a)+", b="+str(self.b)+", c="+str(self.c))
        elif verbose :
            print("Aggiornamento NON necessario")
            print("Parametri rimangono: a=" + str(self.a) + ", b=" + str(self.b) + ", c=" + str(self.c))

    def stampaEquazione(self):
        if self.a == 0 and self.b == 0:
            print("I valori di a e b sono entrambi 0. Ciò significa che il Percettrone non rappresenta una retta.")
            return

        parti = []

        # 1. Termine in x
        if self.a != 0:
            a_f = int(self.a) if self.a % 1 == 0 else self.a
            if a_f == 1:
                parti.append("x")
            elif a_f == -1:
                parti.append("-x")
            else:
                parti.append(f"{a_f}x")

        # 2. Termine in y
        if self.b != 0:
            b_f = int(self.b) if self.b % 1 == 0 else b
            if b_f == 1:
                parti.append("+ y" if parti else "y")
            elif b_f == -1:
                parti.append("- y" if parti else "-y")
            elif b_f > 0:
                parti.append(f"+ {b_f}y" if parti else f"{b_f}y")
            else:
                parti.append(f"- {abs(b_f)}y" if parti else f"{b_f}y")

        # 3. Termine noto c
        if self.c != 0:
            c_f = int(self.c) if self.c % 1 == 0 else self.c
            if c_f > 0:
                parti.append(f"+ {c_f}" if parti else f"{c_f}")
            else:
                parti.append(f"- {abs(c_f)}" if parti else f"{c_f}")

        equazione = " ".join(parti) + " = 0"
        print(equazione)