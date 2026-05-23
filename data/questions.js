export const UNITS = {
    "1": {
      title: "Chemistry of Life",
      questions: [
        {
          id: "u1q1",
          question: "Which property of water allows it to resist changes in temperature?",
          choices: ["High surface tension", "High specific heat capacity", "Low vapor pressure", "Cohesion"],
          correct: 1,
          explanation: "Water's high specific heat capacity means it absorbs a lot of heat before its temperature rises."
        },
        {
          id: "u1q2",
          question: "A solution with pH 3 has how many times more H⁺ ions than a solution with pH 6?",
          choices: ["3×", "10×", "100×", "1000×"],
          correct: 3,
          explanation: "Each pH unit is a 10-fold difference. A gap of 3 units = 10³ = 1000×."
        },
        {
          id: "u1q3",
          question: "Which macromolecule is the primary long-term energy storage molecule in animals?",
          choices: ["Polysaccharides", "Proteins", "Triglycerides", "Nucleic acids"],
          correct: 2,
          explanation: "Fats store about twice the energy per gram compared to carbohydrates."
        },
        {
          id: "u1q4",
          question: "What type of bond holds the two strands of a DNA double helix together?",
          choices: ["Covalent bonds", "Ionic bonds", "Hydrogen bonds", "Peptide bonds"],
          correct: 2,
          explanation: "Hydrogen bonds form between complementary base pairs (A-T and G-C)."
        },
        {
          id: "u1q5",
          question: "Which level of protein structure is directly determined by the amino acid sequence?",
          choices: ["Primary", "Secondary", "Tertiary", "Quaternary"],
          correct: 0,
          explanation: "Primary structure IS the amino acid sequence. All higher structures arise from it."
        },
        {
          id: "u1q6",
          question: "A cell placed in a hypertonic solution will:",
          choices: ["Gain water and swell", "Lose water and shrink", "Remain unchanged", "Gain solutes"],
          correct: 1,
          explanation: "Water moves out of the cell by osmosis, causing it to shrink."
        },
        {
          id: "u1q7",
          question: "Which functional group makes organic acids acidic?",
          choices: ["Amino group", "Hydroxyl group", "Carboxyl group", "Phosphate group"],
          correct: 2,
          explanation: "The carboxyl group (-COOH) donates a proton (H⁺), making the compound acidic."
        },
        {
          id: "u1q8",
          question: "Why can humans digest starch but not cellulose, even though both are glucose polymers?",
          choices: [
            "They contain different types of glucose",
            "Starch has α bonds; cellulose has β bonds humans can't break",
            "Cellulose has α bonds; starch has β bonds",
            "They differ in carbon atoms per monomer"
          ],
          correct: 1,
          explanation: "Humans lack the enzyme to break β-1,4 glycosidic bonds found in cellulose."
        },
        {
          id: "u1q9",
          question: "What byproduct is released during dehydration synthesis?",
          choices: ["CO₂", "O₂", "H₂O", "ATP"],
          correct: 2,
          explanation: "A water molecule is released when monomers are joined by a covalent bond."
        },
        {
          id: "u1q10",
          question: "Why is carbon the backbone of all known life?",
          choices: [
            "It is the most abundant element in the universe",
            "It can form four covalent bonds, enabling diverse macromolecules",
            "Carbon atoms are larger than most other atoms",
            "Carbon bonds are ionic and easy to break"
          ],
          correct: 1,
          explanation: "Carbon's four valence electrons allow chains, branches, and rings — the diversity life needs."
        }
      ]
    },
    "2": {
      title: "Cell Structure & Function",
      questions: [
        {
          id: "u2q1",
          question: "Which organelle modifies, sorts, and packages proteins for secretion?",
          choices: ["Rough ER", "Mitochondria", "Golgi apparatus", "Lysosome"],
          correct: 2,
          explanation: "The Golgi apparatus receives proteins from the ER, modifies them, then ships them to their destination."
        },
        {
          id: "u2q2",
          question: "What is the main structural difference between prokaryotic and eukaryotic cells?",
          choices: [
            "Prokaryotes have mitochondria; eukaryotes do not",
            "Eukaryotes have membrane-bound organelles and a nucleus; prokaryotes do not",
            "Prokaryotes are always larger",
            "Eukaryotes lack a cell membrane"
          ],
          correct: 1,
          explanation: "The defining feature of eukaryotes is membrane-bound organelles including a true nucleus."
        },
        {
          id: "u2q3",
          question: "The fluid mosaic model describes the cell membrane as:",
          choices: [
            "A rigid bilayer of proteins in lipids",
            "A flexible phospholipid bilayer with embedded proteins",
            "A solid layer of cholesterol surrounding proteins",
            "A single layer of glycoproteins"
          ],
          correct: 1,
          explanation: "The membrane is a phospholipid bilayer (fluid) with scattered proteins (mosaic) that can move laterally."
        },
        {
          id: "u2q4",
          question: "Which process moves substances against their concentration gradient and requires energy?",
          choices: ["Simple diffusion", "Facilitated diffusion", "Osmosis", "Active transport"],
          correct: 3,
          explanation: "Active transport uses ATP to move molecules from low to high concentration."
        },
        {
          id: "u2q5",
          question: "The endosymbiotic theory proposes that mitochondria originated from:",
          choices: [
            "Invaginations of the cell membrane",
            "Free-living prokaryotes engulfed by a host cell",
            "The nuclear envelope pinching off",
            "RNA molecules that gained a lipid coat"
          ],
          correct: 1,
          explanation: "Evidence includes double membranes, circular DNA, and 70S ribosomes matching prokaryotes."
        },
        {
          id: "u2q6",
          question: "Tight junctions between animal cells primarily function to:",
          choices: [
            "Allow communication between cells",
            "Provide mechanical anchoring",
            "Seal space between cells to prevent leakage",
            "Transport large molecules between cells"
          ],
          correct: 2,
          explanation: "Tight junctions fuse adjacent membranes, creating a waterproof seal. Critical in the gut and blood-brain barrier."
        },
        {
          id: "u2q7",
          question: "A cell increases its surface-area-to-volume ratio by:",
          choices: ["Growing larger", "Becoming more spherical", "Dividing into smaller cells", "Adding more organelles"],
          correct: 2,
          explanation: "Dividing restores a higher SA:V ratio, improving exchange of materials with the environment."
        },
        {
          id: "u2q8",
          question: "Which of the following is NOT a function of the cytoskeleton?",
          choices: ["Maintaining cell shape", "Enabling cell movement", "Anchoring organelles", "Synthesizing phospholipids"],
          correct: 3,
          explanation: "Phospholipid synthesis occurs in the smooth ER, not the cytoskeleton."
        },
        {
          id: "u2q9",
          question: "Plant cells differ from animal cells in that plant cells have:",
          choices: [
            "Mitochondria but no chloroplasts",
            "A cell wall, central vacuole, and chloroplasts",
            "Lysosomes and centrioles",
            "A nucleus but no ribosomes"
          ],
          correct: 1,
          explanation: "Plant cells uniquely have a rigid cell wall, large central vacuole, and chloroplasts."
        },
        {
          id: "u2q10",
          question: "What drives water to move via osmosis across a membrane?",
          choices: [
            "Active transport proteins",
            "A difference in water potential",
            "The sodium-potassium pump",
            "Endocytosis"
          ],
          correct: 1,
          explanation: "Water moves passively from high to low water potential — no energy needed."
        }
      ]
    },
    "3": {
      title: "Cellular Energetics",
      questions: [
        {
          id: "u3q1",
          question: "Where does the Krebs cycle take place?",
          choices: ["Cytoplasm", "Mitochondrial matrix", "Inner mitochondrial membrane", "Outer mitochondrial membrane"],
          correct: 1,
          explanation: "The Krebs cycle occurs in the mitochondrial matrix, producing CO₂, NADH, and FADH₂."
        },
        {
          id: "u3q2",
          question: "What is the net ATP yield from glycolysis per glucose molecule?",
          choices: ["0 ATP", "2 ATP", "32 ATP", "38 ATP"],
          correct: 1,
          explanation: "Glycolysis produces 4 ATP but uses 2, for a net yield of 2 ATP."
        },
        {
          id: "u3q3",
          question: "What is the direct source of O₂ released during photosynthesis?",
          choices: ["CO₂ split in the Calvin cycle", "H₂O split during light reactions", "NADPH oxidation", "ATP hydrolysis"],
          correct: 1,
          explanation: "Photolysis splits water molecules in the thylakoid, releasing O₂ as a byproduct."
        },
        {
          id: "u3q4",
          question: "Which molecule carries high-energy electrons to the electron transport chain?",
          choices: ["ATP", "NADH", "Pyruvate", "Acetyl-CoA"],
          correct: 1,
          explanation: "NADH and FADH₂ carry electrons from the Krebs cycle to the ETC."
        },
        {
          id: "u3q5",
          question: "What process allows yeast to produce ethanol from glucose without oxygen?",
          choices: ["Aerobic respiration", "The Krebs cycle", "Lactic acid fermentation", "Alcoholic fermentation"],
          correct: 3,
          explanation: "Alcoholic fermentation regenerates NAD⁺ so glycolysis can continue without oxygen."
        },
        {
          id: "u3q6",
          question: "What is the first stable product formed when CO₂ is fixed in the Calvin cycle?",
          choices: ["G3P", "RuBP", "3-PGA", "Glucose"],
          correct: 2,
          explanation: "CO₂ combines with RuBP and immediately splits into two molecules of 3-PGA."
        },
        {
          id: "u3q7",
          question: "Which pigment absorbs light most strongly in the red and blue regions?",
          choices: ["Carotenoids", "Xanthophylls", "Chlorophyll a", "Phycoerythrin"],
          correct: 2,
          explanation: "Chlorophyll a absorbs red and blue light, reflecting green — why plants look green."
        },
        {
          id: "u3q8",
          question: "H⁺ ions flow through which protein to drive ATP synthesis?",
          choices: ["Complex I", "Complex III", "Cytochrome c", "ATP synthase"],
          correct: 3,
          explanation: "H⁺ flows through ATP synthase down its gradient, powering phosphorylation of ADP to ATP."
        },
        {
          id: "u3q9",
          question: "A compound makes the inner mitochondrial membrane freely permeable to H⁺. What happens to ATP production?",
          choices: [
            "Increases — more H⁺ is available",
            "Stays the same",
            "Decreases — the H⁺ gradient is destroyed",
            "Increases — electrons move faster"
          ],
          correct: 2,
          explanation: "Without a proton gradient, H⁺ can't drive ATP synthase — oxidative phosphorylation collapses."
        },
        {
          id: "u3q10",
          question: "How do C4 plants reduce photorespiration?",
          choices: [
            "They fix CO₂ into a 4-carbon compound in mesophyll cells first",
            "They open stomata only at night",
            "They use a different RuBisCO that doesn't bind O₂",
            "They store CO₂ as gas in vacuoles"
          ],
          correct: 0,
          explanation: "C4 plants concentrate CO₂ in bundle sheath cells, minimizing RuBisCO's oxygenase activity."
        }
      ]
    },
    "4": {
      title: "Cell Communication & Cell Cycle",
      questions: [
        {
          id: "u4q1",
          question: "Which checkpoint evaluates whether conditions are right for DNA replication to begin?",
          choices: ["G2/M checkpoint", "Spindle assembly checkpoint", "G1/S checkpoint", "Cytokinesis checkpoint"],
          correct: 2,
          explanation: "The G1/S checkpoint is the 'point of no return' — the cell commits to dividing here."
        },
        {
          id: "u4q2",
          question: "A lipid-soluble signaling molecule typically binds its receptor:",
          choices: ["On the outer membrane surface", "Inside the cell, often in the nucleus", "In the extracellular matrix", "On ion channels"],
          correct: 1,
          explanation: "Hydrophobic signals cross the bilayer and bind intracellular receptors that act as transcription factors."
        },
        {
          id: "u4q3",
          question: "What activates cyclin-dependent kinases (CDKs)?",
          choices: ["Decreasing cyclin levels", "Binding to cyclin proteins", "ATP hydrolysis alone", "DNA phosphorylation"],
          correct: 1,
          explanation: "CDKs are inactive alone. Binding cyclin forms an active complex that drives cell-cycle progression."
        },
        {
          id: "u4q4",
          question: "Which second messenger is produced when adenylyl cyclase is activated?",
          choices: ["IP₃", "DAG", "cAMP", "Ca²⁺"],
          correct: 2,
          explanation: "Adenylyl cyclase converts ATP to cAMP, which activates protein kinase A (PKA)."
        },
        {
          id: "u4q5",
          question: "What directly pulls duplicated chromosomes to opposite poles during mitosis?",
          choices: ["Actin microfilaments", "Spindle fibers attached to kinetochores", "The nuclear envelope", "Cohesins"],
          correct: 1,
          explanation: "During anaphase, spindle microtubules shorten, pulling sister chromatids to opposite poles."
        },
        {
          id: "u4q6",
          question: "Paracrine signaling differs from endocrine signaling because paracrine signals:",
          choices: [
            "Travel through the bloodstream",
            "Affect only the releasing cell",
            "Act on nearby cells over short distances",
            "Require nuclear membrane receptors"
          ],
          correct: 2,
          explanation: "Paracrine signals diffuse short distances to neighboring cells. Endocrine signals travel via blood."
        },
        {
          id: "u4q7",
          question: "A mutation permanently activates a proto-oncogene. What effect does this have?",
          choices: [
            "The cell undergoes apoptosis",
            "The cell cycle is blocked at G1",
            "Cell division is promoted without proper signals",
            "DNA repair is activated"
          ],
          correct: 2,
          explanation: "Oncogenes drive continuous proliferation without normal growth signals — a hallmark of cancer."
        },
        {
          id: "u4q8",
          question: "During which phase of mitosis do chromosomes align at the metaphase plate?",
          choices: ["Prophase", "Metaphase", "Anaphase", "Telophase"],
          correct: 1,
          explanation: "In metaphase, chromosomes line up along the cell's equator before being separated."
        },
        {
          id: "u4q9",
          question: "What is signal amplification in cell signaling?",
          choices: [
            "Multiple receptors bind the same ligand",
            "One signal activates many intracellular molecules via a cascade",
            "The signal travels faster than normal",
            "The receptor releases more ligand"
          ],
          correct: 1,
          explanation: "One hormone binding one receptor can ultimately activate millions of enzyme molecules."
        },
        {
          id: "u4q10",
          question: "How does cytokinesis differ between animal and plant cells?",
          choices: [
            "Plant cells form a cleavage furrow",
            "Animal cells use a cleavage furrow; plant cells build a cell plate",
            "Animal cells divide only by binary fission",
            "Plant cells use actin rings"
          ],
          correct: 1,
          explanation: "Animal cells pinch inward with an actin ring. Plant cells build a new wall from Golgi vesicles."
        }
      ]
    },
    "5": {
      title: "Heredity",
      questions: [
        {
          id: "u5q1",
          question: "In a dihybrid cross AaBb × AaBb, what fraction of offspring show both dominant traits?",
          choices: ["1/4", "3/4", "9/16", "3/16"],
          correct: 2,
          explanation: "P(A_) = 3/4 and P(B_) = 3/4, so P(A_ B_) = 9/16."
        },
        {
          id: "u5q2",
          question: "A carrier mother (X^A X^a) and a normal father (X^A Y) have children. What fraction of daughters are carriers?",
          choices: ["0%", "25%", "50%", "100%"],
          correct: 2,
          explanation: "Half of daughters inherit X^a from mom, making them carriers (X^A X^a)."
        },
        {
          id: "u5q3",
          question: "Crossing over occurs during which stage of meiosis?",
          choices: ["Prophase I", "Metaphase II", "Anaphase I", "Telophase II"],
          correct: 0,
          explanation: "During prophase I, homologs pair up and exchange segments at chiasmata."
        },
        {
          id: "u5q4",
          question: "Which best describes incomplete dominance?",
          choices: [
            "One allele masks the other",
            "Both alleles are fully expressed",
            "The heterozygote shows an intermediate phenotype",
            "One allele is expressed in some tissues only"
          ],
          correct: 2,
          explanation: "Neither allele is fully dominant — the heterozygote shows a blended phenotype (e.g. pink flowers)."
        },
        {
          id: "u5q5",
          question: "A person with blood type AB has which genotype?",
          choices: ["I^A I^A", "I^B I^B", "I^A I^B", "ii"],
          correct: 2,
          explanation: "AB results from codominance — both I^A and I^B alleles are fully expressed."
        },
        {
          id: "u5q6",
          question: "What is the key difference between meiosis I and meiosis II?",
          choices: [
            "Meiosis I separates sister chromatids; meiosis II separates homologs",
            "Meiosis I separates homologs; meiosis II separates sister chromatids",
            "Both divisions separate homologs",
            "Meiosis II involves DNA replication"
          ],
          correct: 1,
          explanation: "Meiosis I is reductive (separates homologs). Meiosis II is like mitosis (separates sister chromatids)."
        },
        {
          id: "u5q7",
          question: "Non-disjunction in meiosis II produces gametes that are:",
          choices: [
            "Two normal and two aneuploid",
            "All aneuploid",
            "Two with an extra chromosome, two normal",
            "Two missing a chromosome, two normal"
          ],
          correct: 0,
          explanation: "Only the two cells from that meiosis II division are affected; the other two are normal."
        },
        {
          id: "u5q8",
          question: "In a test cross, the unknown organism is crossed with:",
          choices: [
            "Another dominant phenotype organism",
            "A homozygous dominant organism",
            "A homozygous recessive organism",
            "A heterozygous organism"
          ],
          correct: 2,
          explanation: "Crossing with homozygous recessive (aa) reveals whether the unknown is AA or Aa."
        },
        {
          id: "u5q9",
          question: "Epistasis occurs when:",
          choices: [
            "Two genes are on the same chromosome",
            "One gene masks expression of a different gene",
            "One gene controls multiple traits",
            "A trait has more than two alleles"
          ],
          correct: 1,
          explanation: "Epistasis is gene-gene interaction where one gene suppresses or modifies another."
        },
        {
          id: "u5q10",
          question: "Which is an example of polygenic inheritance?",
          choices: [
            "ABO blood type",
            "Human skin color",
            "Huntington's disease",
            "Sickle-cell anemia"
          ],
          correct: 1,
          explanation: "Skin color depends on multiple genes, each contributing to pigmentation — creating continuous variation."
        }
      ]
    }
}
  
export function getQuestions(unitNum) {
    return UNITS[unitNum]?.questions ?? [];
}