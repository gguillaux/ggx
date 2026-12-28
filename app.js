(function () {
    'use strict';

    var STORAGE_LANG = 'ggx-lang';
    var STORAGE_THEME = 'ggx-theme';

    // Complete EN / PT dictionary.
    // Keep keys in sync with data-i18n, data-i18n-html, and data-i18n-aria-label in index.html.
    var TRANSLATIONS = {
        en: {
            pageTitle: 'Gastón Guillaux Salinas — Engineering Manager · Trading Infrastructure, Cloud HPC & Production Engineering',
            skipLink: 'Skip to main content',
            brandAria: 'Gastón Guillaux — Home',
            navAria: 'Primary navigation',
            langGroupAria: 'Language selector',
            navHighlights: 'Highlights',
            navPillars: 'Pillars',
            navExperience: 'Experience',
            navProjects: 'Projects',
            navSkills: 'Skills',
            navContact: 'Contact',
            printBtn: 'Print / PDF',
            themeToDark: 'Switch to dark theme',
            themeToLight: 'Switch to light theme',

            heroEyebrow: 'Engineering Manager · XP Inc.',
            heroLocation: 'São Paulo, Brazil',
            heroSubtitle: 'Building mission-critical trading infrastructure, elastic cloud HPC, and high-reliability production platforms — combining hands-on C++/Python engineering, AI-assisted diagnostics, and scalable team leadership.',
            heroMotto: 'Sapere aude! — Dare to know',
            heroActionsAria: 'Profile links',

            scopeCardAria: 'Current role snapshot',
            scopeEyebrow: 'CURRENT SCOPE · XP INC.',
            scopeV1: '4 Squads',
            scopeL1: 'Scaled 2 → 18, stabilized at 15',
            scopeV2: '50+ Apps',
            scopeL2: "Brazil's largest brokerage · bank & treasury",
            scopeV3: '30% FinOps',
            scopeL3: 'Cost cut on elastic Azure HPC',
            scopeV4: 'Before 5 AM',
            scopeL4: '>3h faster daily SOD/EOD readiness',

            highlightsKicker: 'PROVEN IMPACT',
            highlightsTitle: 'Career Outcomes',
            highlightsSubtitle: 'Measured reliability, modernization, cloud scale, and talent-development results.',
            m1Label: 'Core Brokerage Incident Reduction',
            m1Context: "Cut incidents by 80% and saved >3h daily on SOD/EOD — Brazil's largest brokerage ready before 5:00 AM · XP Inc.",
            m2Label: 'Cloud HPC Cost Reduction (FinOps)',
            m2Context: 'Cut Quant XVA cloud spend via Azure VMSS autoscale & scale-to-zero orchestration with Microsoft · XP Inc.',
            m3Label: 'Order Latency (Brazil)',
            m3Context: 'Cut Brazil latency 200ms → 2ms & US 2s → 110ms (Apama → C++); scaled 35 → 750+ BDR pairs · XP Inc.',
            m4Label: 'Org Scaling & Leader Growth',
            m4Context: 'Scaled 2 → 18 engineers in 3 yrs (15 after promoting a Tech Lead) & led 800+ RHEL migrations · XP Inc.',

            aboutP1: 'Over 11 years at <strong>XP Inc.</strong> and <strong>J.P. Morgan</strong>, I have built and led engineering teams where downtime and latency carry direct financial impact — operating across low-latency <strong>C++ / Apama</strong> trading desks, elastic <strong>Azure VMSS</strong> HPC grids, regulatory GRC, and 50+ Treasury, Bank, and Brokerage platforms.',
            aboutP2: 'My path began in <strong>philosophy (USP)</strong> and <strong>economic journalism (Folha de S.Paulo)</strong>, paired with an <strong>MBA in AI &amp; ML (FIAP)</strong> and hands-on Python engineering. I lead as a high-ownership problem solver and cross-team connector — combining safety-critical checklist discipline (<em>The Checklist Manifesto</em>), leader development, and daily AI-assisted diagnostics (<strong>Claude / Copilot</strong>).',

            pillarsKicker: 'XP INC. · 4 SQUADS',
            pillarsTitle: 'Leadership Pillars',
            pillarsSubtitle: 'End-to-end ownership across trading infrastructure, cloud FinOps, regulatory risk, batch continuity, and banking automation.',

            p1Tag: 'Squad 01 · Trading & Cloud',
            p1Title: 'Algotrading (HFT), Low Latency & HPC (Quant XVA)',
            p1B1: '<strong>Low-latency trading &amp; market making:</strong> squad owning order routing, BDR and options market making (<strong>Broadridge Tbricks</strong>), and <strong>C++ / Apama</strong> HFT execution infrastructure.',
            p1B2: '<strong>Elastic XVA pricing grid (Azure VMSS &amp; NVIDIA):</strong> partnering with <strong>Microsoft</strong> on VMSS autoscale / scale-to-zero, <strong>NVIDIA</strong> on modernizing the XVA pricing tech stack, and <strong>Dell</strong> on low-latency server infrastructure.',
            p1B3: '<strong>FinOps &amp; cost governance:</strong> continuous workload optimization, automated lifecycle teardown, and custom FinOps control dashboards for elastic compute.',

            p2Tag: 'Squad 02 · Risk & Governance',
            p2Title: 'GRC, Risk & Audit (RSA Archer IRM)',
            p2B1: '<strong>Governance &amp; risk platform:</strong> squad running <strong>RSA Archer GRC</strong> directly supporting Corporate Risk, Audit, and regulatory controls across <strong>SOX / SEC, BCB, CVM, and B3</strong>.',
            p2B2: '<strong>Operational resilience &amp; cloud migration:</strong> leading risk controls, <strong>Business Impact Analysis (BIA)</strong>, and the ongoing <strong>RSA Archer move-to-cloud</strong> program backed by official Associate &amp; Administrator Specialist certifications.',
            chipRiskAudit: 'Risk & Audit',

            p3Tag: 'Squad 03 · Run The Bank',
            p3Title: 'Nightly Batch & Critical Production (SOD/EOD)',
            p3B1: '<strong>Checklist-driven continuity:</strong> critical-process checklists (<em>The Checklist Manifesto</em>) and runbooks governing overnight SOD/EOD batch readiness ahead of market open.',
            p3B2: '<strong>Core market platforms:</strong> end-to-end production ownership across trading and post-trade systems (<strong>B3/Sinacor, Orchestrade, INOA</strong>) for Treasury, Bank, and Brokerage.',
            chipChecklists: 'Checklist Manifesto',

            p4Tag: 'Squad 04 · Operational Automation',
            p4Title: 'Operational Automation & Toil Reduction (RPA / UiPath)',
            p4B1: '<strong>Toil elimination &amp; resilience:</strong> leading the <strong>UiPath RPA</strong> squad in partnership with internal infra teams and <strong>UiPath</strong> to automate SOD/EOD routines, banking boot sequences, asset onboarding, and cross-app controls.',
            p4B2: '<strong>Proactive diagnostics &amp; internal tooling:</strong> analytical workflows powered by <strong>Claude &amp; GitHub Copilot (OpenCode)</strong> to catch <strong>Oracle / SQL Server</strong> table/index degradation and anomalous growth early, prioritize purges, and structure incident root-cause knowledge via the <strong>ServiceNow API</strong>.',
            chipToil: 'Toil Reduction',
            chipBankOps: 'Banking Ops',
            chipSodAuto: 'SOD/EOD Automation',

            expKicker: 'EXPERIENCE',
            expTitle: 'Career Track Record',
            expSubtitle: 'A decade of progression across capital markets engineering, trading operations, and financial platforms.',

            xpMeta: 'Internal progression · 2 roles',
            xpTenure: 'May 2021 – Present',
            xpMgrTitle: 'Engineering Manager — Capital Markets & Production Platforms',
            badgeLeadership: 'Leadership & Operations',
            xpMgrPeriod: 'Sep 2023 – Present',
            xpMgrB1: '<strong>Org Scaling &amp; Leader Development:</strong> Scaled the org from <strong>2 analysts to 18 engineers in 3 years</strong>, then <strong>promoted a direct report to Tech Lead</strong> (transitioning analysts under their leadership and stabilizing direct span at <strong>15 across 4 squads</strong>); partnered with internal infra teams and <strong>Dell</strong> on server infrastructure.',
            xpMgrB2: '<strong>Checklist-Driven Reliability (SOD/EOD):</strong> Instituted safety-critical checklists (<em>The Checklist Manifesto</em>), cutting overnight batch by <strong>&gt;3 hours</strong> (ready <strong>before 5:00 AM daily</strong>) and incidents by <strong>80%</strong> across 50+ Treasury, Bank, and Brokerage apps (B3/Sinacor, Orchestrade, INOA).',
            xpMgrB3: '<strong>Elastic Azure HPC, FinOps &amp; Compute Modernization:</strong> Cut <strong>7-figure annual cloud compute spend</strong> on Quant XVA by <strong>30%</strong> with <strong>Microsoft</strong> via <strong>Azure VMSS</strong> autoscale &amp; scale-to-zero orchestration, while partnering with <strong>NVIDIA</strong> to modernize the XVA pricing tech stack.',
            xpMgrB4: '<strong>Proactive DB Diagnostics &amp; AI-Assisted Ops:</strong> Built analytical workflows using <strong>Claude / GitHub Copilot (OpenCode)</strong> to catch <strong>Oracle / SQL Server</strong> object, table, and index degradation early — prioritizing purges, anomalous growth, and index creation — while pairing <strong>ServiceNow API</strong> incident correlation with structured root-cause documentation, FinOps dashboards, and <strong>RSA Archer</strong> cloud-migration tracking.',
            xpMgrB5: '<strong>Modernization, Automation &amp; Regulatory GRC:</strong> Lead the certified <strong>RSA Archer IRM / GRC</strong> squad supporting Corporate Risk, Audit, BIA, and <strong>SOX / SEC, BCB, CVM, and B3</strong> controls; delivered zero-disruption migration of <strong>800+ servers (CentOS → RHEL)</strong> and scaled <strong>UiPath RPA</strong> across banking workflows.',
            tag4Squads: '4 Squads · 15 Eng',
            tag50Apps: '50+ Applications',
            chip80Tag: '80% Fewer Incidents',
            chip30Tag: '30% FinOps Cut',

            xpAlgoTitle: 'AlgoTrading Engineer — Treasuries',
            badgeTradingEng: 'Trading Engineering',
            xpAlgoPeriod: 'May 2021 – Sep 2023',
            xpAlgoB1: '<strong>Low-Latency Port (Apama → C++):</strong> Refactored legacy <strong>Apama (CEP)</strong> strategy code and collaborated on porting it to <strong>C++</strong>, cutting order-submission latency from <strong>200 ms → 2 ms in Brazil</strong> and <strong>2 s → 110 ms to the US</strong>.',
            xpAlgoB2: "<strong>BDR Market-Making Scale:</strong> Built out the strategy infrastructure from <strong>1 to 6 servers</strong>, scaling cross-listed equity arbitrage pairs (e.g., PETR4 × PBR) from <strong>35 to 750+ pairs</strong> and enabling XP Inc. to become <strong>Brazil's largest BDR market maker</strong>.",
            xpAlgoB3: "<strong>0-to-1 Options Market Making:</strong> Stood up <strong>4 production servers</strong> and deployed <strong>Broadridge Tbricks</strong> to launch XP Inc.'s <strong>first-ever options market-making platform</strong>.",
            tagBdrOptionsMm: 'BDR & Options Market Making',
            tagAlgoTrading: 'Algorithmic Trading',
            tagTreasuries: 'Treasuries',

            jpmMeta: '6 years 5 months · Promoted Intern → Senior Associate',
            jpmTenure: 'Jan 2015 – May 2021',
            jpmSrTitle: 'Senior Associate — Trading Systems Production Engineering (Cash Equities, Futures & Derivatives)',
            badgeTradingTech: 'Trading Technology',
            jpmSrPeriod: 'Feb 2020 – May 2021',
            jpmSrB1: '<strong>Incident Reduction:</strong> Cut monthly incident volume by <strong>60% across my 6-year tenure</strong> through automation, checklists, runbooks, and ITIL incident/problem management.',
            jpmSrB2: '<strong>Mentorship &amp; Hiring:</strong> Trained and mentored 6 interns across my 6-year tenure, with <strong>5 hired full-time (83% conversion)</strong>.',
            jpmSrB3: 'Debugged trading strategy executions and FIX messaging transformations for global capital markets desks, while overseeing risk controls via B3-Line / Firmsoft.',
            jpmSrB4: 'Built operational tooling and automated reporting in Python, Go, Node.js, and SQL.',
            tagCashEquities: 'Cash Equities',
            tagFutDer: 'Futures & Derivatives',

            jpmAssocTitle: 'Associate — Production Management, Equities & Derivatives',
            badgeProdMgmt: 'Production Management',
            jpmAssocPeriod: 'Feb 2018 – Feb 2020',
            jpmAssocB1: 'Supported Latam CIB trading applications and coordinated deployments, enhancements, and fixes with teams in the USA, Mexico, Chile, Argentina, and Brazil.',
            jpmAssocB2: 'Built automated alerting in ITRS Geneos and Splunk alongside internal web tools, automation, data extraction, and ETL pipelines (Python, Flask, SQL, REST).',
            jpmEarlier: 'Earlier progression at J.P. Morgan: Analyst (May 2016 – Feb 2018) · Intern (Jan 2015 – May 2016)',

            earlierTitle: 'Earlier Career · Journalism & Academia',
            earlierMeta: 'Foundational years in writing, research, and economic analysis',
            e1Period: 'Sep 2012 – Dec 2014',
            e1Text: '<em>Opinion &amp; Economics Copy Editor · Trainee</em> — Daily editing for print and digital editions, market index monitoring, 2012 &amp; 2014 election coverage, and a public-data campaign finance journalism project.',
            e2Period: 'Nov 2010 – Sep 2012',
            e2Text: '<em>Philosophy Research Scholarship</em> — Continental philosophy and 20th-century French phenomenology (Paul Ricoeur).',
            e3Period: 'Jun 2008 – Aug 2010',
            e3Text: '<em>Course Assistant</em> — Supported leading Brazilian university scholars across 40+ courses in Philosophy, Economics, History, Sociology, and Art.',

            transparencyNote: 'Visit my <a href="https://www.linkedin.com/in/gguillaux" target="_blank" rel="noopener noreferrer">LinkedIn profile</a> for the complete chronological record, recommendations, and live updates.',

            projKicker: 'OPEN SOURCE & AI',
            projTitle: 'Selected Projects',
            projSubtitle: 'Hands-on repositories spanning quantitative valuation, humanities & knowledge systems, and machine learning.',
            proj1Badge: 'Python · FastAPI · pytest',
            proj1Desc: 'Full-stack fundamental analysis engine built with a FastAPI backend, decoupled caching & data aggregation for B3 and US equities/REITs, automated pytest suite, and GitHub Actions CI.',
            proj2Badge: 'Python · Knowledge Codex',
            proj2Desc: 'Structured repository and knowledge codex bridging philosophy, humanities, and general knowledge.',
            proj3Badge: 'Machine Learning · Reference',
            proj3Desc: 'Community-starred reference guide curating courses, technical articles, and foundational machine learning resources.',

            skillsKicker: 'CAPABILITIES',
            skillsTitle: 'Tech Stack & Core Skills',
            sk1Title: 'Cloud, HPC & Observability',
            sk1c2: 'Elastic Scale-to-Zero HPC',
            sk1c5: 'Oracle & SQL Server Tuning',
            sk2Title: 'Trading & Capital Markets',
            sk2c1: 'High-Frequency Trading (HFT)',
            sk2c2: 'Algorithmic Trading',
            sk2c5: 'B3 / Sinacor & Risk Controls',
            sk2c9: 'BDR & Options Market Making',
            sk2c10: 'SOD / EOD Operations',
            sk3Title: 'Engineering, Automation & AI',
            sk3c6: 'LLM & Agentic Workflows',
            sk3c7: 'Quantitative Valuation',
            sk3c9: 'ServiceNow API & Diagnostics',
            sk4Title: 'Leadership, Reliability & Governance',
            sk4c1: 'Engineering Management & Org Scaling',
            sk4c2: 'Production Engineering & Reliability',
            sk4c3: 'Checklist-Driven Reliability',
            sk4c5: 'Incident & Problem Management (ITIL)',
            sk4c6: 'Vendor Partnerships (NVIDIA, Microsoft, Dell)',

            eduKicker: 'CREDENTIALS',
            eduTitle: 'Education & Certifications',
            eduStatusDone1: 'Completed',
            eduStatusDone2: 'Completed',
            eduStatusDone3: 'Completed',
            eduStatusExt: 'Extension',
            edu1Degree: 'MBA — Artificial Intelligence & Machine Learning',
            edu2Degree: 'Nanodegree — AI for Trading (Python)',
            edu3Degree: 'Extension Course — Brazilian Economy',
            edu4Degree: "Bachelor's Degree — Philosophy",
            certsTitle: 'Industry Certifications',

            langsKicker: 'COMMUNICATION',
            langsTitle: 'Languages',
            langEn: 'English',
            langEs: 'Spanish',
            langPt: 'Portuguese',
            langFr: 'French',
            langIt: 'Italian',
            langDe: 'German',
            langLa: 'Latin',
            langGr: 'Ancient Greek',
            lvlFluent: 'Fluent / Professional',
            lvlNative1: 'Native / Bilingual',
            lvlNative2: 'Native / Bilingual',
            lvlReading1: 'Strong Reading',
            lvlReading2: 'Strong Reading',
            lvlBasic1: 'Basic',
            lvlAcademic1: 'Academic / Basic',
            lvlAcademic2: 'Academic / Basic',

            contactKicker: 'GET IN TOUCH',
            contactTitle: 'Connect',
            contactHeading: 'Open to meaningful conversations',
            contactText: 'Open to Engineering Management, Production Engineering, and Reliability leadership conversations with global financial institutions and technology companies (São Paulo · global teams).',
            copyEmail: 'Copy email',
            emailCopied: 'Copied!',
            contactLinkedIn: 'LinkedIn Profile',
            contactGitHub: 'GitHub Profile',
            qrAlt: "QR code linking to Gastón Guillaux's LinkedIn profile",
            qrCaption: 'Scan to view LinkedIn',

            footerMeta: 'São Paulo, Brazil · Capital Markets & Trading Infrastructure',
            scrollTopAria: 'Back to top'
        },

        pt: {
            pageTitle: 'Gastón Guillaux Salinas — Gerente de Engenharia · Infraestrutura de Trading, Cloud HPC & Engenharia de Produção',
            skipLink: 'Pular para o conteúdo principal',
            brandAria: 'Gastón Guillaux — Início',
            navAria: 'Navegação principal',
            langGroupAria: 'Seletor de idioma',
            navHighlights: 'Destaques',
            navPillars: 'Pilares',
            navExperience: 'Experiência',
            navProjects: 'Projetos',
            navSkills: 'Stack',
            navContact: 'Contato',
            printBtn: 'Imprimir / PDF',
            themeToDark: 'Mudar para tema escuro',
            themeToLight: 'Mudar para tema claro',

            heroEyebrow: 'Gerente de Engenharia · XP Inc.',
            heroLocation: 'São Paulo, Brasil',
            heroSubtitle: 'Construindo infraestrutura de trading de missão crítica, cloud HPC elástica e plataformas de produção de alta confiabilidade — unindo engenharia prática em C++/Python, diagnóstico assistido por IA e liderança escalável.',
            heroMotto: 'Sapere aude! — Ouse saber',
            heroActionsAria: 'Links de perfil',

            scopeCardAria: 'Resumo do escopo atual',
            scopeEyebrow: 'ESCOPO ATUAL · XP INC.',
            scopeV1: '4 Squads',
            scopeL1: 'Escalado de 2 → 18, estável em 15',
            scopeV2: '50+ Apps',
            scopeL2: 'Maior corretora do Brasil · banco e tesouraria',
            scopeV3: '30% FinOps',
            scopeL3: 'Corte de custo em Azure HPC',
            scopeV4: 'Antes das 5h',
            scopeL4: '>3h de ganho no SOD/EOD diário',

            highlightsKicker: 'IMPACTO COMPROVADO',
            highlightsTitle: 'Resultados de Carreira',
            highlightsSubtitle: 'Resultados mensuráveis em confiabilidade, modernização, escala em nuvem e formação de talentos.',
            m1Label: 'Redução de Incidentes na Corretora',
            m1Context: 'Queda de 80% nos incidentes e >3h ganhas no SOD/EOD diário — maior corretora do Brasil pronta antes das 5h · XP Inc.',
            m2Label: 'Redução de Custos Cloud HPC (FinOps)',
            m2Context: 'Corte de 30% no Quant XVA via Azure VMSS autoscale e automação scale-to-zero com a Microsoft · XP Inc.',
            m3Label: 'Latência de Ordens (Brasil)',
            m3Context: 'Redução de 200ms → 2ms no Brasil e 2s → 110ms nos EUA (Apama → C++); escala 35 → 750+ pares BDR · XP Inc.',
            m4Label: 'Escala de Time & Formação de Líderes',
            m4Context: 'Escalei de 2 → 18 engenheiros em 3 anos (15 após promover um Tech Lead) e 800+ migrações RHEL · XP Inc.',

            aboutP1: 'Em mais de 11 anos na <strong>XP Inc.</strong> e no <strong>J.P. Morgan</strong>, construí e liderei times de engenharia onde indisponibilidade e latência geram impacto financeiro direto — atuando entre mesas de baixa latência em <strong>C++ / Apama</strong>, grids elásticos <strong>Azure VMSS</strong> HPC, GRC regulatório e 50+ plataformas de Tesouraria, Banco e Corretora.',
            aboutP2: 'Minha trajetória começou na <strong>filosofia (USP)</strong> e no <strong>jornalismo econômico (Folha de S.Paulo)</strong>, combinados com <strong>MBA em IA &amp; ML (FIAP)</strong> e engenharia prática em Python. Lidero como resolvedor de problemas e conector entre áreas — unindo checklists de missão crítica (<em>The Checklist Manifesto</em>), formação de líderes e diagnóstico diário assistido por IA (<strong>Claude / Copilot</strong>).',

            pillarsKicker: 'XP INC. · 4 SQUADS',
            pillarsTitle: 'Pilares de Atuação',
            pillarsSubtitle: 'Responsabilidade ponta a ponta em infraestrutura de trading, FinOps em cloud, risco regulatório, continuidade noturna e automação bancária.',

            p1Tag: 'Squad 01 · Trading & Cloud',
            p1Title: 'Algotrading (HFT), Baixa Latência & HPC (Quant XVA)',
            p1B1: '<strong>Trading de baixa latência &amp; market making:</strong> squad responsável por roteamento de ordens, market making de BDRs e opções (<strong>Broadridge Tbricks</strong>) e infraestrutura HFT em <strong>C++ / Apama</strong>.',
            p1B2: '<strong>Grid elástico XVA (Azure VMSS &amp; NVIDIA):</strong> parceria com a <strong>Microsoft</strong> em VMSS autoscale / scale-to-zero, com a <strong>NVIDIA</strong> na modernização da stack de pricing XVA e com a <strong>Dell</strong> em infraestrutura de servidores.',
            p1B3: '<strong>FinOps &amp; governança de custos:</strong> otimização contínua de cargas, desligamento automático de ciclo de vida e painéis próprios de controle FinOps.',

            p2Tag: 'Squad 02 · Risco & Governança',
            p2Title: 'GRC, Riscos & Auditoria (RSA Archer IRM)',
            p2B1: '<strong>Plataforma de governança e risco:</strong> squad de <strong>RSA Archer GRC</strong> suportando diretamente Riscos Corporativos, Auditoria e controles regulatórios para <strong>SOX / SEC, BCB, CVM e B3</strong>.',
            p2B2: '<strong>Resiliência operacional &amp; migração para cloud:</strong> condução de controles de risco, <strong>Business Impact Analysis (BIA)</strong> e do programa em andamento de <strong>move-to-cloud do RSA Archer</strong>, com certificações oficiais Associate e Administrator Specialist.',
            chipRiskAudit: 'Risco & Auditoria',

            p3Tag: 'Squad 03 · Run The Bank',
            p3Title: 'Processamento Noturno & Produção Crítica (SOD/EOD)',
            p3B1: '<strong>Continuidade baseada em checklists:</strong> checklists em processos críticos (<em>The Checklist Manifesto</em>) e runbooks garantindo a prontidão diária do batch SOD/EOD antes da abertura do pregão.',
            p3B2: '<strong>Plataformas centrais de mercado:</strong> sustentação ponta a ponta de sistemas de negociação e pós-negociação (<strong>B3/Sinacor, Orchestrade, INOA</strong>) para Tesouraria, Banco e Corretora.',
            chipChecklists: 'Checklist Manifesto',

            p4Tag: 'Squad 04 · Automação Operacional',
            p4Title: 'Automação Operacional & Redução de Toil (RPA / UiPath)',
            p4B1: '<strong>Eliminação de toil &amp; resiliência:</strong> liderança da squad de <strong>RPA em UiPath</strong> em parceria com times internos de infra e a <strong>UiPath</strong> para automatizar SOD/EOD, subida de boot bancário, cadastros de ativos e controles entre aplicações.',
            p4B2: '<strong>Diagnóstico preventivo &amp; ferramentas internas:</strong> fluxos analíticos com <strong>Claude e GitHub Copilot (OpenCode)</strong> para detectar degradação de tabelas/índices e crescimento anômalo em <strong>Oracle / SQL Server</strong> com antecedência, priorizar expurgos e estruturar root cause de incidentes via <strong>API do ServiceNow</strong>.',
            chipToil: 'Redução de Toil',
            chipBankOps: 'Operações Bancárias',
            chipSodAuto: 'Automação SOD/EOD',

            expKicker: 'EXPERIÊNCIA',
            expTitle: 'Trajetória Profissional',
            expSubtitle: 'Uma década de evolução em engenharia de mercado de capitais, operações de trading e plataformas financeiras.',

            xpMeta: 'Progressão interna · 2 posições',
            xpTenure: 'Mai 2021 – Atual',
            xpMgrTitle: 'Gerente de Engenharia — Mercado de Capitais & Plataformas de Produção',
            badgeLeadership: 'Liderança & Operações',
            xpMgrPeriod: 'Set 2023 – Atual',
            xpMgrB1: '<strong>Escala de Time &amp; Formação de Líderes:</strong> Escalei a área de <strong>2 analistas para 18 engenheiros em 3 anos</strong>, promovendo um <strong>direto a Tech Lead</strong> (com cessão de analistas e estabilização em <strong>15 distribuídos em 4 squads</strong>); parceria com times internos de infra e <strong>Dell</strong> em servidores.',
            xpMgrB2: '<strong>Confiabilidade via Checklists (SOD/EOD):</strong> Estabeleci checklists em processos críticos (<em>The Checklist Manifesto</em>), reduzindo o batch noturno em <strong>&gt;3 horas</strong> (pronto <strong>antes das 5h diariamente</strong>) e incidentes em <strong>80%</strong> em 50+ aplicações (B3/Sinacor, Orchestrade, INOA).',
            xpMgrB3: '<strong>Azure HPC Elástico, FinOps &amp; Modernização:</strong> Corte de <strong>30%</strong> em um <strong>orçamento anual de 7 dígitos em cloud compute</strong> (Quant XVA) junto à <strong>Microsoft</strong> via <strong>Azure VMSS</strong> autoscale e scale-to-zero, além de parceria com a <strong>NVIDIA</strong> na modernização da stack de pricing XVA.',
            xpMgrB4: '<strong>Diagnóstico Preventivo de BD &amp; Operações com IA:</strong> Criei fluxos analíticos com <strong>Claude / GitHub Copilot (OpenCode)</strong> para detectar degradação de objetos, tabelas e índices em <strong>Oracle / SQL Server</strong> com antecedência — priorizando expurgos, crescimento anômalo e criação de índices — além de correlacionar incidentes via <strong>API ServiceNow</strong> para estruturar root cause, painéis FinOps e o move-to-cloud do <strong>RSA Archer</strong>.',
            xpMgrB5: '<strong>Modernização, Automação &amp; GRC Regulatório:</strong> Lidero a squad certificada <strong>RSA Archer IRM / GRC</strong> suportando Riscos Corporativos, Auditoria, BIA e controles <strong>SOX / SEC, BCB, CVM e B3</strong>; entreguei migração sem interrupção de <strong>800+ servidores (CentOS → RHEL)</strong> e escalei <strong>UiPath RPA</strong> em fluxos bancários.',
            tag4Squads: '4 Squads · 15 Eng',
            tag50Apps: '50+ Aplicações',
            chip80Tag: '80% Menos Incidentes',
            chip30Tag: '30% Corte FinOps',

            xpAlgoTitle: 'AlgoTrading Engineer — Tesouraria',
            badgeTradingEng: 'Engenharia de Trading',
            xpAlgoPeriod: 'Mai 2021 – Set 2023',
            xpAlgoB1: '<strong>Portabilidade de Baixa Latência (Apama → C++):</strong> Refatorei código legado em <strong>Apama (CEP)</strong> e colaborei na portabilidade para <strong>C++</strong>, reduzindo a latência de envio de ordens de <strong>200 ms → 2 ms no Brasil</strong> e de <strong>2 s → 110 ms para os EUA</strong>.',
            xpAlgoB2: '<strong>Escala em Market Making de BDRs:</strong> Montei toda a infraestrutura da estratégia de <strong>1 para 6 servidores</strong>, escalando pares de arbitragem (ex.: PETR4 × PBR) de <strong>35 para 750+ pares</strong> e ajudando a transformar a XP no <strong>maior formador de mercado de BDRs do Brasil</strong>.',
            xpAlgoB3: '<strong>Market Making de Opções (0-a-1):</strong> Coloquei no ar <strong>4 servidores de produção</strong> e a plataforma <strong>Broadridge Tbricks</strong>, viabilizando a <strong>primeira operação de market making de opções da firma</strong>.',
            tagBdrOptionsMm: 'Market Making (BDRs & Opções)',
            tagAlgoTrading: 'Trading Algorítmico',
            tagTreasuries: 'Tesouraria',

            jpmMeta: '6 anos e 5 meses · Promoção de Intern → Senior Associate',
            jpmTenure: 'Jan 2015 – Mai 2021',
            jpmSrTitle: 'Senior Associate — Engenharia de Produção de Trading (Cash Equities, Futuros e Derivativos)',
            badgeTradingTech: 'Tecnologia para Trading',
            jpmSrPeriod: 'Fev 2020 – Mai 2021',
            jpmSrB1: '<strong>Redução de Incidentes:</strong> Redução de <strong>60% no volume mensal ao longo dos 6 anos</strong> com automação, checklists, runbooks e gestão de incidentes/problemas (ITIL).',
            jpmSrB2: '<strong>Mentoria e Formação:</strong> Treinamento e mentoria de 6 estagiários ao longo dos 6 anos, com <strong>5 efetivados (83% de conversão)</strong>.',
            jpmSrB3: 'Depuração de execuções de estratégias e transformações de mensageria FIX para mesas globais, além de supervisão de risco via B3-Line / Firmsoft.',
            jpmSrB4: 'Desenvolvimento de ferramentas operacionais e relatórios automatizados em Python, Go, Node.js e SQL.',
            tagCashEquities: 'Cash Equities',
            tagFutDer: 'Futuros & Derivativos',

            jpmAssocTitle: 'Associate — Gestão de Produção, Ações e Derivativos',
            badgeProdMgmt: 'Gestão de Produção',
            jpmAssocPeriod: 'Fev 2018 – Fev 2020',
            jpmAssocB1: 'Suporte às aplicações de trading Latam CIB e coordenação de implantações, melhorias e correções com times nos EUA, México, Chile, Argentina e Brasil.',
            jpmAssocB2: 'Alertas automatizados em ITRS Geneos e Splunk, ferramentas web internas, automação, extração de dados e pipelines ETL (Python, Flask, SQL, REST).',
            jpmEarlier: 'Progressão anterior no J.P. Morgan: Analyst (Mai 2016 – Fev 2018) · Intern (Jan 2015 – Mai 2016)',

            earlierTitle: 'Trajetória Anterior · Jornalismo & Academia',
            earlierMeta: 'Base em escrita, pesquisa e análise econômica',
            e1Period: 'Set 2012 – Dez 2014',
            e1Text: '<em>Revisor / Editor de Opinião e Economia · Trainee</em> — Edição diária para impresso e digital, monitoramento de índices de mercado, cobertura das eleições de 2012 e 2014 e projeto de jornalismo de dados sobre financiamento eleitoral.',
            e2Period: 'Nov 2010 – Set 2012',
            e2Text: '<em>Bolsista de Pesquisa em Filosofia</em> — Filosofia continental e fenomenologia francesa do século XX (Paul Ricoeur).',
            e3Period: 'Jun 2008 – Ago 2010',
            e3Text: '<em>Assistente de Cursos</em> — Apoio a docentes das principais universidades brasileiras em 40+ cursos de Filosofia, Economia, História, Sociologia e Arte.',

            transparencyNote: 'Visite meu <a href="https://www.linkedin.com/in/gguillaux" target="_blank" rel="noopener noreferrer">perfil no LinkedIn</a> para o histórico cronológico completo, recomendações e atualizações.',

            projKicker: 'OPEN SOURCE & IA',
            projTitle: 'Projetos Selecionados',
            projSubtitle: 'Repositórios práticos em valuation quantitativo, humanidades & sistemas de conhecimento e machine learning.',
            proj1Badge: 'Python · FastAPI · pytest',
            proj1Desc: 'Motor full-stack de análise fundamentalista com backend FastAPI, cache e agregação desacoplados para ações/FIIs da B3 e ativos/REITs dos EUA, suíte automatizada em pytest e CI no GitHub Actions.',
            proj2Badge: 'Python · Códice de Conhecimento',
            proj2Desc: 'Repositório estruturado e códice de conhecimento conectando filosofia, humanidades e cultura geral.',
            proj3Badge: 'Machine Learning · Referência',
            proj3Desc: 'Guia de referência com curadoria de cursos, artigos técnicos e materiais fundamentais em machine learning.',

            skillsKicker: 'CAPACIDADES TÉCNICAS',
            skillsTitle: 'Stack Tecnológico & Competências',
            sk1Title: 'Cloud, HPC & Observabilidade',
            sk1c2: 'HPC Elástico (Scale-to-Zero)',
            sk1c5: 'Tuning Oracle & SQL Server',
            sk2Title: 'Trading & Mercado de Capitais',
            sk2c1: 'Trading de Alta Frequência (HFT)',
            sk2c2: 'Trading Algorítmico',
            sk2c5: 'B3 / Sinacor & Controles de Risco',
            sk2c9: 'Market Making (BDRs & Opções)',
            sk2c10: 'Operações SOD / EOD',
            sk3Title: 'Engenharia, Automação & IA',
            sk3c6: 'Fluxos com LLMs & Agentes',
            sk3c7: 'Valuation Quantitativo',
            sk3c9: 'API ServiceNow & Diagnóstico',
            sk4Title: 'Liderança, Confiabilidade & Governança',
            sk4c1: 'Gestão de Engenharia & Escala de Times',
            sk4c2: 'Engenharia de Produção & Confiabilidade',
            sk4c3: 'Confiabilidade via Checklists',
            sk4c5: 'Gestão de Incidentes e Problemas (ITIL)',
            sk4c6: 'Parcerias Estratégicas (NVIDIA, Microsoft, Dell)',

            eduKicker: 'CREDENCIAIS',
            eduTitle: 'Formação & Certificações',
            eduStatusDone1: 'Concluído',
            eduStatusDone2: 'Concluído',
            eduStatusDone3: 'Concluído',
            eduStatusExt: 'Extensão',
            edu1Degree: 'MBA — Inteligência Artificial e Machine Learning',
            edu2Degree: 'Nanodegree — IA para Trading (Python)',
            edu3Degree: 'Curso de Extensão — Economia Brasileira',
            edu4Degree: 'Bacharelado — Filosofia',
            certsTitle: 'Certificações de Mercado',

            langsKicker: 'COMUNICAÇÃO',
            langsTitle: 'Idiomas',
            langEn: 'Inglês',
            langEs: 'Espanhol',
            langPt: 'Português',
            langFr: 'Francês',
            langIt: 'Italiano',
            langDe: 'Alemão',
            langLa: 'Latim',
            langGr: 'Grego Antigo',
            lvlFluent: 'Fluente / Profissional',
            lvlNative1: 'Nativo / Bilíngue',
            lvlNative2: 'Nativo / Bilíngue',
            lvlReading1: 'Boa Leitura',
            lvlReading2: 'Boa Leitura',
            lvlBasic1: 'Básico',
            lvlAcademic1: 'Acadêmico / Básico',
            lvlAcademic2: 'Acadêmico / Básico',

            contactKicker: 'VAMOS CONVERSAR',
            contactTitle: 'Contato',
            contactHeading: 'Aberto a boas conversas',
            contactText: 'Aberto a conversas sobre liderança de Engenharia, Engenharia de Produção e Confiabilidade com instituições financeiras globais e empresas de tecnologia (São Paulo · times globais).',
            copyEmail: 'Copiar e-mail',
            emailCopied: 'Copiado!',
            contactLinkedIn: 'Perfil no LinkedIn',
            contactGitHub: 'Perfil no GitHub',
            qrAlt: 'QR code com link para o perfil de Gastón Guillaux no LinkedIn',
            qrCaption: 'Escaneie para abrir o LinkedIn',

            footerMeta: 'São Paulo, Brasil · Mercado de Capitais & Infraestrutura de Trading',
            scrollTopAria: 'Voltar ao topo'
        }
    };

    var currentLang = 'en';

    function safeGetStorage(key) {
        try {
            return localStorage.getItem(key);
        } catch (e) {
            return null;
        }
    }

    function safeSetStorage(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (e) {
            // Storage unavailable
        }
    }

    function updateThemeButtonLabel() {
        var themeBtn = document.getElementById('theme-toggle');
        if (!themeBtn) return;
        var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        var isDark = document.documentElement.dataset.theme !== 'light';
        var label = isDark ? dict.themeToLight : dict.themeToDark;
        themeBtn.setAttribute('aria-pressed', String(isDark));
        themeBtn.setAttribute('aria-label', label);
        themeBtn.setAttribute('title', label);
    }

    function setLanguage(lang) {
        if (!TRANSLATIONS[lang]) {
            lang = 'en';
        }
        currentLang = lang;
        var dict = TRANSLATIONS[lang];

        document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
        document.title = dict.pageTitle;

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            if (Object.prototype.hasOwnProperty.call(dict, key)) {
                el.textContent = dict[key];
            }
        });

        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-html');
            if (Object.prototype.hasOwnProperty.call(dict, key)) {
                el.innerHTML = dict[key];
            }
        });

        document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-aria-label');
            if (!Object.prototype.hasOwnProperty.call(dict, key)) return;
            if (el.tagName === 'IMG') {
                el.setAttribute('alt', dict[key]);
            } else {
                el.setAttribute('aria-label', dict[key]);
            }
        });

        document.querySelectorAll('.lang-btn').forEach(function (btn) {
            var isActive = btn.getAttribute('data-lang') === lang;
            btn.setAttribute('aria-pressed', String(isActive));
        });

        updateThemeButtonLabel();
        safeSetStorage(STORAGE_LANG, lang);
    }

    function setTheme(theme) {
        var next = theme === 'light' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        var tc = document.querySelector('meta[name="theme-color"]');
        if (tc) {
            tc.setAttribute('content', next === 'light' ? '#f6f8fc' : '#060a14');
        }
        updateThemeButtonLabel();
        safeSetStorage(STORAGE_THEME, next);
    }

    function updateUrlLang(lang) {
        try {
            var url = new URL(window.location.href);
            if (url.searchParams.has('lang')) {
                url.searchParams.set('lang', lang);
                window.history.replaceState(null, '', url.toString());
            }
        } catch (e) {
            // Ignore URL/history errors (e.g. file:// restrictions)
        }
    }

    function getInitialLang() {
        try {
            var param = new URLSearchParams(window.location.search).get('lang');
            if (param === 'pt' || param === 'en') {
                return param;
            }
        } catch (e) {
            // Ignore URL parsing errors
        }
        var stored = safeGetStorage(STORAGE_LANG);
        return stored === 'pt' || stored === 'en' ? stored : 'en';
    }

    function getPrintTitle() {
        return currentLang === 'pt' ? 'Gaston_Guillaux_CV_PT' : 'Gaston_Guillaux_CV_EN';
    }

    function copyTextToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text);
        }
        return new Promise(function (resolve, reject) {
            try {
                var ta = document.createElement('textarea');
                ta.value = text;
                ta.setAttribute('readonly', '');
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                var ok = document.execCommand('copy');
                document.body.removeChild(ta);
                if (ok) resolve();
                else reject(new Error('Copy command failed'));
            } catch (err) {
                reject(err);
            }
        });
    }

    function setupControls() {
        document.querySelectorAll('.lang-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var lang = btn.getAttribute('data-lang');
                setLanguage(lang);
                updateUrlLang(lang);
            });
        });

        var themeBtn = document.getElementById('theme-toggle');
        if (themeBtn) {
            themeBtn.addEventListener('click', function () {
                var current = document.documentElement.dataset.theme;
                setTheme(current === 'light' ? 'dark' : 'light');
            });
        }

        var printBtn = document.getElementById('print-btn');
        if (printBtn) {
            printBtn.addEventListener('click', function () {
                window.print();
            });
        }

        var savedTitle = null;
        window.addEventListener('beforeprint', function () {
            savedTitle = document.title;
            document.title = getPrintTitle();
        });
        window.addEventListener('afterprint', function () {
            if (savedTitle !== null) {
                document.title = savedTitle;
                savedTitle = null;
            }
        });

        var copyBtn = document.getElementById('copy-email-btn');
        var copyStatus = document.getElementById('copy-status');
        var copyTimer = null;
        if (copyBtn) {
            var copyLabel = copyBtn.querySelector('[data-i18n="copyEmail"]');
            copyBtn.addEventListener('click', function () {
                var email = 'gaston.salinas@alumni.usp.br';
                var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
                copyTextToClipboard(email).then(function () {
                    if (copyLabel) copyLabel.textContent = dict.emailCopied;
                    if (copyStatus) copyStatus.textContent = dict.emailCopied + ' ' + email;
                    clearTimeout(copyTimer);
                    copyTimer = setTimeout(function () {
                        var activeDict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
                        if (copyLabel) copyLabel.textContent = activeDict.copyEmail;
                        if (copyStatus) copyStatus.textContent = '';
                    }, 2000);
                }).catch(function () {
                    // Leave mailto link available as fallback
                });
            });
        }
    }

    function setupScrollSpy() {
        var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
        if (!navLinks.length || !('IntersectionObserver' in window)) return;

        var sectionMap = {};
        var sections = [];
        navLinks.forEach(function (link) {
            var id = link.getAttribute('href').slice(1);
            var el = document.getElementById(id);
            if (el) {
                sectionMap[id] = link;
                sections.push(el);
            }
        });
        if (!sections.length) return;

        function setActive(id) {
            navLinks.forEach(function (link) {
                var active = link.getAttribute('href') === '#' + id;
                link.classList.toggle('is-active', active);
                if (active) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            });
        }

        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    setActive(entry.target.id);
                }
            });
        }, {
            rootMargin: '-25% 0px -60% 0px',
            threshold: 0
        });

        sections.forEach(function (sec) { spy.observe(sec); });
    }

    function setupScrollTop() {
        var btn = document.getElementById('scroll-top');
        if (!btn) return;
        var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        function toggleVisibility() {
            btn.classList.toggle('is-visible', window.scrollY > 400);
        }

        window.addEventListener('scroll', toggleVisibility, { passive: true });
        toggleVisibility();

        btn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: reducedMotion ? 'auto' : 'smooth'
            });
        });
    }

    function setupReveal() {
        var sections = document.querySelectorAll('.reveal');
        if (!sections.length) return;

        var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion || !('IntersectionObserver' in window)) {
            sections.forEach(function (el) { el.classList.add('is-visible'); });
            return;
        }

        document.documentElement.classList.add('js-reveal-ready');

        var observer = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, {
            rootMargin: '0px 0px -40px 0px',
            threshold: 0.08
        });

        sections.forEach(function (el) {
            var rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.95) {
                el.classList.add('is-visible');
            } else {
                observer.observe(el);
            }
        });
    }

    // Initialize
    setLanguage(getInitialLang());
    setupControls();
    setupScrollTop();
    setupScrollSpy();
    setupReveal();
})();
