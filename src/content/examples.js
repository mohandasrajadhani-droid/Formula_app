/* Worked examples. A chapter line is "# chapter id". An example line is
   formula name ;; question ;; step | step | step ;; answer ;; check
   The check is a small calculation the tests run to confirm the arithmetic ("-" if there is none). */
window.EXAMPLES=String.raw`
# c10c9
Mirror formula ;; A concave mirror has focal length 15 cm. An object is 30 cm in front of it. Where is the image? ;; f = −15 cm, u = −30 cm | 1/v = 1/f − 1/u = −1/15 + 1/30 = −1/30 | v = −30 cm ;; The image is 30 cm in front of the mirror: real, inverted and the same size. ;; near(1/(-1/15+1/30),-30)
Magnification by a mirror ;; For a mirror, u = −30 cm and v = −30 cm. Find the magnification. ;; m = −v/u = −(−30)/(−30) | m = −1 ;; m = −1: inverted and the same size. ;; near(-(-30)/(-30),-1)
Absolute refractive index ;; Light travels at 2 × 10⁸ m/s in glass. Find the refractive index of the glass. ;; n = c/v = (3 × 10⁸)/(2 × 10⁸) ;; n = 1.5 ;; near(3e8/2e8,1.5)
Lens formula ;; A convex lens has focal length 10 cm. An object is 15 cm from it. Where is the image? ;; f = +10 cm, u = −15 cm | 1/v = 1/f + 1/u = 1/10 − 1/15 = 1/30 | v = +30 cm ;; The image is 30 cm on the other side: real and inverted. ;; near(1/(1/10-1/15),30)
Magnification by a lens ;; For a lens, u = −15 cm and v = +30 cm. Find the magnification. ;; m = v/u = 30/(−15) ;; m = −2: inverted and twice the size. ;; near(30/-15,-2)
Power of a lens ;; Find the power of a convex lens of focal length 50 cm. ;; f = 50 cm = 0.5 m | P = 1/f = 1/0.5 ;; P = +2 D ;; near(1/0.5,2)
Lenses in contact ;; Lenses of power +2 D and −0.5 D are placed in contact. Find the combined power and focal length. ;; P = 2 + (−0.5) = 1.5 D | f = 1/P = 1/1.5 m ;; P = +1.5 D, f = 66.7 cm ;; near(100/1.5,66.7,0.05)
# c10c10
Lens for myopia ;; A short-sighted student can see clearly only up to 2 m. Which lens is needed? ;; Far point x = 2 m | f = −x = −2 m | P = 1/f = −0.5 D ;; A concave lens of power −0.5 D. ;; near(1/-2,-0.5)
Lens for hypermetropia ;; A long-sighted person has a near point of 1 m. Find the lens needed to read at 25 cm. ;; x = 100 cm | 1/f = 1/25 − 1/100 = 3/100 | f = 33.3 cm = 0.333 m, and P = 1/f ;; A convex lens of power +3 D. ;; near(100*(1/25-1/100),3)
Prism angles ;; A prism has angle A = 60°. A ray enters at 50° and leaves at 40°. Find the deviation. ;; i + e = A + D | D = 50 + 40 − 60 ;; D = 30° ;; near(50+40-60,30)
# c10c11
Electric current ;; A charge of 600 C flows through a bulb in 5 minutes. Find the current. ;; t = 5 × 60 = 300 s | I = Q/t = 600/300 ;; I = 2 A ;; near(600/300,2)
Charge on n electrons ;; How many electrons make a charge of 1 C? ;; n = Q/e = 1/(1.6 × 10⁻¹⁹) ;; n = 6.25 × 10¹⁸ electrons ;; near(1/1.6e-19,6.25e18)
Potential difference ;; 60 J of work moves 5 C of charge between two points. Find the potential difference. ;; V = W/Q = 60/5 ;; V = 12 V ;; near(60/5,12)
Ohm's law ;; A heater draws 5 A from a 220 V supply. Find its resistance. ;; R = V/I = 220/5 ;; R = 44 Ω ;; near(220/5,44)
Resistance of a wire ;; A wire is 2 m long with cross-section 1 × 10⁻⁶ m². Its resistivity is 1.6 × 10⁻⁸ Ω m. Find its resistance. ;; R = ρl/A = (1.6 × 10⁻⁸ × 2)/(1 × 10⁻⁶) ;; R = 0.032 Ω ;; near(1.6e-8*2/1e-6,0.032)
Resistors in series ;; Resistors of 2 Ω, 3 Ω and 5 Ω are in series across 20 V. Find the current. ;; R = 2 + 3 + 5 = 10 Ω | I = V/R = 20/10 ;; I = 2 A ;; near(20/(2+3+5),2)
Resistors in parallel ;; Resistors of 6 Ω and 3 Ω are in parallel. Find the combined resistance. ;; 1/R = 1/6 + 1/3 = 3/6 | R = 6/3 ;; R = 2 Ω, less than the smaller resistor. ;; near(1/(1/6+1/3),2)
Joule's law of heating ;; A 20 Ω heater carries 5 A for 30 s. Find the heat produced. ;; H = I²Rt = 5² × 20 × 30 ;; H = 15 000 J ;; near(25*20*30,15000)
Electric power ;; A bulb is marked 220 V, 100 W. Find the current it draws and its resistance. ;; I = P/V = 100/220 = 0.45 A | R = V²/P = 220²/100 ;; I = 0.45 A, R = 484 Ω ;; near(220*220/100,484)&&near(100/220,0.45,0.005)
Electrical energy ;; A 1000 W heater runs 2 hours a day for 30 days. Find the energy used, and the cost at ₹6 a unit. ;; E = Pt = 1 kW × 2 h × 30 = 60 kWh | Cost = 60 × 6 ;; 60 units, costing ₹360. ;; near(1*2*30*6,360)
# c10c12
Force on a conductor ;; A 0.5 m wire carries 4 A at right angles to a field of 0.2 T. Find the force. ;; F = BIl = 0.2 × 4 × 0.5 ;; F = 0.4 N ;; near(0.2*4*0.5,0.4)
Frequency and period of AC ;; The mains supply in India is 50 Hz. Find the time for one cycle. ;; T = 1/f = 1/50 ;; T = 0.02 s ;; near(1/50,0.02)
Fuse rating ;; A 2 kW kettle works on 220 V. Which fuse suits it: 5 A or 10 A? ;; I = P/V = 2000/220 = 9.1 A ;; The 10 A fuse. A 5 A fuse would melt. ;; near(2000/220,9.1,0.05)
# c10k1
Frequency ;; A tuning fork makes 2560 vibrations in 5 s. Find its frequency. ;; f = n/t = 2560/5 ;; f = 512 Hz ;; near(2560/5,512)
Wave speed ;; A sound wave has frequency 500 Hz and wavelength 0.7 m. Find its speed. ;; v = fλ = 500 × 0.7 ;; v = 350 m/s ;; near(500*0.7,350)
Echo distance ;; The echo of a clap returns from a cliff after 2 s. Sound travels at 350 m/s. How far is the cliff? ;; d = vt/2 = (350 × 2)/2 ;; d = 350 m ;; near(350*2/2,350)
Depth by SONAR ;; An ultrasound pulse returns from the sea bed in 4 s. Its speed in sea water is 1500 m/s. Find the depth. ;; d = vt/2 = (1500 × 4)/2 ;; d = 3000 m ;; near(1500*4/2,3000)
# c10k2
Lens equation ;; An object is 30 cm from a convex lens of focal length 20 cm. Where is the image? ;; u = −30 cm, f = +20 cm | 1/v = 1/f + 1/u = 1/20 − 1/30 = 1/60 | v = +60 cm ;; A real image 60 cm on the other side. ;; near(1/(1/20-1/30),60)
Image distance ;; An object is 30 cm from a convex lens of focal length 20 cm. Find v with the short formula. ;; u = −30, f = +20 | v = uf/(u + f) = (−30 × 20)/(−30 + 20) | v = −600/−10 ;; v = +60 cm ;; near(-30*20/(-30+20),60)
Magnification ;; For a lens, u = −30 cm and v = +60 cm. Find the magnification. ;; m = v/u = 60/(−30) ;; m = −2: inverted and twice the size. ;; near(60/-30,-2)
Power of a lens ;; A concave lens has focal length 25 cm. Find its power. ;; f = −25 cm = −0.25 m | P = 1/f = 1/(−0.25) ;; P = −4 D ;; near(1/-0.25,-4)
# c10k3
Speed of light ;; Red light has wavelength 7 × 10⁻⁷ m. Find its frequency. ;; f = c/λ = (3 × 10⁸)/(7 × 10⁻⁷) ;; f = 4.3 × 10¹⁴ Hz ;; near(3e8/7e-7,4.3e14,0.02e14)
# c10k4
Force on a conductor ;; A 0.2 m conductor carries 5 A at right angles to a 0.4 T field. Find the force. ;; F = BIl = 0.4 × 5 × 0.2 ;; F = 0.4 N ;; near(0.4*5*0.2,0.4)
# c10k5
Joule's law ;; A 50 Ω coil carries 2 A for 1 minute. Find the heat produced. ;; t = 60 s | H = I²Rt = 2² × 50 × 60 ;; H = 12 000 J ;; near(4*50*60,12000)
Electric power ;; A heater on 230 V draws 4 A. Find its power. ;; P = VI = 230 × 4 ;; P = 920 W ;; near(230*4,920)
Energy in units ;; A 500 W iron is used for 2 hours. How many units does it use? ;; kWh = (500 × 2)/1000 ;; 1 unit ;; near(500*2/1000,1)
Resistance from rating ;; A bulb is marked 230 V, 100 W. Find its resistance. ;; R = V²/P = 230²/100 ;; R = 529 Ω ;; near(230*230/100,529)
Fuse amperage ;; Find the working current of a 1150 W heater on 230 V. ;; I = P/V = 1150/230 ;; I = 5 A, so choose a fuse just above 5 A. ;; near(1150/230,5)
# c10k6
Transformer equation ;; A transformer has 500 primary turns and 50 secondary turns. The primary is at 230 V. Find the secondary voltage. ;; Vs/Vp = Ns/Np | Vs = 230 × 50/500 ;; Vs = 23 V: a step-down transformer. ;; near(230*50/500,23)
Power in an ideal transformer ;; A transformer takes 230 V and gives 2 A at 23 V. Find the primary current. ;; Vp × Ip = Vs × Is | Ip = (23 × 2)/230 ;; Ip = 0.2 A ;; near(23*2/230,0.2)
# c10k7
Mechanical advantage ;; A 600 N load is lifted with an effort of 150 N. Find the mechanical advantage. ;; MA = load/effort = 600/150 ;; MA = 4 ;; near(600/150,4)
Principle of levers ;; A 300 N load is 0.5 m from the fulcrum. The effort arm is 1.5 m. Find the effort. ;; Load × load arm = effort × effort arm | 300 × 0.5 = E × 1.5 | E = 150/1.5 ;; E = 100 N ;; near(300*0.5/1.5,100)
Inclined plane ;; A ramp is 5 m long and 1 m high. Find its mechanical advantage. ;; MA = l/h = 5/1 ;; MA = 5 ;; near(5/1,5)
Wheel and axle ;; A wheel of radius 30 cm turns an axle of radius 5 cm. Find the mechanical advantage. ;; MA = R/r = 30/5 ;; MA = 6 ;; near(30/5,6)
# chem-c10c1
Law behind balancing ;; Balance: Fe + H₂O → Fe₃O₄ + H₂ ;; Fe: 3 on the right, so write 3Fe | O: 4 on the right, so write 4H₂O | H: 8 on the left now, so write 4H₂ ;; 3Fe + 4H₂O → Fe₃O₄ + 4H₂ ;; -
Displacement ;; An iron nail is kept in blue copper sulphate solution. What is seen, and why? ;; Iron is more reactive than copper | Iron displaces copper from the solution | Fe + CuSO₄ → FeSO₄ + Cu ;; The solution turns pale green and brown copper coats the nail. ;; -
Redox example ;; In CuO + H₂ → Cu + H₂O, what is oxidised and what is reduced? ;; CuO loses oxygen, so it is reduced | H₂ gains oxygen, so it is oxidised ;; Copper oxide is reduced and hydrogen is oxidised. ;; -
# chem-c10c2
pH scale ;; Three solutions have pH 2, 7 and 12. Classify them. ;; pH below 7 is acidic | pH 7 is neutral | pH above 7 is basic ;; pH 2 is a strong acid, pH 7 is neutral and pH 12 is a strong base. ;; -
Neutralisation ;; Why does an antacid relieve acidity? ;; The extra acid in the stomach is hydrochloric acid | An antacid is a mild base, such as magnesium hydroxide | Base + acid → salt + water ;; The base neutralises the extra acid. ;; -
Heating baking soda ;; Why does baking soda make a cake rise? ;; On heating: 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂ | The carbon dioxide forms bubbles in the batter ;; The gas makes the cake soft and spongy. ;; -
# chem-c10c3
Reactivity series ;; Will copper react with zinc sulphate solution? ;; In the series, zinc is above copper | A metal displaces only the metals below it ;; No reaction: copper cannot displace zinc. ;; -
Thermit reaction ;; Why is aluminium used to join railway tracks? ;; Aluminium is more reactive than iron | Fe₂O₃ + 2Al → 2Fe + Al₂O₃, giving out great heat | The iron forms as a liquid ;; The molten iron flows into the gap and joins the rails. ;; -
Ionic bond ;; Show how sodium chloride forms. ;; Na (2, 8, 1) loses 1 electron and becomes Na⁺ | Cl (2, 8, 7) gains 1 electron and becomes Cl⁻ | Opposite charges attract ;; Na⁺ and Cl⁻ form the ionic compound NaCl. ;; -
# chem-c10c4
Alkanes ;; Write the formula of the alkane with 4 carbon atoms. ;; CₙH₂ₙ₊₂ with n = 4 | H atoms = 2 × 4 + 2 = 10 ;; C₄H₁₀, butane. ;; near(2*4+2,10)
Alkenes ;; Write the formula of the alkene with 3 carbon atoms. ;; CₙH₂ₙ with n = 3 | H atoms = 2 × 3 = 6 ;; C₃H₆, propene. ;; near(2*3,6)
Homologous series ;; Find the difference in molecular mass between ethane (C₂H₆) and propane (C₃H₈). ;; Ethane: 2 × 12 + 6 × 1 = 30 u | Propane: 3 × 12 + 8 × 1 = 44 u | Difference = 44 − 30 ;; 14 u, the mass of one CH₂ unit. ;; near((3*12+8)-(2*12+6),14)
Esterification ;; What forms when ethanoic acid reacts with ethanol and an acid catalyst? ;; Acid + alcohol → ester + water | CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O ;; Ethyl ethanoate, a sweet-smelling ester, and water. ;; -
# chem-c10k1
General formula: alkane ;; Write the formula of pentane. ;; Pent means 5 carbon atoms | CₙH₂ₙ₊₂: H = 2 × 5 + 2 = 12 ;; C₅H₁₂ ;; near(2*5+2,12)
IUPAC name pattern ;; Name CH₃–CH(CH₃)–CH₂–CH₃. ;; The longest chain has 4 carbons: butane | A methyl branch is on carbon 2, counted from the nearer end ;; 2-methylbutane ;; -
Position isomers ;; Give two position isomers of C₃H₈O. ;; Put –OH on an end carbon: CH₃–CH₂–CH₂–OH | Put –OH on the middle carbon: CH₃–CH(OH)–CH₃ ;; Propan-1-ol and propan-2-ol. ;; -
# chem-c10k2
Addition ;; What forms when ethene reacts with hydrogen over nickel? ;; The double bond opens | One hydrogen atom joins each carbon | CH₂=CH₂ + H₂ → CH₃–CH₃ ;; Ethane, a saturated compound. ;; -
Polymerisation ;; Name the polymer made from ethene, and one use. ;; Many ethene molecules join end to end | n CH₂=CH₂ → [–CH₂–CH₂–]ₙ ;; Polythene, used for bags and bottles. ;; -
# chem-c10k3
Electrons in a shell ;; How many electrons can the M shell hold? ;; M is the third shell, so n = 3 | 2n² = 2 × 3² ;; 18 electrons ;; near(2*3*3,18)
Order of filling ;; Write the subshell configuration of potassium (Z = 19). ;; Fill in order: 1s, 2s, 2p, 3s, 3p, then 4s before 3d | 2 + 2 + 6 + 2 + 6 = 18, leaving 1 electron for 4s ;; 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ ;; near(2+2+6+2+6+1,19)
Group of p-block ;; An element has the configuration 1s² 2s² 2p⁶ 3s² 3p⁵. Find its period and group. ;; The highest shell is 3, so period 3 | The last electron enters p, so it is in the p-block | Group = 12 + 5 outer p electrons ;; Period 3, group 17: chlorine. ;; near(12+5,17)&&near(2+2+6+2+5,17)
# chem-c10k4
Boyle's law ;; A gas has volume 4 L at 1 atm. Find its volume at 2 atm, at the same temperature. ;; P₁V₁ = P₂V₂ | 1 × 4 = 2 × V₂ ;; V₂ = 2 L ;; near(1*4/2,2)
Charles's law ;; A gas has volume 300 mL at 27 °C. Find its volume at 127 °C, at the same pressure. ;; T₁ = 27 + 273 = 300 K and T₂ = 127 + 273 = 400 K | V₂ = V₁T₂/T₁ = 300 × 400/300 ;; V₂ = 400 mL ;; near(300*(127+273)/(27+273),400)
Moles from mass ;; How many moles are in 36 g of water? ;; Molecular mass of H₂O = 2 × 1 + 16 = 18 | n = 36/18 ;; 2 moles ;; near(36/(2+16),2)
Moles from particles ;; How many molecules are in 0.5 mol of carbon dioxide? ;; Number = n × 6.022 × 10²³ = 0.5 × 6.022 × 10²³ ;; 3.011 × 10²³ molecules ;; near(0.5*6.022e23,3.011e23)
Moles from volume at STP ;; Find the volume of 2 mol of oxygen at STP. ;; Volume = n × 22.4 = 2 × 22.4 ;; 44.8 L ;; near(2*22.4,44.8)
Mass from moles ;; Find the mass of 0.5 mol of calcium carbonate, CaCO₃. ;; M = 40 + 12 + 3 × 16 = 100 g/mol | m = n × M = 0.5 × 100 ;; 50 g ;; near(0.5*(40+12+48),50)
# chem-c10k5
Displacement ;; A zinc rod is dipped in copper sulphate solution. What happens? ;; Zinc is above copper in the reactivity order | Zn + CuSO₄ → ZnSO₄ + Cu ;; The blue colour fades and copper deposits on the zinc. ;; -
Anode of a galvanic cell ;; In a zinc–copper cell, which metal is the anode, and which way do electrons flow? ;; Zinc is more reactive, so it is oxidised: Zn → Zn²⁺ + 2e⁻ | So zinc is the anode, the negative terminal ;; Electrons flow through the wire from zinc to copper. ;; -
# chem-c10k6
Reduction of haematite ;; What reduces iron oxide in the blast furnace? ;; Coke burns: C + O₂ → CO₂ | More coke reacts: CO₂ + C → 2CO | Fe₂O₃ + 3CO → 2Fe + 3CO₂ ;; Carbon monoxide is the reducing agent. ;; -
Slag formation ;; Why is limestone added to the blast furnace? ;; Limestone gives calcium oxide: CaCO₃ → CaO + CO₂ | Calcium oxide is the flux; it joins the sandy gangue, SiO₂ | CaO + SiO₂ → CaSiO₃ ;; It removes the gangue as molten slag. ;; -
# chem-c10k7
Haber process ;; In N₂ + 3H₂ ⇌ 2NH₃, how does high pressure change the yield? ;; Left side: 1 + 3 = 4 moles of gas | Right side: 2 moles of gas | High pressure favours the side with fewer moles ;; More ammonia forms. ;; -
Le Chatelier: temperature ;; Making ammonia gives out heat. What does a higher temperature do to the yield? ;; The forward reaction is exothermic | A higher temperature favours the endothermic, backward reaction ;; Less ammonia at equilibrium. A moderate 450 °C is used to keep the reaction fast. ;; -
# maths-c10c1
HCF and LCM ;; The HCF of 12 and 18 is 6. Find their LCM. ;; HCF × LCM = a × b | 6 × LCM = 12 × 18 = 216 | LCM = 216/6 ;; LCM = 36 ;; near(12*18/6,36)
HCF by primes ;; Find the HCF of 12 and 18 by prime factors. ;; 12 = 2² × 3 and 18 = 2 × 3² | Common primes with their smallest powers: 2¹ × 3¹ ;; HCF = 6 ;; near(2*3,6)&&12%6===0&&18%6===0
# maths-c10c2
Sum of zeroes ;; Find the sum and product of the zeroes of x² − 5x + 6. ;; a = 1, b = −5, c = 6 | Sum = −b/a = 5 | Product = c/a = 6 ;; Sum 5 and product 6. The zeroes are 2 and 3. ;; near(2+3,5)&&near(2*3,6)
Polynomial from its zeroes ;; Write a quadratic polynomial whose zeroes are 4 and −1. ;; Sum = 4 + (−1) = 3 | Product = 4 × (−1) = −4 | x² − (sum)x + product ;; x² − 3x − 4 ;; near(16-12-4,0)&&near(1+3-4,0)
# maths-c10c3
One solution ;; How many solutions do x + 2y = 5 and 3x − y = 1 have? ;; a₁/a₂ = 1/3 | b₁/b₂ = 2/(−1) = −2 | The two ratios are not equal ;; Exactly one solution: the lines cross. ;; !near(1/3,2/-1)
No solution ;; How many solutions do 2x + 3y = 5 and 4x + 6y = 7 have? ;; a₁/a₂ = 2/4 = 1/2 | b₁/b₂ = 3/6 = 1/2 | c₁/c₂ = 5/7, which is different ;; No solution: the lines are parallel. ;; near(2/4,3/6)&&!near(2/4,5/7)
# maths-c10c4
Quadratic formula ;; Solve 2x² − 7x + 3 = 0. ;; a = 2, b = −7, c = 3 | b² − 4ac = 49 − 24 = 25 | x = (7 ± 5)/4 ;; x = 3 or x = 1/2 ;; near(2*9-21+3,0)&&near(2*0.25-3.5+3,0)
Discriminant ;; What kind of roots does x² + 4x + 5 = 0 have? ;; D = b² − 4ac = 16 − 20 = −4 | D is negative ;; No real roots. ;; near(16-4*1*5,-4)
# maths-c10c5
nth term ;; Find the 10th term of 3, 7, 11, … ;; a = 3 and d = 7 − 3 = 4 | a₁₀ = a + 9d = 3 + 36 ;; a₁₀ = 39 ;; near(3+9*4,39)
Sum of n terms ;; Find the sum of the first 20 terms of 3, 7, 11, … ;; a = 3, d = 4, n = 20 | S = n/2 × [2a + (n − 1)d] = 10 × (6 + 76) ;; S₂₀ = 820 ;; near(20/2*(2*3+19*4),820)
First n natural numbers ;; Find 1 + 2 + 3 + … + 100. ;; S = n(n + 1)/2 = (100 × 101)/2 ;; 5050 ;; near(100*101/2,5050)
# maths-c10c6
Basic proportionality theorem ;; In triangle ABC, DE is parallel to BC. AD = 3 cm, DB = 6 cm and AE = 4 cm. Find EC. ;; AD/DB = AE/EC | 3/6 = 4/EC | EC = 4 × 6/3 ;; EC = 8 cm ;; near(4*6/3,8)
Pythagoras theorem ;; A ladder reaches 8 m up a wall with its foot 6 m from the wall. Find its length. ;; c² = a² + b² = 8² + 6² = 100 | c = √100 ;; 10 m ;; near(Math.hypot(8,6),10)
# maths-c10c7
Distance formula ;; Find the distance between (1, 2) and (4, 6). ;; d = √[(4 − 1)² + (6 − 2)²] | d = √(9 + 16) = √25 ;; 5 units ;; near(Math.hypot(4-1,6-2),5)
Section formula ;; Find the point dividing the join of (1, 2) and (7, 8) in the ratio 1 : 2. ;; m₁ = 1 and m₂ = 2 | x = (1 × 7 + 2 × 1)/3 = 3 | y = (1 × 8 + 2 × 2)/3 = 4 ;; (3, 4) ;; near((7+2)/3,3)&&near((8+4)/3,4)
Midpoint ;; Find the midpoint of (2, −3) and (6, 5). ;; x = (2 + 6)/2 = 4 | y = (−3 + 5)/2 = 1 ;; (4, 1) ;; near((2+6)/2,4)&&near((-3+5)/2,1)
# maths-c10c8
Ratios ;; In a right triangle, the side opposite angle A is 3, the adjacent side is 4 and the hypotenuse is 5. Find sin A, cos A and tan A. ;; sin A = opposite/hypotenuse = 3/5 | cos A = adjacent/hypotenuse = 4/5 | tan A = opposite/adjacent = 3/4 ;; sin A = 0.6, cos A = 0.8, tan A = 0.75 ;; near(3/5,0.6)&&near(4/5,0.8)&&near(3/4,0.75)
First identity ;; If sin A = 3/5 and A is acute, find cos A. ;; cos² A = 1 − sin² A = 1 − 9/25 = 16/25 | cos A = √(16/25) ;; cos A = 4/5 ;; near(Math.sqrt(1-9/25),4/5)
# maths-c10c9
Height from distance ;; From a point 30 m from the foot of a tower, the angle of elevation of the top is 60°. Find the height. ;; h = d tan θ = 30 × tan 60° | h = 30√3 ;; h = 51.96 m ;; near(30*Math.tan(Math.PI/3),51.96,0.01)
# maths-c10c10
Length of a tangent ;; A point is 13 cm from the centre of a circle of radius 5 cm. Find the length of the tangent from it. ;; PT = √(OP² − r²) = √(169 − 25) | PT = √144 ;; 12 cm ;; near(Math.sqrt(13*13-5*5),12)
# maths-c10c11
Length of an arc ;; Find the arc length of a sector of radius 21 cm and angle 60°. Take π = 22/7. ;; l = θ/360 × 2πr = 60/360 × 2 × 22/7 × 21 | l = 1/6 × 132 ;; 22 cm ;; near(60/360*2*22/7*21,22)
Area of a sector ;; Find the area of a sector of radius 21 cm and angle 60°. Take π = 22/7. ;; A = θ/360 × πr² = 1/6 × 22/7 × 21 × 21 | A = 1/6 × 1386 ;; 231 cm² ;; near(60/360*22/7*21*21,231)
# maths-c10c12
Cylinder ;; Find the volume of a cylinder of radius 7 cm and height 10 cm. Take π = 22/7. ;; V = πr²h = 22/7 × 7 × 7 × 10 ;; 1540 cm³ ;; near(22/7*49*10,1540)
Cone ;; Find the volume of a cone of radius 3 cm and height 7 cm. Take π = 22/7. ;; V = ⅓πr²h = 1/3 × 22/7 × 9 × 7 ;; 66 cm³ ;; near(22/7*9*7/3,66)
Slant height ;; A cone has radius 3 cm and height 4 cm. Find its slant height. ;; l = √(r² + h²) = √(9 + 16) ;; l = 5 cm ;; near(Math.hypot(3,4),5)
Sphere ;; Find the surface area of a sphere of radius 7 cm. Take π = 22/7. ;; S = 4πr² = 4 × 22/7 × 49 ;; 616 cm² ;; near(4*22/7*49,616)
# maths-c10c13
Mean, direct method ;; Class marks 5, 15 and 25 have frequencies 2, 5 and 3. Find the mean. ;; Σfx = 2 × 5 + 5 × 15 + 3 × 25 = 160 | Σf = 2 + 5 + 3 = 10 | Mean = 160/10 ;; 16 ;; near((2*5+5*15+3*25)/(2+5+3),16)
Mode ;; The modal class is 20–30 with frequency 12. The class before has 8 and the class after has 6. Find the mode. ;; l = 20, h = 10, f₁ = 12, f₀ = 8, f₂ = 6 | Mode = 20 + (12 − 8)/(24 − 8 − 6) × 10 | = 20 + 4/10 × 10 ;; 24 ;; near(20+(12-8)/(2*12-8-6)*10,24)
Link between the three ;; A distribution has mean 20 and median 22. Estimate its mode. ;; Mode = 3 × median − 2 × mean | = 66 − 40 ;; 26 ;; near(3*22-2*20,26)
# maths-c10c14
Probability ;; A die is thrown once. Find the probability of a number greater than 4. ;; Favourable outcomes: 5 and 6, so 2 | All outcomes: 6 | P = 2/6 ;; 1/3 ;; near(2/6,1/3)
Complement ;; The probability of rain tomorrow is 0.3. Find the probability of no rain. ;; P(not E) = 1 − P(E) = 1 − 0.3 ;; 0.7 ;; near(1-0.3,0.7)
# maths-c10k1
Term from the first ;; Find the 15th term of 5, 8, 11, … ;; x₁ = 5 and d = 3 | x₁₅ = 5 + 14 × 3 ;; 47 ;; near(5+14*3,47)
Difference from two terms ;; The 5th term of an arithmetic sequence is 20 and the 9th term is 36. Find the common difference. ;; d = (36 − 20)/(9 − 5) = 16/4 ;; d = 4 ;; near((36-20)/(9-5),4)
Is a number a term? ;; Is 100 a term of 4, 7, 10, …? ;; (100 − 4)/3 = 96/3 = 32, a whole number ;; Yes: it is the 33rd term. ;; near(4+(33-1)*3,100)
# maths-c10k2
Angle at the centre ;; An arc makes an angle of 80° at the centre. What angle does it make at a point on the rest of the circle? ;; Angle on the circle = half the central angle | = 80°/2 ;; 40° ;; near(80/2,40)
Cyclic quadrilateral ;; In a cyclic quadrilateral ABCD, angle A is 70°. Find angle C. ;; Opposite angles add up to 180° | C = 180° − 70° ;; 110° ;; near(180-70,110)
# maths-c10k3
First n odd numbers ;; Find 1 + 3 + 5 + … + 39. ;; 39 = 2n − 1, so n = 20 | Sum = n² = 20² ;; 400 ;; near(20*20,400)&&near(2*20-1,39)
Sum of n terms ;; Find the sum of the first 20 terms of 5, 8, 11, … ;; x₂₀ = 5 + 19 × 3 = 62 | S = 20/2 × (5 + 62) = 10 × 67 ;; 670 ;; near(20/2*(5+5+19*3),670)
Algebraic form ;; Write the algebraic form of 5, 8, 11, … ;; d = 3 and x₁ − d = 5 − 3 = 2 | xₙ = dn + (x₁ − d) ;; xₙ = 3n + 2 ;; near(3*1+2,5)&&near(3*3+2,11)
# maths-c10k4
Probability ;; A box has 3 red and 5 blue balls. One is taken without looking. Find the probability that it is red. ;; Favourable results: 3 | All results: 3 + 5 = 8 ;; 3/8 ;; near(3/(3+5),0.375)
Two choices together ;; One box has slips numbered 1 to 4 and another has slips 1 to 5. One slip is taken from each. Find the probability that both are odd. ;; Total pairs = 4 × 5 = 20 | Odd slips: 2 in the first box and 3 in the second | Pairs with both odd = 2 × 3 = 6 ;; 6/20 = 3/10 ;; near(2*3/(4*5),0.3)
# maths-c10k5
Completing the square ;; Solve x² + 6x = 16 by completing the square. ;; Half of 6 is 3, so add 3² = 9 to both sides | x² + 6x + 9 = 25, so (x + 3)² = 25 | x + 3 = 5 or −5 ;; x = 2 or x = −8 ;; near(4+12,16)&&near(64-48,16)
Quadratic formula ;; Solve x² − 5x + 6 = 0. ;; a = 1, b = −5, c = 6 | b² − 4ac = 25 − 24 = 1 | x = (5 ± 1)/2 ;; x = 3 or x = 2 ;; near(9-15+6,0)&&near(4-10+6,0)
Sum and product problem ;; Two numbers have sum 10 and product 21. Find them. ;; x² − 10x + 21 = 0 | (x − 3)(x − 7) = 0 ;; 3 and 7 ;; near(3+7,10)&&near(3*7,21)
# maths-c10k6
Length of a chord ;; Find the length of a chord with central angle 60° in a circle of radius 10 cm. ;; Chord = 2r sin (c/2) = 2 × 10 × sin 30° | = 20 × 1/2 ;; 10 cm ;; near(20*Math.sin(Math.PI/6),10)
Area of a triangle ;; Two sides of a triangle are 8 cm and 6 cm, and the angle between them is 30°. Find the area. ;; Area = ½ab sin C = ½ × 8 × 6 × sin 30° | = 24 × 1/2 ;; 12 cm² ;; near(0.5*8*6*Math.sin(Math.PI/6),12)
Height problems ;; The top of a tree is seen at 45° from a point 12 m from its foot. Find its height. ;; h = d tan θ = 12 × tan 45° = 12 × 1 ;; 12 m ;; near(12*Math.tan(Math.PI/4),12)
# maths-c10k7
Distance between two points ;; Find the distance between (2, 3) and (5, 7). ;; √[(5 − 2)² + (7 − 3)²] = √(9 + 16) ;; 5 units ;; near(Math.hypot(5-2,7-3),5)
Distance from the origin ;; How far is (6, 8) from the origin? ;; √(6² + 8²) = √100 ;; 10 units ;; near(Math.hypot(6,8),10)
# maths-c10k8
Tangent length ;; A point is 10 cm from the centre of a circle of radius 6 cm. Find the length of the tangent from it. ;; √(d² − r²) = √(100 − 36) = √64 ;; 8 cm ;; near(Math.sqrt(100-36),8)
Radius of the incircle ;; A triangle has sides 3 cm, 4 cm and 5 cm. Find the radius of its incircle. ;; It is right-angled, so area A = ½ × 3 × 4 = 6 cm² | s = (3 + 4 + 5)/2 = 6 cm | r = A/s = 6/6 ;; 1 cm ;; near((0.5*3*4)/((3+4+5)/2),1)
# maths-c10k9
Remainder ;; Find the remainder when p(x) = x² + 3x + 5 is divided by x − 2. ;; Remainder = p(2) | p(2) = 4 + 6 + 5 ;; 15 ;; near(2*2+3*2+5,15)
Factor and solution ;; Is x − 1 a factor of x² − 3x + 2? ;; p(1) = 1 − 3 + 2 = 0 ;; Yes, because p(1) = 0. ;; near(1-3+2,0)
# maths-c10k10
Chords crossing inside ;; Chords AB and CD cross at P. PA = 4 cm, PB = 6 cm and PC = 3 cm. Find PD. ;; PA × PB = PC × PD | 4 × 6 = 3 × PD ;; PD = 8 cm ;; near(4*6/3,8)
Tangent and secant ;; From a point P, a tangent PT and a line through A and B are drawn to a circle. PA = 4 cm and PB = 9 cm. Find PT. ;; PT² = PA × PB = 36 | PT = √36 ;; PT = 6 cm ;; near(Math.sqrt(4*9),6)
# maths-c10k11
Slope ;; Find the slope of the line through (1, 2) and (3, 8). ;; m = (8 − 2)/(3 − 1) = 6/2 ;; 3 ;; near((8-2)/(3-1),3)
Equation of a line ;; Write the equation of the line through (1, 2) with slope 3. ;; y − 2 = 3(x − 1) | y = 3x − 3 + 2 ;; y = 3x − 1 ;; near(3*1-1,2)
Equation of a circle ;; Write the equation of the circle with centre (2, 3) and radius 5. ;; (x − a)² + (y − b)² = r² with a = 2, b = 3, r = 5 ;; (x − 2)² + (y − 3)² = 25 ;; near(5*5,25)
# maths-c10k12
Square pyramid, slant height ;; A square pyramid has base edge 10 cm and height 12 cm. Find its slant height. ;; l² = h² + (a/2)² = 144 + 25 = 169 | l = √169 ;; l = 13 cm ;; near(Math.hypot(12,10/2),13)
Square pyramid, surface ;; A square pyramid has base edge 10 cm and slant height 13 cm. Find its total surface area. ;; Area = a² + 2al = 100 + 2 × 10 × 13 ;; 360 cm² ;; near(100+2*10*13,360)
Pyramid, volume ;; A square pyramid has base edge 10 cm and height 12 cm. Find its volume. ;; V = ⅓ × base area × height = 1/3 × 100 × 12 ;; 400 cm³ ;; near(100*12/3,400)
Cone, curved surface ;; A cone has radius 3 cm and height 4 cm. Find its curved surface area. ;; l = √(9 + 16) = 5 cm | Area = πrl = π × 3 × 5 ;; 15π cm², about 47.1 cm² ;; near(Math.PI*3*5,47.1,0.05)
# maths-c10k13
Mean ;; Find the mean of 12, 15, 18, 20 and 25. ;; Sum = 90 | Number of values = 5 ;; Mean = 18 ;; near((12+15+18+20+25)/5,18)
Median of raw data ;; Find the median of 7, 3, 9, 5 and 11. ;; In order: 3, 5, 7, 9, 11 | The middle value is the third one ;; Median = 7 ;; near([7,3,9,5,11].sort((a,b)=>a-b)[2],7)
# acc-c11b3
Straight line depreciation ;; A machine costs ₹1,10,000. Its scrap value is ₹10,000 and its useful life is 10 years. Find the yearly depreciation. ;; Depreciable amount = 1,10,000 − 10,000 = 1,00,000 | 1,00,000 ÷ 10 ;; ₹10,000 a year. ;; near((110000-10000)/10,10000)
Rate of depreciation, straight line ;; Yearly depreciation is ₹10,000 on a machine costing ₹1,10,000. Find the rate. ;; 10,000 ÷ 1,10,000 × 100 ;; 9.09% of cost. ;; near(10000/110000*100,9.0909,.001)
Written down value depreciation ;; A machine of ₹1,00,000 is depreciated at 10% on the written down value. Find the second year's charge. ;; Year 1: 10% of 1,00,000 = 10,000 | Book value = 90,000 | Year 2: 10% of 90,000 ;; ₹9,000. ;; near(100000*.9*.1,9000)
Written down value rate ;; An asset costing ₹10,000 is to reach a scrap value of ₹8,100 in 2 years. Find the rate. ;; S ÷ C = 0.81 | Square root = 0.9 | (1 − 0.9) × 100 ;; 10% a year. ;; near((1-Math.sqrt(8100/10000))*100,10)
Profit or loss on sale of an asset ;; A machine with a book value of ₹72,900 is sold for ₹80,000. Find the result. ;; 80,000 − 72,900 ;; A profit of ₹7,100. ;; near(80000-72900,7100)
# acc-c12b1
Interest on capital ;; Capital is ₹2,00,000 and interest is 8% a year. Find the interest for 9 months. ;; 2,00,000 × 8/100 × 9/12 ;; ₹12,000. ;; near(200000*.08*9/12,12000)
Interest on drawings ;; A partner draws ₹5,000 at the start of each month for a year. Interest is 12% a year. Find the interest. ;; Total drawings = 60,000 | Average months = 6.5 | 60,000 × 12/100 × 6.5/12 ;; ₹3,900. ;; near(60000*.12*6.5/12,3900)
# acc-c12b2
Sacrificing ratio ;; A and B share 3 : 2. C is admitted and the new ratio is 2 : 2 : 1. Find the sacrifice. ;; A: 3/5 − 2/5 = 1/5 | B: 2/5 − 2/5 = 0 ;; Only A sacrifices, 1/5 share. ;; near(3/5-2/5,1/5)
Gaining ratio ;; A, B and C share 3 : 2 : 1. C retires and A and B then share equally. Find the gain. ;; A: 1/2 − 3/6 = 0 | B: 1/2 − 2/6 = 1/6 ;; Only B gains, 1/6 share. ;; near(1/2-2/6,1/6)
Goodwill by average profit ;; Profits of three years are ₹40,000, ₹50,000 and ₹60,000. Value goodwill at 2 years' purchase. ;; Average = 1,50,000 ÷ 3 = 50,000 | 50,000 × 2 ;; ₹1,00,000. ;; near((40000+50000+60000)/3*2,100000)
Normal profit ;; Capital employed is ₹3,00,000 and the normal rate of return is 10%. Find the normal profit. ;; 3,00,000 × 10/100 ;; ₹30,000. ;; near(300000*.1,30000)
Super profit ;; Average profit is ₹50,000 and normal profit is ₹30,000. Find the super profit. ;; 50,000 − 30,000 ;; ₹20,000. ;; near(50000-30000,20000)
Goodwill by super profit ;; Super profit is ₹20,000. Value goodwill at 3 years' purchase. ;; 20,000 × 3 ;; ₹60,000. ;; near(20000*3,60000)
Goodwill by capitalising average profit ;; Average profit is ₹50,000, the normal rate is 10% and net assets are ₹4,20,000. Find goodwill. ;; Capitalised value = 50,000 × 100 ÷ 10 = 5,00,000 | 5,00,000 − 4,20,000 ;; ₹80,000. ;; near(50000*100/10-420000,80000)
Goodwill by capitalising super profit ;; Super profit is ₹20,000 and the normal rate is 10%. Find goodwill. ;; 20,000 × 100 ÷ 10 ;; ₹2,00,000. ;; near(20000*100/10,200000)
# acc-c12b5
Current ratio ;; Current assets are ₹3,00,000 and current liabilities ₹1,50,000. Find the current ratio. ;; 3,00,000 ÷ 1,50,000 ;; 2 : 1. ;; near(300000/150000,2)
Quick ratio ;; Current assets are ₹3,00,000, including inventory ₹1,20,000 and prepaid expenses ₹30,000. Current liabilities are ₹1,50,000. Find the quick ratio. ;; Quick assets = 3,00,000 − 1,20,000 − 30,000 = 1,50,000 | 1,50,000 ÷ 1,50,000 ;; 1 : 1. ;; near((300000-120000-30000)/150000,1)
Debt to equity ratio ;; Long-term debt is ₹4,00,000 and shareholders' funds ₹2,00,000. Find the ratio. ;; 4,00,000 ÷ 2,00,000 ;; 2 : 1. ;; near(400000/200000,2)
Proprietary ratio ;; Shareholders' funds are ₹2,00,000 and total assets ₹8,00,000. Find the ratio. ;; 2,00,000 ÷ 8,00,000 ;; 0.25 : 1, or 25%. ;; near(200000/800000,.25)
Interest coverage ratio ;; Profit before interest and tax is ₹2,40,000 and interest on long-term debt is ₹40,000. Find the coverage. ;; 2,40,000 ÷ 40,000 ;; 6 times. ;; near(240000/40000,6)
Inventory turnover ratio ;; Cost of revenue from operations is ₹6,00,000. Opening inventory is ₹80,000 and closing ₹1,20,000. Find the turnover. ;; Average inventory = 1,00,000 | 6,00,000 ÷ 1,00,000 ;; 6 times. ;; near(600000/((80000+120000)/2),6)
Trade receivables turnover ratio ;; Net credit revenue is ₹7,30,000 and average trade receivables ₹1,00,000. Find the turnover. ;; 7,30,000 ÷ 1,00,000 ;; 7.3 times. ;; near(730000/100000,7.3)
Average collection period ;; Trade receivables turnover is 7.3 times. Find the collection period. ;; 365 ÷ 7.3 ;; 50 days. ;; near(365/7.3,50)
Gross profit ratio ;; Revenue from operations is ₹8,00,000 and gross profit ₹2,00,000. Find the ratio. ;; 2,00,000 ÷ 8,00,000 × 100 ;; 25%. ;; near(200000/800000*100,25)
Operating ratio ;; Revenue is ₹8,00,000, cost of revenue ₹6,00,000 and operating expenses ₹80,000. Find the operating ratio. ;; 6,00,000 + 80,000 = 6,80,000 | 6,80,000 ÷ 8,00,000 × 100 ;; 85%. ;; near(680000/800000*100,85)
Operating profit ratio ;; The operating ratio is 85%. Find the operating profit ratio. ;; 100 − 85 ;; 15%. ;; near(100-85,15)
Net profit ratio ;; Net profit is ₹80,000 and revenue from operations ₹8,00,000. Find the ratio. ;; 80,000 ÷ 8,00,000 × 100 ;; 10%. ;; near(80000/800000*100,10)
Return on investment ;; Profit before interest and tax is ₹2,40,000 and capital employed ₹12,00,000. Find the return. ;; 2,40,000 ÷ 12,00,000 × 100 ;; 20%. ;; near(240000/1200000*100,20)
`;
