"use client";

import { useState } from "react";

const features = [
  {
    number: "01",
    name: "Geysers",
    subtitle: "Pressure beneath the surface",
    icon: "♨",
    color: "gold",
    description:
      "Geysers are hot springs with narrow or constricted plumbing. As water is heated underground, pressure builds until hot water and steam erupt through the opening.",
    example: "Old Faithful",
    detail:
      "Old Faithful is one of Yellowstone's most recognizable geysers. Its eruptions are driven by heated groundwater, pressure, and the structure of its underground plumbing.",
  },
  {
    number: "02",
    name: "Hot Springs",
    subtitle: "A continuous cycle of heat",
    icon: "◉",
    color: "blue",
    description:
      "Hot springs form when groundwater is heated underground and rises to the surface. Water circulates continuously, allowing heat to escape without the pressure buildup typical of geysers.",
    example: "Grand Prismatic Spring",
    detail:
      "Grand Prismatic Spring is famous for its vivid colors. Heat-loving microorganisms called thermophiles live in the water and surrounding microbial mats.",
  },
  {
    number: "03",
    name: "Mudpots",
    subtitle: "Acid, clay, and bubbling gas",
    icon: "≈",
    color: "rust",
    description:
      "Mudpots are acidic, bubbling pools that contain a mixture of water, clay, and gases. Acidic water breaks down surrounding rock into clay, while escaping gases make the mud bubble.",
    example: "Fountain Paint Pot",
    detail:
      "The colors of mudpots can vary depending on the minerals present. Some microorganisms also use hydrogen sulfide as an energy source.",
  },
  {
    number: "04",
    name: "Fumaroles",
    subtitle: "Steam escaping into the air",
    icon: "☁",
    color: "sage",
    description:
      "Fumaroles are openings where steam and volcanic gases escape. They form when there is so little water in the system that much of it boils away before reaching the surface.",
    example: "Roaring Mountain",
    detail:
      "Fumaroles are often the hottest hydrothermal features in Yellowstone. Their steam can sometimes be heard hissing or whistling as it escapes.",
  },
];

const quizQuestions = [
  {
    question: "What is the primary source of heat for Yellowstone's hydrothermal system?",
    options: [
      "The Sun heating the surface",
      "Magma beneath the Earth's surface",
      "Friction from moving glaciers",
      "Chemical reactions in the atmosphere",
    ],
    answer: 1,
    explanation:
      "Magma beneath Yellowstone transfers heat to surrounding rock and groundwater, powering the park's hydrothermal system.",
  },
  {
    question: "What makes a geyser different from an ordinary hot spring?",
    options: [
      "Geysers contain only cold water",
      "Geysers are always deeper",
      "Constrictions in underground plumbing allow pressure to build",
      "Geysers are powered by sunlight",
    ],
    answer: 2,
    explanation:
      "A geyser has constrictions in its plumbing system. These help trap hot water and pressure until an eruption occurs.",
  },
  {
    question: "Which hydrothermal feature is characterized by acidic, bubbling mud?",
    options: ["Fumarole", "Mudpots", "Geyser", "Glacier"],
    answer: 1,
    explanation:
      "Mudpots contain acidic water, clay, and gases. The gases escape through the mud, creating bubbles.",
  },
  {
    question: "Why should visitors stay on boardwalks in thermal areas?",
    options: [
      "The ground may be a thin crust above scalding water",
      "The boardwalks are the only places with cell service",
      "The ground is too cold to walk on",
      "Walking off the boardwalk stops geysers from erupting",
    ],
    answer: 0,
    explanation:
      "The ground around hydrothermal features can be fragile and may conceal scalding water just below the surface.",
  },
  {
    question: "What is one way scientists monitor Yellowstone's volcanic system?",
    options: [
      "Tracking animal migration only",
      "Measuring changes in earthquakes and ground deformation",
      "Counting the number of visitors",
      "Measuring daily sunlight",
    ],
    answer: 1,
    explanation:
      "Scientists monitor seismic activity, ground deformation, and other changes to better understand the volcanic system.",
  },
];

export default function Home() {
  const [activeLayer, setActiveLayer] = useState("surface");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const question = quizQuestions[currentQuestion];

  function chooseAnswer(index) {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(index);

    if (index === question.answer) {
      setScore((previous) => previous + 1);
    }
  }

  function nextQuestion() {
    if (currentQuestion === quizQuestions.length - 1) {
      setQuizFinished(true);
      return;
    }

    setCurrentQuestion((previous) => previous + 1);
    setSelectedAnswer(null);
  }

  function restartQuiz() {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setQuizFinished(false);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">Y</span>
          <span>
            YELLOWSTONE
            <small>BENEATH THE SURFACE</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#explore" onClick={closeMenu}>Explore</a>
          <a href="#underground" onClick={closeMenu}>Underground</a>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#hazards" onClick={closeMenu}>Geological Hazards</a>
          <a href="#quiz" className="nav-quiz" onClick={closeMenu}>Take the Quiz ↗</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-landscape" aria-hidden="true">
          <div className="sun"></div>
          <div className="mountain mountain-back"></div>
          <div className="mountain mountain-front"></div>
          <div className="forest"></div>
          <div className="mist"></div>
        </div>

        <div className="hero-content">
          <div className="eyebrow light-eyebrow">
            <span></span>
            A JOURNEY INTO EARTH'S INTERIOR
          </div>

          <h1>
            Yellowstone
            <br />
            <em>Beneath the Surface.</em>
          </h1>

          <p className="hero-description">
            Beneath the forests, mountains, and steaming pools lies a powerful
            geological system. Discover the forces shaping one of Earth's most
            extraordinary landscapes.
          </p>

          <div className="hero-actions">
            <a href="#explore" className="button button-gold">
              Begin Exploring <span>↓</span>
            </a>
            <a href="#underground" className="text-link light-link">
              Discover what lies below <span>↗</span>
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>44°25′ N &nbsp; 110°35′ W</span>
          <span>YELLOWSTONE NATIONAL PARK · WYOMING, USA</span>
          <span>EST. 1872</span>
        </div>
      </section>

      <section className="intro section-pad" id="explore">
        <div className="section-label">01 / THE BIG PICTURE</div>

        <div className="intro-grid">
          <div>
            <h2 className="section-heading">
              A landscape shaped
              <br />
              <em>from below.</em>
            </h2>
          </div>

          <div className="intro-copy">
            <p>
              Yellowstone National Park is more than a place of dramatic
              scenery. Beneath its surface is an active volcanic system that
              heats groundwater, fuels geysers, and creates a remarkable
              collection of hydrothermal features.
            </p>
            <p>
              These features offer a rare opportunity to observe geological
              processes that connect Earth's interior to the world above.
            </p>
            <a href="#underground" className="text-link">
              Explore the system <span>↗</span>
            </a>
          </div>
        </div>

        <div className="stat-grid">
          <div className="stat">
            <strong>10,000<span>+</span></strong>
            <p>Hydrothermal features</p>
            <small>Across the national park</small>
          </div>
          <div className="stat">
            <strong>500<span>+</span></strong>
            <p>Geysers</p>
            <small>More than half of the world's geysers</small>
          </div>
          <div className="stat">
            <strong>3</strong>
            <p>Major volcanic eruptions</p>
            <small>Over the past 2.1 million years</small>
          </div>
          <div className="stat">
            <strong>1872</strong>
            <p>Year established</p>
            <small>The world's first national park</small>
          </div>
        </div>
        <p className="stat-source">
          Sources: National Park Service, Yellowstone National Park.
          <a href="https://www.nps.gov/yell/learn/nature/geology.htm" target="_blank" rel="noreferrer"> View geology information ↗</a>
        </p>
      </section>

      <section className="underground section-pad" id="underground">
        <div className="section-label light-section-label">02 / WHAT'S HAPPENING UNDERGROUND?</div>

        <div className="underground-heading">
          <h2 className="section-heading light-heading">
            Follow the heat.
            <br />
            <em>Trace the process.</em>
          </h2>
          <p>
            Yellowstone's hydrothermal system connects rain and snowmelt at the
            surface to heat generated deep underground. Explore the layers to
            see how this process works.
          </p>
        </div>

        <div className="diagram-layout">
          <div className="diagram">
            <div className="diagram-sky">
              <span className="diagram-label label-surface">EARTH'S SURFACE</span>
              <div className="diagram-rain">↓ &nbsp; ↓ &nbsp; ↓</div>
              <div className="diagram-pool"></div>
              <div className="diagram-steam">♨</div>
            </div>

            <div className="diagram-rock rock-one">
              <span>GROUNDWATER</span>
              <div className="water-flow flow-one"></div>
              <div className="water-flow flow-two"></div>
            </div>

            <div className="diagram-rock rock-two">
              <span>FRACTURED ROCK</span>
              <div className="crack crack-one"></div>
              <div className="crack crack-two"></div>
            </div>

            <div className="magma-zone">
              <div className="magma-glow"></div>
              <span>HEAT FROM MAGMA</span>
            </div>

            <div className="diagram-depth">Illustrative cross-section · Not to scale</div>
          </div>

          <div className="diagram-info">
            <div className="layer-tabs" role="tablist" aria-label="Explore underground layers">
              <button
                className={activeLayer === "surface" ? "layer-tab active" : "layer-tab"}
                onClick={() => setActiveLayer("surface")}
                role="tab"
                aria-selected={activeLayer === "surface"}
              >
                <span>01</span> Surface water
              </button>
              <button
                className={activeLayer === "groundwater" ? "layer-tab active" : "layer-tab"}
                onClick={() => setActiveLayer("groundwater")}
                role="tab"
                aria-selected={activeLayer === "groundwater"}
              >
                <span>02</span> Groundwater
              </button>
              <button
                className={activeLayer === "heat" ? "layer-tab active" : "layer-tab"}
                onClick={() => setActiveLayer("heat")}
                role="tab"
                aria-selected={activeLayer === "heat"}
              >
                <span>03</span> Underground heat
              </button>
              <button
                className={activeLayer === "eruption" ? "layer-tab active" : "layer-tab"}
                onClick={() => setActiveLayer("eruption")}
                role="tab"
                aria-selected={activeLayer === "eruption"}
              >
                <span>04</span> Hydrothermal activity
              </button>
            </div>

            <div className="layer-description" role="tabpanel">
              {activeLayer === "surface" && (
                <>
                  <span className="mini-label">THE BEGINNING</span>
                  <h3>It starts with water.</h3>
                  <p>
                    Rain and snowmelt seep into the ground through cracks,
                    fractures, and permeable rock. This water becomes the
                    foundation of Yellowstone's hydrothermal system.
                  </p>
                </>
              )}
              {activeLayer === "groundwater" && (
                <>
                  <span className="mini-label">BELOW THE SURFACE</span>
                  <h3>Water travels underground.</h3>
                  <p>
                    Groundwater moves through fractured rock. These pathways
                    allow water to circulate and come into contact with
                    heated rocks below the surface.
                  </p>
                </>
              )}
              {activeLayer === "heat" && (
                <>
                  <span className="mini-label">THE ENERGY SOURCE</span>
                  <h3>Magma transfers heat.</h3>
                  <p>
                    Hot rock associated with Yellowstone's magmatic system
                    transfers heat to groundwater. The water becomes extremely
                    hot as it circulates underground.
                  </p>
                </>
              )}
              {activeLayer === "eruption" && (
                <>
                  <span className="mini-label">THE RESULT</span>
                  <h3>Heat finds a way out.</h3>
                  <p>
                    Heated water and steam rise through underground pathways.
                    Depending on the plumbing, water supply, and pressure,
                    different hydrothermal features form at the surface.
                  </p>
                </>
              )}
            </div>

            <div className="diagram-note">
              <span>↗</span>
              Select each stage to follow the movement of water and heat.
            </div>
          </div>
        </div>

        <p className="diagram-citation">
          Educational illustration based on the National Park Service's
          explanation of Yellowstone's hydrothermal system.
          <a href="https://www.nps.gov/yell/learn/kidsyouth/hydrothermal.htm" target="_blank" rel="noreferrer"> Read more ↗</a>
        </p>
      </section>

      <section className="features-section section-pad" id="features">
        <div className="section-label">03 / EXPLORE THE FEATURES</div>

        <div className="features-heading">
          <h2 className="section-heading">
            Four expressions
            <br />
            <em>of one system.</em>
          </h2>
          <p>
            The same underground heat can create very different features.
            Their appearance and behavior depend on how water, heat, gases,
            and underground pathways interact.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className={`feature-card ${feature.color}`} key={feature.name}>
              <div className="feature-top">
                <span className="feature-number">{feature.number}</span>
                <span className="feature-icon" aria-hidden="true">{feature.icon}</span>
              </div>
              <div>
                <span className="feature-subtitle">{feature.subtitle}</span>
                <h3>{feature.name}</h3>
                <p>{feature.description}</p>
              </div>
              <div className="feature-example">
                <span>EXAMPLE</span>
                <strong>{feature.example}</strong>
              </div>
              <p className="feature-detail">{feature.detail}</p>
            </article>
          ))}
        </div>

        <div className="feature-footnote">
          Yellowstone also contains travertine terraces, which form when
          mineral-rich hot water deposits calcium carbonate at the surface.
          <a href="https://www.nps.gov/yell/learn/nature/hydrothermal-features.htm" target="_blank" rel="noreferrer"> Learn about all five feature types ↗</a>
        </div>
      </section>

      <section className="hazards-section section-pad" id="hazards">
        <div className="section-label light-section-label">04 / A DYNAMIC LANDSCAPE</div>

        <div className="hazards-grid">
          <div>
            <h2 className="section-heading light-heading">
              Beauty comes
              <br />
              <em>with powerful forces.</em>
            </h2>
            <p className="hazards-intro">
              Yellowstone is an active geological environment. Earthquakes,
              volcanic processes, and hydrothermal activity constantly shape
              the landscape. Understanding these hazards helps scientists
              monitor the park and helps visitors stay safe.
            </p>
          </div>

          <div className="hazard-list">
            <article className="hazard-item">
              <span className="hazard-index">01</span>
              <div>
                <h3>Earthquakes</h3>
                <p>
                  Earthquakes occur frequently in the Yellowstone region.
                  Scientists study their locations and patterns to understand
                  activity beneath the surface.
                </p>
              </div>
            </article>
            <article className="hazard-item">
              <span className="hazard-index">02</span>
              <div>
                <h3>Hydrothermal explosions</h3>
                <p>
                  When underground water rapidly turns to steam, pressure can
                  cause an explosion that ejects water, rock, and debris.
                </p>
              </div>
            </article>
            <article className="hazard-item">
              <span className="hazard-index">03</span>
              <div>
                <h3>Volcanic activity</h3>
                <p>
                  Yellowstone's volcanic system remains active. Scientists
                  monitor seismic activity, ground deformation, and gas
                  emissions to track changes.
                </p>
              </div>
            </article>
          </div>
        </div>

        <div className="safety-panel">
          <div className="safety-icon">!</div>
          <div>
            <span className="mini-label">VISITOR SAFETY</span>
            <h3>Never underestimate the ground beneath your feet.</h3>
            <p>
              The ground around hydrothermal features can be a thin, fragile
              crust over scalding water. Always stay on boardwalks and
              designated trails. Never touch thermal water or runoff.
            </p>
            <a href="https://www.nps.gov/yell/planyourvisit/safety.htm" target="_blank" rel="noreferrer">
              Read the National Park Service safety guidance ↗
            </a>
          </div>
        </div>
      </section>

      <section className="quiz-section section-pad" id="quiz">
        <div className="section-label">05 / TEST YOUR KNOWLEDGE</div>

        <div className="quiz-heading">
          <h2 className="section-heading">
            How much have
            <br />
            <em>you uncovered?</em>
          </h2>
          <p>
            Put your knowledge to the test. Answer five questions about
            Yellowstone's volcanic system and hydrothermal features.
          </p>
        </div>

        <div className="quiz-card">
          {!quizFinished ? (
            <>
              <div className="quiz-topline">
                <span>KNOWLEDGE CHECK</span>
                <span>QUESTION {currentQuestion + 1} OF {quizQuestions.length}</span>
              </div>

              <div className="quiz-progress">
                <div
                  className="quiz-progress-fill"
                  style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                ></div>
              </div>

              <h3 className="quiz-question">{question.question}</h3>

              <div className="quiz-options">
                {question.options.map((option, index) => {
                  let optionClass = "quiz-option";

                  if (selectedAnswer !== null && index === question.answer) {
                    optionClass += " correct";
                  } else if (selectedAnswer === index) {
                    optionClass += " incorrect";
                  }

                  return (
                    <button
                      key={option}
                      className={optionClass}
                      onClick={() => chooseAnswer(index)}
                      disabled={selectedAnswer !== null}
                    >
                      <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                      <span>{option}</span>
                      {selectedAnswer !== null && index === question.answer && <span className="option-result">✓</span>}
                      {selectedAnswer === index && index !== question.answer && <span className="option-result">✕</span>}
                    </button>
                  );
                })}
              </div>

              {selectedAnswer !== null && (
                <div className="quiz-feedback">
                  <strong>{selectedAnswer === question.answer ? "Correct!" : "Not quite."}</strong>
                  <p>{question.explanation}</p>
                </div>
              )}

              <div className="quiz-bottom">
                <span>Score: {score} / {quizQuestions.length}</span>
                <button
                  className="button button-dark"
                  onClick={nextQuestion}
                  disabled={selectedAnswer === null}
                >
                  {currentQuestion === quizQuestions.length - 1 ? "See Results" : "Next Question"} →
                </button>
              </div>
            </>
          ) : (
            <div className="quiz-results">
              <span className="mini-label">YOUR RESULTS</span>
              <div className="result-score">{score}<span>/{quizQuestions.length}</span></div>
              <h3>
                {score === 5
                  ? "Outstanding exploration!"
                  : score >= 3
                    ? "Great work, geologist!"
                    : "Keep exploring!"}
              </h3>
              <p>
                You answered {score} out of {quizQuestions.length} questions correctly.
                {score === 5
                  ? " You've uncovered the science behind Yellowstone's geothermal wonders."
                  : " Review the sections above and try again to strengthen your understanding."}
              </p>
              <button className="button button-dark" onClick={restartQuiz}>
                Retake the Quiz ↻
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="closing-section">
        <div className="closing-content">
          <span className="eyebrow light-eyebrow">
            <span></span>
            THE STORY CONTINUES
          </span>
          <h2>
            Earth's interior
            <br />
            <em>is never still.</em>
          </h2>
          <p>
            Yellowstone reminds us that the planet beneath our feet is
            constantly changing. Its geysers, hot springs, and volcanic
            landscapes are windows into the powerful processes shaping Earth.
          </p>
          <a href="#home" className="button button-gold">
            Back to the beginning ↑
          </a>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <a href="#home" className="brand footer-brand">
            <span className="brand-mark">Y</span>
            <span>
              YELLOWSTONE
              <small>BENEATH THE SURFACE</small>
            </span>
          </a>
          <p>
            An educational exploration of the geological processes beneath
            Yellowstone National Park.
          </p>
          <a href="#home" className="back-top">BACK TO TOP ↑</a>
        </div>

        <div className="footer-bottom">
          <span>YELLOWSTONE BENEATH THE SURFACE</span>
          <span>EARTH SCIENCE · GEOLOGY · NATIONAL PARKS</span>
          <span>EDUCATIONAL PROJECT</span>
        </div>

        <div className="sources">
          <h3>Sources & Further Reading</h3>
          <p>
            The scientific information presented on this website is based
            primarily on educational and research resources from the
            National Park Service and the U.S. Geological Survey.
          </p>
          <ul>
            <li>
              <a href="https://www.nps.gov/yell/learn/nature/geology.htm" target="_blank" rel="noreferrer">
                National Park Service — Yellowstone Geology
              </a>
            </li>
            <li>
              <a href="https://www.nps.gov/yell/learn/nature/hydrothermal-features.htm" target="_blank" rel="noreferrer">
                National Park Service — Hydrothermal Features
              </a>
            </li>
            <li>
              <a href="https://www.nps.gov/yell/learn/kidsyouth/hydrothermal.htm" target="_blank" rel="noreferrer">
                National Park Service — Hydrothermal Features and Underground Systems
              </a>
            </li>
            <li>
              <a href="https://www.nps.gov/yell/planyourvisit/safety.htm" target="_blank" rel="noreferrer">
                National Park Service — Yellowstone Safety
              </a>
            </li>
            <li>
              <a href="https://www.usgs.gov/volcanoes/yellowstone" target="_blank" rel="noreferrer">
                U.S. Geological Survey — Yellowstone Volcano Observatory
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </main>
  );
}