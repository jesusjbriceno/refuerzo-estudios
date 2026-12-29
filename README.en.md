<p align="center"><a href="https://caminodeclase.es/"><img src="logo.webp" width="480" alt="Camino de Clase"></a></p>

# Camino de Clase

[**caminodeclase.es**](https://caminodeclase.es/)

[Español](README.md) · [Classroom walkthrough](docs/demo.md) · [Contributing](CONTRIBUTING.md) · [Roadmap](ROADMAP.md)

**Free, open-source practice in physics, maths, biology and philosophy in an illustrated school.** Enter the classroom, make a prediction, change a variable and check the result. The current lessons are in Spanish and target the first term of three Spanish school years: Spanish language, maths and social sciences for the fifth year of primary (5.º de Primaria) and several subjects for the second and fourth years of compulsory secondary education (2.º and 4.º de ESO). The project is a general study-reinforcement virtual school and is meant to grow with more courses and subjects. The [help page](src/pages/ayuda/index.astro) (in Spanish) covers navigation, study tips, contents, progress and how to create your own virtual school. The [Matemáticas B module](4-eso/matematicas-b/primer-trimestre/cuerpo.html) offers six workshops, worked examples, guided exercises and a final challenge. You can save completed levels and final challenge workshops locally. The [Year 2 maths delivery](2-eso/matematicas/primer-trimestre/cuerpo.html) gathers nine integer machines across three rooms. The [Year 5 primary maths delivery](5-primaria/matematicas/primer-trimestre/cuerpo.html) is an archipelago of six islands and a revision ship, with 41 workshops, notes and final missions. The [Year 5 primary social sciences delivery](5-primaria/sociales/primer-trimestre/cuerpo.html) is a time tower: seven medieval journeys with relics, notes, a final 14-question challenge and a free review.

![The school hallway with the yellow classroom door](docs/img/pasillo.jpg)

A teacher can project an experiment or share an offline copy. A student can repeat it without signing up. The goal is to make hands-on practice available outside a physical lab, including where connectivity is limited. We welcome feedback on what works in real classrooms.

## Run locally

Download the repository ZIP and extract it, or use Git.

```sh
git clone https://github.com/jesusjbriceno/refuerzo-estudios.git
cd refuerzo-estudios
# Copy .env.example to .env.prod and fill in the privacy details.
npm ci
npm run build
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [the hallway](http://127.0.0.1:8000/) or [the physics lab](http://127.0.0.1:8000/4-eso/fisica/primer-trimestre/). Python 3 is optional. Opening the packaged index.html works offline with embedded philosophy dialogues and exam questions, although local file storage varies by browser. The privacy page is generated at build time. Build with Node 24 to include the local notice and serve only dist. For Docker, run `docker compose --env-file .env.prod up --build -d`, visit [localhost:3014](http://localhost:3014/) and stop with `docker compose down`. The default port binding may be reachable from other devices.

## Try a lesson

Move with ↑ and ↓ and turn with ← and →. Start at the courtyard entrance. Press ↑ to enter the hallway and ← to face the fourth-year classroom. **Accesos → 4.º de ESO → Física → Primer trimestre** skips the hallway. Phones work in portrait or landscape. Use **Volver a la estantería** to return to the shelf. Select **Movimiento**, then **Experimentar**. A car travelling at 72 km/h brakes at −4 m/s². Predict when it stops, then use **Cámara lenta** for quarter speed or **Paso** to step through the animation. The triangular area under the velocity graph gives 50 m in 5 s.

![Orbit simulation showing altitude, speed and orbital period](docs/img/orbita.jpg)

The seven labs cover orbits, motion, free fall, forces, pulleys, springs and circular motion. Each includes a worked example and a question with feedback. **Repasar fallos** revisits mistakes. **Borrar** resets this term’s results.

Biology has eight activities with optional local progress. Philosophy offers a timeline, dialogues and a timed mock exam. Its notebook can save and restore completed activities locally. Exam answers are temporary.

In physics, maths and biology, only after selecting **Guardar mi progreso** or **Recuperar**, the last room and results are stored in localStorage for this browser profile and origin. They are shared on a shared profile and do not sync across devices. Version 0.5.0 reads older saves until a v2 copy exists. Later changes made in 0.4.0 are not imported into v2. The app does not submit answers. Solutions are public. Use the activities for practice.

## Help build the next lesson

Teachers can [suggest an activity](https://github.com/jesusjbriceno/refuerzo-estudios/issues/new?template=contenido.md) in English or Spanish. Include a common misconception, a worked example and a way to verify the answer. Leave out personal student data. Developers can review [the architecture](docs/arquitectura.md), [testing instructions](CONTRIBUTING.md) and [release process](docs/releases.md). These detailed guides are in Spanish.

Subject pages are plain HTML bodies compiled by Astro: each subject keeps `cuerpo.html` (body) and `cabecera.html` (its own head styles), and `src/layouts/Materia.astro` adds metadata, common scripts, the back link, credits and footer; no subject keeps a source `index.html`. `npm run dev` generates `.compilado` and runs `astro dev`, serving `/`, `/ayuda/`, `/privacidad/` and the subjects; see [the architecture guide](docs/arquitectura.md) (in Spanish).

To build your own centre from a fork, follow [Create a centre from scratch](docs/crear-un-centro.md): add `centros/<id>/` and build with `CENTRO=<id>`. The [prompt collection](docs/prompts/README.md) helps generate its data, artwork and subjects. Both are in Spanish.

Run `npm ci` and `npm test` with Node 24. The optional Playwright suite checks navigation, all four subjects, offline exam loading, saved progress and mobile layout. See [conduct](CODE_OF_CONDUCT.md), [security reporting](SECURITY.md) and [changes](CHANGELOG.md).

## Attribution

The site identity lives in [centros/camino-de-clase/centro.json](centros/camino-de-clase/centro.json): name, URL, year, author, repository, description, cover and subject images, and optional help and privacy texts. A fork creates its own `centros/<id>/centro.json` and builds with `CENTRO=<id>`; it sets the footer, page metadata, help and privacy. Forks also show a “Basado en Camino de Clase” link to the original repository. The original site does not show it. To add a subject, follow [the architecture guide](docs/arquitectura.md) (in Spanish), which separates the shared core from what each centre customises.

All artwork and activity designs were generated with AI under the author's direction. See [use of AI](LICENSE-CONTENT.md#uso-de-inteligencia-artificial) (in Spanish).

[Camino de Clase — Refuerzo Estudios](https://github.com/jesusjbriceno/refuerzo-estudios) © 2026 Jesús J. Briceño Moya. Code is licensed under [Apache 2.0](LICENSE). Keep applicable [NOTICE](NOTICE) credits and mark changed files when redistributing. Educational material and illustrations are covered by [CC BY 4.0](LICENSE-CONTENT.md) to the extent rights are held. Credit the author, link to the source where reasonably practicable, include the licence and indicate changes.
