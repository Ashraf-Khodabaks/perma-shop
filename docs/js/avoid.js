// PFAS-gegevens per product. Bron: PFAS.docx en team-feedback.
// Perma maakt kleding ZONDER PFAS. De labels, de drie stappen en de meter tonen wat je daardoor vermijdt.

const CLAIM = 'Made without intentionally added PFAS';

// Bron (UBA Texte 47/2014 & Gremmel et al. 2016): 0,03–719 µg/m² voor 16 jassen (2011/12).
// Omgerekend naar 0,06–1.400 µg per jas op basis van onze eigen aanname van 2 m² stof.
const AMOUNT_JACKET = '0.03–719 µg/m²';

// level = hoe vaak PFAS voorkomt in gewone versies van dit product (uit de tests)
// points = telt mee in de meter in de tas (unknown telt niet mee = 0 punten)
const LEVELS = {
    high:    { name: 'High',          points: 3 },
    medium:  { name: 'Medium',        points: 2 },
    unknown: { name: 'Low / unknown', points: 0 }
};

const EVIDENCE = {
    strong:   'Strong',
    moderate: 'Moderate',
    weak:     'Weak'
};

const STEP_TITLES = [
    'Step 1 · Is it in the product?',
    'Step 2 · Does it get out?',
    'Step 3 · Is it measured in people?'
];

function step(status, label, text, source) {
    return { status, label, text, source };
}

function noDataSteps(productText) {
    return [
        step('none', 'No data', productText, 'none found'),
        step('none', 'No data', 'No test found.', 'none found'),
        step('none', 'No data', 'Not measured.', 'none found')
    ];
}

const UBA_GREMMEL_LINK = '<a href="https://www.umweltbundesamt.de/en/publikationen/understanding-the-exposure-pathways-of-per">UBA Texte 47/2014 / Gremmel et al. (2016)</a>';
const NRDC_2026_LINK = '<a href="https://www.nrdc.org/sites/default/files/2026-06/PFAS_Textile_Testing_R_26-06-C_05_locked.pdf">NRDC (2026)</a>';
const GREENPEACE_2016_LINK = '<a href="https://www.greenpeace.org/static/planet4-international-stateless/2016/01/5db6f1ce-leaving-traces-technical-report.pdf">Greenpeace (2016)</a>';
const ECOLOGY_2019_LINK = '<a href="https://ecocenter.org/our-work/healthy-stuff-lab/reports/wolverine-worldwide-shoes-pfas-results">Ecology Center (2019)</a>';

const JACKET_STEPS = [
    step(
        'found',
        'Found',
        'Sixteen outdoor jackets bought in 2011/12 contained 0.03–719 µg/m² of measurable PFAS (approx. 0.06–1,400 µg per jacket assuming 2 m² of fabric; only measurable PFAS were counted, not polymeric PFAS). Newer NRDC (2026) testing shows a shift toward less PFAS: 0 adult rain jackets and 2 of 8 children’s rain jackets exceeded 100 ppm (see “Is it getting better?”).',
        `${UBA_GREMMEL_LINK} · ${NRDC_2026_LINK}`
    ),
    step(
        'found',
        'Found',
        'In Danish tests, a rain jacket released PFAS when washed and in artificial saliva. Lab tests on coated polyester and nylon fabric also show release after ageing and washing.',
        'Danish EPA, Survey 136 (rev. 2022) · van der Veen et al. (2022)'
    ),
    step(
        'partly',
        'Partly',
        'A model estimates about 0.054 ng PFOA per kg body weight per day from jackets, 3 to 10 times below the intake from food. In a study of 68 California children, wearing waterproof clothes more often went with higher PFOS and PFNA in the blood. That is an association, not proof.',
        `${UBA_GREMMEL_LINK} · Wu et al. (2014), Environmental Research`
    )
];

const JACKET = {
    level: 'high', evidence: 'strong', amount: AMOUNT_JACKET,
    ours: 'Polyester shell with fluorine-free DWR, polyurethane (PU) waterproof layer, and PU seam tape.',
    avoid: 'PFAS in the water-repellent finish. Sixteen jackets (2011/12) contained ' + AMOUNT_JACKET + ' of measurable PFAS (approx. 0.06–1,400 µg assuming 2 m² of fabric); NRDC (2026) found 0 adult and 2 of 8 children’s rain jackets above 100 ppm.',
    intro: 'Our parka is made without a fluorinated finish. This is what researchers found for conventional waterproof jackets that do use one.',
    steps: JACKET_STEPS,
    basis: 'Measurable PFAS found in 16 jackets (UBA Texte 47/2014 / Gremmel et al. 2016: 0.03–719 µg/m²), 9 of 11 (Greenpeace 2016) and 9 of 13 (Toxic-Free Future 2022); newer NRDC (2026) tests found 0 adult and 2 of 8 children’s rain jackets above 100 ppm.'
};

const PANTS = {
    level: 'unknown', evidence: 'weak', amount: null,
    ours: 'Tightly woven cotton-elastane with a fluorine-free wax/water-repellent finish; no fluorinated DWR or PTFE/ePTFE membrane.',
    avoid: 'No test of cotton trousers found. Older outdoor trousers tested had PFAS (8 of 8), while NRDC (2026) shows fewer high readings in newer rainwear.',
    intro: 'Our trousers are made mostly of cotton with a fluorine-free water-repellent finish. Outdoor trousers are not cotton trousers.',
    steps: [
        step(
            'partly',
            'Partly',
            'Outdoor trousers: PFAS in 8 of 8 tested (2016). Newer NRDC (2026) tests show some improvement in newer rainwear (0 adult and 2 of 8 children’s rain jackets above 100 ppm). Cotton trousers: no test found.',
            `${GREENPEACE_2016_LINK} · ${NRDC_2026_LINK}`
        ),
        step(
            'partly',
            'Inferred',
            'Outdoor trousers use the same treated polyester and nylon as jackets, which release PFAS. Cotton: not tested.',
            'van der Veen et al. (2022)'
        ),
        step('none', 'No data', 'Not measured.', 'none found')
    ],
    basis: 'Outdoor trousers: PFAS in 8 of 8 (Greenpeace 2016); newer rainwear shows lower levels (NRDC 2026). Cotton trousers: no source found.'
};

const AVOID = {
    parka: JACKET,
    jacket: {
        ...JACKET,
        ours: 'Polyester shell with fluorine-free DWR, polyurethane (PU) waterproof layer, PU seam tape, and synthetic insulation.',
        intro: 'Our ski jacket is made without a fluorinated finish. This is what researchers found for conventional waterproof jackets that do use one.'
    },

    suit: {
        level: 'high', evidence: 'moderate', amount: null,
        ours: 'Polyester shell with fluorine-free DWR, polyurethane (PU) waterproof layer, PU seam tape, synthetic insulation.',
        avoid: 'PFAS in the water-repellent finish, derived from children’s snowsuits and outdoor jackets. Adult ski suits were not measured.',
        intro: 'Our ski suit is made without a fluorinated finish. No adult ski suit was tested; this is derived from children’s snowsuits and jackets.',
        steps: [
            step(
                'partly',
                'Inferred',
                'Children’s snowsuits and outdoor jackets contained PFAS; adult ski suits were not tested.',
                `Danish EPA, Survey 136 (rev. 2022) · ${UBA_GREMMEL_LINK}`
            ),
            step(
                'partly',
                'Inferred',
                'Two children’s snowsuits released PFAS into artificial saliva and wash water.',
                'Danish EPA, Survey 136 (rev. 2022)'
            ),
            step(
                'partly',
                'Inferred',
                'Wearing waterproof clothes more often went with higher PFOS and PFNA in children’s blood.',
                'Wu et al. (2014), Environmental Research'
            )
        ],
        basis: 'Inferred from tests on children’s snowsuits and jackets. Adult ski suits were not measured.'
    },

    // Zet hier de id van je broek neer als die anders heet (zie products.json)
    chino: PANTS, cargo: PANTS, pants: PANTS,
    'cargo-pants': PANTS, 'hiking-pants': PANTS,

    sneaker: {
        level: 'medium', evidence: 'moderate', amount: null,
        ours: 'Polyurethane (PU) waterproof membrane and fluorine-free DWR coating; no fluorinated waterproofing coating.',
        avoid: 'Found in older tests of waterproof shoes (Greenpeace 2016: 7 of 7; Ecology Center 2019: 4 of 6, one manufacturer). Newer tests find less (Tænk 2025: 1 pair; NRDC 2026: 0 of 8 above 100 ppm).',
        intro: 'Our waterproof sneakers use a PU membrane and fluorine-free DWR instead of a fluorinated waterproofing coating. Older tests found PFAS in shoes, while newer tests find less.',
        steps: [
            step(
                'found',
                'Found (older tests)',
                'Found in older tests of waterproof shoes: 7 of 7 pairs (Greenpeace 2016) and 4 of 6 pairs from one manufacturer (Ecology Center 2019). Newer tests find less: Tænk (2025) found PFAS in 1 pair, and none of 8 shoes in NRDC (2026) exceeded 100 ppm.',
                `${GREENPEACE_2016_LINK} · ${ECOLOGY_2019_LINK} · Tænk (2025) · ${NRDC_2026_LINK}`
            ),
            step(
                'partly',
                'Inferred',
                'No release test on shoes. Shoes contained volatile fluorotelomer alcohols (2016, 2019); jackets release the same kind into the air.',
                `${GREENPEACE_2016_LINK} · ${ECOLOGY_2019_LINK} · ${UBA_GREMMEL_LINK}`
            ),
            step('none', 'No data', 'Not measured.', 'none found')
        ],
        basis: 'Older tests: 7 of 7 (Greenpeace 2016) and 4 of 6 from one maker (Ecology Center 2019). Newer tests: 1 pair (Tænk 2025) and 0 of 8 above 100 ppm (NRDC 2026).'
    },

    boots: {
        level: 'unknown', evidence: 'weak', amount: null,
        ours: 'Hard polyurethane plastic shell, no fluorinated treatment.',
        avoid: 'Low / unknown. We found no tests of ski boots.',
        intro: 'Our ski boots have a hard plastic shell with no fluorinated treatment.',
        steps: noDataSteps('No test of ski boots found.'),
        basis: 'Hard plastic shell. No source found.'
    },

    gloves: {
        level: 'medium', evidence: 'moderate', amount: null,
        ours: 'No fluorinated DWR finish.',
        avoid: 'PFAS found in some coated textile winter gloves (Canada 2024: 10 of 11 children’s gloves; Berlinski et al. 2025: 3 of 8 brands; KiK recall 2026).',
        intro: 'Our gloves have no fluorinated finish. Coated textile winter gloves contained PFAS in some tests (leather gloves have not been tested).',
        steps: [
            step(
                'found',
                'Found',
                'Coated textile winter gloves contained PFAS in some tests: 10 of 11 pairs of children’s and youth gloves in Canada (2024), 3 of 8 brands in Berlinski et al. (2025), and a 2026 KiK product recall. One adult glove tested by Greenpeace (2016) had none.',
                `<a href="https://environmentaldefence.ca/wp-content/uploads/2024/05/PFAS-in-Winter-Gloves-Canada-2024.pdf">Environmental Defence (2024)</a> · Berlinski et al. (2025) · KiK recall (2026) · ${GREENPEACE_2016_LINK}`
            ),
            step(
                'partly',
                'Partly',
                'Two children’s mittens released PFAS into artificial saliva and wash water in Danish tests. Berlinski et al. (2025) found PFAS in 3 of 8 brands but none in the water that leached out.',
                'Danish EPA, Survey 136 (rev. 2022) · Berlinski et al. (2025), Toxicology Reports 15, 102095'
            ),
            step(
                'none',
                'No data',
                'We found no study that measured PFAS in people who wear gloves.',
                'none found'
            )
        ],
        basis: 'Coated textile winter gloves: 10 of 11 (Environmental Defence 2024), 3 of 8 brands (Berlinski et al. 2025), and KiK recall (2026); mixed release results.'
    },

    hat: {
        level: 'unknown', evidence: 'weak', amount: null,
        ours: 'Tightly woven cotton canvas with a fluorine-free wax/water-repellent finish; no fluorinated DWR.',
        avoid: 'Low / unknown. We found no tests of hats or beanies.',
        intro: 'Our hat uses tightly woven cotton canvas with a fluorine-free finish.',
        steps: noDataSteps('No test of hats or beanies found.'),
        basis: 'No source found about hats or beanies.'
    },

    wax: {
        level: 'high', evidence: 'strong', amount: '1,040–51,700 µg fluorine per gram',
        ours: 'Fluorine-free paraffin glide wax.',
        avoid: 'Fluorinated glide wax. Only fluorinated waxes were measured; those tested contained 1,040–51,700 µg fluorine per gram.',
        intro: 'Our ski wax is a fluorine-free glide wax. This is what researchers found for conventional fluorinated ski waxes.',
        steps: [
            step(
                'found',
                'Found',
                'Ten fluorinated waxes tested held 1,040–51,700 µg fluorine per gram. Only fluorinated waxes were measured in that study; fluorine-free waxes were not tested there.',
                '<a href="https://doi.org/10.1016/j.aca.2024.342754">Gonzalez de Vega et al. (2024)</a>'
            ),
            step(
                'found',
                'Found',
                'It rubs off: more PFAS in snow, snowmelt and soil of ski areas than at control sites.',
                'Müller et al. (2023)'
            ),
            step(
                'found',
                'Found',
                'Professional waxers: median blood PFOA 112 ng/mL, against 2.5 in the general Swedish population.',
                'Nilsson et al. (2010)'
            )
        ],
        basis: 'Only fluorinated waxes were measured (Gonzalez de Vega et al. 2024: 1,040–51,700 µg fluorine per gram); higher PFAS in ski-area snow/soil and waxers’ blood.'
    },

    puffer: {
        level: 'high', evidence: 'moderate', amount: null,
        ours: 'Polyester shell with fluorine-free DWR, polyurethane (PU) waterproof coating, and down fill.',
        avoid: 'PFAS in the water-repellent finish, derived from puffer and outdoor jacket tests. Water-repellent down was not tested.',
        intro: 'Our puffer jacket is made without a fluorinated finish. The shell finish is like waterproof jackets, so High is derived; water-repellent down was not tested.',
        steps: [
            step(
                'partly',
                'Partly',
                'Two puffer-type jackets tested, both with a PFAS signal: newer PFAS in a children’s insulated jacket (2022); a high fluorine reading in a quilted jacket (2025).',
                '<a href="https://toxicfreefuture.org/research/pfas-in-stain-water-resistant-products-study/results/">Toxic-Free Future (2022)</a> · Tænk (2025)'
            ),
            step(
                'partly',
                'Inferred',
                'The shell fabric of jackets releases PFAS when aged and washed. Water-repellent down: no test found.',
                'Danish EPA, Survey 136 (rev. 2022) · van der Veen et al. (2022)'
            ),
            step(
                'partly',
                'Inferred',
                'Wearing waterproof clothes more often went with higher PFOS and PFNA in children’s blood.',
                'Wu et al. (2014), Environmental Research'
            )
        ],
        basis: 'PFAS signal in two puffer-type jackets (Toxic-Free Future 2022; Tænk 2025); shell release inferred from outdoor jackets.'
    },

    hoodie: {
        level: 'unknown', evidence: 'weak', amount: null,
        ours: 'Cotton fleece with no water- or stain-repellent finish added.',
        avoid: 'Low / unknown. We found no tests of hoodies or sweatshirts.',
        intro: 'Our hoodie has no water- or stain-repellent finish added.',
        steps: noDataSteps('No test of hoodies found.'),
        basis: 'No source found about hoodies yet.'
    },

    spray: {
        level: 'medium', evidence: 'moderate', amount: null,
        ours: 'Fluorine-free water-repellent spray; no fluorinated DWR.',
        avoid: 'Low / unknown. No product test study added here yet, though fluorinated waterproofing sprays are restricted under Denmark’s 2026 ban.',
        intro: 'Our DWR spray is formulated without intentionally added PFAS. No test study on waterproofing sprays has been added to our label data yet.',
        steps: [
            step(
                'found',
                'Found',
                '7 of 16 contained PFAS (Danish consumer test, bought 2022). 14,044 fluorine in one US spray',
                '<a href="https://www.tuvsud.com/en/knowledge-hub/technical-updates/consumer-products-and-retail-essentials/denmark-publishes-pfas-ban-in-clothing-and-footwear">Danish order BEK 464 (2 May 2025), via TÜV SÜD</a>'
            ),
            step('partly',
                'Partly',
                'The mist is inhaled; a spray can leave about twice as much in the air as a pump spray',
                '<a href="https://www.tuvsud.com/en/knowledge-hub/technical-updates/consumer-products-and-retail-essentials/denmark-publishes-pfas-ban-in-clothing-and-footwear">Danish order BEK 464 (2 May 2025), via TÜV SÜD</a>'),
            step('partly',
                'Partly',
                'Case reports of a lung injury after inhaling a spray. A Danish study found effects with and without PFAS. No blood study found',
                '<a href="https://www2.mst.dk/Udgiv/publications/2025/01/978-87-7038-697-5.pdf">Danish EPA 2023<a/> ')
        ],
        basis: 'No test study added yet; waterproofing agents are covered by Danish order BEK 464 (2025).'
    }
};

const AVOID_DEFAULT = {
    level: 'unknown', evidence: 'weak', amount: null,
    ours: CLAIM + '.',
    avoid: 'Low / unknown. No data added for this product yet.',
    intro: 'Made without intentionally added PFAS. No test data added for this product yet.',
    steps: noDataSteps('No data added for this product yet.'),
    basis: 'No source added yet.'
};

function avoidFor(id) {
    return AVOID[id] || AVOID_DEFAULT;
}

function evBadge(a) {
    return `<span class="ev ${a.evidence}">${EVIDENCE[a.evidence]} evidence</span>`;
}

function stepIcon(status, size = 32, decorative = false) {
    const a11y = decorative
        ? 'aria-hidden="true"'
        : `role="img" aria-label="${status === 'found' ? 'Found' : status === 'partly' ? 'Partly' : 'No data'}"`;
    if (status === 'found') {
        return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" ${a11y}><circle cx="16" cy="16" r="15" fill="#0E1C28"></circle><path d="M9 16.5l5 5 9-10.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;
    }
    if (status === 'partly') {
        return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" ${a11y}><circle cx="16" cy="16" r="14" fill="#fff" stroke="#0E1C28" stroke-width="2"></circle><path d="M16 2a14 14 0 0 0 0 28z" fill="#0E1C28"></path></svg>`;
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" ${a11y}><circle cx="16" cy="16" r="14" fill="#fff" stroke="#75685E" stroke-width="2" stroke-dasharray="3 3"></circle><path d="M11 16h10" stroke="#75685E" stroke-width="2.6" stroke-linecap="round"></path></svg>`;
}

function stepsHtml(a) {
    const steps = a.steps || AVOID_DEFAULT.steps;
    return `
        <div class="avoid-block">
            <div class="avoid-header">
                <h2>Why you avoid it</h2>
                <span class="chip ${a.level}">${LEVELS[a.level].name}</span>
                ${evBadge(a)}
            </div>
            <p class="avoid-intro">${a.intro || a.avoid}</p>
            <div class="ladder">
                ${steps.map((s, i) => `
                    <article class="ladder-step">
                        <div class="ladder-icon">${stepIcon(s.status, 32)}</div>
                        <div class="ladder-body">
                            <div class="ladder-head">
                                <span class="ladder-kicker">${STEP_TITLES[i]}</span>
                                <span class="ladder-status">${s.label}</span>
                            </div>
                            <p class="ladder-text">${s.text}</p>
                            <p class="ladder-source">${s.source.includes('·') ? 'Sources' : 'Source'}: ${s.source}</p>
                        </div>
                    </article>
                `).join('')}
            </div>
            <div class="ladder-legend">
                <div class="legend-title">Symbols</div>
                <div class="legend-items">
                    <div class="legend-item">${stepIcon('found', 28, true)}<span><b>Found</b><br>a study shows it</span></div>
                    <div class="legend-item">${stepIcon('partly', 28, true)}<span><b>Partly</b><br>mixed results, a model, or a related product</span></div>
                    <div class="legend-item">${stepIcon('none', 28, true)}<span><b>No data</b><br>no study found, or a test found none</span></div>
                </div>
                <p class="legend-note">“Found” describes the evidence, not a verdict on the product. “No data” is not a clean bill of health: it can mean nobody tested, or a test that cannot see every PFAS. <a href="learn.html#label">How to read our label</a> · <a href="learn.html#sources">Sources</a> · <a href="materials.html">Our materials</a></p>
            </div>
        </div>`;
}

// De inhoud van het label. Wordt gebruikt op de kaart (.label) en op de productpagina (.tag).
function labelInner(p) {
    const a = avoidFor(p.id);
    return `
        <p class="label-title">Perma · care &amp; content</p>
        <p class="claim">${CLAIM}</p>
        <dl>
            <dt>Content</dt>
            <dd>${p.content || ''}</dd>

            <dt>Made with</dt>
            <dd>${a.ours}</dd>

            <dt>You avoid <span class="chip ${a.level}">Level: ${LEVELS[a.level].name}</span></dt>
            <dd>${a.avoid}</dd>

            <dt>Evidence</dt>
            <dd>${evBadge(a)}</dd>

            <dt>Care</dt>
            <dd>${p.wash || ''}</dd>
        </dl>`;
}
