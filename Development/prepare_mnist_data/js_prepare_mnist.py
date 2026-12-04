
import numpy as np
import os

# Save configuration
output_path = "data"
finalName = "js_mnist_digit"
samples_per_digit = 10

# Load original dataset
data = np.load("mnist.npz")

x_train = data["x_train"]
y_train = data["y_train"]

# Create output directory if necessary
os.makedirs(output_path, exist_ok=True)

# Reproducible random selection
rng = np.random.default_rng(42)


def select_digit_subset(images, labels, digit, samples):
    digit_indices = np.where(labels == digit)[0]

    selected_indices = rng.choice(
        digit_indices,
        size=samples,
        replace=False
    )

    return images[selected_indices], labels[selected_indices]


# Generate one file for each digit
for digit in range(10):

    # Select training entries
    x_train_small, y_train_small = select_digit_subset(
        x_train, y_train, digit, samples_per_digit
    )

    # Generate output filename
    filename = os.path.join(
        output_path,
        f"{finalName}_digit_{digit}.npz"
    )

    # Save dataset
    np.savez_compressed(
        filename,
        x_train=x_train_small,
        y_train=y_train_small
    )

    print(f"Digit {digit} dataset created!")
    print("Training:", x_train_small.shape)
    print("Saved as:", filename)
    print()
