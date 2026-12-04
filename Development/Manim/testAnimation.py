from manim import *


class TestAnimation(Scene):

    def construct(self):

        circle = Circle()

        self.play(Create(circle))

        self.wait()