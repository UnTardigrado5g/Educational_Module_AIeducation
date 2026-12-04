from manim import *

class Xor_3Neurons(Scene):
    def construct(self) :
        input_x = -5.7
        neuron12_x = -1.5
        neuron3_x = 2.5
        result_x = 5.6

        neuron_radius = 0.38
        neuron_width = 2.15
        neuron_height = 1.35

        neuron_color = BLUE
        input_color = GREEN
        arrow_color = WHITE

        def create_neuron(name, center, label_color=WHITE):
            # Main rectangle
            container = Rectangle(
                width=neuron_width,
                height=neuron_height,
                color=neuron_color,
                stroke_width=2
            ).move_to(center)

            # Summation circle
            sum_circle = Circle(
                radius=neuron_radius,
                color=neuron_color,
                stroke_width=2
            )

            sum_circle.move_to(
                center + LEFT * 0.48
            )

            sum_label = MathTex(r"\sum").scale(0.7)
            sum_label.move_to(sum_circle)

            # Activation function circle
            activation_circle = Circle(
                radius=neuron_radius,
                color=neuron_color,
                stroke_width=2
            )

            activation_circle.move_to(
                center + RIGHT * 0.48
            )

            activation_label = MathTex(r"f()").scale(0.65)
            activation_label.move_to(activation_circle)

            # Arrow between the two circles
            connection = Arrow(
                sum_circle.get_right(),
                activation_circle.get_left(),
                buff=0.08,
                color=arrow_color,
                stroke_width=2,
                max_tip_length_to_length_ratio=0.2
            )

            # Neuron name
            name_label = Text(
                name,
                font_size=26,
                color=label_color
            )

            name_label.next_to(container, UP, buff=0.12)

            return VGroup(
                container,
                sum_circle,
                sum_label,
                connection,
                activation_circle,
                activation_label,
                name_label
            )

        input1 = Square(
            side_length=0.8,
            color=input_color,
            stroke_width=2
        ).move_to([input_x, 1.2, 0])

        input2 = Square(
            side_length=0.8,
            color=input_color,
            stroke_width=2
        ).move_to([input_x, -1.2, 0])

        label1 = MathTex(r"x_1").scale(0.9)
        label1.move_to(input1)

        label2 = MathTex(r"x_2").scale(0.9)
        label2.move_to(input2)

        neuron1 = create_neuron(
            "Neurone #1",
            [neuron12_x, 1.65, 0]
        )

        neuron2 = create_neuron(
            "Neurone #2",
            [neuron12_x, -1.65, 0]
        )

        neuron3 = create_neuron(
            "Neurone #3",
            [neuron3_x, 0, 0]
        )

        connections = VGroup()

        for input_square in [input1, input2]:
            for neuron in [neuron1, neuron2]:
                arrow = Arrow(
                    input_square.get_right(),
                    neuron[0].get_left(),
                    buff=0.1,
                    color=arrow_color,
                    stroke_width=4,
                    max_tip_length_to_length_ratio=0.2
                )

                connections.add(arrow)

        connection1 = Arrow(
            neuron1[0].get_right(),
            neuron3[0].get_left() + UP * 0.25,
            buff=0.1,
            color=arrow_color,
            stroke_width=4
        )

        connection2 = Arrow(
            neuron2[0].get_right(),
            neuron3[0].get_left() + DOWN * 0.25,
            buff=0.1,
            color=arrow_color,
            stroke_width=4
        )

        result = Text(
            "Risultato",
            font_size=28
        ).move_to([result_x, 0, 0])

        connection_result = Arrow(
            neuron3[0].get_right(),
            result.get_left(),
            buff=0.15,
            color=arrow_color,
            stroke_width=4
        )

        self.add(
            connections,
            connection1,
            connection2,
            connection_result,

            input1,
            input2,
            label1,
            label2,

            neuron1,
            neuron2,
            neuron3,

            result
        )

