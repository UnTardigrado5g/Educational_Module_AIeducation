from manim import *

class SimplePerceptron(Scene):
    def construct(self) :

        inputs = VGroup(
            Square(side_length=0.8),
            Square(side_length=0.8)
        ).arrange(DOWN, buff=0.5)

        inputs.shift(LEFT * 5)

        labels = VGroup(
            MathTex("x"),
            MathTex("y")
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
        sum_symbol = MathTex(r"\sum")

        sum_symbol.move_to(neuron)

        neuron.move_to(ORIGIN)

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
            MathTex("a"),
            MathTex("b")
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
        bias_label = MathTex("c")

        bias.next_to(weights, DOWN, buff=0.8)

        bias_arrow = Arrow(
            bias.get_right(),
            neuron.point_at_angle(-PI * 0.75),
            stroke_width=4
        )

        bias_label.move_to(bias)

        self.add(bias, bias_label, bias_arrow)

        activation = Circle(radius=0.7)
        activation_label = MathTex(">0")

        activation.next_to(neuron, RIGHT, buff=2)

        activation_arrow = Arrow(
            neuron.get_right(),
            activation.get_left(),
            stroke_width=4
        )

        activation_label.move_to(activation)

        self.add(activation, activation_label, activation_arrow)

        output = MathTex(r"\text{output}")

        output.next_to(activation, RIGHT, buff=1)

        output_arrow = Arrow(
            activation.get_right(),
            output.get_left(),
            stroke_width=4
        )

        self.add(output, output_arrow)
