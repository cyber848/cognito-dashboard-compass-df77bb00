// AQA A-Level Chemistry (7405) — Year 2 (A2) content data.
module.exports = [
  {
    module: 16, name: "Thermodynamics",
    subs: [
      { t: "Lattice Enthalpy & Born–Haber Cycles", obj: ["Defining lattice enthalpy of formation and dissociation", "Constructing Born–Haber cycles", "Explaining trends using ionic radius and charge"], n: [
        "<h3>Definitions</h3><p><strong>Lattice enthalpy of formation</strong> is the enthalpy change when one mole of an ionic compound forms from its gaseous ions (exothermic); of dissociation is the reverse (endothermic). It cannot be measured directly, so a <strong>Born–Haber cycle</strong> applies Hess's law through formation, atomisation, ionisation and electron affinity steps.</p>",
        "<h3>Trends</h3><p>Lattice enthalpy becomes more exothermic with <strong>smaller ions</strong> (closer approach) and <strong>higher charge</strong> (stronger attraction): MgO (2+/2−) is far more exothermic than NaCl (1+/1−). These same factors explain melting points and solubilities of ionic solids.</p>" ] },
      { t: "Enthalpy of Solution & Entropy", obj: ["Using enthalpies of solution and hydration", "Defining entropy and explaining entropy changes", "Predicting the sign of ΔS for reactions"], n: [
        "<h3>Dissolving</h3><p>Enthalpy of solution = −lattice enthalpy + Σ(hydration enthalpies). <strong>Hydration enthalpy</strong> is more exothermic for small, highly charged ions, which is why some salts dissolve exothermically and others only when heated.</p>",
        "<h3>Entropy</h3><p><strong>Entropy</strong> S measures disorder; units J K<sup>−1</sup> mol<sup>−1</sup>. Entropy rises from solid → liquid → gas and when moles of gas increase. ΔS is positive for reactions producing more gas molecules (e.g. carbonates decomposing) and negative for gas-consuming reactions like polymerisation.</p>" ] },
      { t: "Free Energy", obj: ["Calculating ΔG = ΔH − TΔS", "Determining reaction feasibility and the temperature at which it becomes feasible", "Discussing why feasible reactions may still not occur"], n: [
        "<h3>The equation</h3><p><strong>ΔG = ΔH − TΔS</strong> (T in kelvin, ΔS in kJ K<sup>−1</sup> mol<sup>−1</sup>). A reaction is <strong>feasible</strong> (spontaneous) when ΔG &lt; 0. Temperature can switch feasibility: endothermic, entropy-driven reactions become feasible above T = ΔH/ΔS.</p>",
        "<h3>Feasible ≠ fast</h3><p>A negative ΔG says nothing about rate: diamond → graphite is feasible but kinetically inert because of a huge activation energy. Feasibility also ignores kinetics when, e.g., Mg burns in CO<sub>2</sub> yet a lit spiralled Mg continues to burn in CO<sub>2</sub>.</p>" ] },
    ],
  },
  {
    module: 17, name: "Rate Equations",
    subs: [
      { t: "Rate Equations & Orders", obj: ["Writing rate equations and defining order of reaction", "Determining orders from concentration–time and rate–concentration data", "Calculating the rate constant k"], n: [
        "<h3>Rate equations</h3><p>For rate = k[A]<sup>m</sup>[B]<sup>n</sup>, m and n are the <strong>orders</strong> with respect to each reactant, found only from experiment. Zero order means the concentration does not affect rate; first order rate ∝ [A]; second order rate ∝ [A]<sup>2</sup>. Overall order is m + n; k units depend on overall order.</p>",
        "<h3>Finding orders</h3><p>A concentration–time graph with constant slope means zero order; a straight line through the origin on rate–concentration means first order; a curve means second. Half-life is constant for first-order reactions, which is how radioactive decay and drug elimination behave.</p>" ] },
      { t: "Clock Reactions & Arrhenius", obj: ["Using the initial-rates method and iodine clock", "Using the Arrhenius equation graphically and numerically", "Linking rate equations to mechanisms"], n: [
        "<h3>Initial rates</h3><p>In an <strong>iodine clock</strong>, a small amount of thiosulfate delays the blue-black colour until a fixed amount of iodine forms; the time to colour change gives the initial rate (1/t). Repeating with varied concentrations gives orders and k.</p>",
        "<h3>Arrhenius</h3><p>The <strong>Arrhenius equation</strong> k = Ae<sup>−Ea/RT</sup> links rate constant to temperature. Plotting ln k against 1/T gives a straight line of gradient −Ea/R. Rate equations also show the slow step: species in the rate equation appear in or before the rate-determining step of the mechanism.</p>" ] },
    ],
  },
  {
    module: 18, name: "Electrode Potentials & Electrochemical Cells",
    subs: [
      { t: "Electrochemical Cells", obj: ["Describing how electrochemical cells work", "Writing cell conventions and representing cells with standard notation", "Explaining how EMF relates to feasibility"], n: [
        "<h3>Half-cells</h3><p>An electrochemical cell uses two <strong>half-cells</strong> joined by a salt bridge and external circuit. Oxidation occurs at the anode (negative), reduction at the cathode (positive). A cell is written with the more negative electrode on the left: Zn|Zn<sup>2+</sup>||Cu<sup>2+</sup>|Cu.</p>",
        "<h3>EMF and feasibility</h3><p><strong>EMF</strong> (E<sub>cell</sub>) is the difference between the electrode potentials: E<sub>cell</sub> = E<sub>right</sub> − E<sub>left</sub>. A positive EMF indicates a feasible reaction; the larger the EMF, the greater the driving force, but EMF says nothing about rate.</p>" ] },
      { t: "Electrode Potentials & Their Uses", obj: ["Using standard electrode potentials to predict reactions", "Recalling how standard cells are set up", "Describing rechargeable and fuel cells"], n: [
        "<h3>Standard conditions</h3><p>Standard electrode potentials (E⦵) are measured against a hydrogen electrode at 298 K, 100 kPa and 1 mol dm<sup>−3</sup> ion concentration. More positive E⦵ means a stronger oxidising agent; a metal displaces any metal below it in the list.</p>",
        "<h3>Cells in use</h3><p>Lithium cells and rechargeable batteries rely on reversible cell reactions; <strong>fuel cells</strong> use hydrogen and oxygen to generate electricity with water as the only product. Advantages include high efficiency and no CO<sub>2</sub> emission; disadvantages include hydrogen storage and production issues.</p>" ] },
    ],
  },
  {
    module: 19, name: "Acids & Bases",
    subs: [
      { t: "Brønsted–Lowry Acids & pH", obj: ["Defining acids, bases and conjugate pairs", "Calculating pH of strong acids and dilutions", "Using Ka for weak acids"], n: [
        "<h3>Conjugate pairs</h3><p>A <strong>Brønsted–Lowry acid</strong> is a proton donor; a base a proton acceptor. Acid–base reactions involve <strong>conjugate pairs</strong> differing by H<sup>+</sup>: e.g. HCl/Cl<sup>−</sup> and H<sub>3</sub>O<sup>+</sup>/H<sub>2</sub>O. Water is amphoteric, acting as both.</p>",
        "<h3>pH calculations</h3><p>pH = −log[H<sup>+</sup>]. For strong monoprotic acids [H<sup>+</sup>] = acid concentration. For weak acids, K<sub>a</sub> = [H<sup>+</sup>][A<sup>−</sup>]/[HA] ≈ [H<sup>+</sup>]<sup>2</sup>/[HA], so [H<sup>+</sup>] = √(K<sub>a</sub> × [HA]). Each pH unit is a tenfold change in [H<sup>+</sup>].</p>" ] },
      { t: "Kw, Buffers & pH Curves", obj: ["Using Kw to find pH of strong bases", "Explaining how buffer solutions resist pH change", "Interpreting titration pH curves and indicators"], n: [
        "<h3>Water and bases</h3><p>K<sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 10<sup>−14</sup> at 298 K. For strong bases [OH<sup>−</sup>] = base concentration, so [H<sup>+</sup>] = K<sub>w</sub>/[OH<sup>−</sup>]. Kw rises with temperature, so pure water's pH falls above 25 °C while remaining neutral.</p>",
        "<h3>Buffers and titrations</h3><p>An acid buffer (weak acid + its salt) removes added acid or base, keeping pH nearly constant: the equilibrium HA ⇌ H<sup>+</sup> + A<sup>−</sup> shifts to consume additions. pH curves show a sharp vertical section at the equivalence point; choose an indicator changing within that vertical range (phenolphthalein for strong acid–strong base).</p>" ] },
    ],
  },
  {
    module: 20, name: "Optical Isomerism & Carbonyl Chemistry",
    subs: [
      { t: "Optical Isomerism", obj: ["Identifying chiral centres and drawing enantiomers", "Explaining optical activity and racemic mixtures"], n: [
        "<h3>Chirality</h3><p>A <strong>chiral centre</strong> is a carbon with four different groups attached. The two mirror-image forms are <strong>enantiomers</strong>, which rotate plane-polarised light in opposite directions. A racemic mixture (50:50) is optically inactive because the rotations cancel.</p>",
        "<h3>Mechanisms and chirality</h3><p>Planar carbocations in addition reactions can be attacked from either side, giving racemic mixtures — evidence used to argue against SN2 in nucleophilic substitution of carbonyls.</p>" ] },
      { t: "Aldehydes & Ketones", obj: ["Describing oxidation of aldehydes and resistance of ketones", "Explaining the addition–elimination (condensation) reactions with HCN and 2,4-DNPH", "Using tests to distinguish aldehydes and ketones"], n: [
        "<h3>Oxidation</h3><p><strong>Aldehydes</strong> oxidise easily to carboxylic acids with acidified dichromate (orange → green) and reduce Tollens' (silver mirror) and Fehling's (brick-red ppt). <strong>Ketones</strong> resist oxidation, giving no change with these reagents — a clean distinction.</p>",
        "<h3>Nucleophilic addition</h3><p>Carbonyls react by <strong>nucleophilic addition</strong>: with HCN (NaCN/H<sub>2</sub>SO<sub>4</sub> catalyst) forming hydroxynitriles; with 2,4-dinitrophenylhydrazine giving an orange precipitate used to identify the carbonyl, whose melting point confirms the exact aldehyde or ketone.</p>" ] },
      { t: "Carboxylic Acids & Derivatives", obj: ["Describing the acidity of carboxylic acids and their reactions", "Explaining ester and acyl chloride formation and reactions", "Comparing reactivities of acid derivatives"], n: [
        "<h3>Acidity and reactions</h3><p>Carboxylic acids are weak acids (partially dissociated) but strong enough to release CO<sub>2</sub> from hydrogencarbonate. They form salts with metals, bases and carbonates, and esters with alcohols (acid catalyst, reflux).</p>",
        "<h3>Acyl chlorides</h3><p>Acid chlorides (RCOCl) are made from acids + SOCl<sub>2</sub> and are very reactive: they hydrolyse with water, form amides with ammonia/amines, and esters with alcohols/alcoholates, releasing HCl each time (white fumes). Their high reactivity comes from the electron-withdrawing Cl and the polarised carbonyl.</p>" ] },
    ],
  },
  {
    module: 21, name: "Aromatic Chemistry",
    subs: [
      { t: "Benzene Structure & Bonding", obj: ["Describing the delocalised model of benzene", "Comparing benzene's reactivity with alkenes"], n: [
        "<h3>Delocalised model</h3><p>Benzene's six carbons each supply one electron to a <strong>delocalised π system</strong> spread above and below the ring. All C–C bonds are the same length (between single and double), and the real enthalpy of hydrogenation is less exothermic than Kekulé's cyclohexa-1,3,5-triene model predicts, showing extra stability.</p>",
        "<h3>Reactivity</h3><p>Benzene's electron density is lower than an alkene's, so it repels electrophiles less and undergoes <strong>electrophilic substitution</strong>, preserving aromatic stability, rather than addition which would destroy it.</p>" ] },
      { t: "Electrophilic Substitution", obj: ["Describing nitration and Friedel–Crafts acylation mechanisms", "Explaining the role of catalysts and conditions", "Predicting substitution patterns of substituted benzenes"], n: [
        "<h3>Nitration</h3><p>With concentrated HNO<sub>3</sub>/H<sub>2</sub>SO<sub>4</sub> at ~50 °C, the <strong>nitronium ion</strong> NO<sub>2</sub><sup>+</sup> is generated; benzene attacks it, and H<sup>+</sup> is lost to regenerate aromaticity. Nitrobenzene is made this way.</p>",
        "<h3>Acylation and further substitutions</h3><p><strong>Friedel–Crafts acylation</strong> uses an acyl chloride with an AlCl<sub>3</sub> catalyst to attach an acyl group. Existing substituents direct further substitution: electron-donating groups (–OH, –CH<sub>3</sub>) direct to 2/4 positions; electron-withdrawing groups (–NO<sub>2</sub>) direct to 3.</p>" ] },
    ],
  },
  {
    module: 22, name: "Amines & Polymers",
    subs: [
      { t: "Amines: Basicity & Preparation", obj: ["Classifying amines and comparing basicity", "Describing preparation from halogenoalkanes and reduction of nitriles"], n: [
        "<h3>Basicity</h3><p>Amines are <strong>weak bases</strong>, accepting protons via the nitrogen lone pair. Basicity order: aliphatic secondary > primary > ammonia > aromatic amines, because alkyl groups push electron density onto N (more basic) while the benzene ring pulls it away (less basic).</p>",
        "<h3>Preparation</h3><p>Heating a halogenoalkane with excess ethanolic ammonia gives a primary amine; reducing a nitrile with LiAlH<sub>4</sub> or H<sub>2</sub>/Ni also gives amines. Excess ammonia or halogenoalkane controls over-alkylation to secondary/tertiary amines.</p>" ] },
      { t: "Amines in Synthesis & Amides", obj: ["Describing amine reactions with acids and acyl chlorides", "Explaining the formation and structure of amides"], n: [
        "<h3>Reactions</h3><p>Amines react with acids to form <strong>ammonium salts</strong>, used as medicines (more soluble). With acyl chlorides they form <strong>amides</strong> (N-substituted if from substituted amines), releasing HCl and white fumes. Amides are neutral because the lone pair interacts with the carbonyl.</p>",
        "<h3>Azo dyes</h3><p>Aromatic amines are diazotised with nitrous acid below 10 °C, then coupled with phenol under alkali to form brightly coloured <strong>azo dyes</strong> — a classic synthesis question.</p>" ] },
      { t: "Condensation Polymers", obj: ["Describing polyesters and polyamides and their monomers", "Comparing addition and condensation polymers", "Explaining hydrolysability and biodegradability"], n: [
        "<h3>Making condensation polymers</h3><p><strong>Polyesters</strong> form from diols and dicarboxylic acids (or acyl chlorides); <strong>polyamides</strong> from diamines and dicarboxylic acids. A small molecule (H<sub>2</sub>O or HCl) is eliminated per link, so atom economy is below 100%.</p>",
        "<h3>Biodegradability</h3><p>Unlike poly(alkenes), polyesters and polyamides can be <strong>hydrolysed</strong> (by acids, bases or enzymes) at their ester/amide links, so they are biodegradable. This makes condensation polymers preferable environmentally to addition polymers, which resist attack.</p>" ] },
    ],
  },
  {
    module: 23, name: "Amino Acids, Proteins & DNA",
    subs: [
      { t: "Amino Acids & Proteins", obj: ["Describing the structure of amino acids and zwitterions", "Explaining the acid–base properties and isoelectric point", "Describing protein structure and hydrogen bonding"], n: [
        "<h3>Zwitterions</h3><p><strong>α-amino acids</strong> have –NH<sub>2</sub> and –COOH on the same carbon; at the <strong>isoelectric point</strong> they exist as <strong>zwitterions</strong> (NH<sub>3</sub><sup>+</sup> and COO<sup>−</sup>) with no net charge. In acid they are cationic; in base, anionic.</p>",
        "<h3>Proteins</h3><p>Amino acids join by <strong>condensation polymerisation</strong> through peptide (amide) bonds. Protein shape comes from hydrogen bonds, with secondary structures (α-helix, β-pleated sheet) stabilised by these bonds. Denaturation disrupts the structure, destroying function.</p>" ] },
      { t: "DNA & cis–trans in Biology", obj: ["Describing the structure of nucleotides and DNA", "Explaining hydrogen bonding in base pairing and cis–trans isomerism in vision"], n: [
        "<h3>DNA structure</h3><p>DNA nucleotides consist of a deoxyribose sugar, a phosphate group, and a base (A, T, C, G). The sugar–phosphate backbone is a polyester-like condensation polymer; the double helix is held by <strong>hydrogen bonds</strong> between complementary base pairs (A–T with two H-bonds, C–G with three).</p>",
        "<h3>cis–trans isomerism in vision</h3><p>Retinal in the eye has a C=C that <strong>isomerises from cis to trans</strong> when light is absorbed, triggering the nerve impulse. This biological example shows how stereoisomerism is central to life processes.</p>" ] },
    ],
  },
  {
    module: 24, name: "Organic Synthesis & Analysis",
    subs: [
      { t: "Organic Synthesis Routes", obj: ["Planning two-step and multi-step syntheses", "Choosing reagents and conditions for each functional group interconversion", "Using reflux, distillation and purification techniques"], n: [
        "<h3>Interconversions</h3><p>Key routes: alkene → alcohol (steam/H<sub>3</sub>PO<sub>4</sub>); alcohol → aldehyde/ketone (oxidation); aldehyde → acid (oxidation); alcohol + acid → ester; halogenoalkane → alcohol (aqueous OH<sup>−</sup>); nitrile → amine (reduction). Planning means choosing routes that avoid unwanted side reactions and controlling conditions carefully.</p>",
        "<h3>Purification</h3><p>Techniques include <strong>reflux</strong> (heating without loss), <strong>distillation</strong> (separating by boiling point), <strong>recrystallisation</strong> (dissolving hot, cooling slowly), and melting point measurement to assess purity. Organic solids are dried and checked by TLC or melting point.</p>" ] },
      { t: "Combined Spectroscopy", obj: ["Using IR, mass spectra and 13C NMR together to identify molecules", "Interpreting proton NMR splitting and integration", "Applying TMS and the n+1 rule"], n: [
        "<h3>13C and 1H NMR</h3><p><strong>13C NMR</strong> shows one peak per unique carbon environment. <strong>Proton NMR</strong> shows peaks for each hydrogen environment; integration gives the number of H, and <strong>splitting</strong> follows the n+1 rule from neighbouring H. TMS is the reference at δ 0.</p>",
        "<h3>Putting it together</h3><p>Use Mr from mass spectrometry, functional groups from IR, environments from 13C NMR, and H environments/splitting from 1H NMR. D<sub>2</sub>O exchange identifies O–H and N–H peaks, which disappear on addition.</p>" ] },
      { t: "Chromatography", obj: ["Describing TLC and gas chromatography", "Calculating and using Rf values and retention times"], n: [
        "<h3>Thin-layer chromatography</h3><p>In <strong>TLC</strong> a solvent moves up a plate; substances separate by differing affinity for the stationary phase. <strong>Rf = distance moved by substance ÷ distance moved by solvent front</strong>, compared with known values for identification.</p>",
        "<h3>Gas chromatography</h3><p>GC separates volatile mixtures; each component has a <strong>retention time</strong> and peak area proportional to amount. GC-MS combines separation with identification by mass spectrum, used in drug testing, forensics and doping analysis.</p>" ] },
    ],
  },
];
