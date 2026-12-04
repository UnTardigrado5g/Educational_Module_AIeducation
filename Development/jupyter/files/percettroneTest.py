import matplotlib.pyplot as plt
import numpy as np

class PercettroneTest :

    def __init__(self, a=1, b=1, c=1):
        self.a = a
        self.b = b
        self.c = c

    def modifica(self, a, b, c):
        self.a = a
        self.b = b
        self.c = c

    def valutaPunto(self, xp, yp):

        sum = xp*self.a + yp*self.b + self.c
        return sum >= 0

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
            b_f = int(self.b) if self.b % 1 == 0 else self.b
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

    def visualizza(self, x_min=-10, x_max=10, y_min=-10, y_max=10):
        if self.a == 0 and self.b == 0:
            print("Il percettrone non rappresenta una retta.")
            return

        plt.figure(figsize=(7, 7))

        if self.b != 0:
            # Non-vertical line: isolate y
            x = np.linspace(x_min, x_max, 200)
            y = -(self.a * x + self.c) / self.b

            plt.plot(x, y, label=f"{self.a}x + {self.b}y + {self.c} = 0")

        else:
            # Vertical line: isolate x
            x = -self.c / self.a
            plt.axvline(x=x, label=f"x = {x}")

        plt.xlim(x_min, x_max)
        plt.ylim(y_min, y_max)

        plt.axhline(0, color="black", linewidth=0.8)
        plt.axvline(0, color="black", linewidth=0.8)

        plt.xlabel("x")
        plt.ylabel("y")
        plt.title("Retta rappresentata dal percettrone")

        plt.grid(True)
        plt.legend()
        plt.show()


