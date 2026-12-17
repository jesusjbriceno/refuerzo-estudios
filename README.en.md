<p align="center"><a href="https://cambiodeclase.es/"><img src="logo.webp" width="480" alt="Cambio de Clase"></a></p>

# Cambio de Clase

[**cambiodeclase.es**](https://cambiodeclase.es/)

[Español](README.md) · [Classroom walkthrough](docs/demo.md) · [Contributing](CONTRIBUTING.md) · [Roadmap](ROADMAP.md)

**Free, open-source physics practice in an illustrated school.** Enter the classroom, make a prediction, change a variable and check the result. The current lessons are in Spanish and target the first term of Spain’s fourth year of compulsory secondary education (4.º de ESO). Official curriculum alignment is pending review.

![The school hallway with the yellow classroom door](docs/img/pasillo.jpg)

A teacher can project an experiment or share an offline copy. A student can repeat it without signing up. The goal is to make hands-on practice available outside a physical lab, including where connectivity is limited. We welcome feedback on what works in real classrooms.

## Run locally

Download the repository ZIP and extract it, or use Git.

```sh
git clone https://github.com/jesusjbriceno/refuerzo-estudios.git
cd refuerzo-estudios
python -m http.server 8000 --bind 127.0.0.1
```

Open [the hallway](http://127.0.0.1:8000/) or [the physics lab](http://127.0.0.1:8000/4-eso/fisica/primer-trimestre/). Python 3 is optional. Opening index.html directly also works, although local file storage varies by browser. No build step is required. For Docker, run `docker compose up --build -d`, visit [localhost:3014](http://localhost:3014/) and stop with `docker compose down`. The default port binding may be reachable from other devices.

## Try a lesson

Use the up and down arrows or the on-screen controls. **Ir a Física** skips the hallway. Select **Movimiento**, then **Experimentar**. A car travelling at 72 km/h brakes at −4 m/s². Predict when it stops, then use **Cámara lenta** for quarter speed or **Paso** to step through the animation. The triangular area under the velocity graph gives 50 m in 5 s.

![Orbit simulation showing altitude, speed and orbital period](docs/img/orbita.jpg)

The seven labs cover orbits, motion, free fall, forces, pulleys, springs and circular motion. Each includes a worked example and a question with feedback. **Repasar fallos** revisits mistakes. **Borrar progreso** resets this term’s results.

The last room and answers are stored in localStorage for this browser profile and origin. They are shared on a shared profile and do not sync across devices. The app does not submit answers. Solutions are public. Use the activities for practice.

## Help build the next lesson

Teachers can [suggest an activity](https://github.com/jesusjbriceno/refuerzo-estudios/issues/new?template=contenido.md) in English or Spanish. Include a common misconception, a worked example and a way to verify the answer. Leave out personal student data. Developers can review [the architecture](docs/arquitectura.md), [testing instructions](CONTRIBUTING.md) and [release process](docs/releases.md). These detailed guides are in Spanish.

Run `node --test catalogo.test.mjs tests/proyecto.test.mjs` with Node 24. The optional Playwright suite checks navigation, the seven labs, saved progress and mobile layout. See [conduct](CODE_OF_CONDUCT.md), [security reporting](SECURITY.md) and [changes](CHANGELOG.md).

## Attribution

[Cambio de Clase — Refuerzo Estudios](https://github.com/jesusjbriceno/refuerzo-estudios) © 2026 Jesús Briceño. Code is licensed under [Apache 2.0](LICENSE). Keep applicable [NOTICE](NOTICE) credits and mark changed files when redistributing. Educational material and illustrations are covered by [CC BY 4.0](LICENSE-CONTENT.md) to the extent rights are held. Credit the author, link to the source where reasonably practicable, include the licence and indicate changes. Some artwork was created with AI assistance.
