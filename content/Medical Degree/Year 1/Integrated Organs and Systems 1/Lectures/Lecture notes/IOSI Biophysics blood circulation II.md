---
tags: [unav, medicine, iosi, biophysics, cardiovascular, haemodynamics, bernoulli, viscosity, energy-conservation, lecture-notes]
course: IOSI (Biophysics)
topic: "Blood circulation (teaching guide programme item, cardiovascular biophysics block), session 2: energy conservation, the Bernoulli equation and the introduction of friction"
lecturer: same biophysics lecturer as [[IOSI Biophysics statics I]]; probably Dr Javier Burguete [verify]
transcripts: ["fluids 3.txt"]
slides: ["2627-SOI1-FLU2-IP.pdf"]
---
# IOSI Biophysics blood circulation II

## Sources
- [[Universidad de Navarra/Medical Degree/Year 1/Transcripts/Integrated Organs And Systems 1/fluids 3.txt|IOSI/fluids 3]] (automatic transcription, errors corrected). One file, the whole session: from the apology about the timetable to "that's all".
- **The file name is misleading. This is the second fluids session, not the third.** In the recording he says the **third session of fluids is on Friday**, and the content picks up exactly where [[IOSI Biophysics blood circulation I]] left off. Project rule: file names are unreliable, the code comes from the content.
- **The lecturer's own board notes are in the vault** and are folded in below as **[Slides]**. He ends the class saying **"I will upload these slides to ADI"**, which is what they are.
- **Gaps:** none. The class runs continuously.
- **Transcription errors corrected:** "fluid / fluids" ("plants", "the properties", "the global circuit", "quick elements", "field elements", "the filter element"), "capillaries" ("the capitalis", "a capitalist"), "bifurcation" ("a reflucation"), "stenosis" ("an externosis"), "kinetic energy" ("genetic energy", "the negative energy"), "joules" ("yokes"), "contact forces" ("convex forces"), "liquids" ("lignis"), "adhesive forces" ("paddressing boxes", "adhescent forces"), "cohesive forces" ("coalescent forces", "covency forces", "co-pacificosis", "passive forces"), "shear stress" ("a series", "seerousness", "a forced ceiling"), "solid" ("a sonic material"), "viscosity" ("the discussion", "the capacity", "the skin"), "eta" ("theta": see section 8), "ADI" ("add in"), "work" ("our work", "the walk", "a mile"), "velocity v2 / pressure P2" (run together as "d2", "t2", "B1-B2-B10", "p1 plus 1"), "Pascal principle" ("this Pascal principle"), "the venae cavae" ("the government" [verify], section 9), "San Francisco Javier" ("Nevada, San Francisco Javier": the holiday, not a place).
- **One correction worth naming, the same kind as in session 1:** his very last sentence reads "the pressure is the parameter that increases when you are in the system". This contradicts the whole argument he has just made and his own earlier sentence, "pressure needs to decrease along a [vessel] when you have friction". **Read it as decreases.**
- **Transcription errors not settled:** see the [verify] items in sections 7 and 9.

## Resources
- Board notes: vault [[Universidad de Navarra/Medical Degree/Year 1/Integrated Organs and Systems 1/Lectures/Lecture Slides/2627-SOI1-FLU2-IP.pdf|2627-SOI1-FLU2-IP.pdf]] (10 pages, handwritten, no text layer; "S p" below). Page map: **p1** case 2 revisited and the rise in kinetic energy, **p2** the work argument and the search for forces, **p3** the contact forces and the displacement, **p4** the derivation of W = (P1-P2)V and W = ΔEk, **p5** substituting M = ρV and reaching the Bernoulli equation, **p6** applying it to a horizontal narrowing, **p7** where the friction forces come from (adhesive and cohesive), **p8** shear stress on a solid, on an ideal fluid and on a real fluid, **p9** the definition of viscosity, **p10** case 1 with a real fluid.
- Lucía (IOS I, previous year; project doc notes/IOS1_notes.txt): mechanical energy and the Bernoulli equation, PDF p. 27 onwards (the section announced at the end of [[IOSI Biophysics blood circulation I]]).
- Textbook in the vault: [[Universidad de Navarra/Medical Degree/Year 1/Integrated Organs and Systems 1/Lectures/Lecture notes/(Med And Bio Physics).pdf|(Med And Bio Physics).pdf]] (not used for this note).
- Related notes: [[IOSI Biophysics blood circulation I]] (mass conservation, the effective area, and the closing question this session answers), [[IOSI Biophysics elasticity I]] (normal and shear stresses), [[IOSI Cardiac physiology IV cardiac output regulation and venous return]] (the pressure and velocity curves along the circulation, from the physiology side).

Marking: **[Slides]** = the lecturer's board notes for this session. **[Lucía]** = Lucía's IOS I notes. **[check]** = the lecturer conflicts with a source, or sources conflict (both given). **[verify]** = looks wrong or garbled, and no source settles it.

## Exam flags from the lecturer
- **The one thing he asked them to take away: "the pressure is doing work. The pressure cannot be considered as something that is passive."** He said the derivation itself may be complex, but this is the point (section 5).
- **"Pressure for a fluid can be considered as a reservoir of energy": you can obtain energy from the pressure, or increase the pressure using the other terms** (section 5).
- **The two master equations of the whole block: mass conservation (the flow rate is constant) and energy conservation (the Bernoulli equation).** "These are two equations very important" (section 6).
- **"Please remember: viscosity and density are two completely different things."** He said many people wrongly attribute the behaviour of honey to its density (section 8).
- **The subtlety in the definition of a fluid, which he set up as a puzzle:** a fluid **cannot resist shear stress at rest**, but a **real** fluid **can** resist it in a **dynamic** situation (section 7).
- Admin: this session was moved to the slot just before lunch on the Monday, because **Thursday is a holiday (San Francisco Javier)**, the **third fluids session is on Friday**, and **next week there are two workshops**. **He said he would upload the slides to ADI.**

## 1. Recap of session 1
- **Mass conservation:** the **flow rate has to be preserved** as blood moves from one vessel into others.
- **What decides the velocity is not the diameter of a single vessel but the total area of the whole set of vessels** at that level.
- **New word he introduced for that level: the generation.** Each **bifurcation** produces a new generation: **the first generation is the aorta**, then the larger arteries, then smaller arteries, and so on. He noted this **will be very relevant for the airways in the lung**.
- **The four cases analysed last time:** a **single vessel**, a **stenosis**, a **bifurcation**, and **the aorta to the capillaries** ([[IOSI Biophysics blood circulation I]], sections 7 to 9).

## 2. Case 2 revisited: the energy problem [S p1]
- The setup: a **horizontal vessel with a large diameter** that **suddenly narrows**; point 1 before, point 2 after.
- **From mass conservation** [S p1]: **Q1 = Q2**, so **A1 v1 = A2 v2**, so **v2 = v1 (A1 / A2)**, and therefore **v2 > v1**. **The velocity increases.**
- **The point he says was not highlighted last time:** a **mass M of fluid is actually moving** from the wide side to the narrow side. Its kinetic energy is **½ M v1²** at point 1 and **½ M v2²** at point 2 [S p1]. Since v2 > v1, **the kinetic energy increases** [S p1].
- **The question of the day: where is this energy coming from?** **"There is no possibility to create this energy from nowhere. That's impossible."**

## 3. The argument: if the energy rose, work was done [S p2]
- **[S p2] writes it as: ΔEk = Ek2 - Ek1 ≠ 0**, and underneath, **this is only possible if there is W**, work.
- **So: look for forces** [S p2], and since **there is no gravity in this idealisation (g = 0)** [S p2], the only candidates are **contact forces** [S p2]: something pushing the fluid from one side to the other. (Gravity is relaxed later in the same session, section 5.)
- **A student proposed** that the smaller area gives a **higher rate of collisions between particles**, and that this is the force. **He said no**, and that the real reason is a **difference of pressure** between the two sides.
- **A second student asked whether a smaller volume does not simply mean a higher pressure.** **He said that is true for gases, for a compressible material, but not here**: blood is **incompressible**, so **the density and the volume of the material do not change**.

## 4. Finding the contact forces [S p3]
- **The wall forces can be ruled out by symmetry.** A force from the wall at the top is matched by **an identical force at the bottom**, because **there is symmetry around the vessel**, and the two act in **opposite directions**. **[S p3] marks them Fw and rings the conclusion: their total is zero.**
- **That leaves two forces: F1 on the left face and F2 on the right face** [S p3].
- **Where they come from:** this piece of vessel is **part of a larger system**. There is **fluid on the left at pressure P1** and **fluid on the right at pressure P2**, and **a fluid touching a fluid exerts a force**, by the **Pascal principle** of the previous session.
- **[S p3] writes them: F1 = P1 A1 and F2 = P2 A2.**
- He flagged this as **one of the few places where he does derive the expression in full**, "because I think it is important for you to realise where this pressure is coming from".

## 5. The derivation, and the Bernoulli equation [S p3-5]
### 5a. The work done [S p3-4]
- **Work needs a displacement:** a force does work **only when it acts along a distance**, so the displacement of the fluid has to be analysed.
- **[S p3] draws it:** the fluid at point 1 advances a distance **ΔL1**, injecting a **volume V** into the system; at point 2 **the same volume V leaves**, over a distance **ΔL2**. The vessel between them is marked **filled with blood**.
- **Signs:** the left term is **positive**, because that force **pushes and accelerates the fluid**; the right term is **negative**, because it **opposes** the motion.
- **[S p4] carries the algebra:**
  - **W = F1 ΔL1 - F2 ΔL2 = P1 A1 ΔL1 - P2 A2 ΔL2**
  - **A ΔL is the volume** (the base of the cylinder times its height), and both are marked **V** on the slide
  - **W = (P1 - P2) V**
- **This is the work done by the only contact force able to modify the energy of the blood**, so it must equal the change in kinetic energy: **W = ΔEk**, that is **(P1 - P2) V = ½ M v2² - ½ M v1²** [S p4].

### 5b. Removing the volume, and the result [S p5]
- **Substitute M = ρ V**, with **ρ the density** [S p5]. **The volume then appears on both sides and cancels** [S p5, struck through in green].
- **"That is important, because the result does not depend on the volume."**
- **[S p5] then writes the result in three steps:**
  - **P1 + ½ ρ v1² = P2 + ½ ρ v2²**
  - **P + ½ ρ v² = constant**
  - **and with gravity: P + ½ ρ v² + ρ g h = constant**, ringed and labelled **Bernoulli equation**, with **energy conservation** written beside it.

### 5c. What he wants remembered from it
- **"The pressure is doing work. The pressure cannot be considered as something that is passive."**
- **The comparison with school mechanics:** in those problems (a body moving from one height to another, going down a hill) you were told that the **mechanical energy is constant** and that there were **two** terms, **kinetic and potential**. **Here there are three: kinetic, potential, and pressure.**
- **"Pressure for a fluid is something that can be considered as a reservoir for energy."** You can **obtain energy from the pressure**, or **increase the pressure by using the other terms**.

## 6. Back to the narrowing: why the pressure falls [S p6]
- **[S p6] applies Bernoulli to a horizontal vessel**, so **the ρ g h terms are equal on both sides and cancel** (struck through and labelled **horizontal**).
- **Result: P2 = P1 + ½ ρ (v1² - v2²)** [S p6].
- **Mass conservation already gave v2 > v1** [S p6, ringed], so the bracket is **negative** and therefore **P2 < P1** [S p6, ringed].
- **The conclusion: moving from a large-diameter section to a small-diameter section, the pressure has to decrease.**
- **The two equations he wants held together:** **mass conservation**, the flow rate is constant, and **energy conservation**, the Bernoulli equation.
- **His aside:** aeroplanes fly on this same discussion, and "we could discuss it with you for two hours".

## 7. Introducing friction [S p7-8]
### 7a. Where the friction forces come from [S p7]
- **Both equations so far were derived without friction**: the fluid had **no interaction with other materials**. Now: **what happens if the fluid does interact, so that energy can be lost?**
- **[S p7] takes case 1 again** and divides the volume into **small droplets**, then sorts every force between them into **two categories**:

| | Between what | What it explains |
|---|---|---|
| **Adhesive forces** | **Between the fluid and another material**, for instance the vessel wall | **Surface tension**, which he said is **introduced in the respiratory system, not today** |
| **Cohesive forces** | **Between the droplets of the fluid itself** | **Viscosity**, and also surfaces |

### 7b. Shear stress in three scenarios [S p8]
He went back to the **definition of a fluid**, written at the top of [S p8]: **a material that cannot resist shear stress at rest**. A **shear stress** is **a force on the top side pointing one way and a force on the bottom side pointing the other**.

| Scenario [S p8] | What happens |
|---|---|
| **Solid** | **It resists.** There is a **small deformation**: the top layer of atoms displaces one way and the bottom layer the other, so the shape becomes **slanted** **[verify]** (the transcript's word for the resulting shape is garbled; [S p8] draws a **parallelogram**). **The final velocity is zero** |
| **Fluid without cohesive forces** (ideal, not real) | His example: a **container of alcohol** with **something floating on the surface** being pulled sideways. The fluid starts moving, and **nothing can balance the external force** [S p8], so the **velocity keeps increasing and increasing** |
| **Real fluid, with cohesive forces** | The **top layer moves**, and it **drags the layer below it, which moves the same way but more slowly**, and so on downwards, until the **bottom layer, which is at rest**. **The whole volume moves, and friction forces appear** [S p8] between the layers. On the floating element the friction acts **backwards**, so that **the total force becomes zero and the velocity becomes constant** [S p8, both ringed] |

- **The resolution of the puzzle, written on [S p8] as dynamic equilibrium:** a fluid **cannot resist shear stress at rest**, but **a real fluid can resist shear stress in a dynamic situation**, where the velocity settles to a constant.

## 8. Viscosity [S p9]
- **[S p9] draws two fluid elements** separated by a distance **ΔL**, moving at **v1** and **v2**, with the **cohesive forces** between them.
- **The definition: τ(friction) = η (Δv / ΔL)**, where **η**, which he named **eta**, is **the viscosity** [S p9]. (The transcript has him say "theta"; the slide writes **eta**.)
- **The two points he asked them to remember:**
  1. **There must be a separation between the elements**, that is a velocity gradient.
  2. **Friction appears only if the elements move at different velocities.** If they move together, **there is no friction, whatever the value of the viscosity.**
- **Viscosity is a property of the fluid.**
- **"Viscosity has nothing to do with density"** [S p9 writes **viscosity ≠ density**]. His figures: **honey has a viscosity perhaps a thousand times that of water**, while **the density of honey is comparable to the density of water**. **"Many people say that the behaviour of honey is because the density is high. It is not."**

## 9. Case 1 with a real fluid: why pressure falls along a uniform vessel [S p10]
- **The setup** [S p10]: a vessel of **constant radius**, **R = constant**, now with **viscosity ≠ 0**, that is a **real fluid**. Fluid enters at v1 and leaves at v2.
- **The question he put to the class: is v2 lower, the same, or higher than v1?** **The class answered lower.**
- **The answer: the same.** **Mass conservation is the first condition.** If the velocity leaving were smaller, **less fluid would leave than enters**, so it would have to **accumulate somewhere**, and that is **impossible in a fixed volume with an incompressible fluid**. **"The velocity cannot decrease."**
- **A student suggested that friction turns some energy into heat.** **He agreed that is right**, and completed it: **the energy that is dissipated has to come from somewhere, and it cannot come from the kinetic energy, which cannot change. So it comes from the pressure.**
- **Therefore: with friction, the pressure decreases along the vessel**, even though the vessel's diameter is constant.
- **The payoff, which he flagged for Friday:** this is why **the pressure is highest in the aorta and decreases continuously along the whole systemic circulation** until it reaches **the venae cavae [verify]** (the word is garbled in the transcript). Compare the curves in [[IOSI Biophysics blood circulation I]], section 3.
- **His closing phrasing of the three-term picture:** you are used to thinking **kinetic plus potential energy is constant**; here it is **pressure plus kinetic plus potential**, and **when the kinetic term cannot change, the pressure is the only one that can.**
