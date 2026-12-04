import numpy as np
import random
import matplotlib.pyplot as plt

class MNIST_Dati:

    def __init__(self, selezione=-1):

        min_selection = 0
        max_selection = 4

        if not (min_selection <= selezione <= max_selection):
            selezione = random.randint(min_selection,max_selection)

        path = "data/mnist_subset_" + str(selezione) + ".npz"

        data = np.load(path)

        self.x_train = data["x_train"]
        self.y_train = data["y_train"]

        self.x_valid = data["x_valid"]
        self.y_valid = data["y_valid"]

        self.x_test = data["x_test"]
        self.y_test = data["y_test"]


    def quantitaDati(self, selezione="addestramento"):
        if selezione == "addestramento":
            return len(self.x_train)
        elif selezione == "test":
            return len(self.x_test)
        elif selezione == "validazione":
            return len(self.x_valid)
        raise ValueError("La selezione deve essere 'addestramento', 'validazione' o 'test' oppure deve essere lasciata vuota")


    def singolaImmagine(self, indice=0, selezione="addestramento", appiattisci=False):
        if selezione == "addestramento":
            if appiattisci : return self.x_train[indice].copy().flatten()
            else : return self.x_train[indice].copy()
        elif selezione == "validazione":
            if appiattisci : return self.x_valid[indice].copy().flatten()
            else : return self.x_valid[indice].copy()
        elif selezione == "test":
            if appiattisci: return self.x_test[indice].copy().flatten()
            else: return self.x_test[indice].copy()
        raise ValueError("La selezione deve essere 'addestramento', 'validazione' o 'test' oppure deve essere lasciata "
                         "vuota")

    def singoloLabel(self, indice=0, selezione="addestramento"):
        if selezione == "addestramento":
            return self.y_train[indice].copy()
        elif selezione == "test":
            return self.y_test[indice].copy()
        elif selezione == "validazione":
            return self.y_valid[indice].copy()

    def singoloDato(self, indice=0, selezione="addestramento"):

        feature = self.singolaImmagine(indice=indice, selezione=selezione, appiattisci=True)
        feature = feature.astype(np.float32) / 255.0

        return (
            feature,
            self.singoloLabel(indice, selezione)
        )

    def mostraSingolo(self, indice=0, selezione="addestramento"):

        dato = self.singoloDato(indice=indice, selezione=selezione)
        image = dato[0].reshape(28,28)

        plt.imshow(image, cmap="gray")
        plt.title(f"Etichetta: {dato[1]}")
        plt.axis("off")
        plt.show()

    def multipliDati(self, quantita=-1, selezione="addestramento", seed=None):

        if selezione == "addestramento":
            x = self.x_train.copy()
            y = self.y_train.copy()
        elif selezione == "test":
            x = self.x_test.copy()
            y = self.y_test.copy()
        elif selezione == "validazione":
            x = self.x_valid.copy()
            y = self.y_valid.copy()
        else :
            raise ValueError("La selezione deve essere 'addestramento', 'validazione' o 'test' oppure deve essere "
                             "lasciata vuota")

        data_amount = self.quantitaDati(selezione=selezione)
        if 0 <= quantita <= data_amount :
            rng = np.random.default_rng(seed)
            indices = rng.choice(
                data_amount,
                size=quantita,
                replace=False
            )
            x = x[indices]
            y = y[indices]
            data_amount = quantita

        x = x.reshape(data_amount, 784).astype(np.float32) / 255.0

        return x, y

    def mostraMultipli(self, quantita=-1, selezione="addestramento", seed=None, immaginiPerRiga=4):

        data_amount = self.quantitaDati(selezione=selezione)
        if 0 <= quantita <= data_amount: data_amount = quantita

        rows = int(data_amount / immaginiPerRiga)
        if data_amount % immaginiPerRiga != 0 : rows += 1

        fig, axes = plt.subplots(rows,immaginiPerRiga,figsize=(2 * immaginiPerRiga, 2 * rows))

        axes = np.array(axes).flatten()

        data = self.multipliDati(quantita=data_amount, selezione=selezione, seed=seed)

        for i in range(data_amount):
            immagine = data[i][0].reshape(28, 28)

            axes[i].imshow(immagine, cmap="gray")
            axes[i].set_title(f"Etichetta: {self.data[i][1]}")
            axes[i].axis("off")

        # Hide unused plots
        for i in range(data_amount, len(axes)):
            axes[i].axis("off")

        plt.tight_layout()
        plt.show()

