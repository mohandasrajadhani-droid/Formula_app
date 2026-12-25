/* Same format as physics.js. An optional 4th field is the spoken wording. */
window.SHEETS=window.SHEETS||{};SHEETS.C=String.raw`
# 10 | C | 1 | Chemical reactions and equations
Law behind balancing ;; \text{mass of reactants}=\text{mass of products} ;; So each element has the same number of atoms on both sides.
Burning magnesium ;; \ce{2Mg + O2 -> 2MgO} ;; Combination reaction. White ash is magnesium oxide.
Slaking of lime ;; \ce{CaO + H2O -> Ca(OH)2} ;; Combination and exothermic. Quicklime becomes slaked lime.
Heating limestone ;; \ce{CaCO3 ->[heat] CaO + CO2} ;; Thermal decomposition, endothermic.
Heating ferrous sulphate ;; \ce{2FeSO4 ->[heat] Fe2O3 + SO2 + SO3} ;; Green crystals first lose water, then turn brown.
Heating lead nitrate ;; \ce{2Pb(NO3)2 ->[heat] 2PbO + 4NO2 + O2} ;; Brown fumes are nitrogen dioxide.
Electrolysis of water ;; \ce{2H2O ->[electricity] 2H2 + O2} ;; Hydrogen and oxygen form in the volume ratio 2 to 1.
Light on silver chloride ;; \ce{2AgCl ->[sunlight] 2Ag + Cl2} ;; Photolytic decomposition. White solid turns grey.
Displacement ;; \ce{Fe + CuSO4 -> FeSO4 + Cu} ;; Blue solution turns pale green.
Double displacement ;; \ce{Na2SO4 + BaCl2 -> BaSO4 + 2NaCl} ;; White precipitate is barium sulphate.
Redox example ;; \ce{CuO + H2 ->[heat] Cu + H2O} ;; Copper oxide is reduced; hydrogen is oxidised.
# 10 | C | 2 | Acids, bases and salts
Acid with metal ;; \ce{Zn + H2SO4 -> ZnSO4 + H2} ;; Acid + metal gives salt + hydrogen.
Zinc with a base ;; \ce{2NaOH + Zn -> Na2ZnO2 + H2} ;; Forms sodium zincate.
Acid with a carbonate ;; \ce{Na2CO3 + 2HCl -> 2NaCl + H2O + CO2} ;; Acid + carbonate gives salt, water and carbon dioxide.
Lime water test ;; \ce{Ca(OH)2 + CO2 -> CaCO3 + H2O} ;; Milkiness shows carbon dioxide.
Neutralisation ;; \ce{NaOH + HCl -> NaCl + H2O} ;; Acid + base gives salt + water.
Acid in water ;; \ce{HCl + H2O -> H3O+ + Cl-} ;; Acids give hydronium ions only in water.
pH scale ;; \text{acid}<7,\quad\text{neutral}=7,\quad\text{base}>7 ;; Lower pH means more hydrogen ions.
Chlor-alkali process ;; \ce{2NaCl + 2H2O -> 2NaOH + Cl2 + H2} ;; Chlorine at the anode, hydrogen at the cathode.
Bleaching powder ;; \ce{2Ca(OH)2 + 2Cl2 -> Ca(ClO)2 + CaCl2 + 2H2O} ;; Chlorine on dry slaked lime. The current NCERT book gives Ca(ClO)2 as the formula and notes that the real composition is complex. Older books write CaOCl2.
Making baking soda ;; \ce{NaCl + H2O + CO2 + NH3 -> NH4Cl + NaHCO3} ;; Sodium hydrogencarbonate.
Heating baking soda ;; \ce{2NaHCO3 ->[heat] Na2CO3 + H2O + CO2} ;; The gas makes cakes rise.
Washing soda ;; \ce{Na2CO3 + 10H2O -> Na2CO3*10H2O} ;; Sodium carbonate decahydrate.
Plaster of Paris ;; \ce{CaSO4*2H2O ->[373 K] CaSO4*\frac12H2O + \frac32H2O} ;; Gypsum loses water on heating. ;; C A S O 4 dot 2 H 2 O gives, at 373 kelvin, C A S O 4 dot half H 2 O plus one and a half H 2 O
# 10 | C | 3 | Metals and non-metals
Metal with oxygen ;; \ce{4Al + 3O2 -> 2Al2O3} ;; Metal oxides are mostly basic. Aluminium oxide is amphoteric.
Amphoteric oxide with acid ;; \ce{Al2O3 + 6HCl -> 2AlCl3 + 3H2O} ;; Behaves as a base here.
Amphoteric oxide with base ;; \ce{Al2O3 + 2NaOH -> 2NaAlO2 + H2O} ;; Behaves as an acid here; forms sodium aluminate.
Metal with cold water ;; \ce{2Na + 2H2O -> 2NaOH + H2} ;; Violent; hydrogen may catch fire.
Metal with steam ;; \ce{3Fe + 4H2O -> Fe3O4 + 4H2} ;; Red-hot iron and steam.
Reactivity series ;; \ce{K} > \ce{Na} > \ce{Ca} > \ce{Mg} > \ce{Al} > \ce{Zn} > \ce{Fe} > \ce{Pb} > \ce{H} > \ce{Cu} > \ce{Hg} > \ce{Ag} > \ce{Au} ;; A metal displaces those after it from solution. ;; from most to least reactive: potassium, sodium, calcium, magnesium, aluminium, zinc, iron, lead, hydrogen, copper, mercury, silver, gold
Roasting ;; \ce{2ZnS + 3O2 ->[heat] 2ZnO + 2SO2} ;; Sulphide ore heated in excess air.
Calcination ;; \ce{ZnCO3 ->[heat] ZnO + CO2} ;; Carbonate ore heated in limited air.
Reduction with carbon ;; \ce{ZnO + C -> Zn + CO} ;; For metals in the middle of the series.
Thermit reaction ;; \ce{Fe2O3 + 2Al -> 2Fe + Al2O3} ;; Molten iron joins railway tracks.
Ionic bond ;; \ce{Na -> Na+ + e-},\quad\ce{Cl + e- -> Cl-} ;; Metal loses electrons, non-metal gains them.
# 10 | C | 4 | Carbon and its compounds
Alkanes ;; \ce{C_nH_{2n+2}} ;; Single bonds only. Example: methane. ;; C n H 2 n plus 2
Alkenes ;; \ce{C_nH_{2n}} ;; One double bond. Example: ethene. ;; C n H 2 n
Alkynes ;; \ce{C_nH_{2n-2}} ;; One triple bond. Example: ethyne. ;; C n H 2 n minus 2
Homologous series ;; \text{difference}=\ce{CH2}=14\ \text{u} ;; Between neighbouring members.
Combustion ;; \ce{CH4 + 2O2 -> CO2 + 2H2O} ;; Heat and light are given out.
Oxidation of ethanol ;; \ce{CH3CH2OH ->[alkaline KMnO4] CH3COOH} ;; Forms ethanoic acid.
Addition of hydrogen ;; \ce{CH2=CH2 + H2 ->[Ni] CH3-CH3} ;; Turns vegetable oil into fat.
Substitution ;; \ce{CH4 + Cl2 ->[sunlight] CH3Cl + HCl} ;; Chlorine replaces hydrogen.
Ethanol with sodium ;; \ce{2C2H5OH + 2Na -> 2C2H5ONa + H2} ;; Forms sodium ethoxide.
Dehydration of ethanol ;; \ce{C2H5OH ->[conc. H2SO4, 443 K] CH2=CH2 + H2O} ;; Forms ethene. ;; C 2 H 5 O H gives, with hot concentrated sulphuric acid at 443 kelvin, C H 2 double bond C H 2 plus H 2 O
Esterification ;; \ce{CH3COOH + C2H5OH -> CH3COOC2H5 + H2O} ;; Needs an acid catalyst. Esters smell sweet.
Saponification ;; \ce{CH3COOC2H5 + NaOH -> C2H5OH + CH3COONa} ;; Basis of soap making.
Ethanoic acid with baking soda ;; \ce{CH3COOH + NaHCO3 -> CH3COONa + H2O + CO2} ;; Brisk bubbles show the acid.
# 10 | K | 1 | Nomenclature of organic compounds and isomerism
General formula: alkane ;; \ce{C_nH_{2n+2}} ;; Name ends in -ane. ;; C n H 2 n plus 2
General formula: alkene ;; \ce{C_nH_{2n}} ;; Name ends in -ene. Cycloalkanes share this formula. ;; C n H 2 n
General formula: alkyne ;; \ce{C_nH_{2n-2}} ;; Name ends in -yne. ;; C n H 2 n minus 2
Alkyl group ;; \ce{-C_nH_{2n+1}} ;; Methyl, ethyl, propyl and so on. ;; C n H 2 n plus 1
IUPAC name pattern ;; \text{branch position}+\text{branch name}+\text{word root}+\text{suffix} ;; Number the longest chain to give the branch the lowest number.
Functional groups ;; \begin{aligned}\ce{-OH}&:\text{alcohol (-ol)}\\\ce{-COOH}&:\text{carboxylic acid (-oic acid)}\\\ce{-CHO}&:\text{aldehyde (-al)}\\\ce{-CO-}&:\text{ketone (-one)}\\\ce{-O-}&:\text{ether (alkoxy)}\end{aligned} ;; They decide the chemical properties. ;; O H is alcohol, C O O H is carboxylic acid, C H O is aldehyde, C O is ketone, and O between two carbons is ether
Chain isomers ;; \ce{C4H10}:\ \text{butane, 2-methylpropane} ;; Different carbon chains.
Position isomers ;; \ce{C3H8O}:\ \text{propan-1-ol, propan-2-ol} ;; Same group, different place.
Functional isomers ;; \ce{C2H6O}:\ \text{ethanol, methoxymethane} ;; Same formula, different functional group.
# 10 | K | 2 | Chemical reactions of organic compounds
Substitution ;; \ce{CH4 + Cl2 ->[sunlight] CH3Cl + HCl} ;; Goes on step by step up to carbon tetrachloride.
Addition ;; \ce{CH2=CH2 + H2 ->[Ni] CH3-CH3} ;; Unsaturated becomes saturated.
Addition of hydrogen chloride ;; \ce{CH2=CH2 + HCl -> CH3-CH2Cl} ;; Forms chloroethane.
Polymerisation ;; n\,\ce{CH2=CH2}\to\ce{[-CH2-CH2-]_n} ;; Ethene to polythene. ;; n molecules of ethene join to give polythene
Combustion ;; \ce{CH4 + 2O2 -> CO2 + 2H2O} ;; Complete burning in enough oxygen.
Thermal cracking ;; \ce{C3H8 ->[heat] CH4 + C2H4} ;; Big molecules split when heated without air.
Making methanol ;; \ce{CO + 2H2 ->[catalyst] CH3OH} ;; Methanol is poisonous.
Fermentation of glucose ;; \ce{C6H12O6 ->[zymase] 2C2H5OH + 2CO2} ;; Dilute ethanol called wash is about 8 to 10 percent.
Making ethanoic acid ;; \ce{CH3OH + CO ->[catalyst] CH3COOH} ;; Industrial method.
Esterification ;; \ce{CH3COOH + C2H5OH -> CH3COOC2H5 + H2O} ;; Forms ethyl ethanoate, with a fruity smell.
# 10 | K | 3 | Periodic table and electronic configuration
Electrons in a shell ;; 2n^2 ;; n = shell number. K 2, L 8, M 18, N 32.
Electrons in subshells ;; s=2,\ p=6,\ d=10,\ f=14 ;; Maximum in each.
Order of filling ;; 1s<2s<2p<3s<3p<4s<3d<4p ;; 4s fills before 3d.
Period number ;; \text{period}=\text{highest shell number} ;; From the electronic configuration.
Group of s-block ;; \text{group}=\text{number of outer s electrons} ;; Groups 1 and 2.
Group of p-block ;; \text{group}=12+\text{outer p electrons} ;; Groups 13 to 18. Helium is an exception.
Group of d-block ;; \text{group}=\text{outer s}+\text{inner d electrons} ;; Groups 3 to 12.
Stable exceptions ;; \ce{Cr}:3d^5\,4s^1,\quad\ce{Cu}:3d^{10}\,4s^1 ;; Half-filled and full d subshells are more stable. ;; chromium: 3 d 5, 4 s 1; copper: 3 d 10, 4 s 1
# 10 | K | 4 | Gas laws and mole concept
Boyle's law ;; P\propto\frac1V,\quad P_1V_1=P_2V_2 ;; Temperature and mass constant.
Charles's law ;; V\propto T,\quad\frac{V_1}{T_1}=\frac{V_2}{T_2} ;; Pressure and mass constant. T in kelvin.
Avogadro's law ;; V\propto n ;; Temperature and pressure constant.
Celsius to kelvin ;; T=t+273 ;; Always change to kelvin first.
Combined gas equation ;; \frac{P_1V_1}{T_1}=\frac{P_2V_2}{T_2} ;; Fixed mass of gas.
Ideal gas equation ;; PV=nRT ;; R = universal gas constant.
Moles from mass ;; n=\frac{\text{mass in grams}}{\text{gram molecular mass}} ;; For atoms, use gram atomic mass.
Moles from particles ;; n=\frac{\text{number of particles}}{6.022\times10^{23}} ;; Avogadro number.
Moles from volume at STP ;; n=\frac{\text{volume in litres}}{22.4} ;; STP: 273 K and 1 atm.
Mass from moles ;; m=n\times M ;; M = molar mass in g/mol.
# 10 | K | 5 | Electrochemistry
Reactivity order ;; \ce{K} > \ce{Na} > \ce{Ca} > \ce{Mg} > \ce{Al} > \ce{Zn} > \ce{Fe} > \ce{Pb} > \ce{H} > \ce{Cu} > \ce{Ag} > \ce{Au} ;; A higher metal displaces a lower one from solution. ;; from most to least reactive: potassium, sodium, calcium, magnesium, aluminium, zinc, iron, lead, hydrogen, copper, silver, gold
Displacement ;; \ce{Zn + CuSO4 -> ZnSO4 + Cu} ;; Blue colour fades.
Anode of a galvanic cell ;; \ce{Zn -> Zn^2+ + 2e-} ;; Oxidation. Negative terminal; the more reactive metal.
Cathode of a galvanic cell ;; \ce{Cu^2+ + 2e- -> Cu} ;; Reduction. Positive terminal.
Overall cell reaction ;; \ce{Zn + Cu^2+ -> Zn^2+ + Cu} ;; Chemical energy to electrical energy.
Molten salt: anode ;; \ce{2Cl- -> Cl2 + 2e-} ;; In electrolysis the anode is positive.
Molten salt: cathode ;; \ce{Na+ + e- -> Na} ;; In electrolysis the cathode is negative.
Brine electrolysis ;; \ce{2NaCl + 2H2O -> 2NaOH + H2 + Cl2} ;; Hydrogen at the cathode, chlorine at the anode.
# 10 | K | 6 | Metals
Calcination ;; \ce{ZnCO3 ->[heat] ZnO + CO2} ;; Heating in limited air, below the melting point.
Roasting ;; \ce{2Cu2S + 3O2 ->[heat] 2Cu2O + 2SO2} ;; Heating in a current of air, below the melting point.
Burning coke in the blast furnace ;; \ce{C + O2 -> CO2} ;; Exothermic.
Making carbon monoxide ;; \ce{CO2 + C -> 2CO} ;; Endothermic.
Reduction of haematite ;; \ce{Fe2O3 + 3CO -> 2Fe + 3CO2} ;; Carbon monoxide is the reducing agent.
Limestone splits ;; \ce{CaCO3 ->[heat] CaO + CO2} ;; Calcium oxide is the flux.
Slag formation ;; \ce{CaO + SiO2 -> CaSiO3} ;; Flux + gangue gives slag.
Alumina: cathode ;; \ce{Al^3+ + 3e- -> Al} ;; Hall–Heroult process, with cryolite.
Alumina: anode ;; \ce{2O^2- -> O2 + 4e-} ;; Oxygen burns away the carbon anode.
# 10 | K | 7 | Some compounds of industrial importance
Haber process ;; \ce{N2 + 3H2 <=> 2NH3} ;; Iron catalyst, about 450 °C, 200 atm. Forward reaction is exothermic.
Ammonia in the laboratory ;; \ce{2NH4Cl + Ca(OH)2 -> CaCl2 + 2H2O + 2NH3} ;; Dried with quicklime.
Ammonia in water ;; \ce{NH3 + H2O -> NH4OH} ;; Basic solution.
Ammonia with hydrogen chloride ;; \ce{NH3 + HCl <=> NH4Cl} ;; Thick white fumes. Reverses on heating.
Contact process, step 1 ;; \ce{S + O2 -> SO2} ;; Burning sulphur.
Contact process, step 2 ;; \ce{2SO2 + O2 <=> 2SO3} ;; Vanadium pentoxide catalyst, 450 °C.
Contact process, step 3 ;; \ce{SO3 + H2SO4 -> H2S2O7} ;; Forms oleum.
Contact process, step 4 ;; \ce{H2S2O7 + H2O -> 2H2SO4} ;; Oleum diluted to sulphuric acid.
Le Chatelier: pressure ;; \text{high pressure}\to\text{side with fewer gas moles} ;; No effect if the moles of gas are equal. ;; high pressure favours the side with fewer gas moles
Le Chatelier: temperature ;; \text{high temperature}\to\text{endothermic side} ;; A catalyst only speeds up reaching equilibrium. ;; high temperature favours the endothermic side
Test for sulphate ;; \ce{BaCl2 + Na2SO4 -> BaSO4 + 2NaCl} ;; White precipitate, insoluble in dilute hydrochloric acid.
# 11 | B | 1 | Some basic concepts of chemistry
Density ;; \rho=\frac mV ;; Unit: g/mL or kg/m³.
Moles from mass ;; n=\frac mM ;; M = molar mass in g/mol.
Moles from particles ;; n=\frac{N}{N_A} ;; Avogadro constant = 6.022 × 10²³ per mol.
Moles of a gas ;; n=\frac{V}{22.7\ \text{L}} ;; At STP, 273.15 K and 1 bar. At 1 atm use 22.4 L.
Mass percent of an element ;; \%=\frac{\text{mass of element in 1 mol}}{\text{molar mass}}\times100 ;; For percentage composition.
Molecular formula ;; n=\frac{\text{molar mass}}{\text{empirical formula mass}} ;; Molecular formula = n × empirical formula.
Average atomic mass ;; \bar A=\frac{\sum A_i\,x_i}{100} ;; x = percent abundance of each isotope.
Mass percent of solute ;; w\%=\frac{\text{mass of solute}}{\text{mass of solution}}\times100 ;; No unit.
Mole fraction ;; x_A=\frac{n_A}{n_A+n_B} ;; All mole fractions add to 1.
Molarity ;; M=\frac{\text{moles of solute}}{\text{volume of solution in L}} ;; Changes with temperature.
Molality ;; m=\frac{\text{moles of solute}}{\text{mass of solvent in kg}} ;; Does not change with temperature.
Dilution ;; M_1V_1=M_2V_2 ;; Moles of solute stay the same.
Limiting reagent ;; \text{least value of }\frac{\text{moles}}{\text{coefficient}} ;; It decides the amount of product.
# 11 | B | 2 | Structure of atom
Mass number ;; A=Z+N ;; Z protons, N neutrons.
Frequency and wavelength ;; c=\nu\lambda ;; Wave number = 1/λ.
Energy of a photon ;; E=h\nu=\frac{hc}{\lambda} ;; h = 6.626 × 10⁻³⁴ J s.
Photoelectric effect ;; h\nu=h\nu_0+\tfrac12m_ev^2 ;; ν₀ = threshold frequency.
Hydrogen spectrum ;; \bar\nu=109677\left(\frac1{n_1^2}-\frac1{n_2^2}\right)\text{cm}^{-1} ;; n₂ > n₁. Lyman 1, Balmer 2, Paschen 3. ;; nu bar equals 109677, bracket 1 over n 1 squared minus 1 over n 2 squared, bracket closed, per centimetre
Radius of a Bohr orbit ;; r_n=\frac{52.9\,n^2}{Z}\ \text{pm} ;; One-electron species.
Energy of a Bohr orbit ;; E_n=-2.18\times10^{-18}\frac{Z^2}{n^2}\ \text{J} ;; Same as −13.6 Z²/n² eV.
Angular momentum ;; m_evr=\frac{nh}{2\pi} ;; Bohr's condition.
de Broglie wavelength ;; \lambda=\frac{h}{mv}=\frac hp ;; For any moving particle.
Heisenberg's principle ;; \Delta x\cdot\Delta p\ge\frac{h}{4\pi} ;; Δp = m Δv.
Quantum numbers ;; l=0\ \text{to}\ n-1,\quad m_l=-l\ \text{to}\ +l,\quad m_s=\pm\tfrac12 ;; l = 0, 1, 2, 3 means s, p, d, f.
Orbitals and electrons ;; \text{orbitals in a shell}=n^2,\quad\text{electrons}=2n^2 ;; A subshell has 2l + 1 orbitals.
Radial nodes ;; n-l-1 ;; Angular nodes = l. Total nodes = n − 1.
Order of filling ;; \text{lower }(n+l)\text{ fills first} ;; If equal, the lower n fills first. ;; the orbital with lower n plus l fills first
# 11 | B | 3 | Classification of elements and periodicity
Effective nuclear charge ;; Z_{eff}=Z-\sigma ;; σ = screening by inner electrons. ;; Z effective equals Z minus sigma
Covalent radius ;; r=\frac{d}{2} ;; d = distance between two like bonded nuclei.
Across a period ;; \text{radius}\downarrow\quad\text{ionisation enthalpy}\uparrow\quad\text{electronegativity}\uparrow ;; Left to right. ;; radius falls, ionisation enthalpy rises, and electronegativity rises
Down a group ;; \text{radius}\uparrow\quad\text{ionisation enthalpy}\downarrow\quad\text{electronegativity}\downarrow ;; Top to bottom. ;; radius rises, ionisation enthalpy falls, and electronegativity falls
Ionisation enthalpy ;; \ce{X -> X+ + e-} ;; Always endothermic. Second value is larger than the first.
Electron gain enthalpy ;; \ce{X + e- -> X-} ;; Most negative for chlorine.
Isoelectronic ions ;; \ce{O^2-} > \ce{F-} > \ce{Na+} > \ce{Mg^2+} ;; Radius falls as nuclear charge grows. ;; oxide is larger than fluoride, then sodium ion, then magnesium ion
# 11 | B | 4 | Chemical bonding and molecular structure
Formal charge ;; FC=V-L-\tfrac12S ;; V = valence, L = lone pair, S = shared electrons. ;; formal charge equals V minus L minus half S
Dipole moment ;; \mu=Q\times r ;; Unit: debye. 1 D = 3.336 × 10⁻³⁰ C m.
Bond order ;; BO=\tfrac12(N_b-N_a) ;; Zero means the molecule does not exist. ;; bond order equals half, bracket N b minus N a, bracket closed
Hybridisation and shape ;; \begin{aligned}sp&:\text{linear, }180^\circ\\sp^2&:\text{trigonal planar, }120^\circ\\sp^3&:\text{tetrahedral, }109.5^\circ\\sp^3d&:\text{trigonal bipyramidal}\\sp^3d^2&:\text{octahedral, }90^\circ\end{aligned} ;; With no lone pairs. ;; s p is linear, 180 degrees; s p 2 is trigonal planar, 120 degrees; s p 3 is tetrahedral, 109.5 degrees; s p 3 d is trigonal bipyramidal; s p 3 d 2 is octahedral, 90 degrees
Order of repulsion ;; lp\text{–}lp>lp\text{–}bp>bp\text{–}bp ;; VSEPR theory. Water 104.5°, ammonia 107°. ;; lone pair to lone pair is greatest, then lone pair to bond pair, then bond pair to bond pair
Bond order and length ;; \text{bond order}\uparrow\ \Rightarrow\ \text{length}\downarrow,\ \text{enthalpy}\uparrow ;; Higher order means a shorter, stronger bond. ;; as bond order rises, bond length falls and bond enthalpy rises
Magnetic nature ;; \text{unpaired electrons}\Rightarrow\text{paramagnetic} ;; Oxygen is paramagnetic; nitrogen is diamagnetic. ;; unpaired electrons make a molecule paramagnetic
# 11 | B | 5 | Thermodynamics
First law ;; \Delta U=q+w ;; w = work done on the system (chemistry sign convention).
Pressure–volume work ;; w=-p_{ex}\Delta V ;; Constant external pressure. ;; w equals minus p external times delta V
Reversible isothermal work ;; w=-2.303\,nRT\log\frac{V_f}{V_i} ;; Ideal gas.
Enthalpy ;; H=U+pV ;; Heat at constant pressure = ΔH.
Enthalpy and internal energy ;; \Delta H=\Delta U+\Delta n_g\,RT ;; Δn = gas moles of products − reactants.
Heat capacity ;; q=mc\,\Delta T=C\,\Delta T ;; c = specific heat.
Molar heat capacities ;; C_p-C_v=R ;; Ideal gas.
Enthalpy of reaction ;; \Delta_rH^\circ=\sum\Delta_fH^\circ_{prod}-\sum\Delta_fH^\circ_{react} ;; Elements in standard state have zero. ;; standard enthalpy of reaction equals the sum of enthalpies of formation of products, minus that of reactants
From bond enthalpies ;; \Delta_rH=\sum BE_{react}-\sum BE_{prod} ;; Reactants first here. ;; enthalpy of reaction equals the sum of bond enthalpies of reactants, minus that of products
Hess's law ;; \Delta H=\Delta H_1+\Delta H_2+\Delta H_3 ;; Does not depend on the path.
Entropy change ;; \Delta S=\frac{q_{rev}}{T} ;; Unit: J/K. ;; delta S equals q reversible over T
Second law ;; \Delta S_{sys}+\Delta S_{surr}>0 ;; For a spontaneous process. ;; entropy change of the system plus that of the surroundings is greater than zero
Gibbs energy ;; \Delta G=\Delta H-T\Delta S ;; ΔG < 0 spontaneous, ΔG = 0 equilibrium.
Gibbs energy and K ;; \Delta G^\circ=-RT\ln K=-2.303\,RT\log K ;; R = 8.314 J/(K mol).
# 11 | B | 6 | Equilibrium
Equilibrium constant ;; K_c=\frac{[C]^c[D]^d}{[A]^a[B]^b} ;; For aA + bB in equilibrium with cC + dD. ;; K c equals concentration of C to the power c times D to the power d, over A to the power a times B to the power b
Kp and Kc ;; K_p=K_c(RT)^{\Delta n} ;; Δn = gas moles of products − reactants. ;; K p equals K c times R T to the power delta n
Changing the equation ;; K_{rev}=\frac1{K},\quad K_{n}=K^n ;; Reversed equation; equation multiplied by n. ;; K of the reversed equation equals 1 over K, and K of an equation multiplied by n equals K to the power n
Reaction quotient ;; Q<K\ \text{forward},\quad Q>K\ \text{backward} ;; Q = K at equilibrium.
Ionic product of water ;; K_w=[\ce{H+}][\ce{OH-}]=10^{-14} ;; At 298 K. ;; K w equals H plus concentration times O H minus concentration, equals 10 to the power minus 14
pH ;; \text{pH}=-\log[\ce{H+}] ;; pH + pOH = 14 at 298 K. ;; P H equals minus log of the hydrogen ion concentration
Weak acid ;; K_a=\frac{c\alpha^2}{1-\alpha} ;; α = degree of ionisation. If small, α = √(Ka/c). ;; K a equals c alpha squared over 1 minus alpha
Weak acid pH ;; [\ce{H+}]=\sqrt{K_ac} ;; When α is small. ;; hydrogen ion concentration equals the square root of K a times c
Conjugate pair ;; K_a\times K_b=K_w ;; So pKa + pKb = 14. ;; K a times K b equals K w
Acidic buffer ;; \text{pH}=pK_a+\log\frac{[\text{salt}]}{[\text{acid}]} ;; Henderson equation. ;; P H equals p K a plus log of salt concentration over acid concentration
Basic buffer ;; \text{pOH}=pK_b+\log\frac{[\text{salt}]}{[\text{base}]} ;; Then pH = 14 − pOH. ;; P O H equals p K b plus log of salt concentration over base concentration
Solubility product ;; K_{sp}=x^x\,y^y\,S^{x+y} ;; Salt with x cations and y anions; S in mol/L. For AgCl, S². ;; K s p equals x to the power x, times y to the power y, times S to the power x plus y
Precipitation ;; Q_{sp}>K_{sp} ;; Then a solid forms. ;; Q s p is greater than K s p
# 11 | B | 7 | Redox reactions
Oxidation and reduction ;; \text{oxidation}=\text{loss of }e^-,\quad\text{reduction}=\text{gain of }e^- ;; Oxidation number goes up in oxidation. ;; oxidation is loss of electrons, reduction is gain of electrons
Sum of oxidation numbers ;; \sum\text{O.N.}=\text{charge on the species} ;; Zero for a neutral molecule. ;; the sum of oxidation numbers equals the charge on the species
Usual oxidation numbers ;; \ce{H}=+1,\quad\ce{O}=-2,\quad\ce{F}=-1 ;; Exceptions: metal hydrides −1, peroxides −1. ;; hydrogen plus 1, oxygen minus 2, fluorine minus 1
Balancing rule ;; \text{electrons lost}=\text{electrons gained} ;; Multiply the half reactions to match.
Disproportionation ;; \ce{2H2O2 -> 2H2O + O2} ;; Oxygen is both oxidised and reduced.
Permanganate in acid ;; \ce{MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O} ;; Purple to colourless.
Dichromate in acid ;; \ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O} ;; Orange to green.
# 11 | B | 8 | Organic chemistry: basic principles and techniques
Percentage of carbon ;; \%\,\ce{C}=\frac{12}{44}\times\frac{m(\ce{CO2})}{m}\times100 ;; m = mass of the compound. ;; percent carbon equals 12 over 44, times mass of C O 2 over m, times 100
Percentage of hydrogen ;; \%\,\ce{H}=\frac{2}{18}\times\frac{m(\ce{H2O})}{m}\times100 ;; From the water formed. ;; percent hydrogen equals 2 over 18, times mass of water over m, times 100
Nitrogen by Dumas ;; \%\,\ce{N}=\frac{28\,V}{22400\,m}\times100 ;; V = volume of nitrogen at STP in mL. ;; percent nitrogen equals 28 V over 22400 m, times 100
Nitrogen by Kjeldahl ;; \%\,\ce{N}=\frac{1.4\times N\times V}{m} ;; N and V: normality and volume in mL of acid used by ammonia. ;; percent nitrogen equals 1.4 times normality times volume, over m
Halogens by Carius ;; \%\,\ce{X}=\frac{M(\ce{X})\times m(\ce{AgX})}{M(\ce{AgX})\times m}\times100 ;; From the mass of silver halide. ;; percent halogen equals atomic mass of X times mass of A G X, over molar mass of A G X times m, times 100
Sulphur ;; \%\,\ce{S}=\frac{32}{233}\times\frac{m(\ce{BaSO4})}{m}\times100 ;; From barium sulphate. ;; percent sulphur equals 32 over 233, times mass of barium sulphate over m, times 100
Retention factor ;; R_f=\frac{\text{distance moved by substance}}{\text{distance moved by solvent}} ;; Chromatography. Always less than 1.
Carbocation stability ;; 3^\circ>2^\circ>1^\circ>\ce{CH3+} ;; Free radicals follow the same order; carbanions the reverse. ;; tertiary is more stable than secondary, then primary, then methyl
Degree of unsaturation ;; DU=\frac{2C+2+N-H-X}{2} ;; * Rings plus pi bonds. ;; degree of unsaturation equals 2 C plus 2 plus N minus H minus X, all over 2
# 11 | B | 9 | Hydrocarbons
Wurtz reaction ;; \ce{2CH3Br + 2Na ->[dry ether] C2H6 + 2NaBr} ;; Joins two alkyl groups.
Decarboxylation ;; \ce{CH3COONa + NaOH ->[CaO] CH4 + Na2CO3} ;; Product has one carbon less.
Combustion of an alkane ;; \ce{C_nH_{2n+2}}+\frac{3n+1}{2}\ce{O2}\to n\,\ce{CO2}+(n+1)\,\ce{H2O} ;; Complete combustion. ;; C n H 2 n plus 2, with 3 n plus 1 over 2 O 2, gives n C O 2 and n plus 1 H 2 O
Dehydrohalogenation ;; \ce{C2H5Br + KOH ->[alcohol] CH2=CH2 + KBr + H2O} ;; Beta elimination. Saytzeff: the more substituted alkene.
Markovnikov addition ;; \ce{CH3CH=CH2 + HBr -> CH3CHBrCH3} ;; Hydrogen joins the carbon with more hydrogens.
Anti-Markovnikov addition ;; \ce{CH3CH=CH2 + HBr ->[peroxide] CH3CH2CH2Br} ;; Only with hydrogen bromide.
Ozonolysis ;; \ce{CH2=CH2 ->[O3, then Zn/H2O] 2HCHO} ;; Finds the position of the double bond. ;; ethene with ozone, then zinc and water, gives 2 H C H O
Ethyne from calcium carbide ;; \ce{CaC2 + 2H2O -> Ca(OH)2 + C2H2} ;; Welding gas.
Benzene from ethyne ;; \ce{3C2H2 ->[hot iron tube] C6H6} ;; At 873 K.
Huckel's rule ;; (4n+2)\ \pi\ \text{electrons} ;; Planar ring, n = 0, 1, 2. Benzene has 6.
Nitration of benzene ;; \ce{C6H6 + HNO3 ->[conc. H2SO4] C6H5NO2 + H2O} ;; Electrophilic substitution. ;; C 6 H 6 plus H N O 3 gives, with concentrated sulphuric acid, C 6 H 5 N O 2 plus H 2 O
Friedel–Crafts alkylation ;; \ce{C6H6 + CH3Cl ->[anhydrous AlCl3] C6H5CH3 + HCl} ;; Forms toluene. ;; C 6 H 6 plus C H 3 C l gives, with anhydrous aluminium chloride, C 6 H 5 C H 3 plus H C l
# 12 | B | 1 | Solutions
Mole fraction ;; x_A=\frac{n_A}{n_A+n_B} ;; x_A + x_B = 1.
Molarity and molality ;; M=\frac{n_2}{V\,(\text{L})},\quad m=\frac{n_2}{w_1\,(\text{kg})} ;; 1 = solvent, 2 = solute.
Molality from molarity ;; m=\frac{1000\,M}{1000\,d-M\,M_2} ;; d in g/mL, M₂ = molar mass of solute.
Parts per million ;; \text{ppm}=\frac{\text{parts of component}}{\text{total parts}}\times10^6 ;; For very dilute solutions. ;; P P M equals parts of component over total parts, times 10 to the power 6
Henry's law ;; p=K_H\,x ;; Higher K_H means lower solubility.
Raoult's law ;; p_1=x_1p_1^\circ ;; Total pressure = x₁p₁° + x₂p₂°. ;; p 1 equals x 1 times p 1 pure
Relative lowering of vapour pressure ;; \frac{p_1^\circ-p_1}{p_1^\circ}=x_2 ;; Non-volatile solute. ;; p 1 pure minus p 1, over p 1 pure, equals x 2
Boiling point elevation ;; \Delta T_b=K_b\,m ;; m = molality.
Freezing point depression ;; \Delta T_f=K_f\,m ;; Water: K_f = 1.86 K kg/mol.
Molar mass of solute ;; M_2=\frac{K_f\times w_2\times1000}{\Delta T_f\times w_1} ;; Masses in grams. Use K_b for boiling point.
Osmotic pressure ;; \Pi=CRT ;; C in mol/L.
van 't Hoff factor ;; i=\frac{\text{normal molar mass}}{\text{abnormal molar mass}} ;; Multiply every colligative property by i.
Dissociation ;; \alpha=\frac{i-1}{n-1} ;; One particle gives n ions.
Association ;; \alpha=\frac{1-i}{1-\frac1n} ;; n molecules join into one. ;; alpha equals 1 minus i, all over 1 minus 1 over n
Azeotropes ;; \begin{aligned}\text{positive deviation}&:\text{minimum boiling}\\\text{negative deviation}&:\text{maximum boiling}\end{aligned} ;; Examples: ethanol + water; nitric acid + water. ;; positive deviation gives a minimum boiling azeotrope, negative deviation a maximum boiling one
# 12 | B | 2 | Electrochemistry
Cell potential ;; E^\circ_{cell}=E^\circ_{cathode}-E^\circ_{anode} ;; Both as reduction potentials. ;; E standard of the cell equals E standard of the cathode minus E standard of the anode
Nernst equation ;; E=E^\circ-\frac{0.059}{n}\log Q ;; At 298 K. Q = products over reactants. ;; E equals E standard minus 0.059 over n, times log Q
Daniell cell ;; E=1.10-\frac{0.059}{2}\log\frac{[\ce{Zn^2+}]}{[\ce{Cu^2+}]} ;; At 298 K. ;; E equals 1.10 minus 0.059 over 2, times log of zinc ion concentration over copper ion concentration
Equilibrium constant ;; \log K=\frac{n\,E^\circ_{cell}}{0.059} ;; At 298 K. ;; log K equals n times E standard of the cell, over 0.059
Gibbs energy of a cell ;; \Delta G^\circ=-nFE^\circ_{cell} ;; F = 96487 C/mol. ;; delta G standard equals minus n F times E standard of the cell
Conductivity ;; \kappa=\frac{1}{R}\times\frac lA ;; Cell constant = l/A. Unit: S/cm. ;; kappa equals 1 over R, times l over A
Molar conductivity ;; \Lambda_m=\frac{\kappa\times1000}{M} ;; κ in S/cm, M in mol/L. ;; lambda m equals kappa times 1000, over M
Strong electrolytes ;; \Lambda_m=\Lambda_m^\circ-A\sqrt c ;; Straight line against √c. ;; lambda m equals limiting lambda m minus A times the square root of c
Kohlrausch's law ;; \Lambda_m^\circ=\nu_+\lambda_+^\circ+\nu_-\lambda_-^\circ ;; At infinite dilution. ;; limiting molar conductivity equals the sum of the contributions of the cation and the anion
Degree of dissociation ;; \alpha=\frac{\Lambda_m}{\Lambda_m^\circ} ;; Weak electrolytes. ;; alpha equals lambda m over limiting lambda m
Faraday's first law ;; w=\frac{M\,I\,t}{n\,F} ;; n = electrons per ion.
Faraday's second law ;; \frac{w_1}{w_2}=\frac{E_1}{E_2} ;; E = equivalent mass; same charge passed.
Lead storage battery ;; \ce{Pb + PbO2 + 2H2SO4 -> 2PbSO4 + 2H2O} ;; Reverses on charging.
Hydrogen fuel cell ;; \ce{2H2 + O2 -> 2H2O} ;; Only water is formed.
# 12 | B | 3 | Chemical kinetics
Average rate ;; r=-\frac{\Delta[R]}{\Delta t}=\frac{\Delta[P]}{\Delta t} ;; Unit: mol/L per second. ;; rate equals minus change in reactant concentration by delta t, equals change in product concentration by delta t
Rate with coefficients ;; r=-\frac1a\frac{d[A]}{dt}=\frac1b\frac{d[B]}{dt} ;; For aA giving bB. ;; rate equals minus 1 over a times d A by d t, equals 1 over b times d B by d t
Rate law ;; r=k[A]^x[B]^y ;; Order = x + y, found by experiment. ;; rate equals k times A to the power x times B to the power y
Units of k ;; (\text{mol/L})^{1-n}\,\text{s}^{-1} ;; n = order. First order: per second. ;; moles per litre to the power 1 minus n, per second
Zero order ;; [R]=[R]_0-kt ;; Straight line; slope −k. ;; R equals R zero minus k t
Zero-order half-life ;; t_{1/2}=\frac{[R]_0}{2k} ;; Depends on starting amount. ;; t half equals R zero over 2 k
First order ;; k=\frac{2.303}{t}\log\frac{[R]_0}{[R]} ;; Same as [R] = [R]₀ e^(−kt). ;; k equals 2.303 over t, times log of R zero over R
First-order half-life ;; t_{1/2}=\frac{0.693}{k} ;; Does not depend on starting amount.
Gas-phase first order ;; k=\frac{2.303}{t}\log\frac{p_i}{2p_i-p_t} ;; For A giving B + C, all gases. ;; k equals 2.303 over t, times log of p i over 2 p i minus p t
Arrhenius equation ;; k=Ae^{-E_a/RT} ;; A = frequency factor. ;; k equals A times e to the power minus E a over R T
Two temperatures ;; \log\frac{k_2}{k_1}=\frac{E_a}{2.303R}\left[\frac{T_2-T_1}{T_1T_2}\right] ;; T in kelvin. ;; log of k 2 over k 1 equals E a over 2.303 R, times T 2 minus T 1 over T 1 T 2
Slope of the Arrhenius plot ;; \text{slope}=-\frac{E_a}{2.303R} ;; Graph of log k against 1/T.
# 12 | B | 4 | The d- and f-block elements
General configuration, d-block ;; (n-1)d^{1-10}\,ns^{0-2} ;; f-block: 4f and 5f fill up. ;; n minus 1, d 1 to 10, n s 0 to 2
Spin-only magnetic moment ;; \mu=\sqrt{n(n+2)}\ \text{BM} ;; n = unpaired electrons. ;; mu equals the square root of n times n plus 2, in Bohr magnetons
Moments to remember ;; n=1:1.73,\ 2:2.83,\ 3:3.87,\ 4:4.90,\ 5:5.92 ;; In Bohr magnetons. ;; for 1, 2, 3, 4 and 5 unpaired electrons: 1.73, 2.83, 3.87, 4.90 and 5.92
Chromate and dichromate ;; \ce{2CrO4^2- + 2H+ <=> Cr2O7^2- + H2O} ;; Yellow in base, orange in acid.
Dichromate as oxidiser ;; \ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O} ;; In acid.
Permanganate in acid ;; \ce{MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O} ;; Five electrons.
Permanganate, neutral or weakly basic ;; \ce{MnO4- + 2H2O + 3e- -> MnO2 + 4OH-} ;; Three electrons.
Heating permanganate ;; \ce{2KMnO4 ->[heat] K2MnO4 + MnO2 + O2} ;; At 513 K.
Making permanganate ;; \ce{2MnO2 + 4KOH + O2 -> 2K2MnO4 + 2H2O} ;; Then the green manganate is oxidised to permanganate.
Common oxidation states ;; \ce{Ln}:+3 ;; Lanthanoids. Size falls steadily: lanthanoid contraction. ;; lanthanoids mostly show plus 3
# 12 | B | 5 | Coordination compounds
Coordination number ;; CN=\text{number of ligands}\times\text{denticity} ;; Counts donor atoms bonded to the metal. ;; coordination number equals number of ligands times denticity
Charge balance ;; \text{O.N. of metal}=\text{charge on complex}-\text{charge on ligands} ;; Add the charges with their signs. ;; oxidation number of the metal equals charge on the complex minus total charge on the ligands
Hybridisation and geometry ;; \begin{aligned}sp^3&:\text{tetrahedral}\\dsp^2&:\text{square planar}\\d^2sp^3&:\text{inner octahedral}\\sp^3d^2&:\text{outer octahedral}\end{aligned} ;; Coordination numbers 4, 4, 6, 6. ;; s p 3 is tetrahedral, d s p 2 is square planar, d 2 s p 3 is inner octahedral, and s p 3 d 2 is outer octahedral
Octahedral splitting ;; t_{2g}=-0.4\,\Delta_o,\quad e_g=+0.6\,\Delta_o ;; Compared with the average level. ;; t 2 g lies 0.4 delta o below, and e g lies 0.6 delta o above
Crystal field energy ;; CFSE=(-0.4\,x+0.6\,y)\Delta_o ;; x electrons in t₂g, y in e_g; add pairing energy if needed. ;; C F S E equals minus 0.4 x plus 0.6 y, times delta o
Tetrahedral splitting ;; \Delta_t=\frac49\Delta_o ;; So tetrahedral complexes are high spin. ;; delta t equals four ninths of delta o
High or low spin ;; \Delta_o<P:\text{high spin},\quad\Delta_o>P:\text{low spin} ;; P = pairing energy. ;; if delta o is less than P, high spin; if delta o is greater than P, low spin
Spectrochemical series ;; \ce{I-}<\ce{Br-}<\ce{Cl-}<\ce{F-}<\ce{OH-}<\ce{H2O}<\ce{NH3}<\text{en}<\ce{CN-}<\ce{CO} ;; Weak field to strong field. ;; from weak to strong: iodide, bromide, chloride, fluoride, hydroxide, water, ammonia, ethylenediamine, cyanide, carbon monoxide
# 12 | B | 6 | Haloalkanes and haloarenes
Alcohol to chloride ;; \ce{ROH + SOCl2 -> RCl + SO2 + HCl} ;; Best method: the by-products are gases.
Finkelstein reaction ;; \ce{RCl + NaI ->[dry acetone] RI + NaCl} ;; Makes iodides.
Swarts reaction ;; \ce{CH3Br + AgF -> CH3F + AgBr} ;; Makes fluorides.
SN1 rate ;; r=k[\ce{RX}] ;; Two steps. 3° > 2° > 1°. Racemisation. ;; rate equals k times R X concentration
SN2 rate ;; r=k[\ce{RX}][\ce{Nu-}] ;; One step. 1° > 2° > 3°. Inversion. ;; rate equals k times R X concentration times nucleophile concentration
Substitution with aqueous alkali ;; \ce{RX + KOH(aq) -> ROH + KX} ;; Alcoholic alkali gives an alkene instead. ;; R X plus aqueous K O H gives R O H plus K X
Grignard reagent ;; \ce{RX + Mg ->[dry ether] RMgX} ;; Keep away from water.
Wurtz–Fittig reaction ;; \ce{C6H5Cl + 2Na + CH3Cl -> C6H5CH3 + 2NaCl} ;; Aryl halide with alkyl halide.
Fittig reaction ;; \ce{2C6H5Cl + 2Na -> C6H5-C6H5 + 2NaCl} ;; Forms biphenyl.
Sandmeyer reaction ;; \ce{C6H5N2+Cl- ->[CuCl/HCl] C6H5Cl + N2} ;; From a diazonium salt. ;; benzene diazonium chloride gives, with cuprous chloride and hydrochloric acid, chlorobenzene plus nitrogen
Chloroform in air ;; \ce{2CHCl3 + O2 ->[light] 2COCl2 + 2HCl} ;; Poisonous phosgene; so kept in dark, full bottles.
# 12 | B | 7 | Alcohols, phenols and ethers
Hydration of an alkene ;; \ce{CH3CH=CH2 + H2O ->[H+] CH3CH(OH)CH3} ;; Follows Markovnikov's rule.
Reduction of an aldehyde ;; \ce{RCHO + H2 ->[Pd] RCH2OH} ;; Aldehyde gives a primary alcohol, ketone a secondary one.
Grignard with methanal ;; \ce{HCHO + RMgX -> RCH2OMgX ->[H2O] RCH2OH} ;; Other aldehydes give secondary, ketones tertiary alcohols. ;; methanal plus R M g X, then water, gives R C H 2 O H
Oxidation of a primary alcohol ;; \ce{RCH2OH ->[PCC] RCHO} ;; Strong oxidisers go on to the acid. ;; R C H 2 O H gives, with P C C, R C H O
Lucas test ;; 3^\circ:\text{at once},\quad2^\circ:\text{5 minutes},\quad1^\circ:\text{no cloudiness} ;; Conc. hydrochloric acid + zinc chloride, at room temperature. ;; tertiary turns cloudy at once, secondary in about 5 minutes, primary shows no cloudiness
Phenol from cumene ;; \ce{C6H5CH(CH3)2 ->[O2, then H+] C6H5OH + CH3COCH3} ;; Acetone is a by-product. ;; cumene with oxygen, then acid, gives phenol and acetone
Kolbe reaction ;; \ce{C6H5OH ->[NaOH, then CO2, H+] C6H4(OH)COOH} ;; Forms salicylic acid. ;; phenol with sodium hydroxide, then carbon dioxide and acid, gives salicylic acid
Reimer–Tiemann reaction ;; \ce{C6H5OH ->[CHCl3 + NaOH, then H+] C6H4(OH)CHO} ;; Forms salicylaldehyde. ;; phenol with chloroform and sodium hydroxide, then acid, gives salicylaldehyde
Phenol with bromine water ;; \ce{C6H5OH + 3Br2 -> C6H2Br3OH + 3HBr} ;; White precipitate of 2,4,6-tribromophenol.
Williamson synthesis ;; \ce{RONa + R'X -> R-O-R' + NaX} ;; Use a primary halide. ;; R O N a plus R dash X gives the ether R O R dash, plus N a X
Ether with hydrogen iodide ;; \ce{ROR' + HI -> RI + R'OH} ;; Iodide forms from the smaller group unless one is tertiary. ;; the ether R O R dash plus H I gives R I plus R dash O H
Acid strength ;; \text{phenol}>\text{water}>\text{alcohol} ;; The phenoxide ion is stabilised by resonance.
# 12 | B | 8 | Aldehydes, ketones and carboxylic acids
Rosenmund reduction ;; \ce{RCOCl + H2 ->[Pd/BaSO4] RCHO + HCl} ;; Acid chloride to aldehyde. ;; R C O C l plus hydrogen gives, with palladium on barium sulphate, R C H O plus H C l
Clemmensen reduction ;; \ce{RCOR ->[Zn-Hg/HCl] RCH2R} ;; C=O becomes CH₂, in acid. ;; ketone with zinc amalgam and hydrochloric acid gives the alkane
Wolff–Kishner reduction ;; \ce{RCOR ->[NH2NH2, then KOH] RCH2R} ;; C=O becomes CH₂, in base. ;; ketone with hydrazine, then hot K O H, gives the alkane
Tollens' test ;; \ce{RCHO + 2[Ag(NH3)2]+ + 3OH- -> RCOO- + 2Ag + 2H2O + 4NH3} ;; Silver mirror shows an aldehyde. ;; an aldehyde with Tollens reagent gives the acid ion and a silver mirror
Fehling's test ;; \ce{RCHO + 2Cu^2+ + 5OH- -> RCOO- + Cu2O + 3H2O} ;; Red-brown precipitate. Aromatic aldehydes do not respond.
Aldol condensation ;; \ce{2CH3CHO ->[dil. NaOH] CH3CH(OH)CH2CHO} ;; Needs an alpha hydrogen. ;; 2 ethanal molecules give, with dilute sodium hydroxide, 3 hydroxy butanal
Cannizzaro reaction ;; \ce{2HCHO + NaOH ->[conc.] CH3OH + HCOONa} ;; Needs no alpha hydrogen. ;; 2 H C H O plus concentrated sodium hydroxide gives C H 3 O H plus sodium methanoate
Iodoform test ;; \ce{CH3COR + 3NaOI -> CHI3 + RCOONa + 2NaOH} ;; Yellow solid; for the methyl ketone group.
Hell–Volhard–Zelinsky ;; \ce{RCH2COOH ->[Cl2/red P, then H2O] RCHClCOOH} ;; Halogen at the alpha carbon. ;; R C H 2 C O O H with chlorine and red phosphorus, then water, gives the alpha chloro acid
Esterification ;; \ce{RCOOH + R'OH <=> RCOOR' + H2O} ;; Acid catalyst. ;; acid plus alcohol is in equilibrium with ester plus water
Decarboxylation ;; \ce{RCOONa + NaOH ->[CaO] RH + Na2CO3} ;; Loses one carbon.
Reactivity to nucleophiles ;; \ce{HCHO}>\ce{RCHO}>\ce{RCOR} ;; Less crowding, faster addition. ;; methanal is most reactive, then other aldehydes, then ketones
# 12 | B | 9 | Amines
Reduction of nitrobenzene ;; \ce{C6H5NO2 + 6[H] ->[Fe/HCl] C6H5NH2 + 2H2O} ;; Forms aniline. ;; nitrobenzene with iron and hydrochloric acid gives aniline and water
Hoffmann bromamide reaction ;; \ce{RCONH2 + Br2 + 4NaOH -> RNH2 + Na2CO3 + 2NaBr + 2H2O} ;; Amine has one carbon less than the amide.
Gabriel synthesis ;; \text{phthalimide}\to\ce{RNH2} ;; Only primary aliphatic amines. ;; phthalimide gives a primary amine
Carbylamine test ;; \ce{RNH2 + CHCl3 + 3KOH -> RNC + 3KCl + 3H2O} ;; Foul smell shows a primary amine.
Diazotisation ;; \ce{C6H5NH2 + NaNO2 + 2HCl ->[273-278 K] C6H5N2Cl + NaCl + 2H2O} ;; Keep ice-cold. ;; aniline plus sodium nitrite plus 2 H C l gives, at 273 to 278 kelvin, benzene diazonium chloride plus N a C l plus 2 H 2 O
Coupling reaction ;; \ce{C6H5N2Cl + C6H5OH ->[OH-] C6H5N=NC6H4OH + HCl} ;; Orange azo dye. ;; benzene diazonium chloride with phenol in base gives an orange azo dye
Basic strength constant ;; K_b=\frac{[\ce{RNH3+}][\ce{OH-}]}{[\ce{RNH2}]} ;; Larger K_b or smaller pKb means a stronger base. ;; K b equals R N H 3 plus concentration times O H minus concentration, over R N H 2 concentration
Order in water, methyl amines ;; 2^\circ>1^\circ>3^\circ>\ce{NH3} ;; Ethyl amines: 2° > 3° > 1° > ammonia. ;; secondary is the strongest base, then primary, then tertiary, then ammonia
Hinsberg test ;; 1^\circ:\text{soluble in alkali},\quad2^\circ:\text{insoluble},\quad3^\circ:\text{no reaction} ;; Benzenesulphonyl chloride. ;; primary amine product dissolves in alkali, secondary does not, tertiary does not react
# 12 | B | 10 | Biomolecules
Glucose ;; \ce{C6H12O6} ;; An aldohexose. Fructose is a ketohexose with the same formula.
Hydrolysis of sucrose ;; \ce{C12H22O11 + H2O -> C6H12O6 + C6H12O6} ;; Glucose + fructose: invert sugar.
Hydrolysis of starch ;; \ce{(C6H10O5)_n}+n\,\ce{H2O}\to n\,\ce{C6H12O6} ;; Starch is a polymer of alpha glucose; cellulose of beta glucose. ;; starch plus n water molecules gives n glucose molecules
Zwitter ion ;; \ce{H3N+-CHR-COO-} ;; An amino acid in its neutral form. ;; H 3 N plus, C H R, C O O minus
Peptide bond ;; \ce{-CO-NH-} ;; Forms with loss of water. ;; C O N H
Peptide bonds in a chain ;; \text{peptide bonds}=\text{amino acids}-1 ;; For one open chain.
DNA base pairs ;; \ce{A}=\ce{T},\quad\ce{G}\equiv\ce{C} ;; Two and three hydrogen bonds. RNA has U in place of T. ;; A pairs with T by two hydrogen bonds, and G pairs with C by three
`;
