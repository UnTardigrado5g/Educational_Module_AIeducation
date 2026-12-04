
from manim import *

class ComparazioneRette(Scene):
    def construct(self):
        # Assi
        axes_left = Axes(
            x_range=[-1, 6, 1],
            y_range=[-1, 6, 1],
            x_length=4,
            y_length=4,
            axis_config={"include_numbers": False},
            tips=True,
        ).shift(LEFT * 3.2)

        axes_right = Axes(
            x_range=[-1, 6, 1],
            y_range=[-1, 6, 1],
            x_length=4,
            y_length=4,
            axis_config={"include_numbers": False},
            tips=True,
        ).shift(RIGHT * 3.2)

        # Rette
        line_left = axes_left.plot(
            lambda x: 4 - x,
            x_range=[-1, 5],
            color=BLUE,
            stroke_width=4,
        )

        line_right = axes_right.plot(
            lambda x: 4 - x,
            x_range=[-1, 5],
            color=BLUE,
            stroke_width=4,
        )

        # Vettori
        arrow_left = Arrow(
            axes_left.c2p(2, 2),
            axes_left.c2p(3, 3),
            buff=0,
            color=ORANGE,
            stroke_width=5,
            max_tip_length_to_length_ratio=0.3,
        )

        arrow_right = Arrow(
            axes_right.c2p(2, 2),
            axes_right.c2p(1, 1),
            buff=0,
            color=ORANGE,
            stroke_width=5,
            max_tip_length_to_length_ratio=0.3,
        )

        # Equazioni
        equation_left = MathTex(
            r"x+y-4=0"
        ).scale(0.8).next_to(axes_left, DOWN, buff=0.35)

        equation_right = MathTex(
            r"-x-y+4=0"
        ).scale(0.8).next_to(axes_right, DOWN, buff=0.35)

        self.add(
            axes_left, line_left, arrow_left, equation_left,
            axes_right, line_right, arrow_right, equation_right,
        )

        # Testo extra
        label_above_left = Text("Sopra", font_size=20)
        label_below_left = Text("Sotto", font_size=20)

        label_above_left.move_to(axes_left.c2p(4, 4))
        label_below_left.move_to(axes_left.c2p(1, 1))

        label_above_right = Text("Sotto", font_size=20)
        label_below_right = Text("Sopra", font_size=20)

        label_above_right.move_to(axes_right.c2p(4, 4))
        label_below_right.move_to(axes_right.c2p(1, 1))

        self.add(
            label_above_left,
            label_below_left,
            label_above_right,
            label_below_right,
        )