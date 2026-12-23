// Free downloads on /free-resources/, grouped by school year.
//
// To add a resource: put the PDF in public/downloads/ and a 480x680 WebP of
// its first page in public/downloads/thumbs/, then add ONE entry to
// freeResources below. The page, the jump menu, the year section and the
// GoatCounter event (free-download-<slug>) all come from that entry.
// The build fails if the PDF or thumbnail is missing or the size label is wrong.

export type SchoolYear = 7 | 8 | 9 | 10 | 11 | 12 | 13
export type ExamBoard = 'Cambridge' | 'Edexcel' | 'OxfordAQA'
export type Subject = 'Maths' | 'English' | 'Biology' | 'Chemistry' | 'Physics' | 'Economics'

export type FreeResource = {
  // Lowercase words and hyphens, unique. Used for the GoatCounter event free-download-<slug>.
  slug: string
  title: string
  year: SchoolYear
  subject: Subject
  // Leave out when no exam board applies (Years 7 to 9). List every board the pack fits.
  examBoards?: readonly ExamBoard[]
  // Optional short line under the year, e.g. ages or what it prepares for.
  note?: string
  inside: string
  pages: number
  // One decimal place in MB, e.g. '0.7 MB'. The build checks it against the file.
  sizeLabel: string
  file: string
  thumb: string
  // Date added, YYYY-MM-DD. Newest shows first within its year.
  added: string
  // Optional. Defaults to the subject page in subjectPages.
  relatedHref?: string
  relatedLabel?: string
}

export const freeResources: readonly FreeResource[] = [
  {
    slug: 'year-7-maths-sampler',
    title: 'Year 7 Maths Sampler',
    year: 7,
    subject: 'Maths',
    note: 'Key Stage 3, ages 11 to 12. A useful check before IGCSE.',
    inside:
      'Inside: 3 worked examples, a Bronze, Silver and Gold practice page, word problems and answers. Fractions, place value, rounding and negative numbers.',
    pages: 5,
    sizeLabel: '0.7 MB',
    file: '/downloads/year-7-maths-sampler-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-7-maths-sampler.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-8-expanding-and-factorising',
    title: 'Year 8 Expanding and Factorising',
    year: 8,
    subject: 'Maths',
    note: 'Key Stage 3, ages 12 to 13.',
    inside:
      'Inside: key ideas and 30 questions from Bronze to Gold on collecting like terms, expanding and factorising single brackets, with a double-bracket stretch. Full answers on page 2.',
    pages: 2,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-8-expanding-and-factorising-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-8-expanding-and-factorising.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-9-straight-line-graphs',
    title: 'Year 9 Straight-line Graphs',
    year: 9,
    subject: 'Maths',
    note: 'Key Stage 3, ages 13 to 14.',
    inside:
      'Inside: 24 questions on y = mx + c, covering tables of values and plotting, gradient and y-intercept, gradient from two points, matching equations to lines and parallel lines. Full answers on page 2.',
    pages: 2,
    sizeLabel: '0.2 MB',
    file: '/downloads/year-9-straight-line-graphs-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-9-straight-line-graphs.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-10-linear-equations-and-inequalities',
    title: 'Year 10 Linear Equations and Inequalities',
    year: 10,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'IGCSE Maths.',
    inside:
      'Inside: solving equations with brackets, unknowns on both sides and fractions, forming equations, solving inequalities, number lines and integer solutions, plus an exam-style question. Full answers on page 2.',
    pages: 2,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-10-linear-equations-and-inequalities-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-10-linear-equations-and-inequalities.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-11-trigonometry',
    title: 'Year 11 Trigonometry',
    year: 11,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'IGCSE Maths.',
    inside:
      'Inside: key formulae, a worked example and 17 questions on right-angled trigonometry (SOH CAH TOA), the sine rule, the cosine rule and the area of a triangle, ending with an exam-style bearings question. Full answers on page 2.',
    pages: 2,
    sizeLabel: '0.4 MB',
    file: '/downloads/year-11-trigonometry-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-11-trigonometry.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-12-equations-and-inequalities',
    title: 'Year 12 Equations and Inequalities',
    year: 12,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'International A Level Maths.',
    inside:
      'Inside: worked examples and 20 questions on simultaneous equations, linear and quadratic inequalities, set notation, regions and the discriminant. Full answers on page 2.',
    pages: 2,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-12-equations-and-inequalities-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-12-equations-and-inequalities.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-13-functions',
    title: 'Year 13 Functions',
    year: 13,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'International A Level Maths.',
    inside:
      'Inside: worked examples and 24 questions on domain and range, one-one and many-one functions, composite and inverse functions, and modulus graphs and equations, ending with an exam-style question. Full answers on page 2.',
    pages: 2,
    sizeLabel: '0.2 MB',
    file: '/downloads/year-13-functions-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-13-functions.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-7-percentages-of-amounts',
    title: 'Year 7 Percentages of Amounts',
    year: 7,
    subject: 'Maths',
    note: 'Key Stage 3, ages 11 to 12.',
    inside:
      'Inside: key ideas and 24 questions on finding 50%, 25% and 10%, building other percentages from 10% and 5%, money and measures, and word problems. Full answers on page 2.',
    pages: 2,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-7-percentages-of-amounts-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-7-percentages-of-amounts.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-8-solving-linear-equations',
    title: 'Year 8 Solving Linear Equations',
    year: 8,
    subject: 'Maths',
    note: 'Key Stage 3, ages 12 to 13.',
    inside:
      'Inside: key ideas and 28 questions on one-step and two-step equations, unknowns on both sides, brackets, and forming equations from perimeter and think-of-a-number problems. Full answers on page 2.',
    pages: 2,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-8-solving-linear-equations-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-8-solving-linear-equations.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-9-forming-and-solving-equations-and-inequalities',
    title: 'Year 9 Forming and Solving Equations and Inequalities',
    year: 9,
    subject: 'Maths',
    note: 'Key Stage 3, ages 13 to 14.',
    inside:
      'Inside: 26 questions on equations with brackets, unknowns on both sides and fractions, forming equations from shapes and word problems, solving inequalities, number lines and listing integer solutions. Full answers on page 2.',
    pages: 2,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-9-forming-and-solving-equations-and-inequalities-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-9-forming-and-solving-equations-and-inequalities.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-10-straight-line-graphs',
    title: 'Year 10 Straight-line Graphs',
    year: 10,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'IGCSE Maths.',
    inside:
      'Inside: gradient from two points, rearranging ax + by = c, the equation of a line through two points, parallel and perpendicular lines, and the midpoint and length of a line segment, plus an exam-style question. Full answers on page 2.',
    pages: 2,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-10-straight-line-graphs-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-10-straight-line-graphs.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-11-circle-theorems',
    title: 'Year 11 Circle Theorems',
    year: 11,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'IGCSE Maths.',
    inside:
      'Inside: the seven circle theorems, a worked example and 13 questions on angles at the centre, semicircles, the same segment, cyclic quadrilaterals, tangents and the alternate segment theorem, plus an exam-style question. Full answers with reasons on page 3.',
    pages: 3,
    sizeLabel: '0.4 MB',
    file: '/downloads/year-11-circle-theorems-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-11-circle-theorems.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-12-sketching-curves-and-transformations',
    title: 'Year 12 Sketching Curves and Transformations',
    year: 12,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'International A Level Maths.',
    inside:
      'Inside: worked examples and 23 questions on sketching cubics, quartics and reciprocal graphs, points of intersection, and the transformations f(x) + a, f(x + a), af(x) and f(ax). Full answers on page 3.',
    pages: 3,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-12-sketching-curves-and-transformations-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-12-sketching-curves-and-transformations.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-13-exponentials-and-logarithms',
    title: 'Year 13 Exponentials and Logarithms',
    year: 13,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'International A Level Maths.',
    inside:
      'Inside: worked examples and 21 questions on e^x and ln x, exponential and log equations, quadratics in e^x, laws of logarithms, growth and decay models and reducing to linear form, ending with an exam-style question. Full answers on page 3.',
    pages: 3,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-13-exponentials-and-logarithms-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-13-exponentials-and-logarithms.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-7-factors-multiples-and-primes',
    title: 'Year 7 Factors, Multiples and Primes',
    year: 7,
    subject: 'Maths',
    note: 'Key Stage 3, ages 11 to 12.',
    inside:
      'Inside: key ideas and 28 questions on factors, multiples and primes, prime factorisation with factor trees and index form, HCF and LCM, and word problems. Full answers on page 3.',
    pages: 3,
    sizeLabel: '0.4 MB',
    file: '/downloads/year-7-factors-multiples-and-primes-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-7-factors-multiples-and-primes.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-8-percentage-change',
    title: 'Year 8 Percentage Change',
    year: 8,
    subject: 'Maths',
    note: 'Key Stage 3, ages 12 to 13.',
    inside:
      'Inside: key ideas and 28 questions on percentage increase and decrease with multipliers, finding the percentage change, reverse percentages and money word problems. Full answers on page 2.',
    pages: 2,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-8-percentage-change-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-8-percentage-change.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-9-pythagoras-theorem',
    title: "Year 9 Pythagoras' Theorem",
    year: 9,
    subject: 'Maths',
    note: 'Key Stage 3, ages 13 to 14.',
    inside:
      'Inside: 24 questions on finding the hypotenuse and a shorter side, checking for right-angled triangles, Pythagorean triples, the distance between two points, and word problems such as ladders, rectangles and journeys. Full answers on page 3.',
    pages: 3,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-9-pythagoras-theorem-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-9-pythagoras-theorem.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-10-simultaneous-equations',
    title: 'Year 10 Simultaneous Equations',
    year: 10,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'IGCSE Maths.',
    inside:
      'Inside: solving linear simultaneous equations by elimination and substitution, what the graphs show (one point, parallel lines or the same line), forming equations from word problems and two linear and quadratic pairs, plus an exam-style question. Full answers on page 3.',
    pages: 3,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-10-simultaneous-equations-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-10-simultaneous-equations.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-11-vectors',
    title: 'Year 11 Vectors',
    year: 11,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'IGCSE Maths.',
    inside:
      'Inside: key facts, a worked example and 15 questions on column vectors, adding, subtracting and scalar multiples, magnitude, midpoints and ratios, and proving vectors parallel or points collinear, plus an exam-style vector geometry question. Full worked answers on page 3.',
    pages: 3,
    sizeLabel: '0.6 MB',
    file: '/downloads/year-11-vectors-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-11-vectors.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-12-straight-line-coordinate-geometry',
    title: 'Year 12 Straight-line Coordinate Geometry',
    year: 12,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'International A Level Maths.',
    inside:
      'Inside: worked examples and 23 questions on gradient, the forms y = mx + c, y − y1 = m(x − x1) and ax + by + c = 0, parallel and perpendicular lines, midpoint and distance, intersections, perpendicular bisectors, triangle areas from coordinates and modelling. Full answers on page 3.',
    pages: 3,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-12-straight-line-coordinate-geometry-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-12-straight-line-coordinate-geometry.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-13-trigonometry-sec-cosec-cot-and-addition-formulae',
    title: 'Year 13 Trigonometry: sec, cosec, cot and Addition Formulae',
    year: 13,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'International A Level Maths.',
    inside:
      'Inside: worked examples and 22 questions on sec, cosec and cot and their graphs, the identities 1 + tan²θ = sec²θ and 1 + cot²θ = cosec²θ, inverse trig functions, compound-angle and double-angle formulae, R cos(θ ± α) and R sin(θ ± α), and solving equations in degrees and radians, ending with an exam-style question. Full answers on page 3.',
    pages: 3,
    sizeLabel: '0.2 MB',
    file: '/downloads/year-13-trigonometry-sec-cosec-cot-and-addition-formulae-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-13-trigonometry-sec-cosec-cot-and-addition-formulae.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-7-order-of-operations',
    title: 'Year 7 Order of Operations',
    year: 7,
    subject: 'Maths',
    note: 'Key Stage 3, ages 11 to 12.',
    inside:
      'Inside: key ideas and 28 questions on BIDMAS, brackets, powers and roots, division written as a fraction, inserting brackets, and spotting and explaining mistakes. Full step-by-step answers on page 3.',
    pages: 3,
    sizeLabel: '0.4 MB',
    file: '/downloads/year-7-order-of-operations-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-7-order-of-operations.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-8-linear-graphs',
    title: 'Year 8 Linear Graphs',
    year: 8,
    subject: 'Maths',
    note: 'Key Stage 3, ages 12 to 13.',
    inside:
      'Inside: key ideas and 28 questions on tables of values and plotting y = mx + c, horizontal and vertical lines, gradient and y-intercept from an equation and from a graph, parallel lines, and a real-life conversion graph. Full answers on page 3.',
    pages: 3,
    sizeLabel: '0.4 MB',
    file: '/downloads/year-8-linear-graphs-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-8-linear-graphs.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-9-percentages-and-compound-interest',
    title: 'Year 9 Percentages and Compound Interest',
    year: 9,
    subject: 'Maths',
    note: 'Key Stage 3, ages 13 to 14.',
    inside:
      'Inside: 23 questions on percentage multipliers, repeated percentage change, simple and compound interest year by year and with a multiplier to a power, depreciation, reverse percentages and comparing accounts. Full answers on page 3.',
    pages: 3,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-9-percentages-and-compound-interest-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-9-percentages-and-compound-interest.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-10-percentages-growth-and-decay',
    title: 'Year 10 Percentages, Growth and Decay',
    year: 10,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'IGCSE Maths.',
    inside:
      'Inside: multipliers and successive percentage changes, reverse percentages including VAT, simple and compound interest, compound growth and depreciation with P × (1 ± r/100)^n, finding the number of years by trial, and population and bacteria growth. Full answers on page 3.',
    pages: 3,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-10-percentages-growth-and-decay-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-10-percentages-growth-and-decay.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-11-functions',
    title: 'Year 11 Functions',
    year: 11,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'IGCSE Maths.',
    inside:
      'Inside: key facts, a worked example and 15 questions on function notation, evaluating, solving f(x) = k, composite functions fg(x), inverse functions and domain and range, plus an exam-style question. Full worked answers on page 3.',
    pages: 3,
    sizeLabel: '0.7 MB',
    file: '/downloads/year-11-functions-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-11-functions.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-12-trigonometry-sine-rule-cosine-rule-and-radians',
    title: 'Year 12 Trigonometry: Sine Rule, Cosine Rule and Radians',
    year: 12,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'International A Level Maths.',
    inside:
      'Inside: worked examples and 23 questions on the sine and cosine rules, the area of a triangle, the ambiguous case, radians, arc length and the area of a sector and a segment, exact values, transformations of trig graphs and solving simple trig equations. Full answers on page 3.',
    pages: 3,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-12-trigonometry-sine-rule-cosine-rule-and-radians-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-12-trigonometry-sine-rule-cosine-rule-and-radians.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-13-differentiation',
    title: 'Year 13 Differentiation: Chain, Product and Quotient Rules',
    year: 13,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'International A Level Maths.',
    inside:
      'Inside: worked examples and 21 questions on differentiating e^x, ln x, sin, cos and tan, the chain, product and quotient rules, sec, cosec and cot, dy/dx = 1/(dx/dy), tangents and normals, and stationary points and their nature, ending with an exam-style question. Full worked answers on page 3.',
    pages: 3,
    sizeLabel: '0.2 MB',
    file: '/downloads/year-13-differentiation-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-13-differentiation.webp',
    added: '2026-11-23',
  },
  {
    slug: 'year-9-similarity-and-enlargement',
    title: 'Year 9 Similarity and Enlargement',
    year: 9,
    subject: 'Maths',
    note: 'Key Stage 3, ages 13 to 14.',
    inside:
      'Inside: key ideas and 28 questions on scale factors, similar shapes, enlarging points and shapes, area and volume scale factors, maps and models, and reasoning. Full answers on page 3.',
    pages: 3,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-9-similarity-and-enlargement-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-9-similarity-and-enlargement.webp',
    added: '2026-11-26',
  },
  {
    slug: 'year-7-sequences',
    title: 'Year 7 Sequences',
    year: 7,
    subject: 'Maths',
    note: 'Key Stage 3, ages 11 to 12.',
    inside:
      'Inside: key ideas and 28 questions on term-to-term rules, continuing sequences, generating sequences from a first term and rule or from the nth term, finding the nth term of linear sequences (including decreasing sequences), using the nth term to find a term, checking whether a number is in a sequence, missing terms, pattern problems (straw octagons and coloured counters), square, triangular and Fibonacci-type sequences, and reasoning. Full answers on page 3.',
    pages: 3,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-7-sequences-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-7-sequences.webp',
    added: '2026-12-08',
  },
  {
    slug: 'year-8-probability',
    title: 'Year 8 Probability',
    year: 8,
    subject: 'Maths',
    note: 'Key Stage 3, ages 12 to 13.',
    inside:
      'Inside: key ideas and 28 questions from Bronze to Gold on the probability scale, equally likely outcomes, the complement P(not A) = 1 − P(A), listing outcomes for two events, experimental probability (relative frequency), expected frequency and reasoning. Full answers on page 3.',
    pages: 3,
    sizeLabel: '0.4 MB',
    file: '/downloads/year-8-probability-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-8-probability.webp',
    added: '2026-12-09',
  },
  {
    slug: 'year-9-surface-area-and-volume',
    title: 'Year 9 Surface Area and Volume',
    year: 9,
    subject: 'Maths',
    note: 'Key Stage 3, ages 13 to 14.',
    inside:
      'Inside: key ideas and 28 questions from Bronze to Gold on the volume of cuboids and prisms, the surface area of cuboids and prisms from their faces and nets (including an open box), cylinders (volume, curved and total surface area, and the net of a cylinder), converting units of volume (cm³, m³ and litres), and reasoning. Full answers on page 3.',
    pages: 3,
    sizeLabel: '0.4 MB',
    file: '/downloads/year-9-surface-area-and-volume-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-9-surface-area-and-volume.webp',
    added: '2026-12-11',
  },
  {
    slug: 'year-10-pythagoras-and-right-angled-trigonometry',
    title: 'Year 10 Pythagoras and Right-angled Trigonometry',
    year: 10,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'IGCSE Maths.',
    inside:
      'Inside: key ideas and 28 questions from Bronze to Gold on Pythagoras\' theorem (finding the hypotenuse or a shorter side, a diagonal path across a lawn, the perimeter of a right-angled triangle), finding a side with sin, cos or tan, finding an angle with the inverse ratios (including a base angle of an isosceles triangle and the angle between a rectangle\'s diagonal and its longer side), problems in context such as ramps, a tower, a support wire, a cliff and buoy, a kite and an escalator, and Gold problems that combine Pythagoras and trigonometry (including two-position elevation and two-boat depression problems). Full answers on page 3.',
    pages: 3,
    sizeLabel: '0.4 MB',
    file: '/downloads/year-10-pythagoras-and-right-angled-trigonometry-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-10-pythagoras-and-right-angled-trigonometry.webp',
    added: '2026-12-12',
  },
  {
    slug: 'year-11-algebraic-fractions',
    title: 'Year 11 Algebraic Fractions',
    year: 11,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'IGCSE Maths.',
    inside:
      'Inside: key ideas and 28 questions from Bronze to Gold on simplifying algebraic fractions by cancelling common factors, adding, subtracting, multiplying and dividing with number denominators, factorising quadratics to simplify, adding and subtracting with x in the denominator, and solving equations with algebraic fractions (including one that leads to a quadratic), with a reasoning question and a speed problem. Full answers and working on page 3.',
    pages: 3,
    sizeLabel: '0.4 MB',
    file: '/downloads/year-11-algebraic-fractions-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-11-algebraic-fractions.webp',
    added: '2026-12-13',
  },
  {
    slug: 'year-7-simple-equations',
    title: 'Year 7 Simple Equations',
    year: 7,
    subject: 'Maths',
    note: 'Key Stage 3, ages 11 to 12.',
    inside:
      'Inside: key ideas and 28 questions from Bronze to Gold on one-step and two-step equations, brackets, letters on both sides, forming and solving equations from word problems (including a rectangle perimeter, angles on a straight line, ages and stickers), and reasoning (explaining a mistake, checking a solution, writing equations with a given solution, and a square and triangle with the same perimeter). Full answers and working on page 3.',
    pages: 3,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-7-simple-equations-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-7-simple-equations.webp',
    added: '2026-12-17',
  },
  {
    slug: 'year-8-angles-in-polygons',
    title: 'Year 8 Angles in Polygons',
    year: 8,
    subject: 'Maths',
    note: 'Key Stage 3, ages 12 to 13.',
    inside:
      'Inside: key ideas and 28 questions from Bronze to Gold on angles in triangles and quadrilaterals, interior angle sums using (n − 2) × 180°, exterior and interior angles of regular polygons (including finding the number of sides), missing angles in irregular polygons such as pentagons and hexagons (with accurate diagrams), and reasoning. Full answers and working on page 3.',
    pages: 3,
    sizeLabel: '0.4 MB',
    file: '/downloads/year-8-angles-in-polygons-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-8-angles-in-polygons.webp',
    added: '2026-12-18',
  },
  {
    slug: 'year-9-probability',
    title: 'Year 9 Probability',
    year: 9,
    subject: 'Maths',
    note: 'Key Stage 3, ages 13 to 14.',
    inside:
      'Inside: key ideas and 28 questions from Bronze to Gold on the probability scale, P(not A) = 1 − P(A), mutually exclusive events that add up to 1, sample spaces for two events (coins and two dice), two-way tables, Venn diagrams, relative frequency, expected outcomes and reasoning. Full answers and working on page 3.',
    pages: 3,
    sizeLabel: '0.4 MB',
    file: '/downloads/year-9-probability-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-9-probability.webp',
    added: '2026-12-19',
  },
  {
    slug: 'year-10-quadratics',
    title: 'Year 10 Quadratics',
    year: 10,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'IGCSE Maths.',
    inside:
      'Inside: key ideas and 28 questions from Bronze to Gold on expanding double brackets, factorising and solving x² + bx + c (including the difference of two squares), factorising and solving ax² + bx + c, rearranging to = 0, completing the square and the minimum value, the quadratic formula and when there are no real solutions, and problem solving with a rectangle\'s area, Pythagoras\' theorem and a ball thrown upwards. Full answers and working on page 3.',
    pages: 3,
    sizeLabel: '0.4 MB',
    file: '/downloads/year-10-quadratics-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-10-quadratics.webp',
    added: '2026-12-20',
  },
  {
    slug: 'year-12-integration',
    title: 'Year 12 Integration: Powers of x, Finding the Constant and Areas',
    year: 12,
    subject: 'Maths',
    examBoards: ['Cambridge', 'Edexcel', 'OxfordAQA'],
    note: 'International A Level Maths.',
    inside:
      'Inside: worked examples and 20 questions on integration as the reverse of differentiation, integrating powers of x with + c, rewriting roots, fractions and brackets before integrating, finding the constant from a point on the curve, definite integrals and the area between a curve and the x-axis, including a region below the axis, ending with an exam-style question. Full answers on page 3.',
    pages: 3,
    sizeLabel: '0.3 MB',
    file: '/downloads/year-12-integration-ces-tuition.pdf',
    thumb: '/downloads/thumbs/year-12-integration.webp',
    added: '2026-12-23',
  },
]

// Every thumbnail is 480x680 so cards line up and reserve their space.
export const THUMB_WIDTH = 480
export const THUMB_HEIGHT = 680

// Show years with no resources yet as greyed 'Coming soon' items in the jump menu.
// Their sections are never shown until they have a resource.
export const SHOW_COMING_SOON = true

export const subjectPages: Record<Subject, { href: string; label: string }> = {
  Maths: { href: '/igcse-gcse-maths-tutor/', label: 'Maths lessons' },
  English: { href: '/english-tutor/', label: 'English lessons' },
  Biology: { href: '/biology-tutor/', label: 'Biology lessons' },
  Chemistry: { href: '/chemistry-tutor/', label: 'Chemistry lessons' },
  Physics: { href: '/physics-tutor/', label: 'Physics lessons' },
  Economics: { href: '/economics-tutor/', label: 'Economics lessons' },
}

// Card link for a resource. Maths cards name the level by year: IGCSE for
// Years 7 to 11, International A Level for Years 12 and 13.
export function relatedLink(resource: FreeResource) {
  if (resource.relatedHref && resource.relatedLabel) return { href: resource.relatedHref, label: resource.relatedLabel }
  if (resource.subject === 'Maths') {
    return resource.year >= 12
      ? { href: '/igcse-gcse-maths-tutor/#a-level-maths', label: 'International A Level maths tutor' }
      : { href: '/igcse-gcse-maths-tutor/', label: 'IGCSE maths tutor' }
  }
  return {
    href: resource.relatedHref ?? subjectPages[resource.subject].href,
    label: resource.relatedLabel ?? subjectPages[resource.subject].label,
  }
}

export type Stage = { id: string; title: string; years: readonly SchoolYear[] }

export const stages: readonly Stage[] = [
  { id: 'years-7-9', title: 'Years 7–9', years: [7, 8, 9] },
  { id: 'igcse', title: 'IGCSE (Years 10–11)', years: [10, 11] },
  { id: 'a-level', title: 'International A Level (Years 12–13)', years: [12, 13] },
]

// British-style school years only (no UAE grade mapping).
export const yearLabel = (year: SchoolYear) => `Year ${year}`
export const yearAnchor = (year: SchoolYear) => `year-${year}`

const boardOrder: readonly ExamBoard[] = ['Cambridge', 'Edexcel', 'OxfordAQA']
export function examBoardsLabel(boards: readonly ExamBoard[] | undefined) {
  if (!boards || boards.length === 0) return null
  const sorted = boardOrder.filter((board) => boards.includes(board))
  if (sorted.length === 1) return sorted[0]
  return `${sorted.slice(0, -1).join(', ')} and ${sorted[sorted.length - 1]}`
}

export function resourcesForYear(year: SchoolYear) {
  return freeResources
    .filter((resource) => resource.year === year)
    .sort((a, b) => b.added.localeCompare(a.added) || a.title.localeCompare(b.title))
}

export const freeResourcesCrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Free resources', path: '/free-resources/' },
]

export const FREE_RESOURCES_WHATSAPP_MESSAGE =
  "Hi Gerard, we've downloaded a free resource from your website and I'd like to talk about how my child got on."
