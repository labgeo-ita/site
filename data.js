/* =====================================================================
   LabGeo-ITA — base de dados do site
   Edite este arquivo para atualizar pesquisadores, linhas, projetos,
   instituições parceiras, alumni e publicações.
   ===================================================================== */

const TBD = { pt: "A preencher", en: "To be filled in" };

/* ---------- Linhas de pesquisa ---------- */
const LINES = [
  { id: "l1", img: "aeroporto.jpg", icon: "fa-plane-up",
    tag: { pt: "ENGENHARIA", en: "ENGINEERING" },
    title: { pt: "Sensoriamento Remoto Aplicado à Infraestrutura e Transportes", en: "Remote Sensing Applied to Infrastructure and Transport" },
    desc: { pt: "Métodos e aplicações de SR óptico, SAR e LiDAR para diagnóstico, monitoramento e planejamento de infraestruturas críticas, com ênfase em aeroportos, transporte aéreo e sistemas urbanos.",
            en: "Methods and applications of optical RS, SAR, and LiDAR for diagnosis, monitoring, and planning of critical infrastructure, with emphasis on airports, air transport, and urban systems." } },
  { id: "l2", img: "tunel.jpg", icon: "fa-satellite-dish",
    tag: { pt: "ENGENHARIA", en: "ENGINEERING" },
    title: { pt: "Geodinâmica, Geotecnia e Monitoramento de Deformações do Terreno", en: "Geodynamics, Geotechnics, and Terrain Deformation Monitoring" },
    desc: { pt: "Interferometria SAR e dados de alta resolução para análise de subsidência, recalques e impactos geotécnicos associados a obras de infraestrutura urbana e subterrânea.",
            en: "InSAR and high-resolution data for analyzing subsidence, settlement, and geotechnical impacts associated with urban and underground infrastructure works." } },
  { id: "l3", img: "painel_3.png", icon: "fa-water",
    tag: { pt: "SENSORIAMENTO REMOTO", en: "REMOTE SENSING" },
    title: { pt: "Desastres, Hidrologia e Resiliência", en: "Disasters, Hydrology, and Resilience" },
    desc: { pt: "Desenvolvimento de modelos e mapeamentos geoespaciais para avaliação de risco, vulnerabilidade e resiliência de sistemas socioambientais e infraestruturas frente a eventos extremos.",
            en: "Development of geospatial models and mapping for risk assessment, vulnerability, and resilience of socio-environmental systems and infrastructure against extreme events." } },
  { id: "l4", img: "ecologia.jpg", icon: "fa-feather-pointed",
    tag: { pt: "ECOLOGIA", en: "ECOLOGY" },
    title: { pt: "Ecologia Espacial e Interações Fauna–Infraestrutura", en: "Spatial Ecology and Fauna–Infrastructure Interactions" },
    desc: { pt: "Aplicação de geotecnologias para o estudo de sistemas ecológicos, grandes animais e interações críticas entre fauna, clima e infraestrutura, incluindo segurança operacional aeroportuária.",
            en: "Application of geotechnologies to study ecological systems, large animals, and critical interactions between fauna, climate, and infrastructure, including airport operational safety." } },
  { id: "l5", img: "simulacao.jpg", icon: "fa-diagram-project",
    tag: { pt: "SIMULAÇÃO", en: "SIMULATION" },
    title: { pt: "Modelagem Geoespacial, Sistemas Complexos e Tomada de Decisão", en: "Geospatial Modeling, Complex Systems, and Decision Making" },
    desc: { pt: "Integração de geoprocessamento, estatística, análise multicritério e teoria de sistemas complexos adaptativos para suporte à decisão em engenharia, ecologia e planejamento territorial.",
            en: "Integration of geoprocessing, statistics, multi-criteria analysis, and complex adaptive systems theory for decision support in engineering, ecology, and territorial planning." } },
  { id: "l6", img: "glaciologia.jpg", icon: "fa-snowflake",
    tag: { pt: "GLACIOLOGIA", en: "GLACIOLOGY" },
    title: { pt: "Glaciologia e Criosfera", en: "Glaciology and Cryosphere" },
    desc: { pt: "Estudo de geleiras, mantos de gelo e processos da criosfera por meio de sensoriamento remoto, modelagem e fusão de dados. (Texto genérico — a preencher.)",
            en: "Study of glaciers, ice sheets and cryospheric processes through remote sensing, modelling and data fusion. (Generic text — to be filled in.)" } },
];

/* ---------- Projetos ---------- */
const PROJECTS = [
  { id: "mesaa", name: "MESA-A (Automatiza)", status: "ongoing", period: { pt: "2025 - Atual", en: "2025 - Present" }, lines: ["l1", "l5"],
    desc: { pt: "Metodologia de Escolha de Sítios Aeroportuários - Automatização e aprimoramento de processos de seleção com ferramentas geoespaciais.",
            en: "Methodology for Airport Site Selection - Automation and improvement of selection processes with geospatial tools." } },
  { id: "lessonia", name: "LESSONIA", status: "ongoing", period: { pt: "2023 - Atual", en: "2023 - Present" }, lines: ["l1", "l2", "l6"],
    desc: { pt: "O projeto LESSONIA, fruto de uma parceria de transferência tecnológica com a ICEYE, utiliza sensores SAR de banda-X para o monitoramento de infraestruturas críticas e ambientes extremos.",
            en: "The LESSONIA project, a technology-transfer partnership with ICEYE, uses X-band SAR sensors for monitoring critical infrastructure and extreme environments." } },
  { id: "mesa", name: "MESA (SAC)", status: "finished", period: "2019 - 2023", lines: ["l5", "l1"],
    desc: { pt: "Desenvolvimento da metodologia base para seleção de novos sítios aeroportuários regionais no Brasil.",
            en: "Development of the base methodology for selecting new regional airport sites in Brazil." } },
  { id: "elos", name: "ELOS (FAPESP)", status: "finished", period: "2019 - 2023", lines: ["l4", "l5"],
    desc: { pt: "Este projeto investiga as lacunas técnicas e sociais dos programas de Pagamento por Serviços Ambientais (PSA).",
            en: "This project investigates the technical and social gaps in Payment for Ecosystem Services (PES) programs." } },
];

/* ---------- Pessoas (ordenadas alfabeticamente por grupo) ----------
   group: leader | researcher | student | tech
   lattes: ID de 16 dígitos do currículo Lattes                        */
const PEOPLE = [
  { id: "eduardo", group: "leader", name: "Dr. Eduardo Moraes Arraut", short: "Eduardo Arraut", photo: "eduardo.jpg", lattes: "6644520104732336",
    role: { pt: "Líder do Laboratório & Professor", en: "Head of Laboratory & Professor" },
    bio: { pt: "<strong>Formação & Atuação:</strong> Professor de Geomática no ITA. Especialista em Sistemas Complexos Adaptativos, Sensoriamento Remoto, Ecologia de Grandes Animais e Infraestrutura Aeronáutica.",
           en: "<strong>Background:</strong> Geomatics Professor at ITA. Expert in Complex Adaptive Systems, Remote Sensing, Large Animal Ecology, and Aeronautical Infrastructure." },
    focus: { pt: "Seleção de sítios aeroportuários, mitigação de riscos de inundação e monitoramento ambiental.", en: "Airport site selection, flood-risk mitigation, and environmental monitoring." },
    lines: ["l1", "l2", "l4", "l5"], projects: ["mesaa", "lessonia", "mesa", "elos"] },

  { id: "gabriela", group: "researcher", name: "Dra. Gabriela Paola Ribeiro Banon", short: "Gabriela Banon", photo: "GPRB.jpg", lattes: "7642443072435520",
    role: { pt: "Pesquisadora Colaboradora (ITA)", en: "Collaborating Researcher (ITA)" },
    bio: { pt: "<strong>Formação:</strong> Pós-doutorado em Sensoriamento Remoto (INPE). Doutorado em Medicina Veterinária (USP).<br><strong>Áreas de Interesse:</strong> Ecologia do movimento, Ecologia espacial, Modelagem ecológica, Conservação da fauna.",
           en: "<strong>Background:</strong> Postdoctoral Fellow in Remote Sensing (INPE). PhD in Veterinary Medicine (USP).<br><strong>Interest Areas:</strong> Movement ecology, Spatial ecology, Ecological modeling, Wildlife conservation." },
    focus: { pt: "A onça-parda como engenheira de ecossistemas: potencial para a restauração da paisagem e de serviços ecossistêmicos.",
             en: "The puma as an ecosystem engineer: potential for landscape restoration and ecosystem services." },
    lines: ["l4"], projects: ["elos"] },

  { id: "kaian", group: "researcher", name: "Dr. Kaian Shahateet", short: "Kaian Shahateet", photo: "kaian.gif", lattes: "5247004527593247",
    role: { pt: "Pesquisador (ITA)", en: "Researcher (ITA)" },
    bio: { pt: "<strong>Formação:</strong> Doutor em Engenharia Matemática (UPM).<br><strong>Áreas de Interesse:</strong> Criosfera, Aprendizado de Máquina, Fusão de Dados.",
           en: "<strong>Background:</strong> PhD in Mathematical Engineering (UPM).<br><strong>Interest Areas:</strong> Cryosphere, Machine Learning, Data Fusion." },
    focus: { pt: "Mapping of Glacier Fractures in Antarctica via Remote Sensing Data Fusion.", en: "Mapping of Glacier Fractures in Antarctica via Remote Sensing Data Fusion." },
    lines: ["l6", "l5"], projects: ["mesaa", "lessonia"] },

  { id: "alef", group: "student", name: "Álef Gonçalves Quintanilha", short: "Álef Quintanilha", photo: "alef.gif", lattes: "7527564826180984",
    role: { pt: "Mestrando em Engenharia de Infraestrutura Aeronáutica (ITA)", en: "MSc Student in Aeronautical Infrastructure Engineering (ITA)" },
    bio: { pt: "<strong>Formação:</strong> Esp. em Engenharia de Dados (PUC-Minas) e Grad. em Sistemas (FATEC).<br><strong>Áreas de Interesse:</strong> Ciência da Computação, Tecnologia da Informação, Planejamento Aeroportuário.",
           en: "<strong>Background:</strong> Specialist in Data Engineering (PUC-Minas) and B.Sc. in Systems (FATEC).<br><strong>Interest Areas:</strong> Computer Science, IT, Airport Planning." },
    focus: { pt: "Detecção de voos não colaborativos na Amazônia: Abordagem Integrada com SR por Sinais Radares.", en: "Detection of non-cooperative flights in the Amazon: Integrated approach with radar-signal RS." },
    lines: ["l1"], projects: ["mesaa"] },

  { id: "aluizio", group: "student", name: "MSc. Aluizio Brito Maia", short: "Aluizio Maia", photo: "aluizio.jpeg", lattes: "8817900721556290",
    role: { pt: "Doutorando em Engenharia de Infraestrutura Aeronáutica (ITA)", en: "PhD Candidate in Aeronautical Infrastructure Engineering (ITA)" },
    bio: { pt: "<strong>Formação:</strong> Mestre em Sensoriamento Remoto (INPE) e Geógrafo (UFMG).<br><strong>Áreas de Interesse:</strong> Hidrologia, Risco de Inundação, Planejamento Aeroportuário.",
           en: "<strong>Background:</strong> MSc in Remote Sensing (INPE) and Geographer (UFMG).<br><strong>Interest Areas:</strong> Hydrology, Flood Risk, Airport Planning." },
    focus: { pt: "A Geospatial Model for Resilient Airport Location Assessment in Brazil.", en: "A Geospatial Model for Resilient Airport Location Assessment in Brazil." },
    lines: ["l3", "l1"], projects: ["mesaa", "lessonia"] },

  { id: "bruna", group: "student", name: "MSc. Bruna Bortoluzzi Miraya", short: "Bruna Miraya", photo: "bruna.gif", lattes: "8818133620232586",
    role: { pt: "Mestre em Engenharia de Infraestrutura Aeronáutica (ITA)", en: "MSc in Aeronautical Infrastructure Engineering (ITA)" },
    bio: { pt: "<strong>Formação:</strong> Mestre em Eng. de Infraestrutura Aeronáutica (ITA) e Geóloga (USP).<br><strong>Áreas de Interesse:</strong> Geotecnia, Interferometria SAR, Obras Subterrâneas.",
           en: "<strong>Background:</strong> MSc in Aeronautical Infrastructure Eng. (ITA) and Geologist (USP).<br><strong>Interest Areas:</strong> Geotechnics, InSAR, Underground Works." },
    focus: { pt: "Recalque da linha 2 do metrô de SP e patologias em edificações: uma abordagem por SAR.", en: "Settlement of São Paulo Metro Line 2 and building pathologies: a SAR approach." },
    lines: ["l2"], projects: ["lessonia"] },

  { id: "elida", group: "student", name: "MSc. Élida Ariele Pereira Magalhães", short: "Élida Magalhães", photo: "elida.gif", lattes: "7619939585443951",
    role: { pt: "Mestre em Engenharia de Infraestrutura Aeronáutica (ITA)", en: "MSc in Aeronautical Infrastructure Engineering (ITA)" },
    bio: { pt: "<strong>Formação:</strong> Mestre em Eng. de Infraestrutura Aeronáutica (ITA) e Meteorologista (UFPA).<br><strong>Áreas de Interesse:</strong> Meteorologia Sinótica, Ecologia, Climatologia.",
           en: "<strong>Background:</strong> MSc in Aeronautical Infrastructure Eng. (ITA) and Meteorologist (UFPA).<br><strong>Interest Areas:</strong> Synoptic Meteorology, Ecology, Climatology." },
    focus: { pt: "Fatores Meteorológicos Influenciadores do Voo de Aves Planadoras.", en: "Meteorological Factors Influencing Soaring Bird Flight." },
    lines: ["l4"], projects: [] },

  { id: "ezequiel", group: "student", name: "MSc. Ezequiel Silva Rocha", short: "Ezequiel Rocha", photo: "ze.gif", lattes: "7922956208156198",
    role: { pt: "Doutorando em Engenharia de Infraestrutura Aeronáutica (ITA)", en: "PhD Candidate in Aeronautical Infrastructure Engineering (ITA)" },
    bio: { pt: "<strong>Formação:</strong> Mestre em Sensoriamento Remoto (INPE) e Engenheiro Civil (UEMA).<br><strong>Áreas de Interesse:</strong> LiDAR, Pavimentação, Eng. de Transportes.",
           en: "<strong>Background:</strong> MSc in Remote Sensing (INPE) and Civil Engineer (UEMA).<br><strong>Interest Areas:</strong> LiDAR, Pavement Engineering, Transport Eng." },
    focus: { pt: "Monitoramento Preditivo da Saúde Estrutural de Pavimentos Aeroportuários (InSAR + LiDAR).", en: "Predictive Structural Health Monitoring of Airport Pavements (InSAR + LiDAR)." },
    lines: ["l1", "l2"], projects: ["mesaa", "lessonia"] },

  { id: "gilson", group: "student", name: "MSc. Gilson V. Soares Júnior", short: "Gilson Soares Jr.", photo: "gilson.gif", lattes: "5808475579965381",
    role: { pt: "Mestre em Engenharia de Infraestrutura Aeronáutica (ITA)", en: "MSc in Aeronautical Infrastructure Engineering (ITA)" },
    bio: { pt: "<strong>Formação:</strong> Mestre em Eng. de Infraestrutura Aeronáutica (ITA) e Eng. Eletricista (ETEP).<br><strong>Áreas de Interesse:</strong> InSAR, Sensoriamento Remoto, Inteligência Artificial.",
           en: "<strong>Background:</strong> MSc in Aeronautical Infrastructure Eng. (ITA) and Electrical Engineer (ETEP).<br><strong>Interest Areas:</strong> InSAR, Remote Sensing, Artificial Intelligence." },
    focus: { pt: "Monitoramento de Subsidência da Superfície Urbana Usando InSAR e Inteligência Artificial.", en: "Urban Surface Subsidence Monitoring Using InSAR and Artificial Intelligence." },
    lines: ["l2"], projects: ["lessonia"] },

  { id: "leon", group: "student", name: "MSc. Leon Mortari", short: "Leon Mortari", photo: "leon.gif", lattes: "6075587921021179",
    role: { pt: "Doutorando em Engenharia de Infraestrutura Aeronáutica (ITA)", en: "PhD Candidate in Aeronautical Infrastructure Engineering (ITA)" },
    bio: { pt: "<strong>Formação:</strong> Eng. Ambiental, Mestre em Geociências (UnB).<br><strong>Áreas de Interesse:</strong> Glaciologia, Sensoriamento Remoto na Antártica, Análise Multicritério.",
           en: "<strong>Background:</strong> Environmental Eng., MSc in Geosciences (UnB).<br><strong>Interest Areas:</strong> Glaciology, Antarctic Remote Sensing, Multi-criteria Analysis." },
    focus: { pt: "Monitoramento e análise da criosfera na Antártica por sensoriamento remoto.", en: "Antarctic cryosphere monitoring and analysis via remote sensing." },
    lines: ["l6", "l5"], projects: ["lessonia"] },

  { id: "nadinne", group: "tech", name: "MSc. Nadinne Oliveira", short: "Nadinne Oliveira", photo: "nadinne.gif", lattes: "3915033815303466",
    role: { pt: "Técnica em Geoprocessamento e Sargento da Força Aérea Brasileira", en: "Geoprocessing Technician and Brazilian Air Force Sergeant" },
    bio: { pt: "<strong>Formação:</strong> Mestre em Geografia (UFSM).<br><strong>Áreas de Interesse:</strong> Geoprocessamento, Cartografia, Sensoriamento Remoto.",
           en: "<strong>Background:</strong> MSc in Geography (UFSM).<br><strong>Interest Areas:</strong> Geoprocessing, Cartography, Remote Sensing." },
    lines: ["l1"], projects: [] },
];

/* ---------- Rede de colaboração acadêmica (logos de instituições) ----------
   Adicione o arquivo da logo na pasta do site e preencha `logo: "arquivo.png"` */
const INSTITUTIONS = [
  { name: "ITA", sub: { pt: "Instituto Tecnológico de Aeronáutica", en: "Aeronautics Institute of Technology" }, logo: "" },
  { name: "INPE", sub: { pt: "Instituto Nacional de Pesquisas Espaciais", en: "National Institute for Space Research" }, logo: "" },
  { name: "University of Oxford", sub: { pt: "Reino Unido", en: "United Kingdom" }, logo: "" },
  { name: "Blekinge Institute of Technology", sub: { pt: "Suécia", en: "Sweden" }, logo: "" },
  { name: "UK Centre for Ecology & Hydrology", sub: { pt: "Reino Unido", en: "United Kingdom" }, logo: "" },
  { name: "Helmholtz-Zentrum (UFZ)", sub: { pt: "Alemanha", en: "Germany" }, logo: "" },
];

/* ---------- Graduandos com TCC em andamento (Início: 2026) ---------- */
const UNDERGRADS_ONGOING = [
  { name: "Levi Gurgel de Lima", year: "2026", inst: "ITA",
    topic: "Relação Espaço-Temporal entre Pistas de Pouso e Mineração Ilegal na Amazônia Legal Brasileira usando Sistemas de Alertas de Distúrbios Florestais" },
  { name: "Marcelo Maciel Bohler de Oliveira", year: "2026", inst: "ITA",
    topic: "Análise Socioeconômica e Ambiental de Homicídios no Vale do Paraíba" },
  { name: "Yves Gabriel Queiroz de Sousa", year: "2026", inst: "ITA",
    topic: "Proposta de valoração geoespacial do preço do aluguel residencial na cidade de São Paulo" },
];

/* ---------- Alumni (Ex-Alunos — sem membros ativos do laboratório) ---------- */
const ALUMNI_POST = [
  ["Adriano Ferreira", { pt: "Mestre em Eng. de Infraestrutura Aeronáutica (MSc, 2021) — Co-orientação (ITA)", en: "MSc in Aeronautical Infrastructure Eng. (2021) — Co-supervision (ITA)" }],
  ["Anna Patricia Calderon Quiñónez", { pt: "Especialização em Wildlife Conservation Practice (2015) — University of Oxford", en: "Postgraduate Diploma in International Wildlife Conservation Practice (2015) — University of Oxford" }],
  ["Bruna Helena Pedroso Fabrin", { pt: "Doutora em Pesquisa Operacional e Transporte Aéreo (PhD, 2023) — Co-orientação (ITA)", en: "PhD in Operations Research & Air Transport (2023) — Co-supervision (ITA)" }],
  ["Maria Patricia Moura de Lima", { pt: "Mestre em Educação (MSc, 2017) — Co-orientação (UFC)", en: "MSc in Education (2017) — Co-supervision (UFC)" }],
  ["Thiago Milanez Cypreste", { pt: "Mestre em Eng. de Infraestrutura Aeronáutica (MSc, 2024) — ITA", en: "MSc in Aeronautical Infrastructure Eng. (2024) — ITA" }],
];

const ALUMNI_GRAD = [
  ["Alberto Sayão", { pt: "Engenharia Civil (2019) — ITA", en: "Civil Engineering (2019) — ITA" }],
  ["João Carlos Daniel de Barros", { pt: "Engenharia Civil (2021) — ITA", en: "Civil Engineering (2021) — ITA" }],
  ["Letícia Marcela Pinheiro Rodrigues", { pt: "TCC Engenharia Civil (2025) — ITA", en: "BSc Thesis, Civil Engineering (2025) — ITA" }],
  ["Luan Torres de Oliveira", { pt: "TCC Engenharia Civil (2019) — ITA", en: "BSc Thesis, Civil Engineering (2019) — ITA" }],
  ["Samantha Cristina Alves", { pt: "Iniciação Científica em Biologia (2010) — UNIVAP", en: "Undergraduate Research, Biology (2010) — UNIVAP" }],
  ["Silvana Pando Braga", { pt: "TCC Biologia (2015) — UNIVAP", en: "BSc Thesis, Biology (2015) — UNIVAP" }],
];

/* ---------- Publicações ----------
   type: scientific | technical
   kind: journal (Revista) | conference (Evento) | chapter (Capítulo) | technical (Técnico)
   authors: ids de PEOPLE vinculados (membros do lab)                 */
const PUBLICATIONS = [
  /* ---- 2026 ---- */
  { year: 2026, type: "scientific", kind: "conference",
    title: "Beyond Accuracy: A Computational-Robustness Comparison of Point Cloud Registration Algorithms.",
    authorsText: "Rocha, E. S.; Maia, A. B.; Almeida, C. M.; Ruiz, P. R. S.; Silva, M. F.; Silva, R. M.; Tommaselli, A. M. G.; Arraut, E. M.",
    venue: "The International Archives of the Photogrammetry, Remote Sensing and Spatial Information Sciences, v. L-4/W2-2026, p. 179–184",
    authors: ["ezequiel", "aluizio", "eduardo"], lines: ["l1"],
    url: "https://doi.org/10.5194/isprs-archives-L-4-W2-2026-179-2026" },

  { year: 2026, type: "scientific", kind: "journal",
    title: "Flood Detection in Optical Systems: A Novel Approach to Overcome Cloud Cover With DEM Data.",
    authorsText: "Maia, A. B.; Rennó, C. D.; Novo, E. M. L. M.; Mira, Í. R. C.",
    venue: "IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing, v. 19, p. 904–918",
    authors: ["aluizio"], lines: ["l3", "l1"],
    url: "https://doi.org/10.1109/JSTARS.2025.3637509" },

  { year: 2026, type: "scientific", kind: "journal",
    title: "Flooding in the Tamanduateí River Hydrographic Basin: A Spatial and Multifactorial Analysis.",
    authorsText: "De Mira, Í. R. C.; Maia, A. B.; Monteiro, A. M. V.; Santos, L. B. L.; Rennó, C. D.",
    venue: "Transactions in GIS, v. 30",
    authors: ["aluizio"], lines: ["l3"],
    url: "https://doi.org/10.1111/tgis.70213" },

  { year: 2026, type: "scientific", kind: "conference",
    title: "Towards Smart Airports: Use of Segmentation and Classification Algorithms to Map Airdromes Features using High-Spatial Resolution LiDAR and Photogrammetry.",
    authorsText: "Maia, A. B.; Rocha, E. S.; Escobar Silva, E. V.; Marques-Carvalho, R.; Almeida, C. M.; Arraut, E. M.; Silva, E. J.",
    venue: "The International Archives of the Photogrammetry, Remote Sensing and Spatial Information Sciences, v. L-4/W2-2026, p. 119–124",
    authors: ["aluizio", "ezequiel", "eduardo"], lines: ["l1"],
    url: "https://isprs-archives.copernicus.org/articles/L-4-W2-2026/119/2026/" },

  { year: 2026, type: "scientific", kind: "conference",
    title: "Urban Morphology and Infrastructure Patterns: A LiDAR-Based 3D Cluster Analysis Using Verticalization as a Proxy.",
    authorsText: "Rocha, E. S.; Maia, A. B.; Almeida, C. M.; Ruiz, P. R. S.",
    venue: "ISPRS Annals of the Photogrammetry, Remote Sensing and Spatial Information Sciences, v. X-3/W4-2025, p. 313–318",
    authors: ["ezequiel", "aluizio"], lines: ["l1"],
    url: "https://doi.org/10.5194/isprs-annals-X-3-W4-2025-313-2026" },

  { year: 2026, type: "scientific", kind: "conference",
    title: "Measuring vertical ground displacement from São Paulo Line 2 subway perforation with PSInSAR and ICEYE data.",
    authorsText: "Miraya, B. B.; Arraut, E. M.; Massayuki, F.; Peterson, M.; Javadi, S.; Machado, R.",
    venue: "European Geosciences Union General Assembly (EGU26), Vienna",
    authors: ["bruna", "eduardo"], lines: ["l2"],
    url: "https://meetingorganizer.copernicus.org/EGU26/EGU26-20520.html" },

  { year: 2026, type: "scientific", kind: "journal",
    title: "Three decades of ice discharge and mass balance assessment throughout the Antarctic Peninsula (<70°S).",
    authorsText: "Seehaus, T.; Shahateet, K. F.; Dethinne, T.",
    venue: "Journal of Glaciology, p. 1–26",
    authors: ["kaian"], lines: ["l6"],
    url: "https://www.cambridge.org/core/journals/journal-of-glaciology/article/three-decades-of-ice-discharge-and-mass-balance-assessment-throughout-the-antarctic-peninsula-70s/6655F7BAD8EAA9BA7159D6C7211B2BBB" },

  { year: 2026, type: "scientific", kind: "journal",
    title: "Toward an Improved Understanding of the Antarctic Coastal Zone and Its Contribution to Future Global Sea Level.",
    authorsText: "Matsuoka, K.; Moholdt, G.; Arthur, J. F.; Bodart, J. A.; ... Shahateet, K. F.; et al.",
    venue: "Reviews of Geophysics, v. 64, e2022RG000803",
    authors: ["kaian"], lines: ["l6"],
    url: "https://doi.org/10.1029/2022RG000803" },

  { year: 2026, type: "scientific", kind: "journal",
    title: "Pipeline Route Optimization: An Integrated GIS-MCDA-LCP Approach to Address Water Scarcity in Rio de Janeiro, Brazil.",
    authorsText: "Mortari, L.; Barbosa Curto Ma, J.; Llacer Roig, H.; Ennes Cicerelli, R.",
    venue: "Journal of Water Resources Planning and Management, v. 152, 04026042",
    authors: ["leon"], lines: ["l5", "l3"],
    url: "https://ascelibrary.org/doi/10.1061/JWRMD5.WRENG-7501" },

  /* ---- 2025 ---- */
  { year: 2025, type: "scientific", kind: "journal",
    title: "A reconstruction of the ice thickness of the Antarctic Peninsula Ice Sheet north of 70°S.",
    authorsText: "Shahateet, K.; Fürst, J. J.; Navarro, F.; Seehaus, T.; Farinotti, D.; Braun, M.",
    venue: "The Cryosphere, v. 19, p. 1577–1597",
    authors: ["kaian"], lines: ["l6"],
    url: "https://tc.copernicus.org/articles/19/1577/2025/" },

  { year: 2025, type: "scientific", kind: "journal",
    title: "Exploring the Relationship between Urbanization, Floods and Green Infrastructures: A Study in The Nado Stream Watershed, Belo Horizonte, Brazil.",
    authorsText: "Brito, A.; Rodrigues Macedo, D.",
    venue: "Revista Brasileira de Geografia Física, v. 18, p. 4001–4017",
    authors: ["aluizio"], lines: ["l3"],
    url: "https://doi.org/10.26848/rbgf.v18.05.p4001-4017" },

  { year: 2025, type: "scientific", kind: "journal",
    title: "Uso do Sensoriamento Remoto na Análise de Qualidade e Identificação de Defeitos em Pavimentos Flexíveis: Uma Revisão Sistemática.",
    authorsText: "Rocha, E. S.; Almeida, C. M.; Kampel, M.; Ruiz, P. R. S.",
    venue: "Revista Brasileira de Cartografia",
    authors: ["ezequiel"], lines: ["l1", "l2"],
    url: "https://seer.ufu.br/index.php/revistabrasileiracartografia/article/view/77751" },

  { year: 2025, type: "scientific", kind: "chapter",
    title: "Tramas territoriais e resiliência comunitária: reflexões a partir de experiências em mapeamento participativo.",
    authorsText: "Maia, A. B.; Saito, S. M.",
    venue: "In: Souto, R. D. (Org.). Estudos de caso em mapeamentos colaborativo e participativo, v. 1, p. 553–573, Editora IVIDES",
    authors: ["aluizio"], lines: ["l3"],
    url: "" },

  { year: 2025, type: "scientific", kind: "conference",
    title: "A Cloud Detection Model for Multispectral Sensors: Applications to WFI Camera on Amazonia-1, CBERS-4 and CBERS-4A Satellites.",
    authorsText: "Maia, A. B.; Clementino, F. S.; Rennó, C. D.; Shimabukuro, Y. E.; Santos, R. B.; Santos, M. C. R.; Armstrong, K. C.",
    venue: "Proceedings of the XXI SELPER International Symposium, Belém",
    authors: ["aluizio"], lines: ["l1"],
    url: "" },

  { year: 2025, type: "scientific", kind: "conference",
    title: "Assessing Mining Pressure in the Ecuadorian Amazon: Analysis of Environmental and Social Impacts.",
    authorsText: "Patino-Minan, A.; Chuizaca-Espinoza, I. A.; San Miguel, V. R.; Maia, A. B.; Bulatov, D.; Helmholz, P.; Velastegui-Montoya, A.",
    venue: "IEEE International Geoscience and Remote Sensing Symposium (IGARSS 2025), Brisbane",
    authors: ["aluizio"], lines: ["l3", "l4"],
    url: "" },

  { year: 2025, type: "scientific", kind: "conference",
    title: "Assessing the Potential of Rain Gardens in Flood Mitigation: An EPA/SWMM-5 Hydrological Simulation Study in The Córrego do Nado Basin, Belo Horizonte, Brazil.",
    authorsText: "Maia, A. B.; Rennó, C. D.; Almeida, C. M.; Adorno, B. V.; Mira, Í. R. C.",
    venue: "Anais do XXI Simpósio Brasileiro de Sensoriamento Remoto (SBSR 2025), Salvador",
    authors: ["aluizio"], lines: ["l3"],
    url: "https://doi.org/10.5281/zenodo.15375390" },

  { year: 2025, type: "scientific", kind: "conference",
    title: "Avaliação de Atributos Hidrológicos Extraídos de Modelos Digitais de Elevação em Bacias Hidrográficas Urbanas.",
    authorsText: "Mira, Í. R. C.; Maia, A. B.; Rennó, C. D.",
    venue: "Proceedings of the XXI SELPER International Symposium",
    authors: ["aluizio"], lines: ["l3"],
    url: "" },

  { year: 2025, type: "scientific", kind: "conference",
    title: "Flood-Induced Disruptions in Transport Networks: A Geospatial Approach for São Borja, Brazil with a Focus on Airport Accessibility.",
    authorsText: "Maia, A. B.; Silva, E. J.; Rocha, E. S.; Almeida, C. M.; Rennó, C. D.",
    venue: "Proceedings of the XXV Brazilian Symposium on Geoinformatics (GEOINFO 2025), São José dos Campos",
    authors: ["aluizio", "ezequiel"], lines: ["l3", "l1"],
    url: "" },

  { year: 2025, type: "scientific", kind: "conference",
    title: "How Much is Enough? Assessing the Feature Dimensionality and Performance Trade-offs in Flood Classification Using Random Forest.",
    authorsText: "Maia, A. B.; Rennó, C. D.; Negri, R. G.; Silva, E. J.; Arraut, E. M.",
    venue: "IEEE Latin American GRSS & ISPRS Remote Sensing (LAGIRS 2025), Foz do Iguaçu",
    authors: ["aluizio", "eduardo"], lines: ["l3", "l5"],
    url: "https://ieeexplore.ieee.org/document/11414760" },

  { year: 2025, type: "scientific", kind: "conference",
    title: "Mining in the Southern Ecuadorian Amazon: Hotspots Analysis and Regulatory Efficiency.",
    authorsText: "Romero-Bermeo, D.; Chuizaca-Espinoza, I. A.; Maia, A. B.; Miguel, V. R. S.; Bulatov, D.; Helmholz, P.; ... Velastegui-Montoya, A.",
    venue: "IEEE International Geoscience and Remote Sensing Symposium (IGARSS 2025), Brisbane",
    authors: ["aluizio"], lines: ["l3", "l4"],
    url: "https://ieeexplore.ieee.org/document/11243279" },

  { year: 2025, type: "scientific", kind: "conference",
    title: "Prediction error from scale mismatch in input data: the Canoas Air Base runway flooding in the catastrophic flood of May 2024 in Rio Grande do Sul, Brazil.",
    authorsText: "Arraut, E. M.; Fernandes, N.; Silva, L. A.",
    venue: "Proceedings of the XXI Brazilian Symposium on Remote Sensing (SBSR 2025), Salvador",
    authors: ["eduardo", "nadinne"], lines: ["l3", "l1"],
    url: "" },

  { year: 2025, type: "scientific", kind: "conference",
    title: "Point Merge System Characterization: A Performance Analysis at Brazilian and European Airports.",
    authorsText: "Lima, J.; Quintanilha, Á.; Koelle, R.; Melo, A.",
    venue: "2025 Integrated Communications, Navigation and Surveillance Conference (ICNS), Brussels",
    authors: ["alef"], lines: ["l1"],
    url: "https://doi.org/10.1109/icns65417.2025.10976942" },

  /* ---- 2024 ---- */
  { year: 2024, type: "scientific", kind: "journal",
    title: "Towards balancing efficiency and customer satisfaction in airplane boarding: An agent-based approach.",
    authorsText: "Fabrin, B. H. P.; Ferrari, D. B.; Arraut, E. M.; Neumann, S.",
    venue: "Operations Research Perspectives, v. 12, 100301",
    authors: ["eduardo"], lines: ["l5"],
    url: "https://linkinghub.elsevier.com/retrieve/pii/S2214716024000058" },

  { year: 2024, type: "scientific", kind: "journal",
    title: "A 3D glacier dynamics-line plume model to estimate the frontal ablation of Hansbreen, Svalbard.",
    authorsText: "Muñoz-Hermosilla, J. M.; Otero, J.; De Andrés, E.; Shahateet, K.; Navarro, F.; Pérez-Doña, I.",
    venue: "The Cryosphere, v. 18, p. 1911–1924",
    authors: ["kaian"], lines: ["l6"],
    url: "https://tc.copernicus.org/articles/18/1911/2024/" },

  { year: 2024, type: "scientific", kind: "journal",
    title: "Comparing the Segment Anything Model with Region Growing Algorithms in the detection of irrigated croplands.",
    authorsText: "Petrone, F. G.; Silva, D. T.; Chaves, M. E. D.; Korting, T. S.; Adami, M.; Maia, A. B.; Sanches, I. D.; Fonseca, L. M. G.",
    venue: "Revista Brasileira de Cartografia, v. 76, p. 1–14",
    authors: ["aluizio"], lines: ["l1", "l5"],
    url: "https://doi.org/10.14393/rbcv76n0a-72592" },

  { year: 2024, type: "scientific", kind: "journal",
    title: "The Importance of Solving Subglacial Hydrology in Modeling Glacier Retreat: A Case Study of Hansbreen, Svalbard.",
    authorsText: "De Andrés, E.; Muñoz-Hermosilla, J.; Shahateet, K.; Otero, J.",
    venue: "Hydrology, v. 11, 193",
    authors: ["kaian"], lines: ["l6", "l3"],
    url: "https://doi.org/10.3390/hydrology11110193" },

  { year: 2024, type: "scientific", kind: "journal",
    title: "A Evolução da Acurácia das coleções do MapBiomas para a Paisagem Altamente Fragmentada de São Paulo.",
    authorsText: "Fernandes, N.; Arraut, E. M.",
    venue: "Revista Brasileira de Cartografia, v. 76, 69737",
    authors: ["nadinne", "eduardo"], lines: ["l1", "l4"],
    url: "https://seer.ufu.br/index.php/revistabrasileiracartografia" },

  { year: 2024, type: "scientific", kind: "conference",
    title: "Analysis of Guarulhos Point Merge Adherence Based on Additional Time in TMA and Trajectory Clustering.",
    authorsText: "Silva, B. H.; Maciel, V.; Silva, T. C. D.; Quintanilha, Á. G.; Silva, I. M.; Silva, P. E.; Melo, A. E.; Forster, C. H. Q.; Lima, J. P. O.",
    venue: "Anais do XXI Simpósio de Transporte Aéreo (SITRAER 2024), p. 340",
    authors: ["alef"], lines: ["l1"],
    url: "https://doi.org/10.29327/xxi-sitraer-2024.896280" },

  /* ---- 2023 ---- */
  { year: 2023, type: "scientific", kind: "journal",
    title: "Risk Assessment Model for the Renewal of Water Distribution Networks: A Practical Approach.",
    authorsText: "Nunes, R.; Arraut, E. M.; Pimentel, M.",
    venue: "Water, v. 15, n. 8, 1509",
    authors: ["eduardo"], lines: ["l3", "l5"],
    url: "https://www.mdpi.com/2073-4441/15/8/1509" },

  { year: 2023, type: "scientific", kind: "journal",
    title: "Percepciones y Actitudes Ambientales en la Educación Popular: Un Análisis Apoyado en el uso de Mapas Mentales.",
    authorsText: "Jurka, L. C.; Vinholi Júnior, A. J.; Maia, A. B.",
    venue: "Paradigma (Maracay), v. 44, p. 248–268",
    authors: ["aluizio"], lines: ["l3"],
    url: "https://doi.org/10.37618/PARADIGMA.1011-2251.2023.p248-268.id1190" },

  /* ---- 2022 ---- */
  { year: 2022, type: "scientific", kind: "journal",
    title: "Surface mass balance monitoring of the peripheral glaciers of the Antarctic Peninsula in the context of regional climate change.",
    authorsText: "Navarro, F.; Recio-Blitz, C.; Rodríguez-Cielos, R.; Otero, J.; Shahateet, K.; De Andrés, E.; Corcuera, M. I.; Letamendia, U.; Muñoz-Hermosilla, J. M.",
    venue: "Annals of Glaciology, v. 63, p. 101–106",
    authors: ["kaian"], lines: ["l6"],
    url: "https://www.cambridge.org/core/journals/annals-of-glaciology/article/surface-mass-balance-monitoring-of-the-peripheral-glaciers-of-the-antarctic-peninsula-in-the-context-of-regional-climate-change/A8224074FB22039A43C7D0FDBDD92F7A" },

  { year: 2022, type: "scientific", kind: "chapter",
    title: "Tecnologias Espaciais de Observação da Terra e Percepção de Riscos de Desastres Naturais: Acesso à Ciência e Tecnologia na Educação Popular.",
    authorsText: "Brito, A.; Jurka, L. C.",
    venue: "In: Magnoni Júnior, L. et al. (Org.). Ensino de Geografia e a Redução de Risco de Desastres em Espaços Urbanos e Rurais, 1ed., Bauru",
    authors: ["aluizio"], lines: ["l3"],
    url: "https://www.agbbauru.org.br/publicacoes/EGRR2022/EGRR_1ed-2022.pdf" },

  { year: 2022, type: "scientific", kind: "conference",
    title: "Emancipação e justiça ambiental: o que pensam os estudantes da educação popular?",
    authorsText: "Jurka, L. C.; Brito, A.; Vinholi Júnior, A. J.",
    venue: "Anais do Encontro Nacional de Ensino de Ciências, da Saúde e do Ambiente (ENECiências 2022)",
    authors: ["aluizio"], lines: ["l3"],
    url: "" },

  /* ---- 2021 ---- */
  { year: 2021, type: "scientific", kind: "journal",
    title: "Anticipation of common buzzard population patterns in the changing UK landscape.",
    authorsText: "Arraut, E. M.; Walls, S. W.; Macdonald, D. W.; Kenward, R. E.",
    venue: "Proceedings of the Royal Society B: Biological Sciences, v. 288, 20210993",
    authors: ["eduardo"], lines: ["l4", "l5"],
    url: "https://royalsocietypublishing.org/rspb/article/288/1952/20210993/79177/Anticipation-of-common-buzzard-population-patterns" },

  { year: 2021, type: "scientific", kind: "journal",
    title: "Geodetic Mass Balance of the South Shetland Islands Ice Caps, Antarctica, from Differencing TanDEM-X DEMs.",
    authorsText: "Shahateet, K.; Seehaus, T.; Navarro, F.; Sommer, C.; Braun, M.",
    venue: "Remote Sensing, v. 13, 3408",
    authors: ["kaian"], lines: ["l6"],
    url: "https://doi.org/10.3390/rs13173408" },

  /* ---- 2020 ---- */
  { year: 2020, type: "scientific", kind: "journal",
    title: "Towards an objective decision-making framework for regional airport site selection.",
    authorsText: "Alves, C. J. P.; Silva, E. J.; Müller, C.; Ronzani, G.; Guterres, M. X.; Arraut, E. M.; Peres, M. S.; et al.",
    venue: "Journal of Air Transport Management, v. 89, 101888",
    authors: ["eduardo"], lines: ["l5", "l1"],
    url: "https://www.sciencedirect.com/science/article/pii/S0969699720304725" },

  { year: 2020, type: "scientific", kind: "journal",
    title: "Payments for Ecosystem Services to Water Resources Protection in Paraíba do Sul Environmental Protection Area.",
    authorsText: "Pavani, B.; Nascimento, T.; Gonçalves, D.; Souza Junior, W. C.; Arraut, E. M.; Giarolla, A.",
    venue: "Ambiente & Sociedade (Campinas), v. 23, p. 1",
    authors: ["eduardo"], lines: ["l4", "l5"],
    url: "https://doi.org/10.1590/1809-4422asoc20190134r1vu2020l2de" },

  /* ---- 2019 ---- */
  { year: 2019, type: "scientific", kind: "journal",
    title: "A review on crocodilian nesting habitats and their characterisation via remote sensing.",
    authorsText: "Banon, G. P. R.; Rennó, C. D.; Arraut, E. M.; Villamarin, F.; Moulatlet, G.; Novo, E. M. L. M.; Marioni, B.",
    venue: "Amphibia-Reptilia, v. 40, n. 4",
    authors: ["eduardo", "gabriela"], lines: ["l4"],
    url: "https://brill.com/view/journals/amre/40/4/article-p403_1.xml" },

  { year: 2019, type: "scientific", kind: "journal",
    title: "Predicting suitable nesting sites for the Black caiman (Melanosuchus niger Spix 1825) in the Central Amazon basin.",
    authorsText: "Banon, G. P. R.; Banon, G. J. F.; Villamarín, F.; Arraut, E. M.; Moulatlet, G. M.; Rennó, C. D.; Banon, L. C.; Marioni, B.; Novo, E. M. L. M.",
    venue: "Neotropical Biodiversity, v. 5, n. 1, p. 47–59",
    authors: ["gabriela", "eduardo"], lines: ["l4"],
    url: "https://doi.org/10.1080/23766808.2019.1646066" },

  /* ---- 2018 ---- */
  { year: 2018, type: "scientific", kind: "journal",
    title: "Resource-Area-Dependence Analysis: Inferring animal resource needs from home-range and mapping data.",
    authorsText: "Kenward, R. E.; Arraut, E. M.; Robertson, P. A.; Walls, S. W.; Casey, N.; Aebischer, N. J.",
    venue: "PLoS One, v. 13, e0206354",
    authors: ["eduardo"], lines: ["l4", "l5"],
    url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0206354" },

  { year: 2018, type: "scientific", kind: "journal",
    title: "The 2013–2014 vegetation structure map of Hwange National Park, Zimbabwe, produced using free satellite images and software.",
    authorsText: "Arraut, E. M.; Loveridge, A.; Chamaillé, S.; Fox, H. V.; Macdonald, D. W.; et al.",
    venue: "Koedoe, v. 60, a1497",
    authors: ["eduardo"], lines: ["l4", "l1"],
    url: "https://doi.org/10.4102/koedoe.v60i1.1497" },

  { year: 2018, type: "scientific", kind: "journal",
    title: "Novas ocorrências de tufas no Vale do Ribeira (SP).",
    authorsText: "Miraya, B. B.; Ribeiro, L. M. A. L.; Boggiani, P. C.; Shimada, H.",
    venue: "Geociências (São Paulo. Online)",
    authors: ["bruna"], lines: ["l2"],
    url: "" },

  /* ---- 2017 e anteriores ---- */
  { year: 2017, type: "scientific", kind: "journal",
    title: "Bottlenecks in the migration routes of Amazonian manatees and the threat of hydroelectric dams.",
    authorsText: "Arraut, E. M.; Arraut, J. L.; et al.",
    venue: "Acta Amazonica, v. 47, p. 7–18",
    authors: ["eduardo"], lines: ["l4"],
    url: "https://doi.org/10.1590/1809-4392201600862" },

  { year: 2016, type: "scientific", kind: "journal",
    title: "Marine island biogeography. Response to comment on 'Island biogeography: patterns of marine shallow-water organisms'.",
    authorsText: "Hachich, N. F.; Bonsall, M.; Arraut, E. M.; Barneche, D. R.; Lewinsohn, T. M.; Floeter, S.",
    venue: "Journal of Biogeography",
    authors: ["eduardo"], lines: ["l4"],
    url: "https://onlinelibrary.wiley.com/doi/10.1111/jbi.12863" },

  { year: 2015, type: "scientific", kind: "journal",
    title: "Island biogeography: patterns of marine shallow-water organisms in the Atlantic Ocean.",
    authorsText: "Hachich, N. F.; Bonsall, M. B.; Arraut, E. M.; Barneche, D. R.; Lewinsohn, T. M.; Floeter, S. R.",
    venue: "Journal of Biogeography, v. 42, p. 1871–1882",
    authors: ["eduardo"], lines: ["l4"],
    url: "https://onlinelibrary.wiley.com/doi/10.1111/jbi.12560" },

  { year: 2013, type: "scientific", kind: "journal",
    title: "Brazilian Network on Global Climate Change Research (Rede CLIMA): structure, scientific advances and future prospects.",
    authorsText: "Arraut, E. M.; Nobre, P.; Nobre, C. A.; Scarpa, F. M.; et al.",
    venue: "Sustentabilidade em Debate, v. 3, p. 241–256",
    authors: ["eduardo"], lines: ["l4", "l3"],
    url: "https://doi.org/10.18472/SustDeb.v3n2.2012.8136" },

  { year: 2010, type: "scientific", kind: "journal",
    title: "The lesser of two evils: seasonal migrations of Amazonian manatees in the Western Amazon.",
    authorsText: "Arraut, E. M.; Marmontel, M.; Mantovani, J. E.; Novo, E. M. L. M.; et al.",
    venue: "Journal of Zoology, v. 280, p. 247–256",
    authors: ["eduardo"], lines: ["l4"],
    url: "https://zslpublications.onlinelibrary.wiley.com/doi/10.1111/j.1469-7998.2009.00655.x" },

  { year: 2004, type: "scientific", kind: "journal",
    title: "The song of the Brazilian population of Humpback Whale Megaptera novaeangliae, in the year 2000: individual song variations and possible implications.",
    authorsText: "Arraut, E. M.; Vielliard, J. M. E.",
    venue: "Anais da Academia Brasileira de Ciências, v. 76, n. 2, p. 373–380",
    authors: ["eduardo"], lines: ["l4"],
    url: "https://www.scielo.br/j/aabc/a/xMMq7fWTksLs6BsckXFNxQm/?lang=en" },
];

const PUB_TABS = ["scientific", "technical"];

/* ---------- Redes sociais (barra superior) ----------
   Deixe url vazio ("") para o ícone aparecer apagado; preencha depois. */
const SOCIALS = [
  { name: "Instagram", icon: "fa-brands fa-instagram", url: "" },
  { name: "ResearchGate", icon: "fa-brands fa-researchgate", url: "" },
  { name: "LinkedIn", icon: "fa-brands fa-linkedin-in", url: "" },
  { name: "YouTube", icon: "fa-brands fa-youtube", url: "" },
  { name: "Google Scholar", icon: "fa-solid fa-graduation-cap", url: "" },
  { name: "GitHub", icon: "fa-brands fa-github", url: "https://github.com/labgeo-ita" },
];
