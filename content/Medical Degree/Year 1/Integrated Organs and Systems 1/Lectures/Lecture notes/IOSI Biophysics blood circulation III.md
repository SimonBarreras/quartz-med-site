---
tags: [unav, medicine, iosi, biophysics, cardiovascular, haemodynamics, viscosity, poiseuille, reynolds-number, lecture-notes]
course: IOSI (Biophysics)
topic: "Blood circulation (teaching guide programme item, cardiovascular biophysics block), session 3: real fluids in a pipe, Poiseuille flow, hydraulic resistance, laminar and turbulent flow, the Reynolds number"
lecturer: same biophysics lecturer as [[IOSI Biophysics blood circulation II]]; probably Dr Javier Burguete [verify]
transcripts: ["fluidos 3.txt"]
---
# IOSI Biophysics blood circulation III

## Sources
- [[Universidad de Navarra/Medical Degree/Year 1/Transcripts/Integrated Organs And Systems 1/fluidos 3.txt|IOSI/fluidos 3]] (automatic transcription, errors corrected). One file, the whole session: from the note about moving the workshop to "I will stop here".
- **Not the same as "fluids 3.txt"**, which was session 2 ([[IOSI Biophysics blood circulation II]]). This is the third fluids session he had announced.
- **Gaps:** the first lines are garbled (the admin note). Lines 147-162 (where he says where the friction forces are) are garbled into fragments; Simon's notes cover the point.
- **Transcription errors corrected:** "poise" ("voice"), "centipoise" ("centimetres") [verify], "Poiseuille" ("POSER 4", "fossil flows", "PASEL", "panatholic" = parabolic), "pipe" ("fire", "pile", "body"), "flow rate" ("forest", "lower rate", "footprint", "flow law"), "adhesive" ("allessive", "aggressive"), "non-slip" ("non-sleep"), "centre" ("the least", "the video", "the dimension"), "wall" ("forefront"), "radius to the fourth" ("rhythms of the data", "fourth form"), "bifurcation" ("multiplication", "amplification"), "Q3, Q1" ("U3, U1"), "81 Q1" ("81 minutes"), "current (electric)" ("electric car", "flow rate of charge"), "Ohm's law" ("almost long motion", "Ohms-Law"), "hydraulic resistance" ("thermo-way", "hemuric resistance"), "conductance" ("muscular confidence"), "stationary" ("president"), "vortices" ("vertices"), "laminar" ("laminate hole", "Lamina Hall"), "turbulent" ("turban", "true and flow", "two-point flow", "world goals"), "red cells" ("rat cells"), "valves" ("balance") [verify], "Reynolds" ("rate of number"), "density" ("raw").
- **One correction worth naming** (the same as in sessions 1 and 2): he is transcribed as concluding "the pressure **increases**" along the pipe. The argument, his next sentences and Simon's notes all say it **decreases** (P1 > P2). Read it as decreases.

## Resources
- **Simon's own handwritten notes for this session:** [[Universidad de Navarra/Medical Degree/Year 1/Integrated Organs and Systems 1/Lectures/Lecture notes/(Med And Bio Physics) Fluids III.pdf|(Med And Bio Physics) Fluids III.pdf]] (2 pages, "FLUIDS III"). Marked **[Notes]** below. No board-note PDF from the lecturer for this session is in the vault yet (sessions 1 and 2 have 2627-SOI1-FLU1/FLU2).
- Related notes: [[IOSI Biophysics blood circulation II]] (Bernoulli, friction, viscosity: the starting point), [[IOSI Biophysics blood circulation I]] (mass conservation, the four cases), [[IOSI Biophysics elasticity I]] (shear stress), [[IOSI Cardiac physiology VI arterial pressure regulation]] (Poiseuille in the clinic: catheter size, radius to the fourth power; turbulence and the Korotkoff sounds), [[IOSI Cardiac physiology V coronary circulation]] (small narrowings, large flow changes), [[IOSI Cardiac physiology VII cardiac cycle]] (valve murmurs from turbulence).

Marking: **[Notes]** = Simon's handwritten Fluids III notes. **[check]** = the lecturer conflicts with a source, or sources conflict (both given). **[verify]** = looks wrong or garbled, and no source settles it.

## Exam flags from the lecturer
- **Poiseuille's law: "you need to remember" it, "because it will appear in many, many places".**
- **"The flow rate is preserved... a very important message that you need to remember."** Friction does not reduce the flow rate in a pipe (mass conservation comes first).
- **"Remember, friction in the capillaries has nothing to do with the small velocity"**: the low velocity there is mass conservation; the pressure drop along the circulation is friction.
- **Caution: Poiseuille is a stationary solution only** ([Notes]: "Caution!!! This is a stationary solution!! Q ≠ f(t)"); the details are for the workshop.
- **Admin:** he **moved the workshop to after Christmas**, because it needs today's content. At the end: he will let them know when they find a place for it.

## 1. Recap: viscosity and the real-fluid pipe
- **Viscous shear stress** appears between two fluid elements moving at **different velocities**, proportional to that **velocity difference**. **No velocity difference, no friction.** The proportionality constant is a **property of the fluid: viscosity**.
- [Notes] **τ_viscous = η · Δv / ΔL**: the friction stress (τ), the property (η, viscosity), the cause (Δv/ΔL).
- **Unit: the poise (P)**, named after a French scientist (transcribed "Poisson" [verify]). He gave example values for water and blood ("water one centi[poise]", "blood only three") but the sentence is garbled [verify].
- **Case 1 with a real fluid** (a straight horizontal pipe):
  - **Mass conservation**: Q2 = Q1. [Notes] "Q2 cannot be reduced". Unlike a sliding body at school, which friction finally stops, a fluid in a pipe cannot lose flow rate.
  - **Energy conservation** = the **Bernoulli equation**: pressure + potential term + kinetic term = constant **without friction** ([Notes] P + ρgh + ½ρv² = const). **With friction the total decreases.** The pipe is horizontal (potential term fixed) and the flow rate cannot change (kinetic term fixed), so **the pressure must decrease**: [Notes] **P1 > P2**.
- **Applied to the body:** along the systemic circulation (arteries, arterioles, capillaries, venules, veins) **pressure decreases continuously**, reaching its **minimum when blood returns to the heart**. **The cause is friction**, "the only mechanism around".
- **The two questions from the first session are now answered:** (1) why velocity changes along the vessels: **mass conservation** (hence the very low velocity in the capillaries; not friction); (2) why pressure decreases: **friction**.

## 2. Poiseuille flow
- From case 1: **ΔP = P1 - P2 ≠ 0**, a **force due to pressure** pushing the fluid left to right, which **balances the friction** that tries to stop it.
- **Two kinds of force** ([Notes]): **cohesive forces**, responsible for **viscosity**; **adhesive forces** (fluid-wall), responsible for the **non-slip condition**.
- **Non-slip condition**: a **phenomenological** condition (no theory behind it, but experiments confirm it): the fluid layer in contact with the wall stays attached to it, so **velocity at the wall = 0**.
- **Maximum velocity at the centre** (class guess, confirmed "if you do the numbers"); intermediate points have intermediate velocities.
- **Velocity profile: parabolic** ([Notes]: "Parabola [parabolic profile] = Poiseuille flow"). The exact shape "is not important"; what matters is **zero at the wall, maximum at the centre**.
- The fluid moves like **layers**: the outer layer at rest, each inner layer faster, the core fastest.
- **Where are the friction forces?** Wherever neighbouring fluid elements move at different velocities, which is **everywhere**: [Notes] "τ_viscous are present along [the] whole pipe".

## 3. Poiseuille's law (remember it)
- For a pipe of **radius R** and **length L**, fluid of **viscosity η**, pressure difference **ΔP = P1 - P2**:

  **Q = π R⁴ ΔP / (8 η L)** ([Notes])

- **Reading it** (all intuitive except the power):
  - Bigger flow rate wanted, **bigger pressure** needed (friction).
  - **Higher viscosity, lower flow** (η in the denominator).
  - **Longer pipe, more global friction, lower flow** (L in the denominator).
  - **Bigger radius, higher flow.**
  - **The fourth power is the one thing intuition does not explain**: flow rises "very, very, very fast" with the radius.

## 4. Example: a bifurcation with branches of different radius
- One vessel divides into two branches with the **same pressure drop** across both; branch 3 has **three times the radius** of branch 1 (R3 = 3 R1) ([Notes] figure).
- Q3 = π(3R1)⁴ΔP/(8ηL) = 3⁴ × Q1, so **Q3 = 81 Q1** ([Notes]).
- So the narrow branch does **not** get one third of the flow of the wide one: it gets **1/81** (transcribed "not one over nine, it's one over ten million" [verify]).
- **Message:** at bifurcations "it's very difficult to inject blood" into the small branch; **blood prefers to stay in the main vessel**.

## 5. The electrical analogy and hydraulic resistance
| Fluid mechanics | Electricity |
|---|---|
| **Flow rate Q** | **Current I** |
| **Pressure difference ΔP** | **Potential difference ΔV** |
| Poiseuille: **ΔP = R_H · Q** | Ohm's law: **ΔV = R · I** |

- **Hydraulic resistance: R_H = 8 η L / (π R⁴)** ([Notes]): the bigger it is, the harder it is to push fluid along the pipe. It is just Poiseuille rearranged.
- Names used in physiology ([Notes]):

| | Cardiovascular system | Respiratory system |
|---|---|---|
| **8ηL / πR⁴** | **Vascular resistance** | **Airway resistance** |
| **πR⁴ / 8ηL** (the inverse) | **Vascular conductance** | **Airway conductance** |

- When a book talks about vascular (or hydraulic) resistance it means this; conductance is the reciprocal.

## 6. Caution: a stationary solution
- Everything above assumes a **stationary** state: the pushing force and friction reach **equilibrium** and the flow becomes **constant** ([Notes] **Q ≠ f(t)**).
- The human body is **not** like that: a pump that **pushes and relaxes** continuously. So **Poiseuille flow is an idealization** of the arterial flow, not the real behaviour; the detailed discussion will be in the **workshop**.

## 7. Laminar and turbulent flow
- **What happens when the velocity keeps increasing?** Does the equilibrium behaviour remain?
- **Cigarette smoke** (he is not a smoker): hot smoke rises (lower density), first in a **straight column**, accelerating; after a distance (roughly **half a metre to 60 cm**, depending on the setup) it breaks into **vortices** (swirling). **Vortices are the typical signature** of the new regime. ([Notes]: ↑v_global, swirling (vortices) = turbulent flow; below that, laminar.)
- In both regimes a **global velocity** can be defined (the smoke as a whole still rises), but:

| | **Laminar flow** | **Turbulent flow** |
|---|---|---|
| Fluid elements | Each moves **parallel to the global flow** | Each moves with velocities **not parallel** to the global flow (a global velocity still exists) |
| Picture | Fluid moving **in thin layers** ([Notes] "fluid in layers") | **Vortices** |
| Stresses | | **Very strong stresses** ([Notes]) |

- **Why the body avoids it:** strong stresses can **break red cells**. In the **cardiovascular system** turbulent flow is found **only at the heart valves** (transcribed "the balance of the heart" [verify]); **every other vessel has laminar flow**.
- **Respiratory system:** laminar everywhere **except the upper airways** (**nose and mouth**), where some regions are turbulent.

## 8. The Reynolds number
- Predicts whether a flow will be laminar or turbulent:

  **Re = U · L · ρ / η** ([Notes])

| Symbol | Meaning |
|---|---|
| **U** | Velocity of the flow: in a pipe, the **maximum or the average velocity** (he said the difference "is only a factor", number garbled [verify]) |
| **L** | Typical size of the system: in a pipe, the **radius** |
| **ρ** | **Density** of the fluid |
| **η** | **Viscosity** of the fluid |

- ρ and η are **properties of the fluid** ("no freedom with these two parameters").
- **Re > 1500: turbulent. Re < 1000: laminar.** Between 1000 and 1500 **you cannot say** what will happen. These are **indications**, not strict rules.
