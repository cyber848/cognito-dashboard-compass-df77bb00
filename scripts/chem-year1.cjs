// AQA A-Level Chemistry (7405) — Year 1 (AS) content data.
// Each subtopic: title, objectives, and two note cards (HTML strings).
module.exports = [
  {
    module: 1, name: "Atomic Structure",
    subs: [
      { t: "Fundamental Particles & The Atom", obj: ["The charge and mass of protons, neutrons and electrons", "Proton number, nucleon number and nuclide notation", "Isotopes and how they differ", "Why the relative atomic mass of an element is rarely a whole number"], n: [
        "<h3>Inside the atom</h3><p>An atom has a <strong>nucleus</strong> containing protons and neutrons, surrounded by <strong>electrons</strong> arranged in shells. Protons are positive (+1), neutrons neutral, and electrons negative (−1). Protons and neutrons have almost identical masses, about 1836 times that of an electron, so almost all of the atom's mass is in the nucleus.</p>",
        "<h3>Notation and isotopes</h3><p>In nuclide notation <strong>A/Z X</strong>, Z is the proton (atomic) number and A the nucleon (mass) number. <strong>Isotopes</strong> are atoms of the same element with the same number of protons but different numbers of neutrons. Isotopes have identical chemical reactions because they have the same electron configuration, which is why relative atomic mass is a weighted mean of isotopic masses and is rarely a whole number.</p>" ] },
      { t: "Mass Spectrometry & Relative Atomic Mass", obj: ["How a time-of-flight (ToF) mass spectrometer works", "How to calculate relative atomic mass from a mass spectrum", "Interpreting fragmentation in a spectrum"], n: [
        "<h3>Time-of-flight mass spectrometry</h3><p>In a <strong>ToF spectrometer</strong> the sample is vaporised and then ionised (by electron impact or electrospray). Ions are accelerated by an electric field so they all have the same kinetic energy, then enter a flight tube: lighter ions travel faster and reach the detector sooner. The time of flight depends on mass and charge, so the spectrum shows the mass-to-charge (m/z) ratios of the ions.</p>",
        "<h3>Using a spectrum</h3><p>For an element, each peak is an isotope. The relative atomic mass is found by multiplying each isotopic mass by its relative abundance (peak height), adding these, and dividing by the total abundance. In a compound spectrum the <strong>molecular ion peak</strong> (M<sup>+</sup>) gives the relative molecular mass, and smaller peaks are fragments.</p>" ] },
      { t: "Electron Configuration", obj: ["The arrangement of shells, subshells and orbitals", "Writing electron configurations up to Z = 36", "Why chromium and copper have unusual configurations"], n: [
        "<h3>Shells, subshells and orbitals</h3><p>Electrons occupy <strong>shells</strong> numbered 1, 2, 3..., which contain <strong>subshells</strong> (s, p, d, f). A subshell is made of <strong>orbitals</strong>, each holding a maximum of two electrons with opposite spins. Electrons fill the lowest-energy subshells first (1s 2s 2p 3s 3p 4s 3d 4p...) and fill orbitals singly before pairing.</p>",
        "<h3>Exceptions</h3><p>Chromium is [Ar]3d<sup>5</sup>4s<sup>1</sup> and copper is [Ar]3d<sup>10</sup>4s<sup>1</sup>, not the expected 4s<sup>2</sup> arrangements: half-filled and fully-filled 3d subshells are more stable. When transition metals form ions, the 4s electrons are lost first.</p>" ] },
      { t: "Ionisation Energy", obj: ["Defining the first and successive ionisation energies", "Explaining trends across a period and down a group", "Identifying groups from successive ionisation energies"], n: [
        "<h3>Definitions</h3><p>The <strong>first ionisation energy</strong> is the energy required to remove one electron from each atom in one mole of gaseous atoms to form one mole of gaseous 1+ ions. Successive ionisation energies rise as each electron is removed from an increasingly positive ion.</p>",
        "<h3>Trends</h3><p>Ionisation energy <strong>decreases down a group</strong> because shells are further from the nucleus and shielded by inner electrons. Across a period it <strong>increases</strong> as nuclear charge rises with similar shielding, with small dips at the start of the p-block (2p above 2s) and between paired electrons in the same orbital due to repulsion.</p>" ] },
    ],
  },
  {
    module: 2, name: "Amount of Substance",
    subs: [
      { t: "The Mole & Avogadro Constant", obj: ["Using the mole as the unit of amount of substance", "Converting between mass, moles and particles", "Calculating using n = m / Mr"], n: [
        "<h3>What a mole is</h3><p>One <strong>mole</strong> is the amount of substance containing as many particles as there are atoms in exactly 12 g of carbon-12. The <strong>Avogadro constant</strong>, 6.02 × 10<sup>23</sup> mol<sup>−1</sup>, is the number of particles in one mole. Number of particles = moles × 6.02 × 10<sup>23</sup>.</p>",
        "<h3>Moles from mass</h3><p>The key relationship is <strong>n = m / M</strong>, where n is moles, m the mass in grams and M the molar mass in g mol<sup>−1</sup>. Molar masses are found by adding relative atomic masses, e.g. H<sub>2</sub>SO<sub>4</sub> has M = 98 g mol<sup>−1</sup>. Converting everything to moles is the starting point of almost every calculation in chemistry.</p>" ] },
      { t: "The Ideal Gas Equation", obj: ["Recalling and applying pV = nRT", "Converting between the units required", "Estimating molar mass from gas data"], n: [
        "<h3>pV = nRT</h3><p>The <strong>ideal gas equation</strong> is pV = nRT with pressure in Pa, volume in m<sup>3</sup>, temperature in kelvin (°C + 273) and R = 8.31 J mol<sup>−1</sup> K<sup>−1</sup>. Unit conversion is the most common source of error: 100 kPa = 10<sup>5</sup> Pa, and 1 m<sup>3</sup> = 1000 dm<sup>3</sup> = 10<sup>6</sup> cm<sup>3</sup>.</p>",
        "<h3>Applications</h3><p>Rearranged, n = pV/RT lets you find moles of gas from measured conditions; combined with n = m/M it gives the <strong>molar mass</strong> of a gas or volatile liquid, which helps identify an unknown molecular formula.</p>" ] },
      { t: "Empirical & Molecular Formulae", obj: ["Calculating empirical formula from percentage or mass data", "Deducing molecular formula from empirical formula and Mr", "Writing balanced equations from formulae"], n: [
        "<h3>Empirical formula</h3><p>The <strong>empirical formula</strong> is the simplest whole-number ratio of atoms of each element in a compound. From percentage data, assume 100 g, convert each mass to moles (n = m/M), divide all values by the smallest, and scale to whole numbers.</p>",
        "<h3>Molecular formula</h3><p>The <strong>molecular formula</strong> shows the actual number of atoms of each element in a molecule. It is a whole-number multiple of the empirical formula: find the multiple by dividing the molecular Mr by the empirical formula mass. For example, a compound with empirical formula CH<sub>2</sub>O and Mr = 180 has molecular formula C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>.</p>" ] },
      { t: "Percentage Yield", obj: ["Calculating theoretical yield from a balanced equation", "Calculating percentage yield and atom economy", "Discussing why yields are rarely 100%"], n: [
        "<h3>Theoretical vs actual yield</h3><p>The <strong>theoretical yield</strong> is calculated from the limiting reagent using the balanced equation: convert its moles, use the stoichiometric ratio, convert back to mass. <strong>Percentage yield</strong> = (actual yield ÷ theoretical yield) × 100.</p>",
        "<h3>Why yields are below 100%</h3><p>Real reactions lose product through incomplete conversion (equilibria), side reactions, and losses during transfers such as filtration and recrystallisation. Chemists in industry maximise yield by optimising temperature, pressure and recycling unreacted materials.</p>" ] },
      { t: "Atom Economy", obj: ["Calculating atom economy of a reaction", "Comparing routes by atom economy", "Explaining the link to sustainable chemistry"], n: [
        "<h3>Definition</h3><p><strong>Atom economy</strong> = (Mr of desired product ÷ total Mr of all products) × 100. It measures the proportion of reactant atoms that end up in the useful product, unlike yield, which measures efficiency of the actual conversion.</p>",
        "<h3>Sustainability</h3><p>A high atom economy means less waste, so it is central to <strong>sustainable chemistry</strong>. For example, producing ethanol by fermentation gives only ethanol as product (100% atom economy), whereas hydration of ethene with a catalyst is also 100%, but addition reactions generally beat substitution reactions, which always produce a by-product.</p>" ] },
      { t: "Moles in Solution", obj: ["Using c = n / V for solutions", "Calculating concentrations in mol dm−3 and g dm−3", "Performing dilution calculations"], n: [
        "<h3>Concentration</h3><p><strong>Concentration</strong> is measured in mol dm<sup>−3</sup>: c = n / V where V is in dm<sup>3</sup> (1 dm<sup>3</sup> = 1000 cm<sup>3</sup>). To convert mol dm<sup>−3</sup> to g dm<sup>−3</sup>, multiply by the molar mass.</p>",
        "<h3>Dilutions</h3><p>When a solution is diluted, moles of solute are unchanged, so c<sub>1</sub>V<sub>1</sub> = c<sub>2</sub>V<sub>2</sub>. Standard solutions are made by dissolving an accurately weighed solute and making up to a known volume in a volumetric flask.</p>" ] },
    ],
  },
  {
    module: 3, name: "Bonding",
    subs: [
      { t: "Ionic Bonding", obj: ["Describing ionic bonding and the octet rule", "Explaining properties of ionic compounds", "Drawing dot-and-cross diagrams"], n: [
        "<h3>Forming ions</h3><p><strong>Ionic bonding</strong> is the electrostatic attraction between oppositely charged ions. Metals lose electrons to form cations; non-metals gain electrons to form anions. Ions usually gain a full outer shell (a noble-gas configuration) — for example Na → Na<sup>+</sup> + e<sup>−</sup> and Cl + e<sup>−</sup> → Cl<sup>−</sup>.</p>",
        "<h3>Properties of ionic compounds</h3><p>Giant ionic lattices give high melting points because strong electrostatic forces require lots of energy to overcome. They conduct when molten or dissolved (ions are mobile) but not when solid, and many dissolve in polar solvents. Ionic character increases with charge and decreases with ionic size.</p>" ] },
      { t: "Covalent & Dative Bonding", obj: ["Describing covalent, single, double and triple bonds", "Drawing dot-and-cross and displayed formulae", "Recognising dative covalent (coordinate) bonds"], n: [
        "<h3>Sharing electrons</h3><p>A <strong>covalent bond</strong> is the electrostatic attraction between a shared pair of electrons and the nuclei of the bonded atoms. Single bonds share one pair; double and triple bonds share two and three pairs, and are shorter and stronger.</p>",
        "<h3>Dative bonds</h3><p>In a <strong>dative covalent (coordinate) bond</strong> both electrons come from the same atom, as in NH<sub>4</sub><sup>+</sup> and H<sub>3</sub>O<sup>+</sup>. Once formed it is identical in strength and length to an ordinary covalent bond. Simple molecules have low melting points because only weak intermolecular forces separate the molecules, even though the covalent bonds themselves are strong.</p>" ] },
      { t: "Metallic Bonding", obj: ["Describing metallic bonding", "Relating bonding to melting point and conductivity of metals"], n: [
        "<h3>A lattice of ions in a sea of electrons</h3><p>In a metal, atoms release their outer electrons to form a lattice of positive ions surrounded by <strong>delocalised electrons</strong>. The electrostatic attraction between the ions and the electron sea is the <strong>metallic bond</strong>.</p>",
        "<h3>Consequences</h3><p>Delocalised electrons move freely, so metals conduct electricity and heat well. The layers of ions can slide past each other, making metals malleable. Melting points rise with the charge on the cation and smaller ionic radius, since more electrons strengthen the attraction — compare Na with Mg and Al.</p>" ] },
      { t: "Shapes of Molecules", obj: ["Applying electron-pair repulsion theory", "Predicting shapes and bond angles up to six electron pairs", "Accounting for lone-pair repulsion"], n: [
        "<h3>Electron-pair repulsion</h3><p>Electron pairs around a central atom repel and move as far apart as possible. The order of repulsion is <strong>lone pair–lone pair > lone pair–bonding pair > bonding pair–bonding pair</strong>, so lone pairs compress bond angles by about 2.5° each.</p>",
        "<h3>Common shapes</h3><p>Four bonding pairs give tetrahedral (109.5°, CH<sub>4</sub>); three bonding pairs with one lone pair give trigonal pyramidal (107°, NH<sub>3</sub>); two bonding pairs with two lone pairs give non-linear (104.5°, H<sub>2</sub>O). Six pairs give octahedral (90°, SF<sub>6</sub>); three pairs give trigonal planar (120°, BF<sub>3</sub>).</p>" ] },
      { t: "Electronegativity & Polarity", obj: ["Defining electronegativity", "Explaining polar bonds and polar molecules", "Predicting molecule polarity from shape"], n: [
        "<h3>Bond polarity</h3><p><strong>Electronegativity</strong> is the power of an atom to attract the pair of electrons in a covalent bond. It increases across a period and decreases down a group. When two bonded atoms differ in electronegativity, the bond is <strong>polar</strong>, with δ+ and δ− partial charges.</p>",
        "<h3>Molecule polarity</h3><p>A molecule with polar bonds may still be non-polar overall if the dipoles cancel by symmetry: CO<sub>2</sub> is non-polar (linear) while H<sub>2</sub>O is polar (non-linear). Symmetrical molecules like CCl<sub>4</sub> have polar bonds but no overall dipole.</p>" ] },
      { t: "Intermolecular Forces", obj: ["Describing London forces, permanent dipoles and hydrogen bonding", "Ranking the strengths of the three forces", "Explaining anomalous boiling points using hydrogen bonding"], n: [
        "<h3>Three types of force</h3><p><strong>London (dispersion) forces</strong> arise from fluctuating instantaneous dipoles induced in all molecules; they grow with the number of electrons. <strong>Permanent dipole–dipole forces</strong> act between molecules with permanent dipoles. <strong>Hydrogen bonding</strong> is the strongest, occurring when H is bonded to N, O or F and attracted to a lone pair on another N, O or F.</p>",
        "<h3>Effects on properties</h3><p>Boiling points rise down the noble gases and alkanes as London forces strengthen. Water's boiling point is anomalously high because hydrogen bonds must be broken, and ice floats because hydrogen bonds hold open a less dense lattice. Hydrogen bonds also explain the solubility of alcohols and ammonia in water.</p>" ] },
      { t: "States of Matter", obj: ["Relating the four types of crystal structure to their properties", "Comparing melting points of ionic, molecular, macromolecular and metallic structures"], n: [
        "<h3>Structure and properties</h3><p><strong>Ionic crystals</strong> conduct only when molten and have high melting points. <strong>Simple molecular</strong> substances have low melting points, no conductivity, and are often soluble in non-polar solvents. <strong>Macromolecular</strong> structures like diamond (tetrahedral, hardest natural material) and graphite (layers that slide, delocalised electrons conduct) have very high melting points. <strong>Metals</strong> conduct and are malleable due to delocalised electrons and sliding layers.</p>",
        "<h3>Comparing melting points</h3><p>Melting point order usually: simple molecular < metallic < ionic < macromolecular, because melting only overcomes the weakest interaction present in each structure.</p>" ] },
    ],
  },
  {
    module: 4, name: "Energetics",
    subs: [
      { t: "Enthalpy Changes", obj: ["Defining enthalpy change, exothermic and endothermic", "Using standard enthalpies of formation and combustion", "Writing thermochemical equations"], n: [
        "<h3>Exothermic and endothermic</h3><p>The <strong>enthalpy change</strong> ΔH is the heat energy change at constant pressure. <strong>Exothermic</strong> reactions release energy (ΔH negative, e.g. combustion); <strong>endothermic</strong> reactions absorb energy (ΔH positive, e.g. thermal decomposition). Bonds broken absorb energy; bonds made release it.</p>",
        "<h3>Standard conditions</h3><p><strong>Standard enthalpy changes</strong> (labelled ⦵) are measured at 100 kPa and a stated temperature, usually 298 K, with substances in their standard states. The standard enthalpy of formation is forming one mole of a compound from its elements; of combustion is completely burning one mole in excess oxygen.</p>" ] },
      { t: "Calorimetry", obj: ["Using q = mcΔT to find enthalpy changes", "Calculating molar enthalpy change from experimental data", "Discussing sources of error and how to reduce them"], n: [
        "<h3>Measuring heat</h3><p>In calorimetry, <strong>q = mcΔT</strong>, where m is the mass of water (or solution) heated in grams, c = 4.18 J g<sup>−1</sup> K<sup>−1</sup> and ΔT the temperature change. Moles of the limiting reactant convert q into a molar enthalpy, with the sign set by whether heat was released or absorbed.</p>",
        "<h3>Accuracy</h3><p>Heat loss to the surroundings makes measured combustion enthalpies less exothermic than data-book values. Errors are reduced with a lid, insulation, a flame close to the can, and by extrapolating a temperature–time graph to find the true ΔT at the moment of mixing.</p>" ] },
      { t: "Hess's Law", obj: ["Stating Hess's law", "Constructing enthalpy cycles for formation and combustion data", "Calculating unknown enthalpy changes"], n: [
        "<h3>Path independence</h3><p><strong>Hess's law</strong>: the enthalpy change of a reaction is independent of the route taken. This lets you find ΔH values that cannot be measured directly by constructing an <strong>enthalpy cycle</strong>.</p>",
        "<h3>Typical cycles</h3><p>Using combustion data, ΔH<sub>reaction</sub> = ΣΔH<sub>c</sub>(reactants) − ΣΔH<sub>c</sub>(products). Using formation data, ΔH<sub>reaction</sub> = ΣΔH<sub>f</sub>(products) − ΣΔH<sub>f</sub>(reactants). Always multiply by coefficients of the balanced equation and keep state symbols consistent.</p>" ] },
      { t: "Bond Enthalpies", obj: ["Using average bond enthalpies to estimate ΔH", "Explaining why data-book values differ from measured values"], n: [
        "<h3>Estimating ΔH</h3><p>The <strong>bond enthalpy</strong> is the energy to break one mole of a specified bond in the gas phase. ΔH ≈ Σ(bond enthalpies broken) − Σ(bond enthalpies made). Breakage is endothermic (+) and formation exothermic (−).</p>",
        "<h3>Limits of the method</h3><p>Average bond enthalpies are means across different compounds, so estimates differ from measured values. The method also assumes all species are gaseous, so it cannot be applied to reactions involving solids or liquids without extra enthalpy changes.</p>" ] },
    ],
  },
  {
    module: 5, name: "Kinetics",
    subs: [
      { t: "Collision Theory", obj: ["Explaining reactions in terms of collisions and activation energy", "Describing the effect of concentration, pressure, surface area and temperature on rate", "Sketching and using Maxwell–Boltzmann distributions"], n: [
        "<h3>Successful collisions</h3><p>Reactions occur when particles collide with at least the <strong>activation energy</strong> (E<sub>a</sub>) and with the correct orientation. Rate depends on the frequency of successful collisions.</p>",
        "<h3>Changing the rate</h3><p>Increasing concentration, pressure or surface area increases collision frequency, so rate rises. Increasing temperature gives particles more kinetic energy so a much greater proportion exceed E<sub>a</sub> — shown on a <strong>Maxwell–Boltzmann distribution</strong> as the curve flattening and shifting right, with the area under the curve (total particles) unchanged.</p>" ] },
      { t: "Catalysts", obj: ["Explaining how catalysts work using energy profiles", "Recalling examples of industrial catalysts"], n: [
        "<h3>Lowering the barrier</h3><p>A <strong>catalyst</strong> increases the rate of a reaction by providing an alternative route of lower activation energy. It is not consumed, so a small amount works indefinitely, and it does not change ΔH or the position of equilibrium — only how quickly it is reached.</p>",
        "<h3>Energy profiles</h3><p>On a Maxwell–Boltzmann diagram a catalysed reaction has a lower E<sub>a</sub> line, so a larger proportion of particles can react, even at the same temperature. Examples include iron in the Haber process, vanadium(V) oxide in the Contact process, and nickel in hydrogenation.</p>" ] },
    ],
  },
  {
    module: 6, name: "Equilibria & Redox",
    subs: [
      { t: "Reversible Reactions & Le Chatelier", obj: ["Describing dynamic equilibrium", "Predicting shifts using Le Chatelier's principle", "Applying this to the Haber process compromise"], n: [
        "<h3>Dynamic equilibrium</h3><p>In a closed system a reversible reaction reaches <strong>dynamic equilibrium</strong> when forward and reverse rates are equal and concentrations stay constant. <strong>Le Chatelier's principle</strong>: when conditions change, the equilibrium shifts to oppose the change.</p>",
        "<h3>Shifting position</h3><p>Adding reactant or removing product shifts equilibrium to the right; increasing pressure shifts towards fewer gas moles; heating favours the endothermic direction. The Haber process uses ~450 °C (a compromise between rate and yield), high pressure, and an iron catalyst, with ammonia removed to keep the yield rising.</p>" ] },
      { t: "The Equilibrium Constant Kc", obj: ["Writing Kc expressions from balanced equations", "Calculating Kc and deducing equilibrium composition", "Interpreting the size and units of Kc"], n: [
        "<h3>The expression</h3><p>For aA + bB ⇌ cC + dD, <strong>K<sub>c</sub> = [C]<sup>c</sup>[D]<sup>d</sup> / [A]<sup>a</sup>[B]<sup>b</sup></strong>, using equilibrium concentrations in mol dm<sup>−3</sup>. Solids and pure liquids are omitted. Units depend on the numbers of moles on each side.</p>",
        "<h3>Interpreting Kc</h3><p>A large K means products dominate; a small K means reactants do. K changes only with <strong>temperature</strong> — increasing temperature changes K in the direction predicted by Le Chatelier, while concentration and pressure changes shift position without changing K.</p>" ] },
      { t: "Oxidation, Reduction & Redox Equations", obj: ["Assigning oxidation numbers", "Identifying oxidising and reducing agents", "Writing balanced half-equations and full redox equations"], n: [
        "<h3>Oxidation numbers</h3><p><strong>Oxidation is loss, reduction is gain</strong> of electrons. Oxidation number rules: elements = 0; oxygen −2 (except peroxides); hydrogen +1 (except hydrides); the sum equals the overall charge. Oxidation numbers rise in oxidation and fall in reduction.</p>",
        "<h3>Balancing redox</h3><p>Balance half-equations for atoms then charge with electrons, combine so electrons cancel, and check charges and atoms balance. For example MnO<sub>4</sub><sup>−</sup> + 8H<sup>+</sup> + 5Fe<sup>2+</sup> → Mn<sup>2+</sup> + 4H<sub>2</sub>O + 5Fe<sup>3+</sup>.</p>" ] },
    ],
  },
  {
    module: 7, name: "Periodicity",
    subs: [
      { t: "Trends in Period 3", obj: ["Describing trends in atomic radius, melting point and first ionisation energy across period 3", "Explaining trends using structure and bonding"], n: [
        "<h3>Atomic radius and ionisation energy</h3><p>Across period 3, atomic radius <strong>decreases</strong> because nuclear charge increases while shielding stays similar, pulling electrons closer. First ionisation energy therefore generally increases, with dips after the third and fifth electrons enter new subshells.</p>",
        "<h3>Melting point</h3><p>Melting points follow the bonding: Na, Mg, Al are metallic (rising as more delocalised electrons join), Si is macromolecular (very high), then P<sub>4</sub>, S<sub>8</sub>, Cl<sub>2</sub> are simple molecular (low, decreasing as molecules get smaller), and Ar is monatomic (lowest).</p>" ] },
      { t: "Reactions of Period 3 Elements", obj: ["Describing reactions of Na, Mg and period 3 oxides with water and oxygen", "Explaining acid–base character of the oxides"], n: [
        "<h3>Metals with water and oxygen</h3><p>Sodium reacts vigorously with cold water forming NaOH and H<sub>2</sub>; magnesium reacts slowly with cold water but faster with steam to give MgO and H<sub>2</sub>. Both burn in oxygen to form ionic oxides.</p>",
        "<h3>Acid–base character of oxides</h3><p>Na<sub>2</sub>O and MgO are basic, reacting with water to give alkaline solutions. Al<sub>2</sub>O<sub>3</sub> is amphoteric, reacting with both acids and bases. SiO<sub>2</sub> is weakly acidic and P<sub>4</sub>O<sub>10</sub>, SO<sub>2</sub>, SO<sub>3</sub> are strongly acidic — the character changes across the period from ionic basic oxides to covalent acidic ones.</p>" ] },
    ],
  },
  {
    module: 8, name: "Group 2, The Alkaline Earth Metals",
    subs: [
      { t: "Reactions of Group 2 Metals", obj: ["Describing reactions with water, oxygen and dilute acids", "Explaining trends in reactivity down the group"], n: [
        "<h3>Reactions</h3><p>Group 2 metals form 2+ ions. Reactivity <strong>increases down the group</strong> because outer electrons are further from the nucleus and easier to lose. Magnesium reacts slowly with cold water but vigorously with steam (MgO + H<sub>2</sub>); calcium, strontium and barium react readily with cold water forming hydroxides and H<sub>2</sub>.</p>",
        "<h3>With acids</h3><p>All Group 2 metals displace hydrogen from dilute HCl and H<sub>2</sub>SO<sub>4</sub>, forming salts. Barium sulfate is insoluble, which is why barium meals are safe for X-ray imaging of the gut.</p>" ] },
      { t: "Group 2 Compounds", obj: ["Describing trends in solubility of hydroxides and sulfates", "Recalling uses of Group 2 compounds in agriculture and medicine"], n: [
        "<h3>Solubility trends</h3><p>Hydroxides become <strong>more soluble</strong> down the group (Mg(OH)<sub>2</sub> insoluble, Ba(OH)<sub>2</sub> very soluble, giving alkaline solutions). Sulfates become <strong>less soluble</strong> down the group (MgSO<sub>4</sub> soluble, BaSO<sub>4</sub> insoluble).</p>",
        "<h3>Uses</h3><p>Ca(OH)<sub>2</sub> (slaked lime) neutralises acidic soil and Flue gas; CaCO<sub>3</sub> neutralises acidic lakes; Mg(OH)<sub>2</sub> is an antacid ("milk of magnesia"); BaSO<sub>4</sub> is used in barium meals because its insolubility makes it non-toxic.</p>" ] },
    ],
  },
  {
    module: 9, name: "Group 7, The Halogens",
    subs: [
      { t: "Trends & Reactions of the Halogens", obj: ["Describing physical state and reactivity trends down group 7", "Explaining reactivity using oxidation and displacement", "Recalling tests for halide ions"], n: [
        "<h3>Down the group</h3><p>Chlorine (gas), bromine (red-brown liquid) and iodine (grey solid) show <strong>decreasing reactivity</strong> down the group: the incoming electron is attracted less strongly to larger atoms further from the nucleus, and shielding increases. Each halogen is a stronger oxidising agent than those below it.</p>",
        "<h3>Displacement and tests</h3><p>A more reactive halogen displaces a less reactive halide from solution — chlorine displaces bromide and iodide. Add AgNO<sub>3</sub> then dilute NH<sub>3</sub>: chloride gives a white ppt soluble in dilute NH<sub>3</sub>, bromide cream (soluble in concentrated), iodide yellow (insoluble).</p>" ] },
      { t: "Halide Ions & Disproportionation", obj: ["Explaining redox reactions of halogens with halide solutions", "Describing disproportionation reactions of chlorine with water and alkali", "Recalling uses of chlorine in water treatment"], n: [
        "<h3>Redox with halides</h3><p>When chlorine reacts with bromide ions, chlorine is reduced (0 to −1) and bromide oxidised (−1 to 0): Cl<sub>2</sub> + 2Br<sup>−</sup> → 2Cl<sup>−</sup> + Br<sub>2</sub>. Reactivity comparisons are made by these displacement experiments.</p>",
        "<h3>Disproportionation</h3><p>In <strong>disproportionation</strong> an element is simultaneously oxidised and reduced. Cl<sub>2</sub> + H<sub>2</sub>O ⇌ HClO + HCl (water treatment), and Cl<sub>2</sub> + 2NaOH → NaCl + NaClO + H<sub>2</sub>O (making bleach). Benefits of chlorinated water must be weighed against risks such as possible formation of chlorinated hydrocarbons.</p>" ] },
    ],
  },
  {
    module: 10, name: "Introduction to Organic Chemistry",
    subs: [
      { t: "Nomenclature & Representation", obj: ["Using IUPAC rules to name organic compounds", "Drawing molecular, displayed and skeletal formulae", "Classifying reactions and functional groups"], n: [
        "<h3>Naming compounds</h3><p>IUPAC names combine a root (meth-, eth-, prop-...), a suffix for the main functional group, and prefixes for substituents with locants. The lowest locants are used, and functional group priority runs: carboxylic acids > aldehydes > ketones > alcohols > alkenes.</p>",
        "<h3>Formulae and groups</h3><p>Organic structures are shown as molecular (C<sub>2</sub>H<sub>6</sub>), displayed (every bond drawn) or <strong>skeletal</strong> formulae. Key functional groups include alkenes (C=C), alcohols (–OH), aldehydes (–CHO), ketones (–CO–), carboxylic acids (–COOH) and haloalkanes. Reactions are classified as addition, substitution, elimination, oxidation, reduction or hydrolysis.</p>" ] },
      { t: "Isomerism", obj: ["Distinguishing structural isomerism types", "Describing E/Z and cis–trans stereoisomerism", "Explaining why restricted rotation causes stereoisomers"], n: [
        "<h3>Structural isomers</h3><p><strong>Structural isomers</strong> have the same molecular formula but different structures: chain (branched differently), position (functional group elsewhere) or functional group (different groups entirely, like aldehydes and ketones).</p>",
        "<h3>Stereoisomers</h3><p><strong>E/Z isomerism</strong> arises around a C=C double bond, which cannot rotate freely; each carbon must carry two different groups. Identical groups on the same side give Z (cis); opposite sides give E (trans). Isomers differ in physical properties and sometimes biology — the drug thalidomide is a famous example.</p>" ] },
      { t: "Reaction Mechanisms & Hazards", obj: ["Using curly arrows and displayed formulae in mechanisms", "Describing homolytic and heterolytic fission", "Assessing risks in organic preparation"], n: [
        "<h3>Drawing mechanisms</h3><p>Mechanisms use <strong>curly arrows</strong> to show electron-pair movement: a double-headed arrow moves a pair, a single-headed (fishhook) arrow a single electron. <strong>Heterolytic fission</strong> gives ions; <strong>homolytic fission</strong> gives radicals, each taking one electron.</p>",
        "<h3>Safety in practice</h3><p>Organic preparation involves flammable solvents and hazardous reagents, so risks are controlled with fume cupboards, reflux instead of open flames, and quickfit apparatus. Hazard symbols and risk assessments are required for every reagent used.</p>" ] },
    ],
  },
  {
    module: 11, name: "Alkanes",
    subs: [
      { t: "Fractional Distillation & Cracking", obj: ["Describing fractional distillation of crude oil", "Explaining why cracking is needed and its types"], n: [
        "<h3>Separating crude oil</h3><p>Crude oil is a mixture of alkanes separated by <strong>fractional distillation</strong>: fractions vaporise in a tower and condense at different heights according to boiling point, which rises with chain length because London forces strengthen.</p>",
        "<h3>Cracking</h3><p>Demand for short-chain alkanes exceeds supply, so long-chain fractions are <strong>cracked</strong> — broken into shorter, more useful molecules including alkenes. Thermal cracking uses high temperature and pressure; catalytic cracking uses a zeolite catalyst at lower severity and gives branched alkanes for fuels.</p>" ] },
      { t: "Combustion of Alkanes", obj: ["Writing equations for complete and incomplete combustion", "Discussing pollutants and pollution control"], n: [
        "<h3>Complete and incomplete combustion</h3><p>Complete combustion gives CO<sub>2</sub> and H<sub>2</sub>O. Limited oxygen gives <strong>carbon monoxide</strong> (toxic), carbon (soot) or H<sub>2</sub>O only, reducing the energy released and poisoning catalysts.</p>",
        "<h3>Pollutants</h3><p>Internal engines also produce NO and CO (from high-temperature combination of N<sub>2</sub> and O<sub>2</sub>), unburnt hydrocarbons and SO<sub>2</sub>. Catalytic converters remove NO<sub>x</sub>, CO and hydrocarbons, while low-sulfur fuels and flue-gas desulfurisation reduce acid rain.</p>" ] },
      { t: "Free-Radical Substitution", obj: ["Describing the mechanism of chlorination of alkanes", "Writing initiation, propagation and termination steps", "Explaining the limitations of the reaction"], n: [
        "<h3>Three stages</h3><p><strong>Initiation</strong>: Cl<sub>2</sub> → 2Cl• under UV (homolytic fission). <strong>Propagation</strong>: Cl• + CH<sub>4</sub> → CH<sub>3</sub>• + HCl, then CH<sub>3</sub>• + Cl<sub>2</sub> → CH<sub>3</sub>Cl + Cl• — the radical is regenerated. <strong>Termination</strong>: two radicals combine, e.g. Cl• + CH<sub>3</sub>• → CH<sub>3</sub>Cl.</p>",
        "<h3>Limitations</h3><p>The reaction gives mixtures of mono- and poly-substituted products and substitution at different positions, so it has low atom economy. Excess methane maximises monochlorination, and products must be separated by distillation.</p>" ] },
    ],
  },
  {
    module: 12, name: "Halogenoalkanes",
    subs: [
      { t: "Nucleophilic Substitution", obj: ["Describing the SN1/SN2-style substitution of halogenoalkanes", "Comparing rates for Cl, Br and I derivatives", "Relating the reaction to the carbon–halogen bond strength"], n: [
        "<h3>The mechanism</h3><p>Halogenoalkanes react with OH<sup>−</sup> by <strong>nucleophilic substitution</strong>: the nucleophile attacks the δ+ carbon, and the halide leaves. Curly arrows show the attack and the C–X bond breaking to X<sup>−</sup>.</p>",
        "<h3>Bond strength controls rate</h3><p>C–I bonds are weakest and longest, so iodoalkanes react fastest; fluoroalkanes barely react. Rates are measured by warming with aqueous silver nitrate in ethanol: the precipitate of AgX appears fastest for iodide.</p>" ] },
      { t: "Elimination & Uses", obj: ["Describing elimination with hydroxide in ethanol", "Contrasting substitution and elimination conditions", "Linking halogenoalkanes to ozone depletion"], n: [
        "<h3>Elimination</h3><p>With hot, concentrated ethanolic KOH, halogenoalkanes undergo <strong>elimination</strong>, losing HX and forming an alkene. Aqueous conditions favour substitution to alcohols; alcoholic conditions favour elimination. The mechanism shows OH<sup>−</sup> removing a β-hydrogen as the halide leaves.</p>",
        "<h3>Ozone depletion</h3><p>CFCs were used as refrigerants but release Cl• radicals in the stratosphere: Cl• + O<sub>3</sub> → ClO• + O<sub>2</sub>, and ClO• + O → Cl• + O<sub>2</sub> — the radical is regenerated and acts as a <strong>catalyst</strong> for ozone destruction. HFCs replaced CFCs because C–H bonds break instead.</p>" ] },
    ],
  },
  {
    module: 13, name: "Alkenes",
    subs: [
      { t: "Structure, Bonding & Reactivity", obj: ["Describing the π bond and its consequences", "Explaining why alkenes are more reactive than alkanes"], n: [
        "<h3>The C=C double bond</h3><p>The C=C consists of a σ bond plus a <strong>π bond</strong> formed by sideways overlap of p orbitals. The π electron cloud sits above and below the bond plane, making it an area of high electron density and locking the bond, giving rise to E/Z isomerism.</p>",
        "<h3>Reactivity</h3><p>The π bond's high electron density attracts electrophiles, and its lower bond enthalpy than the σ bond means it breaks preferentially — so alkenes undergo <strong>electrophilic addition</strong>, unlike the unreactive, non-polar σ bonds of alkanes.</p>" ] },
      { t: "Electrophilic Addition", obj: ["Describing the mechanism with HBr, Br2 and H2SO4", "Explaining Markovnikov's rule using carbocation stability"], n: [
        "<h3>Mechanism</h3><p>Alkenes react with electrophiles by <strong>electrophilic addition</strong>: the π pair attacks the electrophile (e.g. Brδ+ in Br–Br), forming a <strong>carbocation</strong> intermediate and a halide ion; the halide then attacks the positive carbon. The bromine water test (decolourisation) identifies alkenes.</p>",
        "<h3>Markovnikov's rule</h3><p>With unsymmetrical alkenes, H attaches to the carbon with more hydrogens, giving the <strong>more stable carbocation</strong> (more alkyl groups donating electron density), so the major product has the new group on the more substituted carbon.</p>" ] },
      { t: "Alkene Polymers", obj: ["Describing addition polymerisation", "Discussing uses and environmental problems of polymers", "Introducing biodegradable alternatives"], n: [
        "<h3>Addition polymers</h3><p>Alkenes join without losing atoms to form <strong>addition polymers</strong> like poly(ethene) and PVC. The repeating unit shows the C–C backbone with the side group; no by-product is formed, so atom economy is 100%.</p>",
        "<h3>Environmental issues</h3><p>Poly(alkenes) are resistant to attack, so waste accumulates. Solutions include combustion for energy, recycling, use of <strong>biodegradable</strong> polymers (e.g. polylactic acid, where ester bonds are hydrolysed) and photodegradable polymers with starch or light-sensitive additives.</p>" ] },
    ],
  },
  {
    module: 14, name: "Alcohols",
    subs: [
      { t: "Classification & Preparation", obj: ["Classifying alcohols as primary, secondary and tertiary", "Describing industrial production by hydration of alkenes and fermentation"], n: [
        "<h3>Types of alcohol</h3><p>Alcohols are classified by the carbon bearing the –OH: <strong>primary</strong> (one alkyl group), <strong>secondary</strong> (two) or <strong>tertiary</strong> (three). Classification determines oxidation products.</p>",
        "<h3>Production</h3><p>Ethene is hydrated with steam over a phosphoric acid catalyst (continuous, fast, non-renewable ethene). Fermentation of glucose with yeast at ~35 °C gives bioethanol (batch, slow, renewable) but is limited to ~15% alcohol concentration as the yeast dies.</p>" ] },
      { t: "Oxidation of Alcohols", obj: ["Oxidising primary and secondary alcohols with acidified dichromate", "Distinguishing alcohols by oxidation behaviour and tests", "Explaining distillation vs reflux choices"], n: [
        "<h3>Products of oxidation</h3><p>Heating with acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>: <strong>primary alcohols</strong> give aldehydes (distil immediately) then carboxylic acids (reflux); <strong>secondary alcohols</strong> give ketones; <strong>tertiary alcohols</strong> resist oxidation, so the orange dichromate stays orange.</p>",
        "<h3>Identifying the product</h3><p>Aldehydes give a silver mirror with Tollens' reagent or a brick-red precipitate with Fehling's solution; ketones give no change. This distinguishes the oxidation product of a primary alcohol from that of a secondary one.</p>" ] },
      { t: "Elimination & Esterification", obj: ["Dehydrating alcohols to alkenes", "Describing ester formation from alcohols and carboxylic acids"], n: [
        "<h3>Dehydration</h3><p>Heating an alcohol with concentrated H<sub>2</sub>SO<sub>4</sub> or passing vapour over hot Al<sub>2</sub>O<sub>3</sub> <strong>eliminates</strong> water to give an alkene — useful for preparing alkenes from bioethanol.</p>",
        "<h3>Esterification</h3><p>Alcohols react reversibly with carboxylic acids, warmed with a strong acid catalyst, to form <strong>esters</strong> and water. Esters are sweet-smelling, used in perfumes and flavourings, and form the basis of condensation polymers met later in the course.</p>" ] },
    ],
  },
  {
    module: 15, name: "Organic Analysis",
    subs: [
      { t: "Tests for Functional Groups", obj: ["Recalling tests for alkenes, haloalkanes, alcohols, aldehydes and carboxylic acids", "Designing a sequence of tests for an unknown"], n: [
        "<h3>Standard tests</h3><p>Bromine water decolourises with <strong>alkenes</strong>. Acidified dichromate turns green with primary/secondary <strong>alcohols and aldehydes</strong>. Tollens' reagent gives a silver mirror with <strong>aldehydes</strong>. NaHCO<sub>3</sub> fizzes (CO<sub>2</sub>) with <strong>carboxylic acids</strong>. Warm with NaOH then add AgNO<sub>3</sub> to identify <strong>halide ions</strong> after hydrolysis.</p>",
        "<h3>Using tests in sequence</h3><p>Test order matters because acidic groups interfere with others; carry out tests on separate portions, and record observations precisely (colour changes, gas evolved, precipitate formed) to deduce the functional groups present.</p>" ] },
      { t: "Mass Spectrometry of Organic Molecules", obj: ["Using the molecular ion peak to find Mr", "Identifying fragments and the M+1 and M+2 peaks"], n: [
        "<h3>Molecular ion and fragments</h3><p>Electron impact knocks out an electron to give M<sup>+</sup>, whose m/z equals the molecular mass. Fragment ions identify structural features: m/z 15 = CH<sub>3</sub><sup>+</sup>, 29 = C<sub>2</sub>H<sub>5</sub><sup>+</sup> or CHO<sup>+</sup>, 45 = COOH<sup>+</sup>. The tallest peak (base peak) is the most stable fragment.</p>",
        "<h3>Isotope peaks</h3><p>The <strong>M+1 peak</strong> arises from <sup>13</sup>C (about 1.1% per carbon, so its height indicates carbon number). A large <strong>M+2 peak</strong> indicates chlorine (3:1 pattern) or bromine (1:1 pattern) in the molecule.</p>" ] },
      { t: "Infrared Spectroscopy", obj: ["Interpreting IR absorptions for key bonds", "Using IR spectra to identify functional groups and monitor pollutants"], n: [
        "<h3>Reading a spectrum</h3><p>Bonds absorb IR at characteristic wavenumbers: O–H (broad, 3200–3550 cm<sup>−1</sup> in alcohols; very broad 2500–3300 in acids), N–H (3300), C=O (1630–1750, sharp and strong), C–X (500–1500). Comparing with a database identifies unknowns.</p>",
        "<h3>Applications</h3><p>IR spectroscopy monitors CO, NO and unburnt hydrocarbons in vehicle emissions and climate studies of greenhouse gases. Combining IR and mass spectrometry with chemical tests allows complete identification of an unknown organic compound.</p>" ] },
    ],
  },
];
