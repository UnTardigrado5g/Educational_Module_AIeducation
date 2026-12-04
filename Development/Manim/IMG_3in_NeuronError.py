from manim import *

class NeuronError(Scene):
    def construct(self) :

        downshift = 1
        leftshift = 5.5
        minorshift = 0.5

        inputs = VGroup(
            Square(side_length=0.8),
            Square(side_length=0.8)
        ).arrange(DOWN, buff=0.5)

        inputs.shift(LEFT * leftshift)
        inputs.shift(DOWN * downshift)

        labels = VGroup(
            MathTex("x_0"),
            MathTex("x_1")
        )

        box0 = DashedVMobject(
            Rectangle(width=1.5, height=2.5).move_to(inputs),
            num_dashes=30
        ).set_color(YELLOW)
        box0_label = MathTex("Step 0").set_color(YELLOW)
        box0_label.next_to(box0, DOWN, buff=0.1)

        for square, label in zip(inputs, labels):
            label.move_to(square)

        self.add(inputs, labels)

        neuron = Circle(radius=0.7)

        neuron.move_to(ORIGIN)
        neuron.shift(LEFT * minorshift)
        neuron.shift(DOWN * downshift)

        sum_symbol = MathTex(r"\sum")
        sum_symbol.move_to(neuron)

        self.add(neuron, sum_symbol)

        symFrame = VGroup(
            Circle(radius=0.2),
            Circle(radius=0.2)
        ).arrange(DOWN, buff=0.5)

        sym = VGroup(
            MathTex("*"),
            MathTex("*")
        )

        for s, i in zip(symFrame, inputs):
            s.next_to(i,RIGHT,buff=0.5)

        for f, s in zip(symFrame, sym):
            s.move_to(f.get_center())

        self.add(symFrame, sym)

        weights = VGroup(
            Square(side_length=0.6),
            Square(side_length=0.6)
        ).arrange(DOWN, buff=0.5)
        weights_labels = VGroup(
            MathTex("w_0"),
            MathTex("w_1")
        )

        for w, s in zip(weights, symFrame):
            w.next_to(s,RIGHT,buff=0.5)

        for w, l in zip(weights, weights_labels):
            l.move_to(w.get_center())

        self.add(weights, weights_labels)

        box1 = DashedVMobject(
            Rectangle(width=4.0, height=2.6).move_to(symFrame),
            num_dashes=40
        ).set_color(GREEN)
        box1_label = MathTex("Step 1").set_color(GREEN)
        box1_label.next_to(box1, UP, buff=0.1)

        #self.add(box1, box1_label)

        lines = VGroup()

        for i, s, w in zip(inputs, symFrame, weights):
            l = Line(
                i.get_right(),
                s.get_left(),
                stroke_width=4
            )
            lines.add(l)
            l = Line(
                s.get_right(),
                w.get_left(),
                stroke_width=4
            )
            lines.add(l)

        arrows = VGroup(
            Arrow(weights[0].get_right(),  neuron.point_at_angle(PI * 0.75), stroke_width=4),
            Arrow(weights[1].get_right(), neuron.get_left(), stroke_width=4)
        )

        self.add(arrows, lines)

        bias = Square(side_length=0.6)
        bias_label = MathTex("b")

        bias.next_to(weights, DOWN, buff=0.8)

        bias_arrow = Arrow(
            bias.get_right(),
            neuron.point_at_angle(-PI * 0.75),
            stroke_width=4
        )

        bias_label.move_to(bias)

        self.add(bias, bias_label, bias_arrow)

        activation = Circle(radius=0.7)
        activation_label = MathTex("f()")

        activation.next_to(neuron, RIGHT, buff=2)

        activation_arrow = Arrow(
            neuron.get_right(),
            activation.get_left(),
            stroke_width=4
        )

        activation_label.move_to(activation)

        self.add(activation, activation_label, activation_arrow)

        output = Text("Label")

        output.next_to(activation, RIGHT, buff=1)

        output_arrow = Arrow(
            activation.get_right(),
            output.get_left(),
            stroke_width=4
        )

        self.add(output, output_arrow)

        errorBox = Rectangle(
            width=2,
            height=1
        )
        errorBox.next_to(output, UP, buff=2.5)

        errorText = MathTex("Errore")
        errorText.move_to(errorBox.get_center())

        errorArrow = Arrow(
            output.get_top(),
            errorBox.get_bottom(),
            stroke_width=4
        )

        self.add(errorBox, errorText, errorArrow)

        learningBox = VGroup(
            Rectangle(width=6, height=0.9),
            Rectangle(width=6, height=0.9),
            Rectangle(width=6, height=0.9)
        ).arrange(DOWN, buff=0.1)
        learningBox.next_to(errorBox, LEFT, buff=1)

        learningLabels = VGroup(
            MathTex("w_0 \leftarrow w_0 + \eta * Errore * x_0"),
            MathTex("w_1 \leftarrow w_1 + \eta * Errore * x_1"),
            MathTex("b \leftarrow b + \eta * Errore")
        )

        for box, text in zip(learningBox, learningLabels):
            text.move_to(box)

        learningArrows = VGroup(
            *[Arrow(errorBox.get_left(),box.get_right(),stroke_width=4) for box in learningBox ]
        )

        self.add(learningBox, learningLabels, learningArrows)

        updateStems = VGroup(
            [Line(box.get_left(), box.get_left() + LEFT * 0.95, stroke_width=4) for box in learningBox]
        )

        updateArrow = Arrow(
            updateStems[0].get_left() + UP*0.26,
            weights[0].get_top(),
            stroke_width=4
        )

        self.add(updateStems, updateArrow)
