import numpy as np

# Save config

finalName = "mnist_subset"
num_subsets = 5

train_samples_per_digit = 100
validation_samples_per_digit = 20
test_samples_per_digit = 20

# Load original dataset
data = np.load("mnist.npz")

x_train = data["x_train"]
y_train = data["y_train"]

x_test = data["x_test"]
y_test = data["y_test"]

# Select a reproducible subset
rng = np.random.default_rng(42)

def select_balanced_subset(images, labels, samples_per_digit):
    selected_indices = []

    for digit in range(10):
        digit_indices = np.where(labels == digit)[0]

        selected = rng.choice(
            digit_indices,
            size=samples_per_digit,
            replace=False
        )

        selected_indices.extend(selected)

    # Shuffle selected samples
    selected_indices = np.array(selected_indices)
    rng.shuffle(selected_indices)

    return images[selected_indices], labels[selected_indices]

def select_train_validation(images, labels, train_per_digit, val_per_digit):
    train_indices = []
    val_indices = []

    for digit in range(10):
        digit_indices = np.where(labels == digit)[0]

        # Shuffle indices for this digit
        rng.shuffle(digit_indices)

        # Select disjoint training and validation samples
        train_indices.extend(digit_indices[:train_per_digit])
        val_indices.extend(
            digit_indices[train_per_digit:train_per_digit + val_per_digit]
        )

    train_indices = np.array(train_indices)
    val_indices = np.array(val_indices)

    rng.shuffle(train_indices)
    rng.shuffle(val_indices)

    return (
        images[train_indices], labels[train_indices],
        images[val_indices], labels[val_indices]
    )

for i in range(num_subsets):

    # Select training samples
    x_train_small, y_train_small, x_val_small, y_val_small = (
        select_train_validation(
            x_train,
            y_train,
            train_samples_per_digit,
            validation_samples_per_digit
        )
    )

    # Select testing samples
    x_test_small, y_test_small = select_balanced_subset(
        x_test, y_test, test_samples_per_digit
    )

    # Save dataset
    filename = f"{finalName}_{i}.npz"

    np.savez_compressed(
        filename,
        x_train=x_train_small,
        y_train=y_train_small,
        x_valid=x_val_small,
        y_valid=y_val_small,
        x_test=x_test_small,
        y_test=y_test_small
    )

    print(f"Dataset {i} created!")
    print("Training:", x_train_small.shape)
    print("Validation:", x_val_small.shape)
    print("Testing:", x_test_small.shape)
    print("Saved as:", filename)
    print()

    train_samples_per_digit += 100
    validation_samples_per_digit += 20
    test_samples_per_digit += 20
