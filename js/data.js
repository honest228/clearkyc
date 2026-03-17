/* =========================================
   ClearKYC DATA & CONFIGURATION
   ========================================= */

// 1. Pricing Plan Config
const PRICES = { A: 29.9, B: 39.9, C: 0, D: 0 };

// 2. Risk Assessment Logic Config
const RISK_CONFIG = {
    countries: {
        'hong kong': 0, 'uk': 0, 'usa': 0, 'canada': 0, 'singapore': 0, 'japan': 0, 'australia': 0, 'switzerland': 0, 'germany': 0,
        'bvi': 5, 'cayman islands': 5, 'seychelles': 5, 'panama': 5, 'belize': 5, 'samoa': 5, 'mauritius': 5,
        'vanuatu': 20, 'cambodia': 20, 'pakistan': 20, 'turkey': 20, 'myanmar': 20,
        'iran': 100, 'north korea': 100, 'russia': 100, 'cuba': 100, 'syria': 100, 'crimea': 100
    },
    industries: {
        'technology': 0, 'medical': 0, 'education': 0, 'finance': 0, 'professional': 0, 'law': 0, 'accountancy': 0,
        'manufacturing': 10, 'trading': 10, 'retail': 10, 'transport': 10, 'logistics': 10, 'real estate': 10,
        'mining': 15, 'energy': 15, 'oil': 15, 'jewelry': 15, 'art': 15, 'precious metals': 15,
        'crypto': 25, 'money service': 25, 'exchange': 25, 'remittance': 25, 'money changer': 25,
        'gambling': 40, 'casino': 40, 'junket': 40, 'arms': 40, 'defense': 40, 'military': 40
    }
};

// 3. Global Country List
const COUNTRIES = [
    "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
    "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi",
    "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo (DRC)", "Congo (Republic)", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic",
    "Denmark", "Djibouti", "Dominica", "Dominican Republic",
    "East Timor", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia",
    "Fiji", "Finland", "France",
    "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana",
    "Haiti", "Honduras", "Hong Kong", "Hungary",
    "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Ivory Coast",
    "Jamaica", "Japan", "Jordan",
    "Kazakhstan", "Kenya", "Kiribati", "Korea, North", "Korea, South", "Kosovo", "Kuwait", "Kyrgyzstan",
    "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg",
    "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar",
    "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Macedonia", "Norway",
    "Oman",
    "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal",
    "Qatar",
    "Romania", "Russia", "Rwanda",
    "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria",
    "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu",
    "Uganda", "Ukraine", "UAE", "UK", "USA", "Uruguay", "Uzbekistan",
    "Vanuatu", "Vatican City", "Venezuela", "Vietnam",
    "Yemen",
    "Zambia", "Zimbabwe"
];

// 4. DEMO_PROFILES — Full field coverage matching ALL form inputs visible in Section 2.2
// SOW Types: 'salary' | 'business' | 'invest'
// Salary fields:  company, title, salaryPeriod, ind (Tech/Finance/Healthcare/Retail/Others), income (select value)
// Business fields: company, share, bizPosition, bizPeriod, nature, turn (<500K/500K-1M/1M-3M/3M-5M/5M-10M/>10M)
// Invest fields:  investStatus (Sold/Holding), investType (Stocks/Property/Crypto/Other), investValue, investCapital
// Annual Income select values: <50K / 50K-100K / 100K-300K / 300K-500K / 500K-1M / 1M-3M / 3M-5M / >5M

const DEMO_PROFILES = [

    // ─── LOW RISK ──────────────────────────────────────────────────────────────

    {
        id: 1, name: "Sarah Chen", type: "personal",
        nation: "Hong Kong", res: "Hong Kong", yob: "1985",
        dep: ">10M", depositAmt: "12000000",
        sow: "salary",
        company: "Tech Giant Corp (HK) Ltd", title: "Regional Director",
        salaryPeriod: "2010 - Present", ind: "Tech",
        income: ">5M",
        risk: "Low"
    },
    {
        id: 2, name: "James Wilson", type: "personal",
        nation: "UK", res: "Singapore", yob: "1978",
        dep: "5M-10M", depositAmt: "7500000",
        sow: "business",
        company: "Wilson Global Trading Pte Ltd (Singapore)", share: "100",
        bizPosition: "Sole Owner & MD", bizPeriod: "2005 - Present",
        nature: "Import/Export Trading across Southeast Asia",
        turn: ">10M",
        risk: "Low"
    },
    {
        id: 3, name: "Emily Wong", type: "personal",
        nation: "Canada", res: "Hong Kong", yob: "1982",
        dep: "1M-5M", depositAmt: "2500000",
        sow: "salary",
        company: "Hong Kong Adventist Hospital", title: "Chief Surgeon",
        salaryPeriod: "2012 - Present", ind: "Healthcare",
        income: "3M-5M",
        risk: "Low"
    },
    {
        id: 4, name: "Robert Miller", type: "personal",
        nation: "USA", res: "USA", yob: "1965",
        dep: ">10M", depositAmt: "18000000",
        sow: "invest",
        investStatus: "Holding", investType: "Stocks",
        investValue: "18000000",
        investCapital: "Accumulated savings from 30-year career as investment banker at Goldman Sachs NY.",
        risk: "Low"
    },
    {
        id: 5, name: "Takashi Sato", type: "personal",
        nation: "Japan", res: "Japan", yob: "1970",
        dep: "5M-10M", depositAmt: "8000000",
        sow: "business",
        company: "Sato Electronics Manufacturing KK (Tokyo)", share: "80",
        bizPosition: "Founder & CEO", bizPeriod: "1998 - Present",
        nature: "Consumer electronics manufacturing and wholesale export",
        turn: ">10M",
        risk: "Low"
    },

    // ─── MEDIUM RISK ───────────────────────────────────────────────────────────

    {
        id: 6, name: "Ivan Becker", type: "personal",
        nation: "Germany", res: "Dubai", yob: "1988",
        dep: "1M-5M", depositAmt: "2000000",
        sow: "salary",
        company: "Global FinTech GmbH (Berlin)", title: "Senior Software Engineer",
        salaryPeriod: "2015 - Present", ind: "Tech",
        income: "1M-3M",
        risk: "Med"
    },
    {
        id: 7, name: "Maria Garcia", type: "personal",
        nation: "Spain", res: "Spain", yob: "1990",
        dep: "<1M", depositAmt: "800000",
        sow: "invest",
        investStatus: "Sold", investType: "Crypto",
        investValue: "800000",
        investCapital: "Early Bitcoin adopter (2013). Purchased BTC with personal savings from salary as graphic designer. Sold holdings 2019–2021.",
        risk: "Med"
    },
    {
        id: 8, name: "Chen Wei", type: "personal",
        nation: "China", res: "Hong Kong", yob: "1980",
        dep: ">10M", depositAmt: "15000000",
        sow: "business",
        company: "Wei Property Development Ltd (HK)", share: "100",
        bizPosition: "Managing Director", bizPeriod: "2008 - Present",
        nature: "Residential and commercial real estate development in Guangdong Province",
        turn: ">10M",
        risk: "Med"
    },
    {
        id: 9, name: "Ahmed Al-Fayed", type: "personal",
        nation: "UAE", res: "London", yob: "1975",
        dep: ">10M", depositAmt: "20000000",
        sow: "business",
        company: "Al-Fayed Energy Trading DMCC (Dubai)", share: "50",
        bizPosition: "Chairman", bizPeriod: "2002 - Present",
        nature: "Crude oil and LNG trading across GCC and Southeast Asia",
        turn: ">10M",
        risk: "Med"
    },
    {
        id: 10, name: "Linda Johnson", type: "personal",
        nation: "Australia", res: "Sydney", yob: "1960",
        dep: "1M-5M", depositAmt: "3000000",
        sow: "invest",
        investStatus: "Holding", investType: "Property",
        investValue: "3000000",
        investCapital: "Purchased 6 residential investment properties in Sydney and Melbourne between 1990–2010 using bank loans. Properties now fully paid; income from rental yield.",
        risk: "Med"
    },

    // ─── HIGH RISK ─────────────────────────────────────────────────────────────

    {
        id: 11, name: "Viktor Krum", type: "personal",
        nation: "Bulgaria", res: "Sofia", yob: "1985",
        dep: ">5M", depositAmt: "8000000",
        sow: "salary",
        company: "Ministry of Finance, Republic of Bulgaria", title: "Deputy Minister of Finance",
        salaryPeriod: "2017 - Present", ind: "Others",
        income: "1M-3M",
        pep: true,
        risk: "High"
    },
    {
        id: 12, name: "John Doe", type: "personal",
        nation: "UK", res: "BVI", yob: "1995",
        dep: ">10M", depositAmt: "14000000",
        sow: "business",
        company: "CoinExchange Global Ltd (BVI)", share: "40",
        bizPosition: "Co-Founder & CTO", bizPeriod: "2018 - Present",
        nature: "Cryptocurrency spot and derivatives exchange platform serving retail clients",
        turn: ">10M",
        risk: "High"
    },
    {
        id: 13, name: "Macau Casino Group", type: "corporate",
        nation: "Hong Kong", res: "Macau", yob: "N/A",
        dep: ">10M", depositAmt: "25000000",
        sow: "business",
        company: "Lucky Star Entertainment Holdings Ltd (HK/Macau)", share: "100",
        bizPosition: "Corporate Director", bizPeriod: "2010 - Present",
        nature: "Casino operations and VIP gaming junket services in Macau SAR",
        turn: ">10M",
        risk: "High"
    },
    {
        id: 14, name: "Diamond Traders Ltd", type: "corporate",
        nation: "Belgium", res: "Antwerp", yob: "N/A",
        dep: "5M-10M", depositAmt: "6000000",
        sow: "business",
        company: "Antwerp Gems International NV (Belgium)", share: "100",
        bizPosition: "Managing Director", bizPeriod: "2000 - Present",
        nature: "Wholesale rough and polished diamond trading with HK and India counterparties",
        turn: "5M-10M",
        risk: "High"
    },
    {
        id: 15, name: "Offshore Holdings", type: "corporate",
        nation: "BVI", res: "Hong Kong", yob: "N/A",
        dep: ">10M", depositAmt: "12000000",
        sow: "invest",
        investStatus: "Holding", investType: "Other",
        investValue: "12000000",
        investCapital: "Consulting fees and management fees from various BVI-registered holding companies. Ultimate beneficial owners unconfirmed.",
        risk: "High"
    },

    // ─── REJECTED ──────────────────────────────────────────────────────────────

    {
        id: 16, name: "Kim Jong Un-related", type: "personal",
        nation: "Korea, North", res: "Pyongyang", yob: "1984",
        dep: ">10M", depositAmt: "50000000",
        sow: "salary",
        company: "DPRK State Enterprise Bureau", title: "Chairman",
        salaryPeriod: "2011 - Present", ind: "Others",
        income: ">5M",
        pep: true,
        risk: "Reject"
    },
    {
        id: 17, name: "Ivan Drago", type: "personal",
        nation: "Russia", res: "Moscow", yob: "1970",
        dep: ">5M", depositAmt: "9000000",
        sow: "business",
        company: "Drago Defense Systems LLC (Moscow)", share: "100",
        bizPosition: "Sole Owner", bizPeriod: "1998 - Present",
        nature: "Defense equipment manufacturing and export; contracts with Russian Ministry of Defense",
        turn: ">10M",
        risk: "Reject"
    },
    {
        id: 18, name: "Tehran Trade Corp", type: "corporate",
        nation: "Iran", res: "Tehran", yob: "N/A",
        dep: "1M-5M", depositAmt: "2000000",
        sow: "business",
        company: "Persian Rugs & Goods Export Co (Tehran)", share: "100",
        bizPosition: "CEO", bizPeriod: "2005 - Present",
        nature: "Export of handmade rugs and agricultural goods to European markets",
        turn: "1M-3M",
        risk: "Reject"
    },
    {
        id: 19, name: "Cartel Inc", type: "corporate",
        nation: "Mexico", res: "Mexico", yob: "N/A",
        dep: ">50M", depositAmt: "60000000",
        sow: "business",
        company: "Pacific Gate Logistics Ltd (Mexico)", share: "100",
        bizPosition: "Director", bizPeriod: "2008 - Present",
        nature: "Cross-border freight transport and logistics across US-Mexico corridor",
        turn: ">10M",
        news: "Subject named in 3 active DEA investigations (2021-2024) and Europol suspicious transaction reports for drug trafficking via logistics network.",
        risk: "Reject"
    },
    {
        id: 20, name: "Myanmar General", type: "personal",
        nation: "Myanmar", res: "Yangon", yob: "1960",
        dep: ">5M", depositAmt: "8000000",
        sow: "salary",
        company: "Tatmadaw (Myanmar Armed Forces)", title: "Senior General",
        salaryPeriod: "1985 - Present", ind: "Others",
        income: "1M-3M",
        pep: true,
        news: "Senior commander of 2021 military coup. Subject to OFAC SDN list (Feb 2021), EU asset freeze, and UK sanctions. Linked to Rohingya genocide investigations at ICJ.",
        risk: "Reject"
    }
];
