
import numpy as np
import json
import os

# Configuration
input_path = "data"
output_path = "data_converted"
filename = "js_mnist_digit_digit"
outname = "js_mnist_digit"

os.makedirs(output_path, exist_ok=True)

for digit in range(10):

    input_file = os.path.join(
        input_path,
        f"{filename}_{digit}.npz"
    )

    data = np.load(input_file)

    # Load images and reshape them to 28x28
    x_train = data["x_train"].reshape(-1, 28, 28)

    # Create JSON structure
    output_data = {
        "digit": digit,
        "train_images": x_train.tolist()
    }

    output_file = os.path.join(
        output_path,
        f"{outname}_{digit}.json"
    )

    with open(output_file, "w") as f:
        json.dump(output_data, f)

    print(f"Created: {output_file}")
