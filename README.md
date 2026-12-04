# AI Education Module for Italian Secondary-School Students

This project is an educational module developed to introduce Italian secondary-school students with a background in 
computer science to AI topics. It covers classification problems, linear separability, perceptron, activation 
functions, artificial neurons and neural networks, eahc at a level appropriate for the target group. 

This resource has been developed by Leonardo Giaretta, an university student from the University of Trento for his 
thesis for the Computer Science master degree course. 

## Repository structure

This repository maintains two versions of the project. 

The `Development` folder contains all necessary files and tools to build the final site.

The `Deployment` folder contains a functioning version of the final site, containing only necessary resources.

```text
Educational_Module_AIeducation/
│
├── Development/
│   └── Source files, configurations,
│       and resources required to develop
│       and build the educational module.
│
├── Deployment/
│   ├── _site/
│   │   └── Generated static website.
│   │
│   └── start_static.bat
│       └── Script to run the website locally.
│
└── README.md
```

## Licensing

The original work authored during the production of this module is subject to the terms defined by the following 
licenses:
* All original Python code, JavaScript scripts and Jupyter Lite extensions are subjects to the conditions of the 
  Apache License Version 2.0, January 2004. This is detailed in the file LICENSE.
* All original and derivative educational content is subject to the conditions of the CC BY-SA 4.0 license. This is 
  detailed in the file LICENSE-CONTENT.

Additionally, some tools and resources employed in the development of this module are subject to their own terms and 
licenses. Specifically:
* The Tensorflow Playground resource, available at https://github.com/tensorflow/playground/tree/master 
  is subject to the Apache License Version 2.0, January 2004. 
* The `plotly.js` library is subject to the MIT License.
* Manim Community Edition is licesed under MIT License.
* The exercise "Trip to the Cheese Festival" originates from Micheal Nielsen's book "Neural Networks and Deep 
  Learning". It is subject to the CC BY-NC 3.0 license. This project includes a derivative work of such problem 
  formulation.