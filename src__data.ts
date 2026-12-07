export type Topic = { title: string; overview: string; objectives: string[]; keyPoints: string[]; check: string };
export type Module = { code: string; name: string; area: string; summary: string; topics: Topic[] };

const raw = [
  {
    "code": "BIO 1201",
    "name": "Cell Biology and Biochemistry",
    "area": "Biology",
    "summary": "Explore the molecular basis of life, cell structure, membranes, enzymes, information flow and cellular energy.",
    "topics": [
      [
        "Biological molecules and chemical foundations",
        "Atoms, ions, water, pH, carbohydrates, lipids, proteins and nucleic acids; relate molecular structure to biological function."
      ],
      [
        "Molecular identification tests",
        "Principles and interpretation of common qualitative tests for reducing sugars, starch, proteins and lipids. Record controls and avoid over-interpreting colour changes."
      ],
      [
        "Cell structure and ultrastructure",
        "Compare prokaryotic and eukaryotic cells; explain organelles, compartmentalisation and the relationship between structure and function."
      ],
      [
        "Cell membranes and transport",
        "Describe the fluid-mosaic model, membrane proteins, diffusion, osmosis, facilitated diffusion, active transport and vesicular transport."
      ],
      [
        "Cell division and cell cycle",
        "Explain interphase, mitosis, cytokinesis, meiosis and checkpoints; compare chromosome behaviour and biological significance."
      ],
      [
        "DNA replication",
        "Explain semi-conservative replication, origins, helicase, primase, DNA polymerases, ligase, leading and lagging strands, and proofreading."
      ],
      [
        "Transcription and translation",
        "Trace gene expression from DNA to RNA to polypeptide; explain RNA processing, codons, ribosomes and translation stages."
      ],
      [
        "Proteins and enzyme function",
        "Describe protein structure levels, active sites, specificity, induced fit, cofactors and factors affecting enzyme activity."
      ],
      [
        "Enzyme kinetics",
        "Interpret initial-rate data, saturation curves, Vmax and Km; distinguish competitive and non-competitive inhibition conceptually."
      ],
      [
        "Bioenergetics and cellular respiration",
        "Explain ATP coupling, redox reactions, glycolysis, link reaction, citric acid cycle, oxidative phosphorylation and fermentation."
      ]
    ]
  },
  {
    "code": "BIO 1202",
    "name": "Statistical Methods in Biology",
    "area": "Biology",
    "summary": "Use statistical thinking to describe biological variation, visualize data and make evidence-based inferences.",
    "topics": [
      [
        "Statistics and biological investigations",
        "Define population, sample, parameter, statistic, variable, bias, replication and sampling unit; distinguish observational and experimental studies."
      ],
      [
        "Data types and collection",
        "Classify categorical and quantitative variables; distinguish nominal, ordinal, discrete and continuous data; plan representative sampling."
      ],
      [
        "Tables and graphical displays",
        "Construct frequency tables, bar charts, histograms, pie charts, box plots and scatter plots; select displays according to data type."
      ],
      [
        "Measures of central tendency",
        "Calculate and interpret mean, median and mode; consider skewness, outliers and the effect of extreme observations."
      ],
      [
        "Measures of dispersion",
        "Calculate range, variance, standard deviation, quartiles and interquartile range; explain why spread matters in biological samples."
      ],
      [
        "Normal distribution and standard scores",
        "Interpret bell-shaped distributions, z-scores and empirical-rule approximations; check whether a normal model is plausible."
      ],
      [
        "Sampling distributions and confidence intervals",
        "Explain standard error, confidence level and interval interpretation; distinguish confidence intervals from ranges of individual observations."
      ],
      [
        "Hypothesis testing",
        "Formulate null and alternative hypotheses, select significance level, interpret p-values and explain Type I and Type II errors."
      ],
      [
        "Chi-square tests",
        "Apply goodness-of-fit and test-of-independence logic to categorical counts; check expected-frequency assumptions and interpret degrees of freedom."
      ],
      [
        "Correlation and regression",
        "Interpret scatter plots, correlation direction and strength, least-squares regression, slope, intercept, residuals and limits of prediction."
      ],
      [
        "Statistical software and reporting",
        "Organize data, select appropriate analyses, report estimates and uncertainty, and communicate results transparently."
      ]
    ]
  },
  {
    "code": "BIO 1203",
    "name": "General Microbiology",
    "area": "Biology",
    "summary": "Study microbial diversity, structure, growth, metabolism, ecology, disease and control.",
    "topics": [
      [
        "The microbial world and classification",
        "Survey bacteria, archaea, microscopic fungi, protists, viruses and acellular agents; distinguish cellular organisms from viruses."
      ],
      [
        "Microbial nomenclature and classification",
        "Use binomial nomenclature and hierarchical classification; understand why molecular evidence reshapes microbial relationships."
      ],
      [
        "Microscopy and staining",
        "Compare bright-field, phase-contrast, fluorescence and electron microscopy; explain resolution, magnification and staining purposes."
      ],
      [
        "Bacterial cell structure and identification",
        "Describe cell walls, membranes, nucleoid, ribosomes, capsules, flagella, pili and endospores; interpret basic morphology and staining."
      ],
      [
        "Microbial nutrition and metabolism",
        "Explain nutritional categories, energy generation, respiration, fermentation and biosynthetic requirements."
      ],
      [
        "Microbial growth and interactions",
        "Interpret growth curves and environmental effects; explain competition, mutualism, commensalism, parasitism and biofilms."
      ],
      [
        "Microorganisms in ecosystems and agriculture",
        "Discuss nutrient cycling, decomposition, plant growth-promoting rhizobacteria, cyanobacteria and actinomycetes."
      ],
      [
        "Mycoplasma and other unusual bacteria",
        "Describe wall-less mycoplasmas and their distinctive biology; compare them with typical bacteria."
      ],
      [
        "Viruses, viroids and prions",
        "Compare structure and replication strategies of viruses with viroids and prions; explain host specificity and disease relationships."
      ],
      [
        "Microbes, disease and cancer",
        "Explain infection stages, transmission and host responses; discuss established virus-associated cancer mechanisms at an introductory level."
      ],
      [
        "Antibiotics and microbial control",
        "Describe antimicrobial targets, antibiotic-producing microbes, resistance principles, sterilisation, disinfection and aseptic technique."
      ],
      [
        "Microbial biofilms",
        "Explain attachment, extracellular matrix, maturation and dispersal; relate biofilms to medical, industrial and environmental contexts."
      ]
    ]
  },
  {
    "code": "BOT 1201",
    "name": "Plant Diversity",
    "area": "Botany",
    "summary": "Understand plant classification, evolutionary transitions and the diversity of fungi, algae and land plants.",
    "topics": [
      [
        "History and principles of classification",
        "Explain why organisms are classified, compare artificial and natural systems, and introduce phylogenetic classification."
      ],
      [
        "Plant evolution and major transitions",
        "Discuss photosynthetic ancestry, adaptations to land, vascular tissue, seeds and evolutionary relationships among major groups."
      ],
      [
        "Fungi: diversity and structure",
        "Describe fungal hyphae, mycelium, cell walls, nutrition and major reproductive structures; distinguish fungi from plants."
      ],
      [
        "Fungi: ecological and economic importance",
        "Explain decomposition, mycorrhizae, pathogens, food production and industrial uses with locally relevant examples."
      ],
      [
        "Algae and photosynthetic protists",
        "Compare major algal groups by pigments, storage products, cell structure, habitat and ecological role."
      ],
      [
        "Bryophytes",
        "Describe liverworts, mosses and hornworts; explain gametophyte dominance, water dependence and alternation of generations."
      ],
      [
        "Pteridophytes",
        "Explain vascular tissue, sporophyte dominance, sori and spores; compare lycophytes and ferns at an introductory level."
      ],
      [
        "Gymnosperms",
        "Describe naked seeds, cones, pollen and adaptations to terrestrial environments; compare major gymnosperm lineages."
      ],
      [
        "Lichens",
        "Explain the lichen symbiosis, thallus forms, reproduction, ecological roles and use as environmental indicators."
      ],
      [
        "Comparative evolution and habitat adaptations",
        "Compare life cycles, reproductive structures and habitat adaptations across fungi, algae, bryophytes, pteridophytes and gymnosperms."
      ]
    ]
  },
  {
    "code": "BOT 1202",
    "name": "Functional Plant Anatomy and Basic Wood Science",
    "area": "Botany",
    "summary": "Connect plant tissue organization and secondary growth with wood structure, properties and timber use.",
    "topics": [
      [
        "Plant body organization",
        "Describe tissue systems, organs and the relationship between cellular specialization and whole-plant function."
      ],
      [
        "Meristems: types, origin and function",
        "Compare apical, intercalary and lateral meristems; explain primary growth and the roles of vascular and cork cambia."
      ],
      [
        "Primary stem anatomy",
        "Identify epidermis, cortex, vascular tissues and pith; compare typical dicot and monocot stem arrangements."
      ],
      [
        "Primary root anatomy",
        "Explain epidermis, cortex, endodermis, pericycle and vascular cylinder; compare root anatomy in monocots and dicots."
      ],
      [
        "Leaf anatomy",
        "Compare dorsiventral, isobilateral and needle-like leaves; relate mesophyll and stomatal distribution to function."
      ],
      [
        "Secondary growth",
        "Explain vascular cambium activity, secondary xylem, secondary phloem, annual rings and periderm formation."
      ],
      [
        "Anomalous secondary growth",
        "Describe selected departures from typical secondary growth and explain why patterns differ among plant groups."
      ],
      [
        "Ecological plant anatomy",
        "Relate anatomical traits to water availability, light, salinity and other environmental conditions."
      ],
      [
        "Wood structure and composition",
        "Describe secondary xylem, vessels, tracheids, fibres, parenchyma, rays, cellulose, hemicellulose and lignin."
      ],
      [
        "Wood properties and timber identification",
        "Relate anatomy to density, strength, durability and workability; introduce identification features, including relevant Sri Lankan timber species."
      ],
      [
        "Wood defects, grading and seasoning",
        "Explain knots, checks, shakes, warping, grading principles, moisture content and seasoning methods."
      ],
      [
        "Wood preservation and Sri Lankan industries",
        "Discuss biological deterioration, preservation principles, sustainable use and the role of timber in local industries."
      ]
    ]
  },
  {
    "code": "ZOO 1201",
    "name": "Invertebrate Diversity",
    "area": "Zoology",
    "summary": "Compare invertebrate body plans, major phyla, organ systems, life cycles and evolutionary relationships.",
    "topics": [
      [
        "Animal body plans and evolutionary concepts",
        "Explain symmetry, germ layers, body cavities, segmentation, cephalisation and developmental patterns."
      ],
      [
        "Protozoans and unicellular eukaryotes",
        "Survey representative protists traditionally studied in zoology; compare locomotion, nutrition and reproduction."
      ],
      [
        "Porifera",
        "Describe sponge body organization, canal systems, choanocytes, feeding, skeletons and reproduction."
      ],
      [
        "Cnidaria and Ctenophora",
        "Compare tissue-level organization, symmetry, cnidocytes, comb rows, body forms and life cycles."
      ],
      [
        "Platyhelminthes",
        "Explain flatworm body organization, free-living and parasitic forms, organ systems and life-cycle adaptations."
      ],
      [
        "Nematoda",
        "Describe the pseudocoelom, cuticle, complete digestive tract, moulting and ecological and parasitic examples."
      ],
      [
        "Mollusca",
        "Compare the mantle, foot, visceral mass and shell; survey gastropods, bivalves and cephalopods."
      ],
      [
        "Annelida",
        "Explain segmentation, coelom, locomotion, circulation and representative polychaetes, oligochaetes and leeches."
      ],
      [
        "Onychophora and minor phyla",
        "Describe key characteristics and evolutionary significance of velvet worms and selected minor invertebrate groups."
      ],
      [
        "Arthropoda",
        "Explain tagmosis, jointed appendages, exoskeleton, moulting and diversity of chelicerates, myriapods, crustaceans and insects."
      ],
      [
        "Echinodermata",
        "Describe the water vascular system, adult pentaradial symmetry, larval bilateral symmetry and major classes."
      ],
      [
        "Comparative physiology, reproduction and ecology",
        "Compare feeding, gas exchange, transport, excretion, reproduction, development and ecological roles across major groups."
      ]
    ]
  },
  {
    "code": "ZOO 1302",
    "name": "Vertebrate Diversity",
    "area": "Zoology",
    "summary": "Trace chordate and vertebrate diversity, adaptations and evolutionary relationships from aquatic to terrestrial life.",
    "topics": [
      [
        "Chordate body plan and defining features",
        "Explain notochord, dorsal hollow nerve cord, pharyngeal slits, endostyle or thyroid, and post-anal tail."
      ],
      [
        "Vertebrate origins and classification",
        "Introduce vertebrate relationships, major lineages and evidence used in classification."
      ],
      [
        "Jawless vertebrates",
        "Describe living jawless fishes, their feeding adaptations, skeletons and evolutionary context."
      ],
      [
        "Jawed fishes",
        "Compare cartilaginous and bony fishes; explain fins, gills, buoyancy, sensory systems and reproductive diversity."
      ],
      [
        "Amphibia",
        "Describe amphibian body organization, skin, respiration, reproduction, metamorphosis and dependence on moist environments."
      ],
      [
        "Reptilia",
        "Explain amniotic adaptations, integument, respiration, reproduction and diversity of turtles, lizards, snakes and crocodilians."
      ],
      [
        "Aves",
        "Describe feathers, flight-related anatomy, respiration, circulation, thermoregulation, reproduction and ecological adaptations."
      ],
      [
        "Mammalia",
        "Explain hair, mammary glands, dentition, endothermy and the diversity of monotremes, marsupials and placentals."
      ],
      [
        "Comparative vertebrate anatomy and physiology",
        "Compare skeletal, muscular, digestive, respiratory, circulatory, excretory, nervous and reproductive systems."
      ],
      [
        "Evolutionary adaptations and ecology",
        "Relate structural and physiological traits to aquatic, terrestrial, aerial and specialized habitats."
      ]
    ]
  }
] as const;
export const modules: Module[] = raw.map(m => ({...m, topics: m.topics.map((t: any, i: number) => ({ title:t[0], overview:t[1], objectives:[`Explain the core concepts in ${t[0].toLowerCase()}.`,`Use appropriate biological terminology and examples.`,`Apply the concepts to interpret a biological observation or question.`], keyPoints:[t[1],`Connect structure with function and identify the level of biological organization involved.`,`Use evidence and appropriate terminology when comparing examples.`], check:`Can you explain ${t[0].toLowerCase()} in your own words and give one relevant example?` }))}));
