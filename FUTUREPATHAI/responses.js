/**
 * FuturePath AI — Hardcoded 5-year career paths for demo (no API required).
 * Each career has: assessment, years 1–5, warnings, success factors, 5-year earnings.
 */

const CAREER_RESPONSES = {
    'Software Developer': {
        baseMatchScore: 78,
        baseRegretProbability: 22,
        burnoutRisk: 'Medium',
        years: [
            { year: 1, title: 'Junior Developer', salaryMin: 3000, salaryMax: 4500, stress: 8, satisfaction: 7, workLifeBalance: 5, keyChallenge: 'Imposter syndrome, steep learning curve' },
            { year: 2, title: 'Developer', salaryMin: 5000, salaryMax: 7000, stress: 7, satisfaction: 8, workLifeBalance: 5, keyChallenge: 'Choosing a specialization (frontend, backend, etc.)' },
            { year: 3, title: 'Mid-Level Developer', salaryMin: 6500, salaryMax: 9500, stress: 6, satisfaction: 8, workLifeBalance: 6, keyChallenge: 'System design and ownership expectations' },
            { year: 4, title: 'Senior Developer', salaryMin: 8500, salaryMax: 12000, stress: 6, satisfaction: 8, workLifeBalance: 6, keyChallenge: 'Mentorship vs hands-on work balance' },
            { year: 5, title: 'Staff / Lead Developer', salaryMin: 10000, salaryMax: 15000, stress: 5, satisfaction: 9, workLifeBalance: 7, keyChallenge: 'Influence without authority, scope creep' }
        ],
        warningSigns: ['Year 2–3: ~40% quit here', 'Constant learning required', 'Competitive market', 'Burnout from crunch and context-switching'],
        successFactors: ['Build a portfolio early', 'Network actively (meetups, open source)', 'Maintain work-life boundaries', 'Pick one stack and go deep before spreading'],
        fiveYearEarnings: 450000
    },
    'Doctor': {
        baseMatchScore: 72,
        baseRegretProbability: 28,
        burnoutRisk: 'High',
        years: [
            { year: 1, title: 'Intern / PGY-1', salaryMin: 3500, salaryMax: 4500, stress: 9, satisfaction: 6, workLifeBalance: 3, keyChallenge: 'Long hours, high responsibility, sleep deprivation' },
            { year: 2, title: 'Resident (PGY-2)', salaryMin: 4000, salaryMax: 5200, stress: 9, satisfaction: 6, workLifeBalance: 3, keyChallenge: 'Specialty choice pressure, exams' },
            { year: 3, title: 'Resident (PGY-3+)', salaryMin: 4500, salaryMax: 6000, stress: 8, satisfaction: 7, workLifeBalance: 4, keyChallenge: 'Research, boards, fellowship applications' },
            { year: 4, title: 'Fellow / Attending (early)', salaryMin: 8000, salaryMax: 12000, stress: 8, satisfaction: 8, workLifeBalance: 4, keyChallenge: 'First independent decisions, malpractice awareness' },
            { year: 5, title: 'Attending Physician', salaryMin: 12000, salaryMax: 22000, stress: 7, satisfaction: 8, workLifeBalance: 5, keyChallenge: 'Administration, patient volume, burnout risk' }
        ],
        warningSigns: ['Residency dropout ~15–20%', 'Very high stress in first 3–5 years', 'Malpractice and liability', 'Work-life balance often poor for a decade'],
        successFactors: ['Choose specialty that fits your personality', 'Build support system early', 'Protect time for rest and family', 'Consider locum or part-time later'],
        fiveYearEarnings: 380000
    },
    'Teacher': {
        baseMatchScore: 75,
        baseRegretProbability: 35,
        burnoutRisk: 'Medium',
        years: [
            { year: 1, title: 'First-Year Teacher', salaryMin: 2800, salaryMax: 3800, stress: 8, satisfaction: 7, workLifeBalance: 4, keyChallenge: 'Classroom management, curriculum planning from scratch' },
            { year: 2, title: 'Teacher (Year 2)', salaryMin: 3000, salaryMax: 4200, stress: 7, satisfaction: 7, workLifeBalance: 5, keyChallenge: 'Parent communication, standardized testing pressure' },
            { year: 3, title: 'Teacher (Year 3)', salaryMin: 3200, salaryMax: 4600, stress: 6, satisfaction: 8, workLifeBalance: 5, keyChallenge: 'Tenure track, extra duties (clubs, committees)' },
            { year: 4, title: 'Experienced Teacher', salaryMin: 3500, salaryMax: 5000, stress: 6, satisfaction: 8, workLifeBalance: 6, keyChallenge: 'Stagnation if no growth path chosen' },
            { year: 5, title: 'Senior Teacher / Lead', salaryMin: 3800, salaryMax: 5500, stress: 5, satisfaction: 8, workLifeBalance: 6, keyChallenge: 'Administration vs classroom trade-off' }
        ],
        warningSigns: ['~44% leave within first 5 years', 'Pay often lags other professions', 'Emotional labor and burnout', 'Policy and testing pressure'],
        successFactors: ['Find a supportive school and mentor', 'Set boundaries with work hours', 'Pursue PD and specialization', 'Consider admin or EdTech later if you want growth'],
        fiveYearEarnings: 240000
    },
    'Lawyer': {
        baseMatchScore: 70,
        baseRegretProbability: 30,
        burnoutRisk: 'High',
        years: [
            { year: 1, title: 'First-Year Associate', salaryMin: 5500, salaryMax: 8000, stress: 9, satisfaction: 6, workLifeBalance: 3, keyChallenge: 'Billable hours, long weeks, proving yourself' },
            { year: 2, title: 'Associate (Year 2)', salaryMin: 6000, salaryMax: 9000, stress: 8, satisfaction: 6, workLifeBalance: 4, keyChallenge: 'Case load, client pressure, partnership track anxiety' },
            { year: 3, title: 'Mid-Level Associate', salaryMin: 7000, salaryMax: 11000, stress: 8, satisfaction: 7, workLifeBalance: 4, keyChallenge: 'Specialization, business development expectations' },
            { year: 4, title: 'Senior Associate', salaryMin: 8500, salaryMax: 14000, stress: 7, satisfaction: 7, workLifeBalance: 5, keyChallenge: 'Up or out, partnership decision' },
            { year: 5, title: 'Partner / Counsel', salaryMin: 12000, salaryMax: 25000, stress: 7, satisfaction: 8, workLifeBalance: 5, keyChallenge: 'Rainmaking, managing others, liability' }
        ],
        warningSigns: ['High attrition in Big Law first 3 years', 'Billable hours culture', 'Mental health and substance abuse risk', 'Competition for partnership'],
        successFactors: ['Choose firm size and practice area wisely', 'Build relationships and reputation early', 'Protect mental health and boundaries', 'Have an exit plan (in-house, gov, solo)'],
        fiveYearEarnings: 520000
    },
    'Marketing Manager': {
        baseMatchScore: 76,
        baseRegretProbability: 24,
        burnoutRisk: 'Medium',
        years: [
            { year: 1, title: 'Marketing Coordinator / Specialist', salaryMin: 3500, salaryMax: 5000, stress: 6, satisfaction: 7, workLifeBalance: 6, keyChallenge: 'Proving ROI, learning tools and channels' },
            { year: 2, title: 'Marketing Specialist', salaryMin: 4500, salaryMax: 6500, stress: 6, satisfaction: 7, workLifeBalance: 6, keyChallenge: 'Campaign ownership, cross-team alignment' },
            { year: 3, title: 'Marketing Manager', salaryMin: 5500, salaryMax: 8000, stress: 6, satisfaction: 8, workLifeBalance: 6, keyChallenge: 'Budget and strategy ownership, leadership' },
            { year: 4, title: 'Senior Marketing Manager', salaryMin: 7000, salaryMax: 10000, stress: 6, satisfaction: 8, workLifeBalance: 6, keyChallenge: 'Executive expectations, team growth' },
            { year: 5, title: 'Director of Marketing', salaryMin: 9000, salaryMax: 14000, stress: 6, satisfaction: 8, workLifeBalance: 6, keyChallenge: 'Company-wide strategy, hiring and retention' }
        ],
        warningSigns: ['Role can be first cut in downturns', 'Constant change in platforms and trends', 'Pressure to show measurable results', 'Blur between work and personal time (social)'],
        successFactors: ['Stay current on analytics and channels', 'Build a strong portfolio and case studies', 'Network with sales and product', 'Consider growth or brand specialization'],
        fiveYearEarnings: 380000
    },
    'Entrepreneur': {
        baseMatchScore: 65,
        baseRegretProbability: 45,
        burnoutRisk: 'High',
        years: [
            { year: 1, title: 'Founder (Year 1)', salaryMin: 0, salaryMax: 3000, stress: 9, satisfaction: 7, workLifeBalance: 2, keyChallenge: 'Survival, product-market fit, cash flow' },
            { year: 2, title: 'Founder (Year 2)', salaryMin: 2000, salaryMax: 6000, stress: 9, satisfaction: 7, workLifeBalance: 3, keyChallenge: 'Scaling, hiring, delegation' },
            { year: 3, title: 'Founder (Year 3)', salaryMin: 4000, salaryMax: 12000, stress: 8, satisfaction: 8, workLifeBalance: 4, keyChallenge: 'Competition, strategy pivots, team culture' },
            { year: 4, title: 'Founder (Year 4)', salaryMin: 6000, salaryMax: 20000, stress: 7, satisfaction: 8, workLifeBalance: 4, keyChallenge: 'Exit vs grow, investor expectations' },
            { year: 5, title: 'Founder / CEO (Year 5)', salaryMin: 8000, salaryMax: 30000, stress: 7, satisfaction: 8, workLifeBalance: 5, keyChallenge: 'Sustainability, succession, next chapter' }
        ],
        warningSigns: ['~90% of startups fail', 'Income highly variable or zero early', 'Relationship and health strain', 'Identity tied to venture'],
        successFactors: ['Validate before scaling', 'Build a co-founder or core team', 'Manage runway and personal finances', 'Separate self-worth from outcome'],
        fiveYearEarnings: 180000
    },
    'Designer': {
        baseMatchScore: 77,
        baseRegretProbability: 25,
        burnoutRisk: 'Medium',
        years: [
            { year: 1, title: 'Junior Designer', salaryMin: 2800, salaryMax: 4200, stress: 6, satisfaction: 7, workLifeBalance: 6, keyChallenge: 'Building portfolio, feedback and revisions' },
            { year: 2, title: 'Designer', salaryMin: 3800, salaryMax: 5500, stress: 6, satisfaction: 8, workLifeBalance: 6, keyChallenge: 'Finding your style and niche' },
            { year: 3, title: 'Mid-Level Designer', salaryMin: 4800, salaryMax: 7000, stress: 5, satisfaction: 8, workLifeBalance: 7, keyChallenge: 'Leading small projects, client communication' },
            { year: 4, title: 'Senior Designer', salaryMin: 6000, salaryMax: 9000, stress: 5, satisfaction: 8, workLifeBalance: 7, keyChallenge: 'Strategy vs execution balance' },
            { year: 5, title: 'Lead / Design Director', salaryMin: 7500, salaryMax: 12000, stress: 5, satisfaction: 9, workLifeBalance: 7, keyChallenge: 'Hiring, vision, stakeholder alignment' }
        ],
        warningSigns: ['Subjective feedback can be draining', 'Tight deadlines and “make it pop” culture', 'Need to keep skills and tools current', 'Freelance instability if not diversified'],
        successFactors: ['Curate a strong portfolio', 'Learn to articulate design decisions', 'Specialize (UX, brand, product)', 'Set boundaries on revisions and scope'],
        fiveYearEarnings: 320000
    },
    'Data Scientist': {
        baseMatchScore: 80,
        baseRegretProbability: 18,
        burnoutRisk: 'Medium',
        years: [
            { year: 1, title: 'Junior Data Scientist', salaryMin: 5000, salaryMax: 7000, stress: 7, satisfaction: 8, workLifeBalance: 6, keyChallenge: 'Translating business problems into models, cleaning data' },
            { year: 2, title: 'Data Scientist', salaryMin: 6500, salaryMax: 9500, stress: 6, satisfaction: 8, workLifeBalance: 6, keyChallenge: 'Productionizing models, stakeholder communication' },
            { year: 3, title: 'Senior Data Scientist', salaryMin: 8000, salaryMax: 12000, stress: 6, satisfaction: 9, workLifeBalance: 6, keyChallenge: 'Ownership of ML roadmap, mentoring' },
            { year: 4, title: 'Staff Data Scientist', salaryMin: 10000, salaryMax: 15000, stress: 5, satisfaction: 9, workLifeBalance: 7, keyChallenge: 'Cross-org influence, research vs delivery' },
            { year: 5, title: 'Principal / Lead Data Scientist', salaryMin: 12000, salaryMax: 18000, stress: 5, satisfaction: 9, workLifeBalance: 7, keyChallenge: 'Strategy, hiring, defining standards' }
        ],
        warningSigns: ['Fast-changing tools and methods', 'Expectation to code and communicate', 'Data quality and access issues', 'Can be siloed from product decisions'],
        successFactors: ['Master fundamentals (stats, ML, coding)', 'Communicate insights clearly to non-technical stakeholders', 'Stay current (courses, papers)', 'Build domain expertise in one industry'],
        fiveYearEarnings: 520000
    },
    'Content Creator': {
        baseMatchScore: 68,
        baseRegretProbability: 38,
        burnoutRisk: 'High',
        years: [
            { year: 1, title: 'Starting Out', salaryMin: 0, salaryMax: 2000, stress: 7, satisfaction: 7, workLifeBalance: 5, keyChallenge: 'Building audience, consistency, algorithm changes' },
            { year: 2, title: 'Growing Creator', salaryMin: 1500, salaryMax: 5000, stress: 7, satisfaction: 7, workLifeBalance: 5, keyChallenge: 'Monetization, brand deals, burnout' },
            { year: 3, title: 'Established Creator', salaryMin: 4000, salaryMax: 10000, stress: 6, satisfaction: 8, workLifeBalance: 5, keyChallenge: 'Scaling (team, content), platform dependency' },
            { year: 4, title: 'Professional Creator', salaryMin: 6000, salaryMax: 15000, stress: 6, satisfaction: 8, workLifeBalance: 6, keyChallenge: 'Diversification, long-term sustainability' },
            { year: 5, title: 'Creator / Entrepreneur', salaryMin: 8000, salaryMax: 25000, stress: 6, satisfaction: 8, workLifeBalance: 6, keyChallenge: 'Business structure, next chapter (courses, products)' }
        ],
        warningSigns: ['Income highly variable and platform-dependent', 'Public scrutiny and cancel culture', 'Blur between personal and brand', 'Algorithm and policy changes'],
        successFactors: ['Diversify platforms and revenue streams', 'Treat it as a business (contracts, accounting)', 'Protect mental health and boundaries', 'Build skills beyond content (editing, strategy)'],
        fiveYearEarnings: 220000
    },
    'Engineer': {
        baseMatchScore: 79,
        baseRegretProbability: 20,
        burnoutRisk: 'Medium',
        years: [
            { year: 1, title: 'Junior Engineer', salaryMin: 4200, salaryMax: 6000, stress: 7, satisfaction: 7, workLifeBalance: 6, keyChallenge: 'Learning standards, tools, and team processes' },
            { year: 2, title: 'Engineer', salaryMin: 5500, salaryMax: 8000, stress: 6, satisfaction: 8, workLifeBalance: 6, keyChallenge: 'Owning components, cross-functional work' },
            { year: 3, title: 'Senior Engineer', salaryMin: 7000, salaryMax: 10000, stress: 6, satisfaction: 8, workLifeBalance: 6, keyChallenge: 'Design decisions, mentoring, scope' },
            { year: 4, title: 'Staff Engineer', salaryMin: 9000, salaryMax: 13000, stress: 5, satisfaction: 9, workLifeBalance: 7, keyChallenge: 'System-wide impact, influence without authority' },
            { year: 5, title: 'Principal / Lead Engineer', salaryMin: 11000, salaryMax: 16000, stress: 5, satisfaction: 9, workLifeBalance: 7, keyChallenge: 'Strategy, standards, hiring and retention' }
        ],
        warningSigns: ['Constant learning required', 'On-call and incident stress in some roles', 'Competition for top companies', 'Risk of pigeonholing in one domain'],
        successFactors: ['Build depth in one area, then breadth', 'Document and share knowledge', 'Develop soft skills (communication, leadership)', 'Consider industry (hardware, civil, etc.) fit'],
        fiveYearEarnings: 480000
    }
};

/**
 * Returns career path data for the given career name and optional quiz answers.
 * Adjusts match score and regret probability slightly based on answers.
 */
function getCareerResponse(careerName, answers) {
    const data = CAREER_RESPONSES[careerName];
    if (!data) return null;

    const result = {
        matchScore: data.baseMatchScore,
        regretProbability: data.baseRegretProbability,
        burnoutRisk: data.burnoutRisk,
        years: data.years.map(y => ({ ...y })),
        warningSigns: [...data.warningSigns],
        successFactors: [...data.successFactors],
        fiveYearEarnings: data.fiveYearEarnings
    };

    if (answers && typeof answers === 'object') {
        let matchDelta = 0;
        let regretDelta = 0;
        const q = answers;

        if (q.q1 === 'Passion') matchDelta += 2; else if (q.q1 === 'Balance') matchDelta += 1;
        if (q.q2 === 'High') matchDelta += 1; else if (q.q2 === 'Low') regretDelta += 3;
        if (q.q4 === 'Constantly') matchDelta += 2; else if (q.q4 === 'Minimal') matchDelta -= 3;
        if (q.q5 === 'Critical') regretDelta += 2;
        if (q.q7 === 'Stability') matchDelta += 1; else if (q.q7 === 'Risk') regretDelta += 2;

        result.matchScore = Math.max(50, Math.min(95, result.matchScore + matchDelta));
        result.regretProbability = Math.max(5, Math.min(60, result.regretProbability + regretDelta));
    }

    return result;
}
