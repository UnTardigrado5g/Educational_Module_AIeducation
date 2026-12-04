
from manim import *

class ComparazioneRette2(Scene):
    def construct(self):

        #tracker per animazione
        t = ValueTracker(0)
        s = ValueTracker(0)

        # Assi
        axes = Axes(
            x_range=[-1, 6, 1],
            y_range=[-1, 6, 1],
            x_length=4,
            y_length=4,
            axis_config={"include_numbers": True},
            tips=True,
        ).shift(UP)

        # Prima retta: x + y - 1 = 0
        line = always_redraw(
            lambda: axes.plot(
                lambda x: 1 + 2 * t.get_value() - x,
                x_range=[
                    -0.75,
                    1.75 + 2 * t.get_value()
                ],
                color=BLUE,
                stroke_width=4,
            )
        )

        # Equazione iniziale
        equation = always_redraw(
            lambda: MathTex(
                rf"x+y-{1 + 2 * t.get_value():.1f}=0"
            )
            .scale(0.8)
            .set_color(BLUE)
            .move_to(axes.get_center() + DOWN * 2.7 + LEFT*0.9)
        )
        eq_aux = always_redraw(
            lambda : MathTex(
                rf"\Delta c = -{2 * t.get_value():.1f} "
            )
            .scale(0.8)
            .set_color(BLUE)
            .next_to(equation, RIGHT, buff=0.5)
        )

        # Seconda retta: 2x + 2y - 10 = 0
        line2 = always_redraw(
            lambda: axes.plot(
                lambda x: 1 + 2*s.get_value() - x,
                x_range=[
                    -0.75,
                    1.75 + 2 * s.get_value()
                ],
                color=RED,
                stroke_width=4,
            )
        )

        # Equazione iniziale
        equation2 = always_redraw(
            lambda: MathTex(
                rf"2x+2y-{2 + 4*s.get_value():.1f}=0"
            )
            .scale(0.8)
            .set_color(RED)
            .move_to(axes.get_center() + DOWN * 3.5 + LEFT * 0.9)
        )
        eq_aux2 = always_redraw(
            lambda: MathTex(
                rf"\Delta c = -{4*s.get_value():.1f} "
            )
            .scale(0.8)
            .set_color(RED)
            .next_to(equation2, RIGHT, buff=0.5)
        )

        # Mostra gli assi e disegna la prima retta
        self.play(Create(axes))
        self.wait(2)
        self.play(Create(line), Write(equation))
        self.wait(3)
        self.play(Write(eq_aux))
        self.wait(1)

        # Trasla la retta e aggiorna l'equazione
        self.play(
            t.animate.set_value(1),
            run_time=4,
            rate_func=smooth
        )

        self.play(Create(line2), Write(equation2), Write(eq_aux2))
        self.wait(2)
        self.play(
            s.animate.set_value(1),
            run_time=4,
            rate_func=smooth
        )

        self.wait(3)
