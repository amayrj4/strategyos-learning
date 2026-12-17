const pillars = [
  ["Business Acumen", ["Business models", "Revenue engines", "Marketplaces", "Competitive advantage", "Industry analysis"], 0],
  ["Strategic Thinking", ["Problem structuring", "Root-cause diagnosis", "Competitive strategy", "Growth strategy", "Decision under uncertainty"], 0],
  ["Financial Intelligence", ["GMV and revenue", "Unit economics", "Financial statements", "Forecasting", "Capital allocation"], 0],
  ["Data & Analytics", ["Excel for decisions", "SQL for analysis", "KPI systems", "Cohorts and funnels", "Business dashboards"], 0],
  ["Consulting Skills", ["Case structuring", "Market sizing", "Profitability cases", "Executive communication", "Due diligence"], 0],
  ["Leadership & Execution", ["High-performance teams", "Stakeholder management", "Operational excellence", "Change management", "Conflict and negotiation"], 0],
  ["Entrepreneurship & Scaling", ["Opportunity discovery", "Customer validation", "Business model design", "Go-to-market", "Scaling systems"], 0]
];

const curriculum = [
  {
    modules: [
      {
        title: "How Businesses Create and Capture Value",
        difficulty: "Beginner",
        lessons: [
          {
            title: "Business model anatomy",
            difficulty: "Beginner",
            objective: "Separate customer, value proposition, revenue, cost and distribution choices in a real business.",
            teaching: [
              "A business model explains who receives value, what problem is solved, how the solution reaches the customer, how the company earns revenue and which resources make delivery possible.",
              "Use a test for coherence: a strong model has linked choices. Urban Company's customer receives a convenient, reliable service; the platform supplies discovery, professional supply and quality assurance; revenue comes from a platform margin, and variable cost rises with fulfilled orders.",
              "B2C firms sell directly to consumers; B2B firms sell to organisations and often rely on account contracts, longer sales cycles and procurement economics."
            ],
            example: "Urban Company combines an app, fragmented local supply, pricing, scheduling and quality control. The customer pays for a completed outcome, not just a labour marketplace.",
            exercise: "Write Urban Company's customer, customer problem, value proposition, revenue mechanism and two critical resources. Then identify one choice that could weaken the rest of the model.",
            assessment: { question: "Which statement best distinguishes the value proposition from the revenue model?", choices: ["The value proposition defines what customers receive; the revenue model defines how the firm captures value.", "The revenue model controls customer demand; the value proposition controls delivery cost.", "They are identical concepts.", "The value proposition is always the highest-margin product."], answer: 0 }
          },
          {
            title: "Revenue models and revenue quality",
            difficulty: "Intermediate",
            objective: "Compare transaction, subscription, commission, advertising and recurring revenue models.",
            teaching: [
              "A revenue model describes the mechanism, while revenue mix describes the sources and proportions.",
              "Transaction revenue is realised when an order occurs. Subscription revenue is predictable but must retain customers. Commission revenue scales with transactions but depends on gross transaction value and take rate.",
              "Revenue quality depends on frequency, predictability, margin, customer concentration and whether growth requires proportional cost."
            ],
            example: "Zomato earns transaction and advertising-linked revenue while it also bears marketplace investments and delivery economics. Apple combines hardware sales, premium pricing and high-margin services.",
            exercise: "Compare Airbnb and a traditional hotel. In a table, estimate which model is more asset-light, where gross profit can arise, and where each model carries the greatest operating risk.",
            assessment: { question: "A marketplace has ₹100 crore GMV and a 15% take rate. What annual platform revenue does this imply before refunds and incentives?", choices: ["₹15 crore", "₹85 crore", "₹115 crore", "₹6.67 crore"], answer: 0 }
          },
          {
            title: "Cost structures and operating leverage",
            difficulty: "Intermediate",
            objective: "Classify fixed, variable and step costs and explain their effect on scale.",
            teaching: [
              "Variable costs move with fulfilled output. Fixed costs persist within a relevant range. Step costs change when activity exceeds capacity.",
              "Contribution margin equals revenue less variable costs. It is the pool available to cover fixed costs and generate economic value.",
              "Operating leverage magnifies both gains and losses. A high fixed-cost base needs enough volume to spread costs."
            ],
            example: "For painting, professional payout and materials may be variable costs, while a hub team and technology support are step or fixed within a market-size range.",
            exercise: "Urban Company's painting case: contribution per order is ₹6,250 on a ₹25,000 order. Allocate ₹15 lakh across demand, supply and conversion. Explain one volume assumption and one capacity constraint.",
            assessment: { question: "If fixed costs are ₹15 lakh and contribution per order is ₹6,250, how many orders cover the fixed-cost break-even point?", choices: ["240", "180", "300", "600"], answer: 0 }
          }
        ]
      },
      {
        title: "Marketplace Economics and Network Effects",
        difficulty: "Intermediate",
        lessons: [
          {
            title: "GMV, revenue and contribution",
            difficulty: "Beginner",
            objective: "Avoid mixing gross transaction value, net revenue and contribution in marketplace analysis.",
            teaching: [
              "GMV is customer-facing transaction value. It is not platform revenue unless the company recognises the full transaction.",
              "Revenue equals the platform's net recognised income. Contribution equals revenue or order value less variable economic costs.",
              "A category can have rising GMV while contribution declines due to incentives, subsidies, cancellations or lower take rate."
            ],
            example: "At 10,000 leads, 20% conversion and ₹25,000 average order value, monthly GMV is ₹5 crore. At 65% payout and 10% other variable cost, contribution is ₹1.25 crore before fixed costs.",
            exercise: "Build a six-column table: leads, conversion, orders, GMV, variable cost and contribution. Compare 10,000 leads at 20% conversion with 10,000 leads at 25% and 15,000 leads at 20%.",
            assessment: { question: "A completed order has ₹25,000 GMV, 65% professional payout and 10% other variable cost. What is contribution?", choices: ["₹6,250", "₹16,250", "₹22,500", "₹8,750"], answer: 0 }
          },
          {
            title: "Two-sided market frictions",
            difficulty: "Intermediate",
            objective: "Diagnose demand-side and supply-side bottlenecks in a marketplace.",
            teaching: [
              "A marketplace succeeds when both sides arrive at sufficient density, quality and speed.",
              "Demand acquisition alone may not increase orders if supply gaps increase lead time or cancellations.",
              "Supply expansion can be wasteful if demand is weak or utilisation remains low.",
              "Measure conversion, fulfilment, cancellation, wait time, utilisation and repeat behaviour together."
            ],
            example: "Urban Company's painting category may have 10,000 leads, but 80% fail to hire because of pricing, availability, trust or mismatch. More leads will not solve a supply or conversion constraint.",
            exercise: "Create a funnel for 10,000 painting leads: enquiry, contact, shortlist, hire and completion. State five plausible leakage causes and a metric for each.",
            assessment: { question: "Why is a supply acquisition campaign not necessarily the best next investment?", choices: ["It ignores demand-side conversion and professional utilisation.", "Supply acquisition always increases fixed costs.", "It is less measurable than lead generation.", "Marketplace supply never affects customer experience."], answer: 0 }
          },
          {
            title: "Network effects and defensibility",
            difficulty: "Advanced",
            objective: "Evaluate whether scale in a marketplace creates self-reinforcing demand and supply advantages.",
            teaching: [
              "Direct network effects increase value as matching participants grow. Indirect network effects arise when one side creates value for the other.",
              "Liquidity is the probability of a fast, relevant match. It can matter more than raw user count.",
              "Defensibility may come from density, trust data, repeat behaviour, brand and lower matching cost—not from the app interface alone."
            ],
            example: "Amazon has both selection density and logistics capabilities. Airbnb benefits from trust and stay history, but local supply density varies greatly by destination.",
            exercise: "Rate Amazon, Urban Company and Airbnb on selection/supply density, trust mechanisms, repeat use and switching cost. Identify which asset would be hardest for a competitor to replicate.",
            assessment: { question: "Which marketplace outcome is the strongest evidence of network effects?", choices: ["Growth reduces matching time while conversion and retention improve.", "GMV increases while supply falls.", "Marketing spend rises in proportion to GMV.", "Cancellations rise as user growth accelerates."], answer: 0 }
          }
        ]
      },
      { title: "Competitive Advantage", difficulty: "Intermediate", lessons: ["Cost advantage", "Differentiation", "Capabilities and trade-offs"].map((title, i) => ({ title, difficulty: i === 0 ? "Beginner" : i === 1 ? "Intermediate" : "Advanced",       objective: `Build evidence-based reasoning around ${title.toLowerCase()} in a real company.`, teaching: [`${title} requires a source of advantage that is economically valuable, difficult to copy and consistent with customer choices.`, "Separate claimed differentiation from operational evidence and use data on price, retention, efficiency or willingness to pay.", "Trade-offs prevent a weak strategy from trying to win every dimension simultaneously."], example: i === 0 ? "Zerodha competes through low fixed-cost technology and simple pricing rather than branch-heavy distribution." : i === 1 ? "Apple combines product integration, brand and ecosystem differentiation with premium economics." : "Urban Company's advantage depends on reliable fulfilment, professional density and trust—not app features alone.", exercise: `Select a company and identify its advantage, proof points, enabling capability and an activity it deliberately does not optimise for.`, assessment: { question: "Which is strongest evidence of sustainable competitive advantage?", choices: ["Lower cost or higher willingness to pay linked to a scarce capability", "A large advertising budget", "A broad but undifferentiated product range", "A one-year temporary price discount"], answer: 0 } })) },
      { title: "Industry and Market Analysis", difficulty: "Advanced", lessons: ["Structure and segmentation", "Value chain analysis", "Market attractiveness"].map((title, i) => ({ title, difficulty: i === 0 ? "Beginner" : i === 1 ? "Intermediate" : "Advanced",       objective: `Analyse the structure, economics and opportunities in an industry using ${title.toLowerCase()}.`, teaching: [`Start with the value chain and segment definition; avoid treating a broad category as a uniform market.`, "Map customers, competitors, suppliers, channels, regulation and technology across the industry.", "Quantify market size, growth, margins and competitive intensity before recommending action."], example: i === 0 ? "Urban home painting varies by city, job size, customer urgency, professional quality and home type." : i === 1 ? "Painting spans demand generation, quotation, scheduling, execution, quality checks and repeat repair." : "Zomato must assess city-level density, customer frequency, restaurant economics and delivery cost.", exercise: "Define a precise Indian market, calculate a demand-based market size and state which segment offers the best economic attractiveness.", assessment: { question: "What is the first step in a serious market-attractiveness analysis?", choices: ["Define the precise customer and market segment", "Build a campaign", "Copy the largest competitor", "Choose a forecast growth rate"], answer: 0 } })) }
    ]
  },
  {
    modules: [
      { title: "Problem Structuring and MECE Thinking", difficulty: "Beginner", lessons: ["Hypothesis-led problem trees", "MECE decomposition", "Issue prioritisation"].map((title, i) => ({ title, difficulty: i === 0 ? "Beginner" : i === 1 ? "Intermediate" : "Advanced",       objective: `Use ${title.toLowerCase()} to convert an ambiguous business problem into testable workstreams.`, teaching: [`Restate the decision before analysing symptoms.`, "Create mutually exclusive and collectively exhaustive branches only within the purpose of the decision.", "Prioritise issues by impact, confidence and feasibility, then assign evidence to collect."], example: "If Urban Company painting conversion is low, structure the issue into demand quality, customer trust, pricing, supply availability and fulfilment.", exercise: "Build a MECE issue tree for 'growth has slowed', then identify the highest-value hypothesis and first piece of evidence.", assessment: { question: "Which issue tree is more MECE?", choices: ["Revenue by drivers: price, volume, mix", "Problems: marketing, operations, everything else", "Priorities: urgent, strategic, interesting", "Competition: big, close, difficult"], answer: 0 } })) },
      { title: "Root-Cause and Operational Diagnosis", difficulty: "Intermediate", lessons: ["Funnel diagnosis", "Five-whys and evidence", "Operational bottlenecks"].map((title, i) => ({ title, difficulty: i === 0 ? "Intermediate" : i === 1 ? "Intermediate" : "Advanced",       objective: `Find and validate the root cause of a performance problem using ${title.toLowerCase()}.`, teaching: [`Separate symptoms, leading indicators and structural causes.`, "Each 'why' must be answerable with evidence and lead to a controllable action.", "Look at capacity, process, incentives and quality constraints before adding marketing."], example: "A decline in painting hiring may come from lead quality, quote delay, professional availability or customer cancellation—not simply 'market demand'.", exercise: "Diagnose an 20% conversion decline with a funnel and propose at least two hypotheses that differ by root cause.", assessment: { question: "What makes a cause a root cause?", choices: ["It explains multiple symptoms and leads to a controllable intervention", "It is dramatic", "It is mentioned by the most people", "It appears at the end of a problem statement"], answer: 0 } })) },
      { title: "Competitive Strategy", difficulty: "Intermediate", lessons: ["Five Forces", "Positioning and trade-offs", "Competitive response"].map((title, i) => ({ title, difficulty: i === 0 ? "Beginner" : i === 1 ? "Intermediate" : "Advanced",       objective: `Evaluate competition and design a defensible response through ${title.toLowerCase()}.`, teaching: [`Use a framework to generate hypotheses, not to decorate an answer.`, "Position around a target customer and reject choices that destroy the model.", "Anticipate competitors' economics and likely retaliation before entering a market."], example: "Zomato and Swiggy compete on density, selection and logistics, while restaurants balance reliance on aggregators against direct demand.", exercise: "Run a Five Forces analysis for a local painting platform and identify the strongest force.", assessment: { question: "A low-cost competitor matches your feature set but cannot match your professional density. What is the best next move?", choices: ["Increase density in target segments and communicate faster fulfilment", "Match every feature at the same price", "Exit all markets", "Ignore customer economics"], answer: 0 } })) },
      { title: "Growth Strategy", difficulty: "Advanced", lessons: ["Ansoff growth choices", "Unit economics guardrails", "Market and segment prioritisation"].map((title, i) => ({ title, difficulty: i === 0 ? "Intermediate" : i === 1 ? "Advanced" : "Advanced",       objective: `Rank growth options using strategic fit and economic evidence for ${title.toLowerCase()}.`, teaching: [`Growth is a set of choices across markets, customers, channels and offers.`, "Every growth plan needs acquisition, capacity, contribution and retention guardrails.", "Prefer options with the highest evidence-adjusted return and manageable execution risk."], example: "Urban Company may improve conversion, expand demand or add premium painting services. The economically sound choice depends on CAC, contribution and supply capacity.", exercise: "Choose between lead expansion and conversion improvement. Show the incremental orders and contribution under stated assumptions.", assessment: { question: "Why can 15,000 leads at 20% conversion beat 10,000 leads at 25% conversion in absolute orders?", choices: ["It produces 3,000 versus 2,500 orders under those assumptions", "Conversion is irrelevant", "Lead volume always creates higher margin", "Fixed costs disappear"], answer: 0 } })) },
      { title: "Decisions Under Uncertainty", difficulty: "Advanced", lessons: ["Scenario planning", "Sensitivity analysis", "Pre-mortems and options"].map((title, i) => ({ title, difficulty: i === 0 ? "Intermediate" : i === 1 ? "Advanced" : "Advanced",       objective: `Make robust decisions under uncertainty using ${title.toLowerCase()}.`, teaching: [`Decision quality means choosing well given uncertainty, not predicting a single outcome perfectly.`, "Test breakpoints rather than relying on one base case.", "Create staged options that preserve the ability to learn and stop."], example: "Before expanding painting lead volume into a new city, test demand, conversion and supply utilisation under downside, base and upside scenarios.", exercise: "Build a three-scenario model for new-city entry and specify the metric that triggers expansion, pause or exit.", assessment: { question: "What makes a decision robust?", choices: ["It performs acceptably across plausible scenarios and preserves options", "It has the highest single base-case forecast", "It avoids uncertainty", "It ignores downside costs"], answer: 0 } })) }
    ]
  },
  { name: "Financial Intelligence", modules: ["Financial Statements", "Unit Economics", "Forecasting", "Pricing", "Capital Allocation"].map((title, i) => ({ title, difficulty: i < 2 ? "Beginner" : i < 4 ? "Intermediate" : "Advanced", lessons: [
    { title: `${title}: Concepts and business implications`, difficulty: i < 2 ? "Beginner" : i < 4 ? "Intermediate" : "Advanced",     objective: `Explain how ${title.toLowerCase()} affects real business decisions and economic value.`, teaching: [`Use a precise definition, distinguish accounting output from cash and explain the decision it informs.`, "Check whether the metric is revenue, margin, cash or value creation.", "Stress-test the interpretation against a real company example."], example: i === 1 ? "For a painting order, subtract professional payout and delivery-variable costs from order value to obtain contribution." : i === 0 ? "Amazon's P&L and cash economics differ by category and investment timing." : i === 2 ? "Zomato forecasts must separate GMV, take rate, incentives, costs and retention." : i === 3 ? "Apple protects pricing power through differentiation, ecosystem value and controlled distribution." : "Urban Company's expansion decision should compare incremental contribution with CAC and capacity cost.", exercise: `Build a short numerical or operating example for ${title}.`, assessment: { question: `Which is the primary decision use of ${title}?`, choices: ["Choose actions with measurable economic consequences", "Describe history without a decision", "Replace customer research", "Maximise reported volume regardless of economics"], answer: 0 } }
  ] })) },
  { name: "Data & Analytics", modules: ["Excel for Decision Models", "SQL for Business Questions", "KPI Frameworks", "Cohort and Funnel Analysis", "Dashboards"].map((title, i) => ({ title, difficulty: i < 2 ? "Beginner" : i < 4 ? "Intermediate" : "Advanced", lessons: [
    { title: `${title}: Practical analysis`, difficulty: i < 2 ? "Beginner" : i < 4 ? "Intermediate" : "Advanced",     objective: `Use ${title.toLowerCase()} to answer an operational or strategic business question.`, teaching: [`Start from a decision, define the grain of the data and then choose the metric.`, "Validate completeness, duplication and sample bias before interpreting output.", "Present the result as a decision implication, not a table dump."], example: i === 0 ? "Use Excel to model order growth sensitivity for Urban Company's painting category." : i === 1 ? "SQL should join lead, assignment and completion tables to calculate true conversion." : i === 2 ? "Zomato-style dashboards should separate leading and lagging indicators." : i === 3 ? "Analyse monthly cohorts for repeat painting or food-delivery behaviour." : "Build a hub view showing leads, conversion, contribution and capacity.", exercise: `Answer the business question with a calculation, segment cut or SQL-style funnel.`, assessment: { question: "Which analysis practice is most important before drawing a conclusion?", choices: ["Validate data grain and completeness", "Choose the final chart first", "Remove all outliers", "Use the largest available data set"], answer: 0 } }
  ] })) },
  { name: "Consulting Skills", modules: ["Case Interview Structures", "Market Sizing", "Profitability Cases", "Executive Communication", "Commercial Due Diligence"].map((title, i) => ({ title, difficulty: i < 2 ? "Beginner" : i < 4 ? "Intermediate" : "Advanced",   objective: `Apply ${title.toLowerCase()} to a real market or company problem.`, lessons: [
    { title, difficulty: i < 2 ? "Beginner" : i < 4 ? "Intermediate" : "Advanced",     objective: `Structure, calculate and recommend from evidence in ${title.toLowerCase()}.`, teaching: [`State the decision and show a MECE structure.`, "Use explicit assumptions and sensitivity ranges.", "End with a recommendation, quantified impact and risks."], example: i === 1 ? "Estimate the annual demand for painting in a 12-million-person city using households, repaint frequency and average cost." : i === 2 ? "Diagnose a ₹20 crore profit decline by price, volume, cost and mix." : i === 3 ? "Present a 90-day painting strategy to a business head in three recommendations." : i === 4 ? "Assess customer concentration, contract renewals and cost quality before an acquisition." : "Structure an Urban Company market-entry case around demand, supply, economics and execution.", exercise: "Write the structure, perform a calculation or diagnosis, and conclude with one quantified next step.", assessment: { question: "What is the best closing for a consulting answer?", choices: ["Recommendation, expected impact, risk and next action", "A restatement of all the data", "An unsupported gut call", "A list of frameworks"], answer: 0 } }
  ] })) },
  { name: "Leadership & Execution", modules: ["High-Performance Teams", "Stakeholder Management", "Operational Excellence", "Change Management", "Conflict and Negotiation"].map((title, i) => ({ title, difficulty: i < 2 ? "Beginner" : i < 4 ? "Intermediate" : "Advanced", lessons: [
    { title, difficulty: i < 2 ? "Beginner" : i < 4 ? "Intermediate" : "Advanced",     objective: `Convert strategy into measurable team action using ${title.toLowerCase()}.`, teaching: [`Align the team on outcome, constraints and decision rights.`, "Use leading indicators, standard work and direct feedback to improve execution.", "Adapt change to incentives, capability and operational realities."], example: i === 0 ? "A painting hub lead manages lead quality, hiring conversion, utilisation and cancellations." : i === 1 ? "Influence product, supply and finance teams by connecting each stakeholder to a shared market outcome." : i === 2 ? "Reduce quote time and cancellation through a defined operating process." : i === 3 ? "Introduce a new conversion process with training, pilots and adoption metrics." : "Negotiate professional payout without ignoring contribution and retention.", exercise: "Define owners, weekly metrics, escalation rules and a 30-day execution plan for a business problem.", assessment: { question: "Which makes a strategic initiative executable?", choices: ["Clear owner, outcome, metrics and cadence", "Only a broad vision", "High activity with no baseline", "One final presentation"], answer: 0 } }
  ] })) },
  { name: "Entrepreneurship & Scaling", modules: ["Opportunity Discovery", "Customer Validation", "Business Model Design", "Go-to-Market", "Scaling Systems"].map((title, i) => ({ title, difficulty: i < 2 ? "Beginner" : i < 4 ? "Intermediate" : "Advanced", lessons: [
    { title, difficulty: i < 2 ? "Beginner" : i < 4 ? "Intermediate" : "Advanced",     objective: `Apply ${title.toLowerCase()} to identify and validate a scalable opportunity.`, teaching: [`Start with a painful, frequent problem and a reachable customer segment.`, "Test willingness to act or pay before building software or inventory.", "Scale only after repeatable demand, delivery economics and retention are demonstrated."], example: i === 0 ? "A local painting operator may uncover predictable demand from move-in and renovation cycles." : i === 1 ? "Interview customers and test whether they act on a booking proposition." : i === 2 ? "Lenskart combines an identifiable customer need with retail density and supply control." : i === 3 ? "Choose channels based on CAC, conversion and customer quality." : "As a small painting firm grows, standardise sourcing, scheduling, quality and finance controls.", exercise: "Create a hypothesis, customer interview script, MVP test and economic stop/scale criterion.", assessment: { question: "What is the strongest evidence for product-market fit?", choices: ["Customers repeatedly buy or retain through a sustainable economics model", "A prototype receives compliments", "The founder has high confidence", "A market report forecasts growth"], answer: 0 } }
  ] })) }
];

// In-place Strategic Thinking enrichment: preserve titles and lesson keys so saved progress is retained.
const strategicLessonDetail = {
  "Hypothesis-led problem trees": {
    objective:"Convert an ambiguous growth or decline problem into a decision-ready issue tree with hypotheses and evidence.",
    teaching:["Start with the decision, not the symptom. 'Solve growth' is vague; 'which city, segment or channel should receive the next ₹2 crore?' is decision-ready.","Build hypotheses, not department labels. For Urban Company's painting category, a GMV bridge can test leads, conversion and average order value.","Use an equation to expose mechanisms. 10,000 leads × 20% × ₹25,000 equals ₹5 crore GMV.","MECE means mutually exclusive and collectively exhaustive within the decision; avoid branches that overlap or use unrelated taxonomies.","Prioritise hypotheses using impact, confidence and cost of testing."],
    example:"Painting GMV fell from ₹5 crore to ₹4 crore. The latest funnel is 9,500 leads × 18% × ₹24,500; the approximate contribution gaps are ₹5 lakh from volume, ₹8.6 lakh from conversion and ₹12 lakh from AOV.",
    exercise:"Build a MECE bridge for a 20% conversion decline. Separate demand quality, pricing, availability and fulfilment. State one data table and one field observation for each hypothesis.",
    assessment:{question:"Which opening is strongest for a growth diagnosis?",choices:["Which city, segment or channel explains the change and where should the next rupee be allocated?","Growth is weak; do more marketing.","Benchmark every competitor.","Create a larger presentation."],answer:0}
  },
  "MECE decomposition": {
    objective:"Decompose a business question without overlaps, omissions or disconnected framework labels.",
    teaching:["A decomposition is useful if branches change the answer, do not duplicate each other and cover the realistic options.","For profitability, decompose revenue and cost: price, volume/mix, fixed, variable and step costs.","For customer growth, decompose awareness, consideration, conversion, retention and advocacy using funnel events.","Do not mix segment, channel and cost taxonomies.","Test completeness by constructing an equation and checking whether one branch is missing or duplicated."],
    example:"A cloud kitchen has 1,500 orders × ₹350 AOV × 18% contribution margin = ₹94,500 contribution. A 30% decline should isolate order count, AOV and margin.",
    exercise:"Create a MECE bridge for a ₹20 crore profit decline using price, mix, volume, variable cost and fixed cost. State the metric and data source for every branch.",
    assessment:{question:"When profit branches separate volume and mix but mix changes volume by SKU, what is the flaw?",choices:["The branches overlap and may double-count the change.","It is too MECE.","It uses arithmetic.","It lacks a framework name."],answer:0}
  },
  "Issue prioritisation": {
    objective:"Rank issues using economic impact, confidence and feasibility rather than framework size.",
    teaching:["Score impact on the business outcome, confidence in evidence and time/cost to test.","A range is useful when precision is false: a likely ₹30–₹60 lakh opportunity can justify a pilot.","Use evidence-adjusted prioritisation: impact × confidence × feasibility.","Retire priorities after a test rather than persisting with sunk effort.","Stop analysis when more work would not change the current action."],
    example:"A painting platform compares lead expansion, conversion redesign and supply expansion. Each may produce ₹20 lakh, ₹60 lakh and ₹30 lakh monthly contribution, but confidence differs.",
    exercise:"Score four initiatives 1–5 on impact, confidence and feasibility. Rank them and explain one initiative you will deliberately defer.",
    assessment:{question:"Why can a high-impact hypothesis receive lower priority?",choices:["Low confidence or prohibitive test cost may make immediate action unattractive.","High-impact work is never measurable.","All work must have equal priority.","Feasibility is irrelevant."],answer:0}
  },
  "Funnel diagnosis": {
    objective:"Locate a conversion decline by measuring consistent stage transitions and segment variation.",
    teaching:["Use one unit through the funnel: valid customer, contact, quote, booking, completion and repeat customer.","Report absolute and relative movement. If 20,000 leads fall to 18,000, stage conversion can remain stable but completed orders can still fall.","Compare city, service, customer source and time. Aggregates can hide severe decline in one large segment.","Verify denominator quality: a lead should represent a service need, not merely an app-page view.","Separate customer/price friction from supply/fulfilment friction."],
    example:"20,000 leads → 14,000 contacts → 7,000 quotes → 3,500 bookings → 3,150 completions. A booking-to-completion decline from 90% to 80% loses 350 completed jobs.",
    exercise:"Create a painting funnel, calculate every stage conversion and simulate improvements in quote-to-booking and booking-to-completion. Rank interventions by incremental completions.",
    assessment:{question:"20,000 leads, 50% valid contact, 40% quote and 70% booking gives how many bookings?",choices:["2,800","7,000","10,000","14,000"],answer:0}
  },
  "Five-whys and evidence": {
    objective:"Move from a symptom to a controllable operational cause using evidence at each level.",
    teaching:["Every 'why' must produce a measurable answer or next test.","Stop at a controllable cause rather than 'the market changed'.","Record evidence as observed, measured or unverified.","Counter each conclusion by asking what evidence would prove it wrong.","A root cause explains multiple symptoms and leads to a specific intervention."],
    example:"Cancellations rose 8 points. No arrival → low same-day acceptance → professional payout below time-adjusted value → allocation rules reward booked, not completed contribution.",
    exercise:"Use five-whys for an order-delay problem. Include a metric, source and disconfirming possibility for every level.",
    assessment:{question:"Which is the strongest root-cause conclusion?",choices:["A routing rule caused low on-time completion and can be changed by a controlled pilot.","Customers are difficult.","Demand is unpredictable.","The competitor is strong."],answer:0}
  },
  "Operational bottlenecks": {
    objective:"Find the capacity, policy or process constraint that limits throughput and contribution.",
    teaching:["Throughput follows the constraint, not the average of every process.","Map capacity, cycle time and work in process before buying more demand.","A bottleneck can move after a constraint is removed.","Protect the constraint from rework, low-priority work and poor scheduling.","Measure unmet demand and utilisation by geography and time."],
    example:"120 professionals at 15 jobs/month provide 1,800 monthly job capacity. Demand is 2,100. Adding leads to the category may create 300 unmet orders unless supply or utilisation improves.",
    exercise:"A process has 1,000 leads, 600 quotes, 300 bookings and 240 completions. Identify the bottleneck and compare 20% quote improvement with 20% completion improvement.",
    assessment:{question:"Which improvement creates the most immediate throughput when the booking process is at 80% of required capacity?",choices:["Improving the bottleneck if upstream and downstream capacity can absorb the change.","Improving the fastest upstream step.","Improving every step equally.","Removing all metrics."],answer:0}
  }
};

["Five Forces","Positioning and trade-offs","Competitive response","Ansoff growth choices","Unit economics guardrails","Market and segment prioritisation","Scenario planning","Sensitivity analysis","Pre-mortems and options"].forEach(title => {
  if (!strategicLessonDetail[title]) strategicLessonDetail[title] = {
    objective:`Apply ${title.toLowerCase()} to a real strategic decision with numerical evidence and a risk-aware recommendation.`,
    teaching:["Begin with the decision and customer segment, not the framework.","State the assumptions that make the analysis relevant.","Separate structural, operational and behavioural evidence.","Test the conclusion under a downside, base and upside case.","Finish with a recommendation, quantified impact and implementation constraint."],
    example:"For Urban Company, Zomato or Amazon, compare a 20% service-mix change against its effect on demand, contribution, capacity and execution risk.",
    exercise:`Build a structured one-page analysis of ${title}. Include two quantified scenarios, one counterargument and a 30-day pilot.`,
    assessment:{question:`What makes ${title} decision-useful?`,choices:["It links evidence to a trade-off and measurable action.","It produces a long framework list.","It proves the answer from one success story.","It avoids assumptions."],answer:0}
  };
});

curriculum[1].modules.forEach((module,moduleIndex) => module.lessons.forEach((lesson,lessonIndex) => {
  const detail = strategicLessonDetail[lesson.title];
  if (detail) Object.assign(lesson,detail);
}));

function authoredLesson(title,difficulty,objective,teaching,example,exercise,assessment) {
  return {title,difficulty,objective,teaching,example,exercise,assessment};
}

/*
const pillarAuthoredEnrichment = {
  2: {
    "Financial Statements": [
      authoredLesson("P&L, balance sheet and cash-flow linkage","Beginner","Read the three statements together and distinguish profit, cash and asset quality.",["Profit is a period view; cash flow records timing. Revenue may be recognised before cash collection.","The balance sheet explains what the business owns and owes; cash, receivables, inventory, payables and debt are linked to operations.","A P&L conversion of ₹10 crore revenue to ₹2 crore profit can coexist with cash absorption if receivables grow by ₹3 crore.","Use three checks: net profit versus operating cash, receivables versus sales, and inventory versus gross margin.","For companies with low cash conversion, first fix collection, inventory and capex timing—not reported profit alone."],"Urban Company-style service firm: ₹100 crore revenue, ₹85 crore operating costs, ₹15 crore P&L profit, ₹20 crore receivables growth and ₹4 crore capex leaves negative or weak operating cash.","For a sample P&L, calculate operating profit, free cash flow and net debt. Explain whether growth is cash-generative or cash-consuming.",{question:"₹100 crore profit-related sales plus ₹25 crore higher receivables is most likely to show?",choices:["Lower operating cash than P&L profit","Higher operating cash than P&L profit","No cash impact","Lower liabilities"],answer:0}),
      authoredLesson("Financial statement red flags","Intermediate","Detect weak accounting quality and distinguish growth from sustainable economic performance.",["Cash conversion, receivable age, inventory turns and goodwill concentration reveal whether profit becomes cash.","Revenue growth matched by rising receivables or customer credits deserves a cohort and contract review.","Large reclassifications, unusual non-cash charges or management adjustments require a reconciliation to primary statements.","Compare growth in receivables to growth in revenue, and debt to operating cash generation.","Accounting quality is not about accusation; it is about identifying where assumptions affect value."],"If revenue grows 30% but receivables grow 60%, ₹300 crore revenue could hide a ₹180 crore more aggressive collection need.","Create a 5-item red-flag scorecard for Amazon, Zomato or Urban Company using only public, dated data.",{question:"The strongest red flag is?",choices:["Receivables grow much faster than revenue and cash collection deteriorates.","Revenue and receivables grow equally.","Capex is disclosed.","Free cash flow is negative for one investment year."],answer:0})
    ],
    "Unit Economics": [
      authoredLesson("Contribution per order","Beginner","Build contribution from AOV, payout, incentives, refund and fulfilment cost.",["Start with completed order value, not GMV or leads.","Subtract each marginal fulfilment cost that occurs with an order.","Separate contribution after professional payout from platform contribution after marketing.","A ₹25,000 painting job with 65% payout and 12% variable cost produces ₹5,750 contribution.","Test whether contribution remains positive at cancellations and refunds."],"₹25,000 AOV − ₹16,250 payout − ₹3,000 variable cost − ₹0.15 lakh discounts = ₹5,750 or 23% contribution.","Calculate the break-even conversion required to cover ₹10 lakh fixed cost and ₹5 lakh monthly marketing spend.",{question:"A ₹25,000 order with ₹16,250 payout and ₹3,000 variable cost has?",choices:["₹5,750 contribution","₹8,750 contribution","₹16,250 contribution","₹22,000 contribution"],answer:0}),
      authoredLesson("CAC, payback and cohort quality","Advanced","Evaluate acquisition cost by first-order and repeat contribution, not by lead volume.",["CAC includes paid acquisition and attributable operating spend divided by new retained customers.","Payback months equal CAC divided by monthly contribution from the acquired cohort.","A 6-month payback can destroy cash if the collection or renewal cycle is 12 months.","Cohorts reveal whether CAC and contribution vary by source, city or service mix.","A low CAC channel can be poor if repeat contribution and quality are lower."],"A ₹1,000 CAC customer contributes ₹300 in month 1 and ₹200/month thereafter. Payback is 3.33 months if only contribution is used.","Compare organic and paid cohorts across 90 days and calculate incremental contribution and cash payback.",{question:"Why is gross revenue payback more useful than gross margin payback?",choices:["It is not; comparable contribution and cash timing should be used.","Gross revenue excludes retention.","Gross margin ignores CAC.","Payback is always in months."],answer:0})
    ],
    "Forecasting": [
      authoredLesson("Bottom-up operating forecast","Intermediate","Forecast from drivers: leads, conversion, orders, AOV and cost.",["Forecast units and rates before revenue; this exposes which operational assumption drives the result.","Use linked formulas rather than a standalone growth percentage.","Segment demand by city, service and channel because averages hide different constraints.","Include downside, base and upside values for every uncertain driver.","Reconcile the forecast to professional capacity and marketing spend."],"Painting: 10,000 × 20% × ₹25,000 = ₹5 crore GMV. 12,000 × 18% × ₹26,000 = ₹5.616 crore.","Build a 12-month forecast and identify the one driver that changes profit most.",{question:"The most actionable forecast is?",choices:["Driver-linked and reconciled to capacity","One revenue growth percentage","A 10-year trend extrapolation","A best-case only"],answer:0}),
      authoredLesson(
        "Sensitivity and breakpoints",
        "Advanced",
        "Find the values at which a strategy becomes uneconomic or capacity-constrained.",
        ["Sensitivity changes one driver while holding others constant; scenario analysis changes linked groups.","A break-even point is the value of conversion, price or cost where contribution becomes zero or fixed cost is covered.","Use threshold tables for decision rules: expand above 23%, pilot at 18–23%, stop below 18%.","Include execution uncertainty such as professional availability and cancellation.","Do not infer probability from a single base case."],
        "At ₹25,000 AOV, 23% variable cost and ₹15 lakh fixed cost, 780 completed orders cover fixed cost before marketing.",
        "Calculate conversion thresholds for a ₹15 lakh marketing budget and ₹5 lakh fixed cost.",
        {question:"The best sensitivity output is?",choices:["A threshold table tied to an action","A single forecast row","An unexplained tornado chart","A 20% margin-only assumption"],answer:0}
      )
    ],
    "Pricing": [
      authoredLesson("Willingness to pay and cost-to-serve","Intermediate","Set price using customer value, direct cost and competitive alternatives.",["Price must cover marginal cost and allocation of scarce capacity, but cost-plus alone ignores willingness to pay.","Segment by urgency, job complexity and frequency; one average price can hide value differences.","Cost-to-serve differs for remote, complex or repeat jobs.","Test elasticity with a small, controlled price experiment and maintain service quality.","A higher price is not successful if contribution and completion fall enough to reduce economics."],"At ₹25,000 and 70% conversion, contribution is ₹5,750 per completed order. At ₹27,500 and 62%, calculate contribution only after adding each order's payout and variable cost.","Compare two price points across contribution, conversion and cancellation.",{question:"A price increase is attractive only if?",choices:["Incremental contribution remains positive after conversion, mix and quality effects.","Top-line GMV rises.","Competitors do not react.","The percentage margin rises."],answer:0}),
      authoredLesson("Promotions and discount economics","Advanced","Measure promotional ROI using incremental margin, repeat and cannibalisation.",["Track redemption, incremental orders and repeat behaviour by cohort.","A discount can cannibalise customers who would pay without it.","Break-even incremental orders equals promotion cost divided by contribution per incremental order.","Subtract refund, support and fulfilment costs.","Use a stop rule before subsidising a persistent segment."],"₹8 lakh promotion generates 400 discounted orders. At ₹1,500 contribution per order and 30% cannibalisation, incremental contribution is ₹420,000.","Calculate whether the campaign is profitable and define the cohort metric that would stop it.",{question:"₹8 lakh promotion cost and ₹1,500 contribution per net incremental order requires?",choices:["534 net incremental orders","400 orders","1,000 orders","1,200 orders"],answer:0})
    ],
    "Capital Allocation": [
      authoredLesson("Capital allocation and hurdle rates","Advanced","Rank investment options using incremental cash, risk and strategic fit.",["Compare incremental cash benefits and all implementation costs, not accounting profit.","Use a hurdle rate that reflects risk and opportunity cost.","Measure payback and value but include irreversibility and capacity constraints.","Do not compare an asset-light test with a long-term acquisition on only a one-year ROI.","A staged investment creates option value by preserving the ability to stop."],"₹15 lakh investment must create at least ₹3.75 lakh annual incremental contribution for 25% simple ROI, before risk and discounting.","Allocate ₹15 lakh across growth, supply and conversion. Rank two scenarios using ROI and execution risk.",{question:"The strongest capital-allocation case includes?",choices:["Incremental cash, time, risk and reversibility","Only revenue growth","Only accounting margin","Only competitor response"],answer:0}),
      authoredLesson("Capital rationing and sequencing","Advanced","Sequence investments to avoid consuming capacity before evidence exists.",["Capital rationing means resources constrain the portfolio, not every project receives a budget.","Sequence pilots to unlock evidence before scaling fixed costs.","Use gates: evidence gate, contribution gate and capacity gate.","Kill criteria should be predefined and measurable.","A financially attractive project can wait if it blocks a higher-risk-adjusted project."],"Three pilots cost ₹5 lakh, ₹6 lakh and ₹4 lakh. Only ₹10 lakh is available, so select the portfolio with the highest expected incremental contribution.","Build a 30/60/90-day budget and define the evidence needed to release the second ₹10 lakh.",{question:"Why is a phased investment often superior?",choices:["It reduces irreversible downside and generates evidence.","It always has lower returns.","It avoids measurement.","It eliminates competition."],answer:0})
    ]
  },
  3: {
    "Excel for Decision Models": [
      authoredLesson("Model structure and decision grain","Beginner","Build a transparent operating model that another analyst can audit.",["Separate inputs, calculations and outputs. Never bury assumptions inside formulas.","Use one consistent unit: customer, order, month or cohort.","Add data validation, named ranges and a clear scenario switch.","Reconcile output totals to source data.","A model is useful only if it changes a decision and is updated from a controlled source."],"10,000 leads × 20% × ₹25,000 = ₹5 crore GMV. Change conversion to 25% and GMV becomes ₹6.25 crore.","Build an Excel table with 10,000–15,000 leads and 15–25% conversion. Output orders and GMV.",{question:"Which model layout is best?",choices:["Inputs, calculations and outputs with formulas exposed","One merged calculation sheet","A result only","A screenshot"],answer:0}),
      authoredLesson("Sensitivity and scenario controls","Intermediate","Test which assumptions drive the decision and find breakpoints.",["Use data tables or scenario cells instead of manually overwriting formulas.","Test one-way sensitivity and linked downside/base/upside scenarios.","Keep outcome thresholds and stop rules visible.","Check for circular references and negative capacity.","Record the probability and confidence of each scenario separately."],"A ₹15 lakh campaign has ₹6,250 contribution per order and 240 break-even orders.","Create a 3×3 table for conversion and AOV and mark combinations above and below break-even.",{question:"The best scenario control preserves?",choices:["Original assumptions and clear switchable cases","Only a single best case","Formatting over formulas","Probability without evidence"],answer:0})
    ],
    "SQL for Business Questions": [
      authoredLesson("Grain, joins and funnel metrics","Beginner","Answer a funnel question with the correct table grain and joins.",["Start with the business event and identify one row per lead, contact, booking or completion.","Join fact and dimension tables on stable keys; avoid joining text names.","Filter the time period before aggregation and state timezone rules.","Count distinct user or order IDs where the metric is unique.","Validate totals against the source dashboard."],"Leads 20,000; valid contacts 14,000; quotes 7,000; bookings 3,500; completions 3,150.","Write the joins and aggregates for completion and cancellation rate.",{question:"The denominator for a booking-to-completion metric should be?",choices:["Completed plus cancelled bookings in the same cohort","All website sessions","All leads","All professionals"],answer:0}),
      authoredLesson("Cohorts and retention queries","Advanced","Calculate repeat behaviour without mixing acquisition and activity cohorts.",["Assign each customer to the month of first completed purchase.","Count activities by month offset: 0, 1, 3 or 6.","Cohort rows should remain stable as new data arrives; never shift the acquisition window.","Use a fill-incomplete-period rule.","Report repeat orders and repeat contribution, not only unique active users."],"January cohort 1,000 customers: 600 reorder in month 2, 400 in month 3 and 300 in month 6.","Create a retention table and identify which cohort is improving or deteriorating.",{question:"The most reliable cohort is?",choices:["First-purchase month with stable observation windows","Login month only","All users by latest action","Website page traffic"],answer:0})
    ],
    "KPI Frameworks": [
      authoredLesson("Driver trees and metric causality","Intermediate","Build a KPI system from outcome to actionable leading indicators.",["Start with economic outcomes: contribution, cash, retention and capacity.","Break outcomes into driver metrics and control for segment mix.","Separate leading indicators from lagging outcomes.","Avoid a metric that rewards destructive behaviour: completed jobs should exclude cancelled orders.","Assign a decision owner and review cadence."],"GMV can be decomposed as leads × conversion × AOV. Completed contribution further subtracts payout and variable cost.","Create a seven-metric driver tree for painting contribution.",{question:"A good leading indicator for future contribution is?",choices:["Qualified lead volume and conversion with quality controls","Only current GMV","Only NPS","Only total employees"],answer:0}),
      authoredLesson("Metric design and targets","Advanced","Design targets that are measurable, comparable and resistant to gaming.",["Define numerator, denominator, grain, source and exclusion.","Set target ranges, not one number where operations fluctuate.","Targets need a baseline, threshold and intervention.","Use balancing metrics to prevent gaming.","Publish definitions before using the metric for incentives."],"Target: 85% on-time completion. Balancing metric: cancellation and professional earnings after the change.","Redesign a 30-day hub KPI scorecard with one result and two balancing metrics.",{question:"Why pair faster quote time with cancellation rate?",choices:["To prevent speed from degrading quality or fulfilment.","To duplicate the same metric.","To hide quote time.","To maximise volume."],answer:0})
    ],
    "Cohort and Funnel Analysis": [
      authoredLesson("Funnel attribution and leakage","Intermediate","Diagnose where a funnel loses volume and which segment is responsible.",["Calculate stage conversion and volume by each stage.","Use a fixed cohort: all leads acquired in the same week or city.","Separate organic and paid cohorts because acquisition quality differs.","A 5-point overall loss can be 15 points in one segment.","Track closure and reverse traffic before blaming marketing."],"20,000 leads × 70% contact × 50% quote × 70% booking × 90% completion = 4,410 completions.","Show the impact of 5-point improvements at quote and completion stages.",{question:"A 5-point funnel improvement should be measured as?",choices:["Incremental completed orders under a fixed cohort","A 5-point increase in GMV automatically","A 5-point reduction in employees","A 5% percentage increase at every stage"],answer:0}),
      authoredLesson("Retention and repeat cohorts","Advanced","Separate true repeat behaviour from one-time growth and reactivation.",["Report day 30, 60 and 90 repeat rates.","Compare repeat rate with repeat contribution, since frequency may not create margin.","Do not count a new service as repeat when the same customer has a different need.","Use a cohort denominator and observation window.","Segment by acquisition channel and city."],"A 1,000-customer cohort has 300 repeat customers in 90 days. If repeat contribution is ₹800 each, total repeat contribution is ₹240,000.","Calculate the 90-day value and stop rule for a customer-acquisition campaign.",{question:"300 repeat customers with ₹800 repeat contribution produces?",choices:["₹240,000 repeat contribution","₹300,000 revenue","₹800 revenue","₹1.1 lakh"],answer:0})
    ],
    "Dashboards": [
      authoredLesson("Decision dashboard design","Intermediate","Create a dashboard that prompts action rather than displaying decorative charts.",["Use a primary economic outcome, 3–5 drivers and two balancing indicators.","Place exceptions and thresholds first.","Show definition, date and source for every metric.","Avoid chart type and color that obscure scale or causality.","Each tile should have an owner and next action."],"A hub dashboard shows 10,000 leads, 20% conversion, 2,000 orders, ₹25,000 AOV and 23% contribution.","Create a one-page dashboard with a green/amber/red threshold for each metric.",{question:"The best dashboard tile includes?",choices:["Metric, threshold, trend, source and action owner","A large animation","A 12-month revenue chart only","A screenshot"],answer:0}),
      authoredLesson("Executive review and anomaly handling","Advanced","Turn dashboard anomalies into a diagnosis and decision in 30 minutes.",["Start from the largest economic variance.","Validate data completeness before discussing cause.","Compare target, plan and previous period.","Ask for one hypothesis and one disconfirming test.","Close with owner, date and measurable next action."],"GMV misses plan by ₹50 lakh: ₹30 lakh comes from conversion, ₹15 lakh from AOV and ₹5 lakh from leads.","Run an anomaly review and define a 7-day evidence plan.",{question:"The correct dashboard review sequence is?",choices:["Economic variance, data validation, hypotheses, action","Most recent chart, opinion, presentation","Every metric, no prioritisation","Root cause before data quality"],answer:0})
    ]
  },
  4: {
    "Case Interview Structures": [
      authoredLesson("Decision statement and issue tree","Beginner","Turn a vague prompt into a decision, structure and evidence sequence.",["Repeat the decision and clarify success criteria.","Build a MECE tree tied to revenue, cost or customer outcomes.","Start with the highest-impact hypothesis.","Name a metric and source for each branch.","Close with recommendation, impact and risk."],"A platform lost ₹20 crore profit. Revenue fell ₹50 crore while cost fell ₹30 crore.","Create a 4-branch profit structure and identify first evidence.",{question:"The best first interview question is?",choices:["What decision and success metric should determine the answer?","Can I copy a framework?","What does the CEO prefer?","Which chart looks best?"],answer:0}),
      authoredLesson("Structure then takeaways","Intermediate","Communicate the analysis by moving from branches to implications.",["Use one sentence to state the method.","Give a quantified result for each branch.","Avoid showing framework branches without findings.","End with a ranked recommendation.","Use 60-second synthesis rather than a long recap."],"A market entry case uses demand 2 million homes × 8% repaint × ₹30,000 = ₹480 crore.","Write a 60-second answer with one recommendation and one risk.",{question:"A strong consulting conclusion is?",choices:["Recommendation, quantified impact, risk and next action","A full framework recap","An unsupported opinion","A list of data points"],answer:0})
    ],
    "Market Sizing": [
      authoredLesson("Top-down and bottom-up sizing","Beginner","Use two independent methods and reconcile them.",["Top-down starts with a population and applies reachable filters.","Bottom-up starts with customers, frequency and spend.","State assumptions and units clearly.","A good size is a range unless data supports precision.","Reconcile the methods and explain the difference."],"12 million-city population × 3.5 people/home × 1.2% homes repaint monthly × ₹25,000 = ₹126 crore/month.","Estimate annual demand for painting in Delhi and compare a national top-down estimate.",{question:"Bottom-up sizing is strongest when?",choices:["Customer count, frequency and spend are measurable","A large TAM table is available","No segment is defined","GMV is assumed"],answer:0}),
      authoredLesson("Serviceable market and penetration","Advanced","Translate market potential into achievable revenue with access, price and capacity constraints.","["TAM is theoretical; SAM is serviceable; SOM is realistically obtainable.","Subtract inaccessible geography, profession, regulation and customer channel.","Apply a phased penetration: 1%, 3%, 5%.","Reconcile penetration with customer acquisition and professional supply.","Update ranges as evidence arrives."],"₹1,200 crore annual SAM × 2% year-one penetration × 15% platform contribution = ₹3.6 crore platform contribution.","Calculate year-one SOM under 1%, 3% and 5% penetration and rank risks.",{question:"SOM differs from SAM because?",choices:["It applies realistic access, capacity and penetration constraints.","It is always larger.","It excludes customers.","It is the same as TAM."],answer:0})
    ],
    "Profitability Cases": [
      authoredLesson("Profit bridge","Intermediate","Diagnose profit change through price, volume, mix, variable cost and fixed cost.",["Write the profit equation before the analysis.","Separate arithmetic effect from cause.","A 10% volume decline with 80% retention is 2,000 jobs.","Use contribution margin, not just revenue or gross profit.","Rank effects by magnitude and controllability."],"Revenue fell ₹60 lakh, contribution fell ₹24 lakh and fixed cost rose ₹6 lakh. Overall profit fell ₹30 lakh.","Allocate the ₹30 lakh decline to the closest branches and recommend actions.",{question:"A ₹24 lakh contribution decline and ₹6 lakh fixed-cost increase means?",choices:["₹30 lakh profit decline","₹18 lakh profit decline","₹24 lakh fixed-cost decline","₹36 lakh profit increase"],answer:0}),
      authoredLesson("Margin improvement and trade-offs","Advanced","Evaluate cost or price actions through contribution, quality and customer response.",["Do not cut a cost that removes customer value or professional quality.","Evaluate unit cost, service mix and capacity.","Compare short-term margin and long-term retention.","Stress-test under lower conversion and higher cancellation.","Sequence low-risk actions before structural changes."],"Payout cut 3 points adds ₹750 per ₹25,000 order but can reduce repeat 10 points; calculate the net 12-month effect.","Design a margin plan with 3 actions and 3 guardrails.",{question:"The best margin action has?",choices:["Positive contribution and maintained retention or quality","Lowest cost at any expense","Highest headline margin","Least measurement"],answer:0})
    ],
    "Executive Communication": [
      authoredLesson("Pyramid principle","Intermediate","Make every executive communication answer a decision before providing detail.",["Top line: recommendation.","Second line: 2–4 reasons ranked by impact.","Third line: evidence and sensitivity.","Use a one-sentence takeaway per slide or paragraph.","Pre-empt one serious objection."],"Recommendation: pilot 5 city clusters for 90 days. Impact: ₹15 lakh monthly contribution if conversion improves 3 points.","Rewrite a long analysis as one recommendation, two reasons and one risk.",{question:"An executive summary should start with?",choices:["The decision and recommendation","All method steps","A data table","A list of frameworks"],answer:0}),
      authoredLesson("Decision memo and action cadence","Advanced","Convert analysis into owners, timing and measurable decisions.",["State decision, options and recommendation.","Document assumptions and evidence confidence.","Specify owner, 30/60/90-day milestones and stop criteria.","Separate reversible and irreversible actions.","Define one metric for success."],"A city expansion pilot needs ₹10 lakh, 8 professionals and a 15% conversion threshold.","Write a memo and define the meeting where the scale/stop decision is made.",{question:"A 90-day plan is complete only when?",choices:["Owner, metric, decision gate and stop rule are defined","A launch date is chosen","The budget is approved","Every task is listed"],answer:0})
    ],
    "Commercial Due Diligence": [
      authoredLesson("Customer and market evidence","Intermediate","Validate growth claims using customer concentration, repeat and market data.","["Check the source of growth: market, share, price or mix.","Segment customers by cohort, contract and churn.","Verify concentration and revenue quality.","Compare management claims to external and primary evidence.","Separate addressable demand from contracted demand."],"Company reports 40% revenue growth. Bottom 20% of customers deliver 70% of revenue and 30% churn annually.","Build a diligence scorecard and identify the hidden concentration risk.",{question:"Which evidence is strongest for market growth?",choices:["Repeat cohort, independent market and customer evidence","Management forecast alone","Topline CAGR only","Competitor social media"],answer:0}),
      authoredLesson("Unit economics and integration risk","Advanced","Test whether the investment retains margin and operational control after integration.","["Reconcile revenue, contribution and cash for acquired cohorts.","Identify duplicates and stranded capacity.","Assess regulatory, customer and professional dependencies.","Model stand-alone, base integration and downside cases.","Set price and synergy ranges before signing."],"A target contributes ₹12 crore after ₹8 crore cost, but integration adds ₹3 crore fixed cost. Net contribution becomes ₹1 crore.","Model expected synergies and the execution failure threshold.",{question:"A synergy should be included only if?",choices:["It is linked to a cost or revenue action and a realistic delivery date","It is announced in a presentation","It equals 20% of revenue","It is outside integration control"],answer:0})
    ]
  },
  5: {
    "High-Performance Teams": [
      authoredLesson("Outcome roles and decision rights","Beginner","Align team members around outcomes, capabilities and decision authority.",["Define outcome, owner and decision rights with one accountable person.","Clarify who provides inputs, who recommends and who approves.","Create a clear definition of done.","Match capacity to priority; stop low-value work.","Use weekly reviews for leading indicators and exceptions."],"A 12-person painting hub team has 10,000 leads and 20% conversion. One owner must control the funnel and one must control supply.","Write a RACI and 30-day target for a hub launch.",{question:"The best team structure has?",choices:["One accountable owner, clear contributors and decision rights","One group responsible for everything","Only annual goals","No stopping rules"],answer:0}),
      authoredLesson("Team feedback and capability","Intermediate","Improve performance through standards, observation and deliberate practice.",["Set a baseline and observable behavior.","Give specific feedback on impact and a next behavior.","Coach reps with case reviews and shadowing.","Protect psychological safety while holding standards.","Track capability gain and error reduction."],"Professional completion quality rises from 82% to 90% after checklists and weekly calibration.","Design a coaching cycle for quality and retention.",{question:"The strongest feedback is?",choices:["Observed behavior, economic impact and next action","Personality criticism","Only a rating","No measurable expectation"],answer:0})
    ],
    "Stakeholder Management": [
      authoredLesson("Stakeholder map and influence","Intermediate","Map stakeholder interest, influence and risk before a major decision.",["Identify decision maker, implementer, affected party and blocker.","Map impact and influence on a 2×2 grid.","Tailor the message to the stakeholder's decision criterion.","Document constraints early and resolve conflicts through a decision forum.","Measure stakeholder adoption, not just communication."],"Product wants 50-city expansion, supply wants 10, finance needs payback and city operations has 2-month hiring capacity.","Build a stakeholder plan and decision date.",{question:"The best influence message connects?",choices:["The stakeholder's outcome to evidence and a risk-controlled plan","A general vision","Authority alone","A spreadsheet dump"],answer:0}),
      authoredLesson("Cross-functional commitment","Advanced","Convert agreement into owned actions and measurable commitments.",["Define deliverables, dates and assumptions.","Use a shared operating calendar.","Escalate decisions at a pre-agreed time.","Make trade-offs explicit rather than ask for silent compromise.","Close the loop with a written decision and change log."],"Three teams commit to a conversion pilot: product changes in 10 days, supply trains in 14 and operations measures 90-day retention.","Create a RAID log and weekly dependency review.",{question:"Why is a written decision important?",choices:["It creates shared facts, owners and escalation rules","It avoids all disagreement","It replaces execution","It binds forecasts"],answer:0})
    ],
    "Operational Excellence": [
      authoredLesson("Standard work and process control","Intermediate","Create stable processes that reduce variation and preserve quality.",["Observe the current process before standardising it.","Use checklists and triggers for exceptions.","Measure cycle time, defect and rework.","Control the process first, then automate or scale.","Balance standard work with contextual judgment."],"Quote time averages 8 hours. 20% of quotes use 30 minutes and 10% take 30 hours.","Define standard work and an exception queue.",{question:"A good process metric includes?",choices:["Cycle time, defect/rework and customer outcome","Only speed","Only team utilization","Only cost"],answer:0}),
      authoredLesson("Continuous improvement and Kaizen","Advanced","Use small experiments to remove recurring waste with evidence.",["Define baseline, bottleneck and cost of poor quality.","Test one change and hold outside variables.","Compare the control and test segments.","Scale only after repeat results.","Document learning even when a pilot fails."],"A 2-hour quote process reduces cancellation from 15% to 12% across 500 orders.","Calculate avoided cancellations and contribution gain.",{question:"The strongest pilot conclusion is?",choices:["Measured outcome, confidence and scale threshold","The team preferred the change","The process looked modern","The activity count rose"],answer:0})
    ],
    "Change Management": [
      authoredLesson("Adoption and behavior change","Intermediate","Design change around incentives, capability and friction.",["Describe the behavior, not only the policy.","Map friction and capability gaps.","Pilot with champions and representative users.","Measure adoption and outcome, not training attendance.","Reward the desired behavior."],"A new CRM requires 8 extra minutes per booking but improves lead quality.","Calculate whether time saved or contribution gain outweighs adoption cost.",{question:"The best change KPI is?",choices:["Behavior adoption and economic outcome","Training completion only","Presentation attendance","Policy publication"],answer:0}),
      authoredLesson("Resistance and rollout planning","Advanced","Anticipate resistance and use staged rollout to protect service quality.",["Resistance can be rational: incentive, workload or distrust.","Segment users by readiness and impact.","Pilot, learn and adjust before broad rollout.","Protect a rollback plan and critical service level.","Communicate what will change and what will not."],"A supply algorithm launches to 10% of hubs; completion must stay above 92% and professional retention above 95%.","Create a rollout gate and rollback criteria.",{question:"Why set a rollback threshold before launch?",choices:["It limits downside and makes a stop decision objective","It guarantees success","It hides risk","It replaces testing"],answer:0})
    ],
    "Conflict and Negotiation": [
      authoredLesson("Interest-based negotiation","Intermediate","Separate positions from interests and create tradeable, measurable terms.",["Clarify each party's interest and constraint.","Create options without committing immediately.","Use objective criteria where possible.","Trade across issues rather than concede only price.","Document terms and contingency."],"Professional payout rises ₹200 per job if on-time completion stays above 95% and cancellation stays below 3%.","Negotiate an incentive pool and define the measurement period.",{question:"A good negotiation improves?",choices:["Both parties' measurable interests","Only the strongest party","A one-time concession","A vague promise"],answer:0}),
      authoredLesson("BATNA and conflict decisions","Advanced","Choose an agreement based on the best alternative and risk-adjusted value.",["Estimate BATNA and reservation point.","Compare total value, reversibility and relationship risk.","Avoid splitting the difference if the risk-adjusted economics differ.","Prepare a fallback and authority limit.","Escalate only after the underlying interests are clear."],"A supplier requires 12% payout. BATNA is a 10% lower-cost supplier with 85% service reliability; current partner delivers 95%.","Choose an agreement and define the test that could change it.",{question:"The primary basis for negotiating an agreement is?",choices:["BATNA-adjusted value and risk","Asking for the largest discount","Splitting the difference","Starting with a threat"],answer:0})
    ]
  },
  6: {
    "Opportunity Discovery": [
      authoredLesson("Pain, frequency and reachable segment","Beginner","Identify a startup opportunity using problem intensity, repeat demand and customer access.",["Score pain by frequency and consequence.","Define the first customer segment tightly.","Use 20 interviews before inferring market size.","Reachability can matter more than total TAM.","Rank opportunities by pain × frequency × ability to serve."],"Three segments: 10,000 urgent repairs/month, 5,000 planned renovations/month and 2,000 commercial moves/month.","Score three opportunities and choose one beachhead.",{question:"The strongest initial segment is?",choices:["Frequent, painful, reachable and economically valuable","Largest in population","Most visible on social media","Most funded by competitors"],answer:0}),
      authoredLesson("Problem evidence and substitution","Advanced","Validate that a proposed problem is real and distinct from existing substitutes.",["Track workarounds, time, money and failure cost.","Ask when the customer last solved the problem.","Compare substitutes on speed, quality and trust.","Use observed behavior as stronger evidence than stated interest.","Document why the product changes the customer's trade-off."],"Painting customers currently compare 5 contractors, wait 4 days and pay inconsistent deposits.","Create a substitute map and 10 interview questions.",{question:"A customer saying 'interesting' is weaker evidence than?",choices:["A signed booking, deposit or repeat behavior","A social-media like","A positive survey","A competitor's TAM"],answer:0})
    ],
    "Customer Validation": [
      authoredLesson("Interview and experiment design","Intermediate","Test a hypothesis without leading customers to a favorable answer.",["Ask for past behavior and cost.","Avoid hypothetical purchase questions.","Use a small experiment with a specific action.","Predefine success and failure thresholds.","Triangulate with behavior, economics and segment data."],"A 100-response landing test may show 40% interest but only 12 completed bookings.","Set an experiment and calculate the required action rate.",{question:"The strongest validation result is?",choices:["A behavior that changes a real customer action","A positive opinion","A long interview list","A follower count"],answer:0}),
      authoredLesson("Willingness to pay and retention","Advanced","Measure whether a customer pays, repeats and creates sustainable margin.",["Separate willingness to pay from willingness to use free service.","Compare cohorts by channel and discount.","Track refund, churn and contribution.","Use deposits or prepayment as stronger evidence.","Do not scale a segment that repeats only through discounts."],"100 paid pilots at ₹2,000 generate 60 repeat bookings with ₹500 contribution each.","Calculate gross contribution and the maximum CAC.",{question:"If contribution per repeat customer is ₹500 and 60 of 100 repeat, contribution is?",choices:["₹30,000","₹60,000","₹200,000","₹100,000"],answer:0})
    ],
    "Business Model Design": [
      authoredLesson("Value proposition and economic logic","Beginner","Design a coherent model that links customer value to revenue and cost.",["Name customer, problem, job and alternative.","Define revenue mechanism and cost-to-serve.","Identify critical resources and partners.","Test coherence by following one customer transaction.","Avoid vanity features that raise cost."],"A premium painting offer earns ₹5,000 contribution per job but costs ₹2,000 customer acquisition.","Calculate whether the model breaks below 40% repeat conversion.",{question:"A value proposition is different from revenue model because?",choices:["It describes customer value while revenue describes capture","It controls cost only","They are identical","It is always the highest price"],answer:0}),
      authoredLesson("MVP and model stop rules","Advanced","Release the smallest test that can prove demand, fulfilment and economics.",["An MVP tests a critical hypothesis, not every feature.","Choose a metric that can disprove the model.","Use pre-agreed stop, pivot and scale thresholds.","Avoid fixed costs before repeat demand.","Record learning and unit economics."],"A local service model targets ₹1,500 contribution per order and ₹1,000 CAC.","Stop below 500 orders/month or 2× CAC/LTV timing risk.",{question:"An MVP is complete when?",choices:["It tests one critical customer and economics hypothesis","It includes the full product","It has a polished brand","It receives media coverage"],answer:0})
    ],
    "Go-to-Market": [
      authoredLesson("Channel-customer fit","Intermediate","Choose channels by customer reach, CAC, conversion and service quality.",["Each channel has a distinct customer quality and cost.","Measure landed CAC and 90-day contribution.","Direct sales can work with high ticket and low frequency.","Marketplaces provide demand but reduce control.","Do not scale until capacity and retention are stable."],"Paid search produces 30 bookings × ₹3,000 contribution at ₹150,000 spend; referral produces 40 × ₹3,500 at ₹80,000.","Compare CAC and contribution per channel.",{question:"A channel with low CAC but poor repeat quality is?",choices:["Not automatically better; compare contribution and retention","Always the best","Unimportant","A guaranteed winner"],answer:0}),
      authoredLesson("Launch, learning and scaling gates","Advanced","Plan a launch that produces evidence and limits supply risk.",["Use a small geographic or customer cohort.","Set acquisition, conversion, quality and retention gates.","Reserve capacity for a controlled load.","Stop if a gate fails twice.","Scale channel volume only after unit economics hold."],"Pilot 500 leads, 25% conversion and 80% completion at ₹4,000 contribution per completed order.","Calculate contribution and define scale or stop decisions.",{question:"The best launch sequence is?",choices:["Pilot, evidence gate, controlled scale, full scale","Full-scale launch, then measure","Paid campaign before validation","Build all features"],answer:0})
    ],
    "Scaling Systems": [
      authoredLesson("Repeatability and operating systems","Advanced","Scale only after demand, delivery and financial processes become repeatable.",["Standardise the customer promise and service process.","Create management systems for supply, quality and finance.","Automate only stable processes.","Measure key ratios across locations.","Control complexity before expanding categories."],"A 10-city expansion doubles professionals, but quote time, cancellation and contribution vary by city.","Define standard work, city metrics and stop rules.",{question:"The first condition for scaling is?",choices:["Repeatable demand and delivery economics","A large headcount","A national launch","A single high month"],answer:0}),
      authoredLesson("Governance and growth constraints","Advanced","Balance growth with cash, quality, supply and regulatory constraints.",["Calculate cash need and runway for each stage.","Assign explicit risk ownership.","Use a weekly operating dashboard.","Constrain growth by the most expensive or lowest-quality resource.","Preserve founder or management decision capacity."],"A company needs ₹80 lakh working capital for 30-day growth but has ₹50 lakh runway.","Sequence growth and financing or reduce customer concentration.",{question:"If working capital exceeds available cash, the correct action is?",choices:["Slow growth or improve collection and financing","Maximise GMV","Ignore runway","Hire proportionally"],answer:0})
    ]
  }
};
*/

/*
const pillarAuthoredEnrichment = {
  2: {
    "Financial Statements":[
      authoredLesson("P&L and cash conversion","Beginner","Link profit, cash flow and balance-sheet movement.",["Revenue, profit and cash occur in different periods.","Receivables, inventory and payables explain the cash gap.","Free cash flow subtracts maintenance and growth capex from operating cash.","Reconcile net profit to operating cash.","Amazon's and Zomato's public accounts show that growth investment may precede cash returns."],"A ₹100 crore revenue business earns ₹15 crore profit, adds ₹20 crore receivables and spends ₹4 crore capex.","Prepare P&L, cash and balance-sheet movements and state whether growth is cash-generative.",{question:"Revenue growth with faster receivable growth is likely to?",choices:["Consume operating cash","Improve operating cash","Remove debt","Increase inventory automatically"],answer:0}),
      authoredLesson("Financial-quality red flags","Intermediate","Detect weak accounting quality and distinguish growth from sustainability.",["Compare receivable and inventory growth with revenue growth.","Read annual reports, cash-flow statements and segment disclosures.","Large non-cash charges require reconciliation.","Debt growth should be compared with operating cash generation.","Accounting quality is a risk screen, not a fraud conclusion."],"Revenue grows 30% while receivables grow 60%; a ₹300 crore base requires a ₹180 crore-like receivable increase.","Create a 5-item financial-quality scorecard using dated public filings.",{question:"The strongest red flag is?",choices:["Receivables grow faster than revenue and collection weakens","Revenue grows moderately","Debt is disclosed","Capex is disclosed"],answer:0})
    ],
    "Unit Economics":[
      authoredLesson("Contribution by completed order","Beginner","Separate GMV, revenue, variable cost and contribution.",["Use completed order value, not leads or GMV.","Subtract payout, refunds, payments and fulfilment variable costs.","Test contribution after service incentives.","₹25,000 × (1 − 65% − 12%) = ₹5,750 contribution.","A positive GMV growth rate can coexist with negative incremental contribution."],"₹25,000 AOV − ₹16,250 payout − ₹3,000 variable cost − ₹1,500 discounts = ₹4,250.","Calculate break-even orders for ₹15 lakh fixed cost and ₹5 lakh marketing spend.",{question:"A ₹25,000 order with ₹16,250 payout and ₹3,000 variable cost has?",choices:["₹5,750 contribution","₹8,750 contribution","₹16,250 contribution","₹22,000 contribution"],answer:0}),
      authoredLesson("CAC, payback and cohorts","Advanced","Evaluate acquisition cost with repeat contribution and cash timing.",["CAC is acquisition spend divided by new retained customers.","Payback equals CAC divided by monthly contribution.","A 6-month payback can stress cash if collection takes longer.","Cohorts reveal source, city and service quality differences.","Low CAC is not sufficient if repeat contribution is low."],"₹1,000 CAC and ₹300 month-1 plus ₹200 monthly contribution gives 3.33-month payback under simple arithmetic.","Compare paid and organic cohorts across 90 days.",{question:"Why is a simple revenue payback insufficient?",choices:["Contribution and cash timing may differ","Revenue is never useful","CAC is irrelevant","Payback is always one month"],answer:0})
    ],
    "Forecasting":[
      authoredLesson("Bottom-up operating forecast","Intermediate","Forecast from leads, conversion, AOV and cost drivers.",["Forecast units and rates before revenue.","Segment by city, service and channel.","Reconcile demand with professional capacity.","Include downside, base and upside assumptions.","Use formula-linked cells rather than a single growth percentage."],"10,000 × 20% × ₹25,000 = ₹5 crore GMV; 12,000 × 18% × ₹26,000 = ₹5.616 crore.","Build a 12-month forecast and identify the largest profit driver.",{question:"The most actionable forecast is?",choices:["Driver-linked and capacity-reconciled","A single growth percentage","A 10-year trend","A best-case only"],answer:0}),
      authoredLesson("Sensitivity and breakpoints","Advanced","Find the values at which a strategy becomes uneconomic.",["Change one driver and linked groups of drivers.","Set decision thresholds.","Use conversion, price or cost breakpoints.","Include capacity and execution constraints.","Do not infer probability from a base case."],"₹25,000 AOV, 23% variable cost and ₹15 lakh fixed cost require 780 completed orders before marketing.","Calculate conversion thresholds for a ₹15 lakh campaign.",{question:"The best sensitivity output is?",choices:["A threshold table tied to action","A single forecast row","An unexplained chart","A 20% margin assumption"],answer:0})
    ],
    "Pricing":[
      authoredLesson("Willingness to pay and cost-to-serve","Intermediate","Set price from customer value, direct cost and alternatives.",["Segment by urgency, complexity and frequency.","Cost-to-serve differs by geography and service mix.","Test elasticity in a controlled pilot.","Measure conversion, cancellation and contribution.","A higher price is not successful if contribution falls."],"A ₹25,000 painting job with 70% conversion contributes ₹5,750; a ₹27,500 price with 62% conversion requires recalculation after payout and variable cost.","Compare two price points across contribution and repeat.",{question:"A price increase is attractive when?",choices:["Incremental contribution remains positive after all effects","GMV rises","Competitors do not react","Margin rises alone"],answer:0}),
      authoredLesson("Promotion economics","Advanced","Measure incremental margin and cannibalisation.",["Track redemption and repeat behaviour.","A discount may subsidise customers who would pay.","Break-even orders equal promotion cost divided by incremental contribution.","Subtract fulfilment and support cost.","Predefine a campaign stop rule."],"₹8 lakh promotion produces 400 discounted orders; at ₹1,500 contribution and 30% cannibalisation, incremental contribution is ₹420,000.","Calculate net profit and a stop threshold.",{question:"₹8 lakh promotion and ₹1,500 incremental contribution require?",choices:["534 net incremental orders","400 orders","1,000 orders","1,200 orders"],answer:0})
    ],
    "Capital Allocation":[
      authoredLesson("Incremental cash and hurdle rates","Advanced","Rank investments using incremental cash, risk and reversibility.",["Compare incremental benefit and every implementation cost.","Use a risk-adjusted hurdle.","Include payback and strategic value.","Staged investment creates option value.","Do not compare irreversibles on first-year ROI alone."],"₹15 lakh investment must generate at least ₹3.75 lakh annual contribution for 25% simple ROI before risk.","Allocate capital across growth, supply and conversion.",{question:"A strong capital case includes?",choices:["Incremental cash, time, risk and reversibility","Only revenue growth","Only accounting margin","Only competitor response"],answer:0}),
      authoredLesson("Capital rationing and sequencing","Advanced","Allocate a constrained portfolio and protect evidence.","["Use gates for evidence, contribution and capacity.","Fund the highest risk-adjusted benefit.","Predefine stop criteria.","Cash constraints can slow a positive project.","Sequence pilots before fixed investment."],"Three pilots cost ₹5 lakh, ₹6 lakh and ₹4 lakh but only ₹10 lakh is available.","Choose a portfolio and create 30/60/90-day release gates.",{question:"A phased investment is often stronger because?",choices:["It creates evidence while reducing irreversible downside","It always yields less","It avoids measurement","It eliminates competition"],answer:0})
    ]
  },
  3: {
    "Excel for Decision Models":[
      authoredLesson("Model structure and auditability","Beginner","Build transparent inputs, calculations and outputs.",["Separate inputs, calculations and outputs.","Use consistent units and named ranges.","Validate data types and ranges.","Reconcile totals to source data.","A model is useful only if it changes a decision."],"10,000 leads × 20% × ₹25,000 = ₹5 crore GMV.","Build a sensitivity table for 10,000–15,000 leads and 15–25% conversion.",{question:"The best model structure has?",choices:["Inputs, calculations and outputs","One merged sheet","A result only","A screenshot"],answer:0}),
      authoredLesson("Scenarios and breakpoints","Intermediate","Test assumptions and control linked scenarios.",["Use scenario cells rather than overwritten formulas.","Test one-way and linked cases.","Display thresholds and stop rules.","Check circular references and negative capacity.","Record confidence for each case."],"A ₹15 lakh campaign has ₹6,250 contribution per order and 240 break-even orders.","Create a 3×3 AOV/conversion table.",{question:"The best scenario control preserves?",choices:["Original assumptions and switchable cases","One best case","Formatting over formulas","Probability without evidence"],answer:0})
    ],
    "SQL for Business Questions":[
      authoredLesson("Grain, joins and funnel metrics","Beginner","Answer a funnel question with correct table grain.",["Choose the unit: lead, contact, booking or completion.","Join stable keys, not text names.","Filter before aggregation.","Count distinct user or order IDs correctly.","Reconcile with the source dashboard."],"20,000 leads, 14,000 contacts, 7,000 quotes, 3,500 bookings and 3,150 completions.","Write the join and funnel conversion query.",{question:"A booking-to-completion denominator is?",choices:["Bookings in the same cohort","All website sessions","All leads","All professionals"],answer:0}),
      authoredLesson("Retention cohorts","Advanced","Measure repeat behavior without mixing acquisition and activity cohorts.",["Assign each customer to first-purchase month.","Count by month offset.","Keep observation windows stable.","Report repeat orders and repeat contribution.","Segment by source and city."],"A January cohort of 1,000 customers has 600 repeat in month 2.","Build a 6-month cohort table.",{question:"The strongest cohort uses?",choices:["First-purchase month and stable windows","Latest login only","All users by activity","Website traffic"],answer:0})
    ],
    "KPI Frameworks":[
      authoredLesson("Driver trees","Intermediate","Link outcome KPIs to actionable leading indicators.",["Start with contribution, cash or retention.","Add drivers and segment controls.","Separate leading and lagging metrics.","Assign owners and cadence.","Avoid metrics that reward quality reduction."],"GMV = leads × conversion × AOV; contribution further adjusts variable cost.","Create a 7-metric painting driver tree.",{question:"A good leading indicator for contribution is?",choices:["Qualified volume and conversion with quality controls","Only GMV","Only NPS","Only employees"],answer:0}),
      authoredLesson("Target design","Advanced","Define targets that resist gaming.",["Specify numerator, denominator, grain and source.","Use ranges and thresholds.","Pair outcome and balancing metrics.","Set review cadence.","Publish definitions before incentives."],"Target 85% on-time completion; balancing metric cancellation below 5%.","Build a 30-day hub scorecard.",{question:"Why pair speed with cancellation?",choices:["To prevent quality degradation","To duplicate speed","To hide speed","To maximise volume"],answer:0})
    ],
    "Cohort and Funnel Analysis":[
      authoredLesson("Funnel attribution","Intermediate","Diagnose volume leakage by stage and segment.",["Calculate volume and conversion at each stage.","Use a fixed acquisition cohort.","Compare channel and city.","A 5-point overall loss may be severe in one segment.","Track source quality and fulfilment quality."],"20,000 × 70% × 50% × 70% × 90% = 4,410 completions.","Model 5-point quote and completion improvements.",{question:"A 5-point improvement should be measured as?",choices:["Incremental completed orders","Automatic GMV increase","Employee increase","Page views"],answer:0}),
      authoredLesson("Retention and repeat value","Advanced","Separate repeat behavior from one-time growth.",["Measure 30, 60 and 90-day repeat.","Compare repeat rate with repeat contribution.","Use consistent cohort denominations.","Exclude reactivation unless specified.","Segment by acquisition channel."],"1,000 customers × 30% repeat × ₹800 repeat contribution = ₹240,000.","Calculate 90-day cohort value.",{question:"300 repeat customers × ₹800 equals?",choices:["₹240,000","₹300,000","₹800","₹80,000"],answer:0})
    ],
    "Dashboards":[
      authoredLesson("Decision dashboard design","Intermediate","Build dashboards that trigger action.",["Show outcome, 3–5 drivers and balancing indicators.","Place exceptions first.","Show source and date.","Avoid decorative charts.","Assign owner and action."],"A hub dashboard shows leads, conversion, orders, AOV and contribution.","Create green, amber and red thresholds.",{question:"A strong dashboard tile includes?",choices:["Metric, threshold, source and owner","Only a chart","Only annual revenue","Only animation"],answer:0}),
      authoredLesson("Anomaly review","Advanced","Turn variance into diagnosis and action.",["Start with the largest economic variance.","Validate data completeness.","Compare target and prior period.","Test hypotheses.","Close with owner and date."],"GMV misses plan by ₹50 lakh: ₹30 lakh conversion, ₹15 lakh AOV and ₹5 lakh leads.","Create a 7-day evidence plan.",{question:"Review sequence should be?",choices:["Variance, data, hypotheses, action","Opinion, chart, presentation","Every metric equally","Root cause before validation"],answer:0})
    ]
  },
  4: {
    "Case Interview Structures":[
      authoredLesson("Decision statement and issue tree","Beginner","Convert a prompt into a decision and MECE structure.",["Repeat the decision and success metric.","Build branches tied to economics.","Start with the highest-impact hypothesis.","Name evidence for each branch.","Close with recommendation and risk."],"Profit fell ₹20 crore: revenue fell ₹50 crore while cost fell ₹30 crore.","Create a four-branch profit structure.",{question:"The best opening is?",choices:["Clarify decision and success metric","Copy a framework","Ask for the CEO preference","Choose a chart"],answer:0}),
      authoredLesson("Synthesis and takeaway","Intermediate","Communicate implications, not framework labels.",["Lead with recommendation.","Give 2–4 ranked reasons.","Quantify each finding.","Pre-empt a serious objection.","Use a 60-second synthesis."],"Demand is 2 million homes × 8% repaint × ₹30,000 = ₹480 crore.","Write one recommendation and one risk.",{question:"An executive conclusion includes?",choices:["Recommendation, impact, risk and action","Only framework recap","An unsupported opinion","Only data points"],answer:0})
    ],
    "Market Sizing":[
      authoredLesson("Top-down and bottom-up sizing","Beginner","Use independent estimates and reconcile assumptions.",["Top-down applies population filters.","Bottom-up applies customers × frequency × spend.","State assumptions and units.","Use ranges unless data supports precision.","Explain the reconciliation gap."],"12 million-city population × 3.5 people/home × 1.2% monthly repaint × ₹25,000 = ₹126 crore/month.","Estimate annual painting demand and compare methods.",{question:"Bottom-up sizing is strongest when?",choices:["Customer count, frequency and spend are measurable","A large TAM table exists","No segment is defined","GMV is assumed"],answer:0}),
      authoredLesson("SAM and SOM","Advanced","Translate market potential into realistically obtainable revenue.",["SAM is serviceable; SOM is obtainable.","Subtract inaccessible geography and supply.","Apply staged penetration.","Reconcile with capacity and CAC.","Update ranges as evidence arrives."],"₹1,200 crore SAM × 2% penetration × 15% contribution = ₹3.6 crore platform contribution.","Calculate 1%, 3% and 5% SOM cases.",{question:"SOM differs from SAM because?",choices:["It applies access and capacity constraints","It is always larger","It excludes customers","It equals TAM"],answer:0})
    ],
    "Profitability Cases":[
      authoredLesson("Profit bridge","Intermediate","Diagnose profit change through price, volume, mix and cost.",["Write the profit equation.","Separate arithmetic effects from causes.","Use contribution, not only revenue.","Rank by magnitude and controllability.","Link each finding to an action."],"Revenue falls ₹60 lakh, contribution ₹24 lakh and fixed cost rises ₹6 lakh: profit falls ₹30 lakh.","Allocate the decline and recommend actions.",{question:"₹24 lakh contribution decline plus ₹6 lakh fixed-cost rise means?",choices:["₹30 lakh profit decline","₹18 lakh decline","₹24 lakh decline","₹36 lakh increase"],answer:0}),
      authoredLesson("Margin improvement","Advanced","Improve margin without destroying quality or retention.",["Do not cut customer-value costs.","Test unit cost and service mix.","Compare short and long-term margin.","Stress-test conversion and cancellation.","Sequence low-risk actions."],"Payout cut 3 points adds ₹750 per ₹25,000 order but repeat may fall 10 points.","Design a margin plan with guardrails.",{question:"A strong margin action is?",choices:["Positive contribution with quality retained","Lowest cost at any expense","Highest headline margin","Least measurement"],answer:0})
    ],
    "Executive Communication":[
      authoredLesson("Pyramid principle","Intermediate","Lead with an answer and rank supporting reasons.",["Top line is recommendation.","Second line is ranked reasons.","Third line is evidence.","Use one takeaway per slide.","Address one serious objection."],"Recommend a 5-city, 90-day pilot because conversion is unproven but supply exists.","Rewrite an analysis in 60 seconds.",{question:"An executive summary starts with?",choices:["Recommendation and decision","Full method","A data table","Framework labels"],answer:0}),
      authoredLesson("Decision memo","Advanced","Turn analysis into owners, gates and dates.",["State decision and options.","Record assumptions and confidence.","Specify 30/60/90-day milestones.","Separate reversible and irreversible actions.","Define success and stop metrics."],"A city pilot needs ₹10 lakh, 8 professionals and 15% conversion threshold.","Write a memo with scale/stop gate.",{question:"A 90-day plan requires?",choices:["Owner, metric, gate and stop rule","Only a launch date","Only a budget","A list of tasks"],answer:0})
    ],
    "Commercial Due Diligence":[
      authoredLesson("Customer and market evidence","Intermediate","Validate growth claims using cohorts, concentration and primary evidence.",["Check whether growth comes from market or share.","Segment customers and contracts.","Verify concentration and churn.","Compare management claims to external evidence.","Separate TAM from contracted demand."],"Revenue grows 40%; bottom customers deliver 70% and churn 30% annually.","Build a diligence scorecard.",{question:"The strongest market evidence includes?",choices:["Repeat cohorts and independent customer evidence","Management forecast alone","Topline CAGR","Social media"],answer:0}),
      authoredLesson("Integration and synergy risk","Advanced","Test whether synergies survive delivery and operating risk.",["Reconcile acquired contribution and cash.","Identify duplicate and stranded capacity.","Assess customer, professional and regulatory dependencies.","Model stand-alone and downside cases.","Set price and timing ranges."],"Target adds ₹12 crore contribution and ₹8 crore cost, then integration adds ₹3 crore fixed cost.","Calculate net synergy and failure threshold.",{question:"A synergy should be included only if?",choices:["It has an owner, date and realistic delivery","It is announced in a presentation","It equals 20% revenue","It is outside control"],answer:0})
    ]
  },
  5: {
    "High-Performance Teams":[
      authoredLesson("Outcome roles and decision rights","Beginner","Align team members around outcomes and authority.",["Define one accountable owner.","Clarify advisor, implementer and approver roles.","Create a definition of done.","Match capacity to priority.","Review leading indicators weekly."],"A painting hub has 10,000 leads and 20% conversion.","Write RACI and a 30-day target.",{question:"The best team structure has?",choices:["One owner and clear decision rights","One group responsible for everything","Only annual goals","No stop rules"],answer:0}),
      authoredLesson("Feedback and capability","Intermediate","Improve performance through standards and practice.",["Set observable behavior.","Explain impact.","Use deliberate practice.","Protect psychological safety.","Track error and capability."],"Completion quality rises 82% to 90% after checklist calibration.","Design a coaching cycle.",{question:"Strong feedback includes?",choices:["Behavior, impact and next action","Only personality criticism","Only a rating","No measurable expectation"],answer:0})
    ],
    "Stakeholder Management":[
      authoredLesson("Stakeholder mapping","Intermediate","Map influence, interest and constraints before change.",["Identify decision maker and implementers.","Map impact and influence.","Tailor criteria to each stakeholder.","Record unresolved constraints.","Measure adoption."],"Product wants 50 cities; supply wants 10; finance requires payback.","Create a stakeholder plan.",{question:"Strong influence connects?",choices:["Stakeholder outcome to evidence and risk control","A generic vision","Authority alone","A spreadsheet dump"],answer:0}),
      authoredLesson("Cross-functional commitment","Advanced","Turn agreement into owned deliverables.",["Define deliverables, dates and assumptions.","Use a shared calendar.","Escalate on schedule.","Record decisions.","Review dependencies."],"Product changes in 10 days, supply trains in 14 and operations measures 90-day retention.","Create a RAID log.",{question:"A written decision creates?",choices:["Shared facts, owner and escalation rules","No disagreement","No need for execution","A guaranteed forecast"],answer:0})
    ],
    "Operational Excellence":[
      authoredLesson("Standard work","Intermediate","Reduce process variation while preserving quality.",["Observe the current process.","Use checklists and exception triggers.","Measure cycle time and rework.","Control before automate.","Preserve judgment for exceptions."],"Quote time averages 8 hours; 10% take 30 hours.","Define standard work and exception queue.",{question:"A process metric includes?",choices:["Cycle time, defect and outcome","Only speed","Only utilization","Only cost"],answer:0}),
      authoredLesson("Continuous improvement","Advanced","Remove recurring waste with controlled experiments.",["Define baseline and bottleneck.","Change one variable.","Compare control and test.","Scale after repeat results.","Document failed tests."],"A 2-hour quote process reduces cancellation from 15% to 12% across 500 orders.","Calculate avoided cancellations.",{question:"A strong pilot result includes?",choices:["Measured outcome, confidence and scale threshold","Team preference","Modern appearance","Activity count"],answer:0})
    ],
    "Change Management":[
      authoredLesson("Adoption and behavior","Intermediate","Design change around incentives, capability and friction.",["Describe behavior change.","Map friction and capability.","Pilot with champions.","Measure adoption and outcome.","Reward the desired behavior."],"CRM changes add 8 minutes but improve lead quality.","Calculate whether time saved exceeds the cost.",{question:"A change KPI includes?",choices:["Adoption and economic outcome","Training attendance only","Presentation attendance","Policy publication"],answer:0}),
      authoredLesson("Resistance and rollout","Advanced","Use staged rollout and rollback criteria.",["Resistance may reflect incentives or distrust.","Segment readiness.","Pilot, learn and adjust.","Protect critical service levels.","Define rollback thresholds."],"A rollout to 10% hubs requires completion above 92%.","Create scale and rollback gates.",{question:"Rollback thresholds help?",choices:["Limit downside and make stop objective","Guarantee success","Hide risk","Replace testing"],answer:0})
    ],
    "Conflict and Negotiation":[
      authoredLesson("Interest-based negotiation","Intermediate","Trade terms around interests rather than fixed positions.",["Clarify interests and constraints.","Create options before commitment.","Use objective criteria.","Trade across issues.","Document terms."],"Payout rises ₹200 if on-time completion exceeds 95%.","Negotiate an incentive and measurement period.",{question:"A good negotiation improves?",choices:["Both parties' measurable interests","Only the strongest party","One concession","A vague promise"],answer:0}),
      authoredLesson("BATNA and agreement value","Advanced","Choose agreements using alternatives and risk-adjusted value.",["Estimate BATNA and reservation point.","Compare total value and reversibility.","Avoid value-destroying compromise.","Prepare authority limits.","Escalate after interests are clear."],"Current partner reliability is 95%; BATNA is 85% at lower cost.","Choose an agreement and test threshold.",{question:"Negotiation should use?",choices:["BATNA-adjusted value and risk","Asking for maximum discount","Splitting the difference","A threat"],answer:0})
    ]
  },
  6: {
    "Opportunity Discovery":[
      authoredLesson("Pain, frequency and access","Beginner","Rank opportunities using customer pain and reachability.",["Score pain by frequency and consequence.","Define the beachhead segment tightly.","Use interviews and observed workarounds.","Reachability can beat TAM.","Rank pain × frequency × serviceability."],"Urgent repairs, planned renovations and commercial moves have different frequency and urgency.","Score three segments and choose one.",{question:"The strongest beachhead is?",choices:["Painful, frequent, reachable and valuable","Largest population","Most visible","Most funded competitor"],answer:0}),
      authoredLesson("Substitute and problem evidence","Advanced","Validate the problem and existing substitutes.",["Track time and money currently spent.","Ask for the last behavior.","Compare substitutes.","Observed action beats stated interest.","Explain the changed trade-off."],"Painting customers call five contractors and wait four days.","Build a substitute map and interview script.",{question:"A stronger signal than interest is?",choices:["Deposit, booking or repeat behavior","A social like","A survey","A competitor TAM"],answer:0})
    ],
    "Customer Validation":[
      authoredLesson("Interview and experiment design","Intermediate","Test hypotheses with non-leading questions and real actions.",["Ask for past behavior.","Avoid hypothetical purchase questions.","Predefine success and failure.","Triangulate behavior and economics.","Keep the sample segment stable."],"Landing page interest may be 40% but only 12% complete a booking.","Define an experiment threshold.",{question:"The strongest validation is?",choices:["A real customer action","Positive opinion","Long interview count","Follower count"],answer:0}),
      authoredLesson("Willingness to pay and retention","Advanced","Measure whether customers pay and repeat sustainably.",["Separate free interest from paid action.","Compare cohort channel and discount.","Track refund and churn.","Deposits are stronger evidence.","Do not scale discount-only repeat."],"100 pilots at ₹2,000 yield 60 repeat bookings at ₹500 contribution.","Calculate contribution and maximum CAC.",{question:"60 repeat × ₹500 contribution equals?",choices:["₹30,000","₹60,000","₹200,000","₹100,000"],answer:0})
    ],
    "Business Model Design":[
      authoredLesson("Value proposition and economic logic","Beginner","Link customer value to revenue and cost.",["Name customer, problem and substitute.","Define capture mechanism.","List critical resources.","Follow one transaction end to end.","Avoid features that raise cost."],"A premium offer earns ₹5,000 contribution and spends ₹2,000 CAC.","Calculate repeat threshold for sustainability.",{question:"Value proposition differs from revenue because?",choices:["It defines customer value; revenue defines capture","It controls cost only","They are identical","It is always highest price"],answer:0}),
      authoredLesson("MVP and stop rules","Advanced","Test the critical customer and economics hypothesis.",["An MVP is a hypothesis test.","Predefine success and failure.","Include demand and fulfilment.","Avoid fixed cost before repeat evidence.","Document learning."],"A local model targets ₹1,500 contribution and ₹1,000 CAC.","Stop below repeat or capacity thresholds.",{question:"An MVP is complete when?",choices:["It tests critical customer and economics","It has every feature","It has a polished brand","It receives media"],answer:0})
    ],
    "Go-to-Market":[
      authoredLesson("Channel-customer fit","Intermediate","Choose channels by CAC, quality and control.",["Each channel produces different customer quality.","Measure landed CAC and 90-day contribution.","Direct sales fit high-ticket offers.","Marketplaces reduce control.","Scale after unit economics hold."],"Paid search: 30 bookings × ₹3,000 contribution for ₹150,000 spend.","Compare with referral spending ₹80,000 for 40 bookings.",{question:"Low CAC is not enough if?",choices:["Repeat contribution and quality are weak","Revenue is positive","The channel is fast","It has traffic"],answer:0}),
      authoredLesson("Launch and scaling gates","Advanced","Pilot a small cohort before scaling channel volume.",["Choose a geographic or customer cohort.","Set acquisition, quality and retention gates.","Reserve controlled capacity.","Stop if a gate fails.","Scale only after repeat economics."],"500 leads, 25% conversion and 80% completion at ₹4,000 contribution.","Calculate contribution and define scale or stop gates.",{question:"The best launch sequence is?",choices:["Pilot, evidence gate, controlled scale","Full scale first","Paid campaign before validation","Build every feature"],answer:0})
    ],
    "Scaling Systems":[
      authoredLesson("Repeatability and operating systems","Advanced","Scale only after demand and delivery become repeatable.",["Standardise customer promise and process.","Create supply, quality and finance systems.","Automate stable work.","Compare metrics across locations.","Control complexity."],"Ten cities double professional supply but vary in quote time and cancellation.","Define common metrics and stop rules.",{question:"The first condition for scaling is?",choices:["Repeatable demand and delivery economics","Large headcount","National launch","A single high month"],answer:0}),
      authoredLesson("Governance and growth constraints","Advanced","Balance growth with cash, quality and runway.",["Calculate working capital and runway.","Assign risk owners.","Use weekly operating dashboards.","Constrain growth by the most costly resource.","Protect decision capacity."],"₹80 lakh working capital is needed but ₹50 lakh cash is available.","Sequence financing or slow growth.",{question:"If working capital exceeds cash, the correct action is?",choices:["Slow growth or improve financing and collection","Maximise GMV","Ignore runway","Hire proportionally"],answer:0})
    ]
  }
};
*/

const pillarAuthoredEnrichment = {
  2: {
    "Financial Statements":[
      authoredLesson("P&L, balance sheet and cash linkage","Beginner","Link profit, cash and asset movement.",["Revenue and profit are period measures; operating cash measures actual settlement.","Receivables, inventory and payables explain the timing gap.","Free cash flow deducts maintenance and growth capex from operating cash.","Reconcile net profit to operating cash and net debt.","Public accounts should be dated and read with segment definitions."],"₹100 crore revenue, ₹85 crore operating cost and ₹15 crore P&L profit can coexist with cash absorption when receivables rise ₹20 crore.","Prepare a three-statement bridge and state whether growth is cash-generative.",{question:"₹25 crore receivables growth with ₹100 crore sales is likely to?",choices:["Consume operating cash","Improve operating cash","Eliminate debt","Reduce cost of sales"],answer:0}),
      authoredLesson("Financial-quality red flags","Intermediate","Detect weak accounting quality and distinguish growth from sustainability.",["Compare receivable and inventory growth with revenue growth.","Read annual reports, cash flow and segment disclosures.","Large non-cash charges need reconciliation.","Compare debt growth with operating cash generation.","Accounting quality is a risk screen, not a fraud conclusion."],"Revenue grows 30% while receivables grow 60%; a ₹300 crore revenue base can hide a much larger collection change.","Create a 5-item financial-quality scorecard using dated public filings.",{question:"The strongest red flag is?",choices:["Receivables grow faster than revenue","Revenue grows steadily","Debt is disclosed","Capex is disclosed"],answer:0})
    ],
    "Unit Economics":[
      authoredLesson("Contribution by completed order","Beginner","Separate GMV, revenue, variable cost and contribution.",["Use completed order value, not leads or GMV.","Subtract payout, refund, payment and fulfilment costs.","Separate contribution after payout from contribution after marketing.","₹25,000 × (1 − 65% − 12%) = ₹5,750 contribution.","Positive GMV growth can coexist with negative incremental contribution."],"₹25,000 AOV − ₹16,250 payout − ₹3,000 variable cost − ₹1,500 discounts = ₹4,250.","Calculate break-even orders for ₹15 lakh fixed cost and ₹5 lakh marketing.",{question:"A ₹25,000 order with ₹16,250 payout and ₹3,000 variable cost has?",choices:["₹5,750 contribution","₹8,750 contribution","₹16,250 contribution","₹22,000 contribution"],answer:0}),
      authoredLesson("CAC, payback and cohorts","Advanced","Evaluate acquisition cost with repeat contribution and cash timing.",["CAC is acquisition spend divided by retained new customers.","Payback equals CAC divided by monthly contribution.","A 6-month payback may stress cash if collection takes 12 months.","Cohorts reveal source, city and service-quality differences.","Low CAC is insufficient if repeat contribution is low."],"₹1,000 CAC, then ₹300 in month 1 and ₹200 monthly yields 3.33-month simple payback.","Compare paid and organic cohorts across 90 days.",{question:"A simple revenue payback can be misleading because?",choices:["Contribution and cash timing differ","Revenue is irrelevant","CAC is always zero","Payback is in years"],answer:0})
    ],
    "Forecasting":[
      authoredLesson("Bottom-up operating forecast","Intermediate","Forecast from leads, conversion, AOV and costs.",["Forecast units and rates before revenue.","Segment demand by city and channel.","Reconcile demand with professional capacity.","Include downside, base and upside assumptions.","Use linked formulas rather than a growth percentage."],"10,000 × 20% × ₹25,000 = ₹5 crore GMV; 12,000 × 18% × ₹26,000 = ₹5.616 crore.","Build a 12-month forecast and identify the largest profit driver.",{question:"The most actionable forecast is?",choices:["Driver-linked and capacity-reconciled","A single growth percentage","A 10-year trend","A best-case only"],answer:0}),
      authoredLesson("Sensitivity and breakpoints","Advanced","Find values at which a strategy becomes uneconomic.",["Change one driver and linked groups of drivers.","Set decision thresholds.","Use conversion, price or cost breakpoints.","Include capacity and execution constraints.","Do not infer probability from a base case."],"₹25,000 AOV, 23% variable cost and ₹15 lakh fixed cost require 780 completed orders before marketing.","Calculate conversion thresholds for a ₹15 lakh campaign.",{question:"The best sensitivity output is?",choices:["A threshold table tied to action","A single forecast row","An unexplained chart","A 20% margin assumption"],answer:0})
    ],
    "Pricing":[
      authoredLesson("Willingness to pay and cost-to-serve","Intermediate","Set price from customer value, cost and alternatives.",["Segment by urgency, complexity and frequency.","Cost-to-serve differs by geography and service mix.","Test elasticity in a controlled pilot.","Measure conversion, cancellation and contribution.","A higher price is not successful if contribution falls."],"A ₹25,000 painting job with 70% conversion yields ₹5,750 contribution only with stated payout and cost assumptions.","Compare ₹25,000 and ₹27,500 price points across conversion and cancellation.",{question:"A price increase is attractive when?",choices:["Incremental contribution remains positive","GMV rises","Competitors do not react","Margin rises alone"],answer:0}),
      authoredLesson("Promotion economics","Advanced","Measure incremental margin and cannibalisation.",["Track redemption and repeat behavior.","A discount may subsidise would-be full-price customers.","Break-even orders equal promotion cost divided by incremental contribution.","Subtract fulfillment and support cost.","Predefine a stop rule."],"₹8 lakh promotion produces 400 discounted orders; at ₹1,500 contribution and 30% cannibalisation, incremental contribution is ₹420,000.","Calculate net profitability and stop threshold.",{question:"₹8 lakh promotion and ₹1,500 contribution require?",choices:["534 net incremental orders","400 orders","1,000 orders","1,200 orders"],answer:0})
    ],
    "Capital Allocation":[
      authoredLesson("Incremental cash and hurdle rates","Advanced","Rank investments using incremental cash, risk and reversibility.",["Compare incremental benefit with implementation cost.","Use a risk-adjusted hurdle.","Include payback and strategic value.","Staged investment creates option value.","Do not compare irreversible projects on first-year ROI alone."],"₹15 lakh investment needs at least ₹3.75 lakh annual contribution for 25% simple ROI before risk.","Allocate ₹15 lakh across growth, supply and conversion.",{question:"A strong capital case includes?",choices:["Incremental cash, time, risk and reversibility","Only revenue growth","Only accounting margin","Only competitor response"],answer:0}),
      authoredLesson("Capital rationing and sequencing","Advanced","Allocate a constrained portfolio and protect evidence.",["Use evidence, contribution and capacity gates.","Fund the highest risk-adjusted benefit.","Predefine stop criteria.","Cash constraints can slow a positive project.","Sequence pilots before fixed investment."],"Three pilots cost ₹5 lakh, ₹6 lakh and ₹4 lakh but only ₹10 lakh is available.","Choose a portfolio and create 30/60/90-day gates.",{question:"A phased investment is stronger because?",choices:["It creates evidence while reducing irreversible downside","It always yields less","It avoids measurement","It eliminates competition"],answer:0})
    ]
  },
  3: {
    "Excel for Decision Models":[
      authoredLesson("Model structure and auditability","Beginner","Build transparent inputs, calculations and outputs.",["Separate inputs, calculations and outputs.","Use consistent units.","Validate ranges and data types.","Reconcile output totals to source data.","A model is useful only if it changes a decision."],"10,000 leads × 20% × ₹25,000 = ₹5 crore GMV.","Build a sensitivity table for 10,000–15,000 leads and 15–25% conversion.",{question:"The best model structure has?",choices:["Inputs, calculations and outputs","One merged sheet","A result only","A screenshot"],answer:0}),
      authoredLesson("Scenarios and breakpoints","Intermediate","Test assumptions and control linked scenarios.",["Use scenario switches rather than overwritten formulas.","Test one-way and linked cases.","Display thresholds and stop rules.","Check capacity and circular references.","Record confidence for each case."],"₹15 lakh campaign, ₹6,250 contribution per order and 240 break-even orders.","Create a 3×3 AOV/conversion table.",{question:"The best scenario control preserves?",choices:["Original assumptions and switchable cases","Only a best case","Formatting over formulas","Probability without evidence"],answer:0})
    ],
    "SQL for Business Questions":[
      authoredLesson("Grain, joins and funnel metrics","Beginner","Answer a funnel question with correct table grain.",["Choose lead, contact, booking or completion as the grain.","Join stable keys, not text names.","Filter before aggregation.","Count distinct user or order IDs.","Reconcile the result to a source dashboard."],"20,000 leads, 14,000 contacts, 7,000 quotes, 3,500 bookings and 3,150 completions.","Write the join and funnel conversion query.",{question:"A booking-to-completion denominator is?",choices:["Bookings in the same cohort","All website sessions","All leads","All professionals"],answer:0}),
      authoredLesson("Retention cohorts","Advanced","Measure repeat behavior without mixing acquisition and activity cohorts.",["Assign customers to first-purchase month.","Count by month offset.","Keep observation windows stable.","Report repeat orders and repeat contribution.","Segment by source and city."],"A January cohort of 1,000 customers has 600 repeats in month 2.","Build a 6-month cohort table.",{question:"The strongest cohort uses?",choices:["First-purchase month and stable windows","Latest login only","All users by activity","Website traffic"],answer:0})
    ],
    "KPI Frameworks":[
      authoredLesson("Driver trees","Intermediate","Link outcomes to actionable leading indicators.",["Start with contribution, cash or retention.","Add drivers and segment controls.","Separate leading and lagging metrics.","Assign owner and cadence.","Avoid metrics that reward quality reduction."],"GMV = leads × conversion × AOV.","Create a 7-metric painting hub driver tree.",{question:"A good leading indicator for contribution is?",choices:["Qualified volume and conversion","Only GMV","Only NPS","Only employees"],answer:0}),
      authoredLesson("Target design","Advanced","Define targets that resist gaming.",["Specify numerator, denominator, grain and source.","Use ranges and thresholds.","Pair outcome and balancing metrics.","Set review cadence.","Publish definitions before incentives."],"Target 85% on-time completion; balancing cancellation below 5%.","Build a 30-day hub KPI scorecard.",{question:"Why pair speed with cancellation?",choices:["To prevent quality degradation","To duplicate speed","To hide speed","To maximize volume"],answer:0})
    ],
    "Cohort and Funnel Analysis":[
      authoredLesson("Funnel attribution","Intermediate","Diagnose volume leakage by stage and segment.",["Calculate volume and conversion at every stage.","Use a fixed acquisition cohort.","Compare channel and city.","A 5-point overall loss can be severe in one segment.","Separate source quality and fulfillment quality."],"20,000 × 70% × 50% × 70% × 90% = 4,410 completions.","Model 5-point quote and completion improvements.",{question:"A 5-point improvement should be measured as?",choices:["Incremental completed orders","Automatic GMV increase","Employee increase","Page views"],answer:0}),
      authoredLesson("Retention and repeat value","Advanced","Separate repeat behavior from one-time growth.",["Measure 30, 60 and 90-day repeat.","Compare repeat rate with repeat contribution.","Use consistent cohort denominations.","Exclude reactivation unless specified.","Segment by acquisition channel."],"1,000 customers × 30% repeat × ₹800 contribution = ₹240,000.","Calculate 90-day cohort value.",{question:"300 repeat customers × ₹800 equals?",choices:["₹240,000","₹300,000","₹800","₹80,000"],answer:0})
    ],
    "Dashboards":[
      authoredLesson("Decision dashboard design","Intermediate","Build dashboards that trigger action.",["Show outcome, 3–5 drivers and balancing indicators.","Place exceptions first.","Show source and date.","Avoid decorative charts.","Assign owner and action."],"A hub dashboard shows leads, conversion, orders, AOV and contribution.","Create green, amber and red thresholds.",{question:"A strong dashboard tile includes?",choices:["Metric, threshold, source and owner","Only a chart","Only annual revenue","Only animation"],answer:0}),
      authoredLesson("Anomaly review","Advanced","Turn variance into diagnosis and action.",["Start with the largest economic variance.","Validate data completeness.","Compare target and prior period.","Test hypotheses.","Close with owner and date."],"GMV misses plan by ₹50 lakh: ₹30 lakh conversion, ₹15 lakh AOV and ₹5 lakh leads.","Create a 7-day evidence plan.",{question:"Review sequence should be?",choices:["Variance, data, hypotheses, action","Opinion, chart, presentation","Every metric equally","Root cause before validation"],answer:0})
    ]
  },
  4: {
    "Case Interview Structures":[
      authoredLesson("Decision statement and issue tree","Beginner","Convert a prompt into a decision and MECE structure.",["Repeat the decision and success metric.","Build branches tied to economics.","Start with the highest-impact hypothesis.","Name evidence for each branch.","Close with recommendation and risk."],"Profit fell ₹20 crore: revenue fell ₹50 crore while cost fell ₹30 crore.","Create a four-branch profit structure.",{question:"The best opening is?",choices:["Clarify decision and success metric","Copy a framework","Ask for CEO preference","Choose a chart"],answer:0}),
      authoredLesson("Synthesis and takeaway","Intermediate","Communicate implications, not framework labels.",["Lead with recommendation.","Give ranked reasons.","Quantify findings.","Pre-empt objections.","Use a 60-second synthesis."],"Demand is 2 million homes × 8% repaint × ₹30,000 = ₹480 crore.","Write one recommendation and one risk.",{question:"An executive conclusion includes?",choices:["Recommendation, impact, risk and action","Only framework recap","An unsupported opinion","Only data points"],answer:0})
    ],
    "Market Sizing":[
      authoredLesson("Top-down and bottom-up sizing","Beginner","Use independent estimates and reconcile assumptions.",["Top-down applies population filters.","Bottom-up applies customers × frequency × spend.","State units clearly.","Use ranges unless precision is supported.","Explain reconciliation gaps."],"12 million-city population × 3.5 people/home × 1.2% monthly repaint × ₹25,000 = ₹126 crore/month.","Estimate annual painting demand.",{question:"Bottom-up sizing is strongest when?",choices:["Customer count, frequency and spend are measurable","A large TAM table exists","No segment is defined","GMV is assumed"],answer:0}),
      authoredLesson("SAM and SOM","Advanced","Translate potential into realistically obtainable revenue.",["SAM is serviceable; SOM is obtainable.","Subtract inaccessible geography and supply.","Apply staged penetration.","Reconcile with capacity and CAC.","Update ranges as evidence arrives."],"₹1,200 crore SAM × 2% penetration × 15% contribution = ₹3.6 crore contribution.","Calculate 1%, 3% and 5% SOM cases.",{question:"SOM differs from SAM because?",choices:["It applies access and capacity constraints","It is always larger","It excludes customers","It equals TAM"],answer:0})
    ],
    "Profitability Cases":[
      authoredLesson("Profit bridge","Intermediate","Diagnose profit change through price, volume, mix and cost.",["Write the profit equation.","Separate arithmetic effects from causes.","Use contribution, not only revenue.","Rank effects by magnitude.","Link findings to actions."],"Revenue falls ₹60 lakh, contribution ₹24 lakh and fixed cost rises ₹6 lakh: profit falls ₹30 lakh.","Allocate the decline.",{question:"₹24 lakh contribution decline plus ₹6 lakh fixed cost means?",choices:["₹30 lakh profit decline","₹18 lakh decline","₹24 lakh decline","₹36 lakh increase"],answer:0}),
      authoredLesson("Margin improvement","Advanced","Improve margin without destroying quality or retention.",["Do not cut customer-value costs.","Test unit cost and mix.","Compare short and long-term margin.","Stress-test conversion and cancellation.","Sequence low-risk actions."],"Payout cut 3 points adds ₹750 per ₹25,000 order but repeat may fall.","Design a plan with guardrails.",{question:"A strong margin action is?",choices:["Positive contribution with quality retained","Lowest cost at any expense","Highest headline margin","Least measurement"],answer:0})
    ],
    "Executive Communication":[
      authoredLesson("Pyramid principle","Intermediate","Lead with an answer and rank supporting reasons.",["Top line is recommendation.","Second line is ranked reasons.","Third line is evidence.","Use one takeaway per slide.","Address one serious objection."],"Recommend a 5-city, 90-day pilot.","Rewrite an analysis in 60 seconds.",{question:"An executive summary starts with?",choices:["Recommendation and decision","Full method","A data table","Framework labels"],answer:0}),
      authoredLesson("Decision memo","Advanced","Turn analysis into owners, gates and dates.",["State decision and options.","Record assumptions and confidence.","Specify 30/60/90-day milestones.","Separate reversible actions.","Define success and stop metrics."],"A city pilot needs ₹10 lakh and 15% conversion.","Write a scale/stop gate memo.",{question:"A 90-day plan requires?",choices:["Owner, metric, gate and stop rule","Only launch date","Only budget","A task list"],answer:0})
    ],
    "Commercial Due Diligence":[
      authoredLesson("Customer and market evidence","Intermediate","Validate growth using cohorts, concentration and primary evidence.",["Check source of growth.","Segment customers and contracts.","Verify concentration and churn.","Compare claims to external evidence.","Separate TAM from contracted demand."],"Revenue grows 40%; one customer segment produces 70% and churns 30%.","Build a diligence scorecard.",{question:"The strongest market evidence includes?",choices:["Repeat cohorts and independent evidence","Management forecast alone","Topline CAGR","Social media"],answer:0}),
      authoredLesson("Integration and synergy risk","Advanced","Test whether synergies survive delivery risk.",["Reconcile acquired contribution and cash.","Identify duplicate capacity.","Assess customer and regulatory dependencies.","Model stand-alone and downside cases.","Set timing ranges."],"Target adds ₹12 crore contribution and ₹8 crore cost, then integration adds ₹3 crore.","Calculate net synergy and failure threshold.",{question:"A synergy should include?",choices:["Owner, date and realistic delivery","A presentation claim","20% of revenue","Outside control"],answer:0})
    ]
  },
  5: {
    "High-Performance Teams":[
      authoredLesson("Outcome roles and decision rights","Beginner","Align team members around outcomes and authority.",["Define one accountable owner.","Clarify advisor and approver roles.","Create a definition of done.","Match capacity to priority.","Review leading indicators weekly."],"A painting hub has 10,000 leads and 20% conversion.","Write RACI and a 30-day target.",{question:"The best team structure has?",choices:["One owner and clear decision rights","One group for everything","Only annual goals","No stop rules"],answer:0}),
      authoredLesson("Feedback and capability","Intermediate","Improve performance through standards and practice.",["Set observable behavior.","Explain impact.","Use deliberate practice.","Protect psychological safety.","Track error reduction."],"Completion quality rises 82% to 90% after calibration.","Design a coaching cycle.",{question:"Strong feedback includes?",choices:["Behavior, impact and next action","Personality criticism","Only a rating","No measurable expectation"],answer:0})
    ],
    "Stakeholder Management":[
      authoredLesson("Stakeholder mapping","Intermediate","Map influence, interest and constraints before change.",["Identify decision maker and implementers.","Map impact and influence.","Tailor criteria to stakeholders.","Record unresolved constraints.","Measure adoption."],"Product wants 50 cities; supply wants 10; finance requires payback.","Create a stakeholder plan.",{question:"Strong influence connects?",choices:["Stakeholder outcome to evidence and risk control","A generic vision","Authority alone","A spreadsheet dump"],answer:0}),
      authoredLesson("Cross-functional commitment","Advanced","Turn agreement into owned deliverables.",["Define deliverables and dates.","Use a shared calendar.","Escalate on schedule.","Record decisions.","Review dependencies."],"Product changes in 10 days, supply trains in 14 and operations measures retention.","Create a RAID log.",{question:"A written decision creates?",choices:["Shared facts, owner and escalation rules","No disagreement","No execution need","A guaranteed forecast"],answer:0})
    ],
    "Operational Excellence":[
      authoredLesson("Standard work","Intermediate","Reduce process variation while preserving quality.",["Observe the current process.","Use checklists and exception triggers.","Measure cycle time and rework.","Control before automate.","Preserve judgment for exceptions."],"Quote time averages 8 hours; 10% take 30 hours.","Define standard work and an exception queue.",{question:"A process metric includes?",choices:["Cycle time, defect and outcome","Only speed","Only utilization","Only cost"],answer:0}),
      authoredLesson("Continuous improvement","Advanced","Remove recurring waste with controlled experiments.",["Define baseline and bottleneck.","Change one variable.","Compare control and test.","Scale after repeat results.","Document failed tests."],"A 2-hour quote process reduces cancellation from 15% to 12%.","Calculate avoided cancellations.",{question:"A strong pilot result includes?",choices:["Measured outcome, confidence and scale threshold","Team preference","Modern appearance","Activity count"],answer:0})
    ],
    "Change Management":[
      authoredLesson("Adoption and behavior","Intermediate","Design change around incentives, capability and friction.",["Describe behavior change.","Map friction and capability.","Pilot with champions.","Measure adoption and outcome.","Reward desired behavior."],"CRM changes add 8 minutes but improve lead quality.","Calculate whether time saved exceeds cost.",{question:"A change KPI includes?",choices:["Adoption and economic outcome","Training attendance only","Presentation attendance","Policy publication"],answer:0}),
      authoredLesson("Resistance and rollout","Advanced","Use staged rollout and rollback criteria.",["Resistance may reflect incentives or distrust.","Segment readiness.","Pilot, learn and adjust.","Protect critical service levels.","Define rollback thresholds."],"A rollout to 10% hubs requires completion above 92%.","Create scale and rollback gates.",{question:"Rollback thresholds help?",choices:["Limit downside and make stop objective","Guarantee success","Hide risk","Replace testing"],answer:0})
    ],
    "Conflict and Negotiation":[
      authoredLesson("Interest-based negotiation","Intermediate","Trade terms around interests rather than positions.",["Clarify interests and constraints.","Create options before commitment.","Use objective criteria.","Trade across issues.","Document terms."],"Payout rises ₹200 if on-time completion exceeds 95%.","Negotiate an incentive and measurement period.",{question:"A good negotiation improves?",choices:["Both parties' measurable interests","Only the strongest party","One concession","A vague promise"],answer:0}),
      authoredLesson("BATNA and agreement value","Advanced","Choose agreements using alternatives and risk-adjusted value.",["Estimate BATNA and reservation point.","Compare total value and reversibility.","Avoid value-destroying compromise.","Prepare authority limits.","Escalate after interests are clear."],"Current partner reliability is 95%; BATNA is 85% at lower cost.","Choose an agreement and test threshold.",{question:"Negotiation should use?",choices:["BATNA-adjusted value and risk","Maximum discount","Splitting difference","A threat"],answer:0})
    ]
  },
  6: {
    "Opportunity Discovery":[
      authoredLesson("Pain, frequency and access","Beginner","Rank opportunities using customer pain and reachability.",["Score pain by frequency and consequence.","Define the beachhead segment.","Use interviews and workarounds.","Reachability can beat TAM.","Rank pain × frequency × serviceability."],"Urgent repairs, planned renovations and commercial moves differ in urgency.","Score three segments and choose one.",{question:"The strongest beachhead is?",choices:["Painful, frequent, reachable and valuable","Largest population","Most visible","Most funded competitor"],answer:0}),
      authoredLesson("Substitute and problem evidence","Advanced","Validate the problem and existing substitutes.",["Track time and money spent.","Ask for the last behavior.","Compare substitutes.","Observed action beats stated interest.","Explain the changed trade-off."],"Painting customers call five contractors and wait four days.","Build a substitute map and interview script.",{question:"A stronger signal than interest is?",choices:["Deposit, booking or repeat behavior","A social like","A survey","A competitor TAM"],answer:0})
    ],
    "Customer Validation":[
      authoredLesson("Interview and experiment design","Intermediate","Test hypotheses with non-leading questions and real actions.",["Ask for past behavior.","Avoid hypothetical purchase questions.","Predefine success and failure.","Triangulate behavior and economics.","Keep the sample stable."],"Landing page interest may be 40% but only 12% complete a booking.","Define an experiment threshold.",{question:"The strongest validation is?",choices:["A real customer action","Positive opinion","Long interview count","Follower count"],answer:0}),
      authoredLesson("Willingness to pay and retention","Advanced","Measure whether customers pay and repeat sustainably.",["Separate free interest from paid action.","Compare cohort channel and discount.","Track refund and churn.","Deposits are stronger evidence.","Do not scale discount-only repeat."],"100 pilots at ₹2,000 yield 60 repeat bookings at ₹500 contribution.","Calculate contribution and maximum CAC.",{question:"60 repeat × ₹500 contribution equals?",choices:["₹30,000","₹60,000","₹200,000","₹100,000"],answer:0})
    ],
    "Business Model Design":[
      authoredLesson("Value proposition and economic logic","Beginner","Link customer value to revenue and cost.",["Name customer, problem and substitute.","Define capture mechanism.","List critical resources.","Follow one transaction end to end.","Avoid cost-raising features."],"A premium offer earns ₹5,000 contribution and spends ₹2,000 CAC.","Calculate repeat threshold.",{question:"Value proposition differs from revenue because?",choices:["It defines customer value; revenue defines capture","It controls cost only","They are identical","It is always highest price"],answer:0}),
      authoredLesson("MVP and stop rules","Advanced","Test the critical customer and economics hypothesis.",["An MVP is a hypothesis test.","Predefine success and failure.","Include demand and fulfillment.","Avoid fixed cost before repeat evidence.","Document learning."],"A local model targets ₹1,500 contribution and ₹1,000 CAC.","Stop below repeat or capacity thresholds.",{question:"An MVP is complete when?",choices:["It tests critical customer and economics","It has every feature","It has polished brand","It receives media"],answer:0})
    ],
    "Go-to-Market":[
      authoredLesson("Channel-customer fit","Intermediate","Choose channels by CAC, quality and control.",["Each channel produces different customer quality.","Measure landed CAC and 90-day contribution.","Direct sales fit high-ticket offers.","Marketplaces reduce control.","Scale after unit economics hold."],"Paid search: 30 bookings × ₹3,000 contribution for ₹150,000 spend.","Compare with referral spending ₹80,000 for 40 bookings.",{question:"Low CAC is not enough if?",choices:["Repeat contribution and quality are weak","Revenue is positive","Channel is fast","It has traffic"],answer:0}),
      authoredLesson("Launch and scaling gates","Advanced","Pilot a small cohort before scaling volume.",["Choose geography or customer cohort.","Set acquisition, quality and retention gates.","Reserve controlled capacity.","Stop if a gate fails.","Scale after repeat economics."],"500 leads, 25% conversion and 80% completion at ₹4,000 contribution.","Calculate contribution and define scale or stop gates.",{question:"The best launch sequence is?",choices:["Pilot, evidence gate, controlled scale","Full scale first","Paid campaign before validation","Build every feature"],answer:0})
    ],
    "Scaling Systems":[
      authoredLesson("Repeatability and operating systems","Advanced","Scale only after demand and delivery become repeatable.",["Standardise customer promise and process.","Create supply, quality and finance systems.","Automate stable work.","Compare metrics across locations.","Control complexity."],"Ten cities double professional supply but vary in quote time and cancellation.","Define common metrics and stop rules.",{question:"The first condition for scaling is?",choices:["Repeatable demand and delivery economics","Large headcount","National launch","A single high month"],answer:0}),
      authoredLesson("Governance and growth constraints","Advanced","Balance growth with cash, quality and runway.",["Calculate working capital and runway.","Assign risk owners.","Use weekly operating dashboards.","Constrain growth by the costly resource.","Protect decision capacity."],"₹80 lakh working capital is needed but ₹50 lakh cash is available.","Sequence financing or slow growth.",{question:"If working capital exceeds cash, the correct action is?",choices:["Slow growth or improve financing and collection","Maximise GMV","Ignore runway","Hire proportionally"],answer:0})
    ]
  }
};

Object.entries(pillarAuthoredEnrichment).forEach(([pillarIndex,moduleDetails]) => {
  Object.entries(moduleDetails).forEach(([moduleTitle,lessons]) => {
    const module = curriculum[Number(pillarIndex)].modules.find(item => item.title === moduleTitle);
    if (module) module.lessons.push(...lessons);
  });
});

const lessonGuides = {
  "Business model anatomy": {
    takeaways:["A business model links a defined customer and problem to a deliverable value proposition.","Revenue, cost, distribution and capabilities must fit together operationally.","Treat the model as a set of testable choices, not a canvas to fill mechanically."],
    reading:[["Urban Company — official service marketplace","https://www.urbancompany.com/"],["Strategyzer — Business Model Canvas overview","https://www.strategyzer.com/library/the-business-model-canvas"]]
  },
  "Revenue models and revenue quality": {
    takeaways:["Transaction, subscription, commission and advertising models have different recurrence and cost implications.","GMV and revenue are not interchangeable; use the recognition basis of the business.","Assess revenue quality through predictability, frequency, margin and concentration."],
    reading:[["Eternal — investor information","https://www.eternal.com/investor-relations"],["Apple — investor relations and filings","https://investor.apple.com/"]]
  },
  "Cost structures and operating leverage": {
    takeaways:["Separate variable, fixed and step costs using a relevant operating range.","Contribution is available to cover fixed costs; it is not net profit.","Incremental growth is attractive only when contribution exceeds incremental acquisition and capacity cost."],
    reading:[["OpenStax — Principles of Managerial Accounting","https://openstax.org/details/books/principles-managerial-accounting"],["Urban Company — official site","https://www.urbancompany.com/"]]
  },
  "GMV, revenue and contribution": {
    takeaways:["GMV represents transaction value, not necessarily platform revenue.","Take rate translates GMV to a revenue estimate only when definitions align.","Contribution must include variable fulfilment, incentives and payment costs."],
    reading:[["Eternal — investor information","https://www.eternal.com/investor-relations"],["Urban Company — official site","https://www.urbancompany.com/"]]
  },
  "Two-sided market frictions": {
    takeaways:["A marketplace needs enough supply and demand density for fast, reliable matching.","More leads do not fix supply availability; more supply does not fix low utilisation.","Track conversion, fulfilment, cancellation, wait time and utilisation together."],
    reading:[["Urban Company — official marketplace","https://www.urbancompany.com/"],["Airbnb — investor relations","https://investors.airbnb.com/"]]
  },
  "Network effects and defensibility": {
    takeaways:["Indirect network effects must improve value for both marketplace sides.","Liquidity and match quality can matter more than gross user counts.","Density, trust and operational capabilities are more defensible than a user interface alone."],
    reading:[["Amazon — annual reports","https://ir.aboutamazon.com/annual-reports-and-proxies/default.aspx"],["Airbnb — annual reports and filings","https://investors.airbnb.com/financials/default.aspx"]]
  }
};

const defaultData = {
  sessions: [],
  cases: 0,
  guesstimates: 0,
  logs: [],
  scores: [],
  completedTopics: {},
  pillarProgress: pillars.map(() => 0),
  lessonProgress: {},
  assessmentAnswers: {},
  lessonNotes: {},
  caseDrafts: {},
  caseSubmissions: [],
  guesstimateAttempts: [],
  savedScenarios: [],
  mentorHistory: [],
  guesstimateBookmarks: [],
  guesstimateDrafts: {}
};

function loadSavedData() {
  const saved = localStorage.getItem("strategyOS");
  if (!saved) return structuredClone(defaultData);
  const parsed = JSON.parse(saved);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("Saved StrategyOS data has an invalid shape; it was not overwritten.");
  }
  const arrayFields = ["sessions","logs","scores","caseSubmissions","guesstimateAttempts","savedScenarios","mentorHistory","guesstimateBookmarks"];
  const objectFields = ["completedTopics","lessonProgress","assessmentAnswers","lessonNotes","caseDrafts","guesstimateDrafts"];
  if (arrayFields.some(key => parsed[key] !== undefined && !Array.isArray(parsed[key])) ||
      objectFields.some(key => parsed[key] !== undefined && (!parsed[key] || typeof parsed[key] !== "object" || Array.isArray(parsed[key])))) {
    throw new Error("Saved StrategyOS data has an invalid field; the original was not overwritten.");
  }
  return {
    ...structuredClone(defaultData),
    ...parsed,
    completedTopics: parsed.completedTopics || {},
    pillarProgress: Array.isArray(parsed.pillarProgress) ? parsed.pillarProgress : pillars.map(() => 0),
    lessonProgress: parsed.lessonProgress || {},
    assessmentAnswers: parsed.assessmentAnswers || {},
    lessonNotes: parsed.lessonNotes || {},
    caseDrafts: parsed.caseDrafts || {},
    caseSubmissions: Array.isArray(parsed.caseSubmissions) ? parsed.caseSubmissions : [],
    guesstimateAttempts: Array.isArray(parsed.guesstimateAttempts) ? parsed.guesstimateAttempts : [],
    savedScenarios: Array.isArray(parsed.savedScenarios) ? parsed.savedScenarios : [],
    mentorHistory: Array.isArray(parsed.mentorHistory) ? parsed.mentorHistory : [],
    guesstimateBookmarks: Array.isArray(parsed.guesstimateBookmarks) ? parsed.guesstimateBookmarks : [],
    guesstimateDrafts: parsed.guesstimateDrafts || {}
  };
}

let data;
let savedDataValid = true;
try {
  data = loadSavedData();
} catch (error) {
  console.error(error);
  savedDataValid = false;
  data = structuredClone(defaultData);
  window.addEventListener("DOMContentLoaded", () => {
    const warning = document.createElement("p");
    warning.className = "storage-warning";
    warning.textContent = "Saved data could not be read. It has not been overwritten; export or restore your backup before saving changes.";
    document.body.prepend(warning);
  });
}
const app = document.getElementById("app");
let currentView = "overview";

function save() {
  if (!savedDataValid) {
    showNotice("Changes were not saved because the existing data could not be safely read.", "error");
    return;
  }
  try {
    data.updatedAt = new Date().toISOString();
    localStorage.setItem("strategyOS", JSON.stringify(data));
    document.dispatchEvent(new CustomEvent("strategyos:saved"));
    persistIndexedDb(data).catch(error => {
      console.error("IndexedDB sync failed; the localStorage copy remains available.",error);
      showNotice("IndexedDB sync failed. Your browser's localStorage copy was saved.", "error");
    });
  } catch (error) {
    console.error("Could not save StrategyOS data.", error);
    showNotice("Could not save changes. Check browser storage availability.", "error");
  }
}
let strategyDbPromise;
function openStrategyDb() {
  if (!("indexedDB" in window)) return Promise.reject(new Error("IndexedDB is unavailable."));
  if (!strategyDbPromise) {
    strategyDbPromise = new Promise((resolve,reject) => {
      const request = indexedDB.open("strategyos-local",1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains("state")) request.result.createObjectStore("state",{keyPath:"id"});
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("Could not open the local database."));
    });
  }
  return strategyDbPromise;
}
function persistIndexedDb(snapshot) {
  return openStrategyDb().then(db => new Promise((resolve,reject) => {
    const transaction = db.transaction("state","readwrite");
    transaction.objectStore("state").put({id:"current",data:JSON.parse(JSON.stringify(snapshot))});
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error || new Error("Could not save local database state."));
    transaction.onabort = () => reject(transaction.error || new Error("Local database write was aborted."));
  }));
}
function readIndexedDb() {
  return openStrategyDb().then(db => new Promise((resolve,reject) => {
    const request = db.transaction("state","readonly").objectStore("state").get("current");
    request.onsuccess = () => resolve(request.result?.data || null);
    request.onerror = () => reject(request.error || new Error("Could not read the local database."));
  }));
}
function mergeSavedState(left,right) {
  const merged = {...left,...right};
  ["sessions","logs","caseSubmissions","guesstimateAttempts","savedScenarios","mentorHistory","guesstimateBookmarks"].forEach(key => {
    merged[key] = mergeUnique(left[key] || [],right[key] || []);
  });
  merged.scores = mergeScoreHistory(left.scores || [],right.scores || []);
  ["completedTopics","lessonProgress","assessmentAnswers","lessonNotes","caseDrafts","guesstimateDrafts"].forEach(key => {
    merged[key] = {...(right[key] || {}),...(left[key] || {})};
  });
  merged.pillarProgress = pillars.map((_,index)=>Math.max(Number(left.pillarProgress?.[index])||0,Number(right.pillarProgress?.[index])||0));
  merged.cases = Math.max(Number(left.cases)||0,Number(right.cases)||0);
  merged.guesstimates = Math.max(Number(left.guesstimates)||0,Number(right.guesstimates)||0);
  return merged;
}
function mergeScoreHistory(left,right) {
  let common = 0;
  while (common < left.length && common < right.length && left[common] === right[common]) common++;
  return common === Math.min(left.length,right.length)
    ? (left.length >= right.length ? [...left] : [...right])
    : [...left,...right.slice(common)];
}
async function initializeIndexedDb() {
  try {
    const indexedState = await readIndexedDb();
    if (indexedState && savedDataValid) data = mergeSavedState(data,indexedState);
    if (indexedState && !savedDataValid) data = mergeSavedState(defaultData,indexedState);
    if (savedDataValid) {
      await persistIndexedDb(data);
      localStorage.setItem("strategyOS",JSON.stringify(data));
    }
    document.dispatchEvent(new CustomEvent("strategyos:storage-ready"));
  } catch (error) {
    console.error("IndexedDB is unavailable; continuing with the existing localStorage data.",error);
    showNotice("Using browser localStorage because IndexedDB could not be opened.", "error");
  }
}
function showNotice(message, type = "success") {
  let notice = document.getElementById("app-notice");
  if (!notice) {
    notice = document.createElement("div");
    notice.id = "app-notice";
    notice.setAttribute("role", "status");
    document.body.appendChild(notice);
  }
  notice.className = `app-notice ${type}`;
  notice.textContent = message;
  clearTimeout(showNotice.timer);
  showNotice.timer = setTimeout(() => notice.remove(), 3500);
}
function createId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
function todayLabel(date = new Date()) {
  return new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short" }).format(new Date(date));
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" })[char]);
}

function render(view = "overview") {
  currentView = view;
  if (view !== "guesstimates" && guesstimateTimer) {
    clearInterval(guesstimateTimer);
    guesstimateTimer = null;
  }
  document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.view === view));
  const titles = { overview: "Good evening, Strategist.", learning: "Learning curriculum", cases: "Case Laboratory", guesstimates: "Guesstimate Arena", finance: "Financial Intelligence Lab", simulator: "Urban Company Simulator", companies: "Company Intelligence", skills: "Skills & Data", mentor: "Strategy Mentor", log: "Activity Log" };
  const labels = { overview: "DASHBOARD", learning: "DEVELOPMENT", cases: "PRACTICAL APPLICATION", guesstimates: "CONSULTING PRACTICE", finance: "DECISION TOOLS", simulator: "BUSINESS SIMULATION", companies: "RESEARCH LIBRARY", skills: "PERFORMANCE", mentor: "OFFLINE SUPPORT", log: "CONTINUOUS REVIEW" };
  document.getElementById("page-title").textContent = titles[view];
  document.getElementById("section-label").textContent = labels[view];
  app.innerHTML = "";
  app.appendChild(document.getElementById(`${view}-template`).content.cloneNode(true));
  if (view === "overview") renderOverview();
  if (view === "learning") renderLearning();
  if (view === "cases") renderCases();
  if (view === "guesstimates") renderGuesstimates();
  if (view === "log") renderLogs();
  if (view === "finance") renderFinance();
  if (view === "simulator") renderSimulator();
  if (view === "companies") renderCompanies();
  if (view === "skills") renderSkills();
  if (view === "mentor") renderMentor();
  updateSidebarProgress();
}

function renderOverview() {
  document.getElementById("stat-sessions").textContent = data.sessions.length;
  document.getElementById("stat-cases").textContent = Math.max((data.caseSubmissions || []).length,Number(data.cases)||0);
  document.getElementById("stat-guesstimates").textContent = Math.max((data.guesstimateAttempts || []).length,Number(data.guesstimates)||0);
  const scores = data.scores.filter(value => value !== null);
  document.getElementById("stat-score").textContent = scores.length ? (scores.reduce((a,b) => a+b,0) / scores.length).toFixed(1) : "—";
  document.getElementById("streak-count").textContent = calculateStreak();
  document.getElementById("sidebar-streak").textContent = `${calculateStreak()} day streak`;
  document.getElementById("pillar-list").innerHTML = pillars.map((pillar,index) =>
    `<div class="pillar-row"><span class="pillar-num">${String(index+1).padStart(2,"0")}</span><strong>${pillar[0]}</strong><div class="bar"><span style="width:${getPillarProgress(index)}%"></span></div><small>${getPillarProgress(index)}%</small></div>`
  ).join("");
  const totalLessons = curriculum.reduce((sum,pillar)=>sum+pillar.modules.reduce((subtotal,module)=>subtotal+module.lessons.length,0),0);
  const completedProgress = pillars.reduce((sum,_,index)=>{
    const lessonCount = curriculum[index].modules.reduce((count,module)=>count+module.lessons.length,0);
    return sum+getPillarProgress(index)*lessonCount;
  },0);
  document.getElementById("overall-progress").textContent = `${totalLessons ? Math.round(completedProgress/totalLessons) : 0}%`;
  const week = Array.from({length:7},(_,offset)=>{const date=new Date();date.setDate(date.getDate()-(6-offset));return date;});
  const dailyMinutes = week.map(date => (data.sessions||[]).filter(session=>new Date(session.date).toLocaleDateString("en-CA")===date.toLocaleDateString("en-CA")).reduce((sum,session)=>sum+Number(session.minutes||0),0));
  const maximum = Math.max(...dailyMinutes,1);
  document.getElementById("weekly-hours").textContent = `${(dailyMinutes.reduce((sum,value)=>sum+value,0)/60).toFixed(1)} hrs`;
  document.getElementById("weekly-chart").innerHTML = week.map((date,index)=>`<div class="chart-day"><div class="chart-track"><span style="height:${Math.max(dailyMinutes[index] ? 8 : 0,dailyMinutes[index]/maximum*100)}%"></span></div><small>${date.toLocaleDateString("en-IN",{weekday:"short"})}</small></div>`).join("");
  const recent = [...data.sessions].reverse().slice(0,4);
  document.getElementById("activity-list").innerHTML = recent.length ? recent.map((item,index) =>
    `<div class="activity-row"><span class="activity-dot"></span><div><strong>${escapeHtml(item.topic)}</strong><small>${escapeHtml(item.assignment)}</small></div><time>${todayLabel(item.date)}</time></div>`
  ).join("") : `<div class="activity-row"><span class="activity-dot"></span><div><strong>No sessions yet</strong><small>Log your next assignment</small></div></div>`;
}

function renderLearning(query = "") {
  const grid = document.getElementById("learning-grid");
  const filtered = pillars.filter(pillar => `${pillar[0]} ${pillar[1].join(" ")}`.toLowerCase().includes(query.toLowerCase()));
  grid.innerHTML = filtered.map(pillar => {
    const index = pillars.indexOf(pillar);
    const progress = getPillarProgress(index);
    return `
    <article class="learning-card">
      <button class="learning-card-button" type="button" data-action="open-chapter" data-pillar-index="${index}" aria-label="Open ${pillar[0]} chapter">
      <div class="learning-card-head"><span>${String(index+1).padStart(2,"0")}</span><small>${progress}%</small></div>
      <h3>${pillar[0]}</h3>
      <p>${pillar[1].join(" · ")}</p>
      <div class="bar"><span style="width:${progress}%"></span></div>
      <div class="learning-card-meta"><span>${progress === 100 ? "Completed" : progress > 0 ? "In progress" : "Not started"}</span><span>${progress}/100</span></div>
      </button>
    </article>
  `}).join("");
  const search = document.getElementById("pillar-search");
  if (search) search.oninput = event => renderLearning(event.target.value);
}

function getPillarProgress(index) {
  const modules = curriculum[index]?.modules || [];
  const lessonCount = modules.reduce((count, module) => count + module.lessons.length, 0);
  let completed = 0;
  modules.forEach((module, moduleIndex) => {
    module.lessons.forEach((lesson, lessonIndex) => {
      if (data.lessonProgress[lessonKey(index, moduleIndex, lessonIndex, lesson)]) completed++;
    });
  });
  const lessonPercent = lessonCount ? Math.round((completed / lessonCount) * 100) : 0;
  const savedPercent = Number(data.pillarProgress?.[index]);
  const legacyPercent = Number.isFinite(savedPercent) ? Math.min(100,Math.max(0,savedPercent)) : 0;
  return Math.max(lessonPercent,legacyPercent);
}

function updateSidebarProgress() {
  const progress = pillars.length
    ? Math.round(pillars.reduce((sum, pillar, index) => sum + getPillarProgress(index), 0) / pillars.length)
    : 0;
  const label = document.getElementById("sidebar-progress");
  const ring = document.getElementById("sidebar-ring");
  if (label) label.textContent = `${progress}%`;
  if (ring) ring.style.background = `conic-gradient(#8178ff ${progress * 3.6}deg, rgba(255,255,255,.12) 0)`;
}

function lessonKey(index, moduleIndex, lessonIndex, lesson) {
  return `${index}:${moduleIndex}:${lessonIndex}:${lesson.title}`;
}

const pillarStudySupport = [
  {
    frameworks:["Customer-value chain","Revenue-cost model","Operational constraint test"],
    reading:[["Harvard Business Review — Strategy","https://hbr.org/topic/strategy"],["McKinsey — Strategy & Corporate Finance","https://www.mckinsey.com/capabilities/strategy-and-corporate-finance"]]
  },
  {
    frameworks:["Decision statement","MECE issue tree","Hypothesis-evidence-action"],
    reading:[["McKinsey — Strategy","https://www.mckinsey.com/capabilities/strategy-and-corporate-finance"],["Harvard Business Review — Decision Making","https://hbr.org/topic/decision-making"]]
  },
  {
    frameworks:["Revenue bridge","Contribution economics","Scenario and sensitivity"],
    reading:[["OpenStax — Principles of Accounting","https://openstax.org/details/books/principles-financial-accounting"],["Corporate Finance Institute — Valuation","https://corporatefinanceinstitute.com/"]]
  },
  {
    frameworks:["Decision grain","Metric tree","Data quality test"],
    reading:[["Mode — SQL Tutorial","https://mode.com/sql-tutorial/"],["Microsoft — Excel for Business Analysis","https://support.microsoft.com/excel"]]
  },
  {
    frameworks:["Problem structuring","Market sizing","Recommendation-logic"],
    reading:[["Case interviews — IIM Bangalore","https://www.iimb.ac.in/"],["Vault — Consulting case frameworks","https://www.vault.com/industries-professions/industries/management-consulting"]]
  },
  {
    frameworks:["Outcome-owner-metric","Stakeholder map","Execution cadence"],
    reading:[["Project Management Institute","https://www.pmi.org/"],["Harvard Business Review — Leadership","https://hbr.org/topic/leadership"]]
  },
  {
    frameworks:["Painful problem","Validation evidence","Repeatable unit economics"],
    reading:[["Y Combinator — Startup Library","https://www.ycombinator.com/library"],["Google for Startups — Founder resources","https://startup.google.com/"]]
  }
];

function buildStudySupport(pillarIndex,moduleIndex,lessonIndex,lesson) {
  const explicit = lessonGuides[lesson.title];
  const support = pillarStudySupport[pillarIndex] || pillarStudySupport[0];
  const difficulty = lesson.difficulty || "Intermediate";
  const minutes = difficulty === "Beginner" ? 35 : difficulty === "Intermediate" ? 45 : 55;
  const workSteps = [
    `Define the decision this lesson must improve: what must a manager know or change?`,
    `Apply the concept to the lesson's company example and identify its evidence, assumptions and constraint.`,
    `Calculate or compare at least two outcomes; explain which input creates the largest change.`,
    `State a recommendation, the risk that could invalidate it and the first management action.`,
  ];
  const mistakes = [
    "Mixing a strategic concept with a metric that measures a different unit or time period.",
    "Using one company example as proof without checking data quality, segment fit or survivorship bias.",
    "Giving a recommendation before defining the decision, assumptions and trade-off.",
  ];
  return {
    minutes,
    takeaways: explicit?.takeaways || [
      `A useful answer distinguishes the concept, the evidence and the decision consequence.`,
      `The framework is only valid if it is linked to a measurable business outcome.`,
      `State assumptions and test the result under a downside, base and upside case.`,
    ],
    reading: explicit?.reading || support.reading,
    frameworks: support.frameworks,
    workSteps,
    mistakes,
  };
}

function getModuleProgress(index, moduleIndex) {
  const module = curriculum[index].modules[moduleIndex];
  const completed = module.lessons.filter((lesson, lessonIndex) =>
    data.lessonProgress[lessonKey(index, moduleIndex, lessonIndex, lesson)]
  ).length;
  return module.lessons.length ? Math.round((completed / module.lessons.length) * 100) : 0;
}

function renderPillar(index, moduleIndex = null, lessonIndex = 0) {
  const pillar = pillars[index];
  if (!pillar) {
    render("learning");
    return;
  }
  const progress = getPillarProgress(index);

  if (moduleIndex === null) {
    app.innerHTML = `
      <section class="section-heading">
        <div><span class="tag">CHAPTER ${String(index+1).padStart(2,"0")}</span><h2>${pillar[0]}</h2></div>
        <button class="text-button module-back" type="button" data-action="back-learning">← Back to Learning</button>
      </section>
      <section class="module-progress-summary panel">
        <div><span>Pillar progress</span><strong>${progress}%</strong></div>
        <div class="bar"><span style="width:${progress}%"></span></div>
      </section>
      <section class="academy-module-grid">
        ${curriculum[index].modules.map((module, mIndex) => {
          const moduleProgress = getModuleProgress(index, mIndex);
          return `
            <article class="academy-module-card">
              <button type="button" data-action="open-module" data-pillar-index="${index}" data-module-index="${mIndex}">
                <div class="academy-module-head"><span>MODULE ${String(mIndex+1).padStart(2,"0")}</span><small>${module.difficulty}</small></div>
                <h3>${module.title}</h3>
                <p>${module.lessons.length} lessons · ${moduleProgress}% complete</p>
                <div class="bar"><span style="width:${moduleProgress}%"></span></div>
              </button>
            </article>`;
        }).join("")}
      </section>`;
  } else {
    const module = curriculum[index].modules[moduleIndex];
    const lesson = module.lessons[lessonIndex];
    const key = lessonKey(index, moduleIndex, lessonIndex, lesson);
    const complete = Boolean(data.lessonProgress[key]);
    const answer = data.assessmentAnswers[key];
    const guide = lessonGuides[lesson.title];
    const study = buildStudySupport(index, moduleIndex, lessonIndex, lesson);
    app.innerHTML = `
      <section class="section-heading academy-lesson-heading">
        <div><span class="tag">${module.difficulty} · Lesson ${lessonIndex+1} of ${module.lessons.length}</span><h2>${lesson.title}</h2></div>
        <button class="text-button module-back" type="button" data-action="open-module" data-pillar-index="${index}" data-module-index="${moduleIndex}">← Back to module</button>
      </section>
      <section class="lesson-layout">
        <aside class="panel lesson-nav">
          <button class="lesson-parent" type="button" data-action="open-pillar" data-pillar-index="${index}">← ${pillar[0]}</button>
          ${module.lessons.map((item, lIndex) => `
            <button class="lesson-link ${lIndex === lessonIndex ? "active" : ""}" type="button" data-action="open-lesson" data-pillar-index="${index}" data-module-index="${moduleIndex}" data-lesson-index="${lIndex}">
              <span>${lIndex+1}</span><div><strong>${item.title}</strong><small>${item.difficulty}</small></div>
            </button>`).join("")}
        </aside>
        <article class="panel lesson-content">
          <div class="lesson-meta"><span>${lesson.difficulty}</span><span>${study.minutes} min study</span><span>${complete ? "Completed" : "In progress"}</span></div>
          <section><p class="eyebrow">LEARNING OBJECTIVE</p><h3>${lesson.objective}</h3></section>
          <section class="lesson-teaching">
            ${lesson.teaching.map(paragraph => `<p>${paragraph}</p>`).join("")}
          </section>
          <section class="lesson-example"><p class="eyebrow">BUSINESS EXAMPLE</p><p>${lesson.example}</p></section>
          <section class="lesson-framework">
            <p class="eyebrow">DECISION FRAMEWORK</p>
            <ol>${study.frameworks.map(item=>`<li><strong>${item}</strong><span>Use this step to turn the concept into evidence and a decision.</span></li>`).join("")}</ol>
          </section>
          <section class="lesson-takeaways"><p class="eyebrow">KEY TAKEAWAYS</p><ul>${study.takeaways.map(item=>`<li>${item}</li>`).join("")}</ul></section>
          <section class="lesson-mistakes">
            <p class="eyebrow">COMMON REASONING ERRORS</p>
            <ul>${study.mistakes.map(item=>`<li>${item}</li>`).join("")}</ul>
          </section>
          <section class="lesson-work"><p class="eyebrow">WORKED APPLICATION · 20–25 MINUTES</p><ol>${study.workSteps.map(item=>`<li>${item}</li>`).join("")}</ol></section>
          <section class="lesson-reading"><p class="eyebrow">FURTHER READING · CONCEPT SOURCES</p><ul>${study.reading.map(([label,url])=>`<li><a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a></li>`).join("")}</ul><small>Source entry points are provided for deeper study. Verify publication dates and current company facts before citing them.</small></section>
          <section class="lesson-exercise"><p class="eyebrow">PRACTICAL EXERCISE</p><p>${lesson.exercise}</p><p class="exercise-output"><strong>Required output:</strong> assumptions, 2–3 quantified evidence points, your conclusion, one counterargument and a 30/60/90-day next step where relevant.</p><textarea id="lesson-notes-${moduleIndex}-${lessonIndex}" placeholder="Record your analysis, assumptions, numerical work and conclusion...">${escapeHtml(data.lessonNotes?.[key] || "")}</textarea></section>
          ${lesson.assessment ? `
          <section class="lesson-assessment">
            <p class="eyebrow">KNOWLEDGE CHECK</p>
            <h3>${lesson.assessment.question}</h3>
            ${lesson.assessment.choices.map((choice, cIndex) => `
              <label class="assessment-choice ${answer === cIndex ? "selected" : ""}">
                <input type="radio" name="assessment" value="${cIndex}" ${answer === cIndex ? "checked" : ""}>
                <span>${choice}</span>
              </label>`).join("")}
            <div class="assessment-actions">
              <button class="primary-button" type="button" data-action="submit-assessment" data-pillar-index="${index}" data-module-index="${moduleIndex}" data-lesson-index="${lessonIndex}">Check answer</button>
              <span id="assessment-feedback"></span>
            </div>
          </section>` : ""}
          <button class="primary-button lesson-complete" type="button" data-action="complete-lesson" data-pillar-index="${index}" data-module-index="${moduleIndex}" data-lesson-index="${lessonIndex}">${complete ? "Completed — mark incomplete" : "Mark lesson complete"}</button>
        </article>
      </section>`;
  }
  document.getElementById("page-title").textContent = pillar[0];
  document.getElementById("section-label").textContent = moduleIndex === null ? "LEARNING CHAPTER" : "LESSON";

  if (moduleIndex !== null) {
    const notes = document.getElementById(`lesson-notes-${moduleIndex}-${lessonIndex}`);
    notes?.addEventListener("input", () => {
      if (!data.lessonNotes) data.lessonNotes = {};
      data.lessonNotes[key] = notes.value;
      save();
    });
    app.querySelectorAll('input[name="assessment"]').forEach(input => {
      input.addEventListener("change", () => {
        app.querySelectorAll(".assessment-choice").forEach(choice => choice.classList.remove("selected"));
        input.closest(".assessment-choice")?.classList.add("selected");
      });
    });
  }
}

function renderCases() {
  let activeCase = "urban";
  let activeTab = "brief";
  const content = document.getElementById("case-content");
  const cases = {
    urban: {
      name: "Urban Company — Painting",
      category: "Marketplace economics · Growth",
      difficulty: "Intermediate",
      time: "35 minutes",
      background: "Urban Company is evaluating where to deploy ₹15 lakh of incremental monthly investment in its painting category. Use the supplied operating assumptions; treat the numbers as a learning case, not company financial disclosure.",
      metrics: [["Monthly leads","10,000"],["Hiring conversion","20%"],["Average order value","₹25,000"],["Professional payout","65%"],["Other variable cost","10%"],["Monthly fixed operations","₹15 lakh"]],
      questions: ["Calculate completed orders, GMV, contribution per order and contribution after fixed costs.","Compare 15,000 leads at 20% conversion with 10,000 leads at 25% conversion.","Allocate the ₹15 lakh test budget and identify capacity, CAC and quality guardrails.","Recommend three decisions for the next 90 days."],
      solution: ["2,000 orders; ₹5 crore GMV; ₹6,250 contribution/order; ₹1.25 crore total contribution; ₹1.10 crore after ₹15 lakh fixed cost.","Lead expansion gives 3,000 orders versus 2,500 from conversion improvement, before incremental acquisition cost or capacity effects.","A sound allocation is conditional on the diagnosed bottleneck. Use staged tests, CAC caps, available professional hours and cancellation/service-quality guardrails.","Run a baseline and pilot, review funnel and contribution weekly, expand only when incremental contribution exceeds acquisition and capacity cost."]
    },
    zomato: {
      name: "Zomato — City contribution turnaround",
      category: "Profitability · Marketplace",
      difficulty: "Advanced",
      time: "40 minutes",
      background: "Fictional practice scenario: a city handles 1.2 million monthly orders at ₹420 average order value. Modelled platform revenue is 20% of GMV, variable fulfilment and incentive costs are ₹45 per order, and city fixed operating costs are ₹1.1 crore/month. The city has 4% cancellations.",
      metrics: [["Monthly orders","1.2 million"],["AOV","₹420"],["Modelled revenue rate","20% of GMV"],["Variable cost/order","₹45"],["City fixed costs","₹1.1 crore"],["Cancellation rate","4%"]],
      questions: ["Calculate GMV, modelled platform revenue and contribution before fixed cost.","Estimate the city operating gap after fixed costs.","Identify whether the first move should target frequency, take rate, cost/order, cancellation or fixed cost.","Recommend a 90-day test with guardrails for restaurants and customers."],
      solution: ["GMV = 1.2m × ₹420 = ₹50.4 crore. Modelled revenue = 20% × GMV = ₹10.08 crore. Variable cost = 1.2m × ₹45 = ₹5.4 crore. Contribution before fixed = ₹4.68 crore.","After ₹1.1 crore fixed costs, modelled city surplus is ₹3.58 crore/month before other unlisted costs and cancellation effects. This simplified result does not establish actual Zomato performance.","Validate definitions and fully-loaded cost first; segment cancellation and contribution by time, restaurant and order type before selecting a lever.","Pilot one targeted intervention with customer experience, restaurant economics, cancellations and contribution per order as guardrails."]
    },
    zerodha: {
      name: "Zerodha — Growth without weakening trust",
      category: "Growth strategy · Customer economics",
      difficulty: "Advanced",
      time: "35 minutes",
      background: "Fictional strategic exercise; inputs are not Zerodha disclosures. A digital brokerage has 100,000 active customers in a new segment. A proposed acquisition channel costs ₹1,200 per funded customer. Estimated 3-year contribution LTV is ₹3,000, but 30% of funded accounts become inactive within six months. Compliance and customer trust are non-negotiable.",
      metrics: [["Funded customers","100,000"],["Proposed CAC","₹1,200"],["Estimated 3-year contribution LTV","₹3,000"],["Six-month inactivity","30%"],["Primary constraint","Trust & compliance"]],
      questions: ["Calculate the modelled LTV/CAC ratio before the inactivity adjustment.","Estimate adjusted LTV if 30% inactivity proportionally reduces contribution (state the simplification).","Diagnose whether to scale the channel now or run a controlled test.","Define a customer-outcome and compliance guardrail."],
      solution: ["Unadjusted LTV/CAC = ₹3,000/₹1,200 = 2.5×.","If the simple proportional 30% reduction is appropriate, adjusted LTV = ₹2,100 and adjusted LTV/CAC = 1.75×. This is a sensitivity, not a cohort forecast.","Run a controlled cohort test and validate contribution, retention, support burden and compliance before scaling acquisition.","Monitor funded-to-active conversion, complaint rates, resolution times and regulatory exceptions; stop the test if customer outcomes deteriorate."]
    }
  };
  function renderCaseTab() {
    document.querySelectorAll(".tab").forEach(tab => tab.classList.toggle("active", tab.dataset.caseTab === activeTab));
    const item = cases[activeCase];
    document.getElementById("case-name").textContent = item.name;
    document.getElementById("case-status").textContent = (data.caseSubmissions || []).some(submission => submission.caseId === activeCase) ? "Attempted" : "Not started";
    if (activeTab === "brief") {
      content.innerHTML = `
        <div class="case-brief"><div class="case-brief-tags"><span>${item.category}</span><span>${item.difficulty}</span><span>${item.time}</span></div><p>${item.background}</p></div>
        <div class="brief-grid">
          ${item.metrics.map(([label,value])=>`<div class="brief-metric"><small>${label}</small><strong>${value}</strong></div>`).join("")}
        </div>
        <div class="question-list">
          ${item.questions.map((question,index)=>`<div class="question-row"><strong>Question ${index+1}</strong><p>${question}</p></div>`).join("")}
        </div>`;
    } else if (activeTab === "analysis") {
      content.innerHTML = `
        ${activeCase === "urban" ? `<div class="calc-box"><strong>Budget allocation sandbox · ₹15 lakh</strong><br>Demand <input id="cost-demand" type="number" min="0" value="600000"> | Supply <input id="cost-supply" type="number" min="0" value="500000"> | Conversion <input id="cost-conversion" type="number" min="0" value="400000"><div class="calc-result" id="allocation-result"></div></div>` : ""}
        <label class="field-label">Your analysis and calculations<textarea id="case-draft" class="case-answer" placeholder="State assumptions, calculations, diagnosis, trade-offs and your recommendation.">${escapeHtml(data.caseDrafts[activeCase] || "")}</textarea></label>
        <button class="primary-button" data-action="save-case-draft" data-case-id="${activeCase}">Save draft</button>
        <p class="source-note">Drafts autosave as you type. Cases marked fictional use teaching assumptions, not company disclosures.</p>`;
      const inputs = ["cost-demand","cost-supply","cost-conversion"].map(id => document.getElementById(id)).filter(Boolean);
      if (inputs.length) {
        function updateAllocation() {
          const total = inputs.reduce((sum,input) => sum + Number(input.value || 0),0);
          const output = document.getElementById("allocation-result");
          output.textContent = total === 1500000 ? "Allocation is fully deployed: ₹15 lakh." : `Allocated ₹${(total/100000).toFixed(2)} lakh; remaining ₹${((1500000-total)/100000).toFixed(2)} lakh.`;
        }
        inputs.forEach(input => input.addEventListener("input", updateAllocation));
        updateAllocation();
      }
      const draft = document.getElementById("case-draft");
      draft.addEventListener("input", () => { data.caseDrafts[activeCase] = draft.value; save(); });
    } else {
      const previous = [...data.caseSubmissions].reverse().find(submission => submission.caseId === activeCase);
      content.innerHTML = `
        <div class="question-row"><strong>Submit for a structured completeness review</strong><p>Local review checks for numerical reasoning, explicit assumptions, a clear recommendation, trade-offs and execution measures. It is not an expert or AI judgement.</p></div>
        <button class="primary-button" data-action="submit-case" data-case-id="${activeCase}">Submit case</button>
        <button class="text-button" data-action="reveal-case-solution" data-case-id="${activeCase}">View worked solution</button>
        <div id="case-review">${previous ? `<h3>Previous attempt · ${previous.score}/10</h3><p>${escapeHtml(previous.feedback)}</p>` : ""}</div>`;
    }
  }
  document.querySelectorAll(".case-menu-item").forEach(button => button.addEventListener("click", () => {
    activeCase = button.dataset.case;
    document.querySelectorAll(".case-menu-item").forEach(item => item.classList.toggle("active", item === button));
    activeTab = "brief";
    renderCaseTab();
  }));
  document.querySelectorAll(".tab").forEach(tab => tab.addEventListener("click", () => { activeTab = tab.dataset.caseTab; renderCaseTab(); }));
  renderCaseTab();
}

const guesstimateBank = [
  {id:"paint-mumbai",category:"Urban services",difficulty:"Intermediate",question:"Estimate monthly home-painting jobs in Mumbai.",assumptions:["4 million households in the relevant urban catchment (round planning assumption).","10% undertake a full or substantial paint job in a year.","Spread demand evenly across 12 months."],steps:["Annual jobs = 4,000,000 × 10% = 400,000.","Monthly jobs = 400,000 ÷ 12 ≈ 33,300."],answer:33300,unit:"jobs/month",mistake:"Using population directly rather than households and repaint frequency."},
  {id:"paint-litres",category:"Product demand",difficulty:"Intermediate",question:"Estimate litres of paint used for home repainting in Mumbai each month.",assumptions:["Use 33,300 monthly jobs from a household-based estimate.","Average substantial home repaint consumes 60 litres across coats and wastage."],steps:["Monthly jobs ≈ 33,300.","Paint volume = 33,300 × 60 ≈ 1,998,000 litres."],answer:1998000,unit:"litres/month",mistake:"Confusing floor area coverage with litres per job or ignoring coats and wastage."},
  {id:"delivery-partners",category:"Workforce",difficulty:"Beginner",question:"How many active delivery partners are needed for 1 million monthly orders?",assumptions:["30 operating days per month.","One active partner completes 8 orders/day.","Add a 20% capacity buffer for peaks, absences and geography."],steps:["Daily orders = 1,000,000 ÷ 30 ≈ 33,333.","Base partners = 33,333 ÷ 8 ≈ 4,167.","Buffered requirement = 4,167 × 1.20 ≈ 5,000."],answer:5000,unit:"active partners",mistake:"Dividing monthly orders by daily capacity without converting to daily demand."},
  {id:"supermarket",category:"Retail",difficulty:"Beginner",question:"Estimate monthly revenue for a neighbourhood supermarket.",assumptions:["600 transactions/day.","Average bill ₹650.","30 trading days."],steps:["Daily revenue = 600 × ₹650 = ₹390,000.","Monthly revenue = ₹390,000 × 30 = ₹11,700,000 = ₹1.17 crore."],answer:11700000,unit:"₹/month",mistake:"Using store footfall as transactions or treating GMV as net profit."},
  {id:"charging-stations",category:"Infrastructure",difficulty:"Advanced",question:"How many public EV charging stations might a city need for 100,000 EVs?",assumptions:["15% of vehicles need one public charging session on a typical day.","A station supports 30 sessions/day across ports and operating hours."],steps:["Daily public sessions = 100,000 × 15% = 15,000.","Stations = 15,000 ÷ 30 = 500."],answer:500,unit:"stations",mistake:"Ignoring home charging, peak-hour concentration, charger downtime and geographic coverage."},
  {id:"cleaning-market",category:"Market sizing",difficulty:"Intermediate",question:"Estimate monthly home-cleaning service GMV across Indian cities.",assumptions:["120 million urban households as a round illustrative base.","12% purchase a paid cleaning service in an average month.","Average monthly spend among buyers is ₹750."],steps:["Monthly buying households = 120m × 12% = 14.4m.","GMV = 14.4m × ₹750 = ₹10.8bn = ₹1,080 crore."],answer:10800000000,unit:"₹/month GMV",mistake:"Treating an illustrative household assumption as an official market statistic; label and sensitivity-test it."},
  {id:"support-agents",category:"Capacity planning",difficulty:"Intermediate",question:"How many operations agents are needed to support 50,000 monthly service orders?",assumptions:["One agent resolves or supports 250 order cases/month.","Add 20% buffer for peaks, training and leave."],steps:["Base agents = 50,000 ÷ 250 = 200.","Buffered staffing = 200 × 1.20 = 240."],answer:240,unit:"agents",mistake:"Assuming every order needs equal support or failing to account for automation and contact rate."},
  {id:"painting-pros",category:"Supply estimation",difficulty:"Intermediate",question:"How many painting professionals are needed to fulfil 33,300 jobs per month?",assumptions:["An active professional/crew completes 18 comparable jobs/month.","Add 15% buffer for seasonality and uneven geography."],steps:["Base supply = 33,300 ÷ 18 = 1,850.","Buffered supply = 1,850 × 1.15 ≈ 2,128."],answer:2128,unit:"professionals/crews",mistake:"Mixing individual workers and crews, or ignoring job-size variation and availability."},
  {id:"coffee-shop",category:"Revenue estimation",difficulty:"Beginner",question:"Estimate monthly sales for a busy neighbourhood coffee shop.",assumptions:["350 transactions/day.","Average ticket ₹220.","30 operating days."],steps:["Daily sales = 350 × ₹220 = ₹77,000.","Monthly sales = ₹77,000 × 30 = ₹2,310,000 = ₹23.1 lakh."],answer:2310000,unit:"₹/month",mistake:"Confusing sales with contribution after rent, staff, ingredients and delivery commissions."},
  {id:"airbnb-gmv",category:"Market sizing",difficulty:"Advanced",question:"Estimate monthly booking GMV for a city's short-stay platform supply.",assumptions:["25,000 active listings.","Each sells 5 nights/month on average.","Average nightly price ₹6,000."],steps:["Sold nights = 25,000 × 5 = 125,000.","Monthly booking GMV = 125,000 × ₹6,000 = ₹750m = ₹75 crore."],answer:750000000,unit:"₹/month GMV",mistake:"Using available nights as sold nights and omitting occupancy."},
  {id:"marketplace-seller",category:"E-commerce",difficulty:"Intermediate",question:"Estimate monthly GMV for a marketplace category with 5,000 orders/day.",assumptions:["5,000 completed orders/day.","Average order value ₹800.","30 days."],steps:["Daily GMV = 5,000 × ₹800 = ₹4m.","Monthly GMV = ₹4m × 30 = ₹120m = ₹12 crore."],answer:120000000,unit:"₹/month GMV",mistake:"Calling GMV marketplace revenue without applying the take rate."},
  {id:"platform-revenue",category:"Marketplace economics",difficulty:"Intermediate",question:"If monthly marketplace GMV is ₹12 crore and take rate is 18%, estimate platform revenue.",assumptions:["GMV ₹12 crore/month.","Take rate 18%; ignore refunds, incentives and accounting adjustments."],steps:["Platform revenue = ₹12 crore × 18% = ₹2.16 crore/month."],answer:21600000,unit:"₹/month",mistake:"Applying take rate to order count rather than GMV, or overlooking incentives."},
  {id:"restaurant-delivery",category:"Food delivery",difficulty:"Beginner",question:"Estimate monthly delivery GMV for a restaurant receiving 400 platform orders/day.",assumptions:["400 completed orders/day.","Average order value ₹450.","30 days."],steps:["Daily GMV = 400 × ₹450 = ₹180,000.","Monthly GMV = ₹180,000 × 30 = ₹5,400,000 = ₹54 lakh."],answer:5400000,unit:"₹/month GMV",mistake:"Treating order value as restaurant net income after platform fees and discounts."},
  {id:"warehouse-staff",category:"Logistics",difficulty:"Advanced",question:"Estimate warehouse pick-pack staff for 100,000 units/day.",assumptions:["One worker handles 500 units per shift.","Plan at 80% effective utilisation to allow variability and non-pick tasks."],steps:["Effective daily throughput per worker = 500 × 80% = 400 units.","Workers = 100,000 ÷ 400 = 250 per shift."],answer:250,unit:"workers/shift",mistake:"Ignoring shift length, inbound work, packing complexity, breaks and automation."},
  {id:"painting-contribution",category:"Financial estimation",difficulty:"Beginner",question:"Calculate monthly contribution for 2,000 painting orders at ₹25,000 AOV, 65% professional payout and 10% other variable cost.",assumptions:["Completed orders 2,000.","Variable costs are percentages of AOV.","Exclude fixed costs from contribution."],steps:["Contribution/order = ₹25,000 × (1 − 65% − 10%) = ₹6,250.","Monthly contribution = 2,000 × ₹6,250 = ₹12,500,000 = ₹1.25 crore."],answer:12500000,unit:"₹/month contribution",mistake:"Subtracting fixed costs before calculating contribution or counting payout twice."},
  {id:"urban-growth",category:"Business growth",difficulty:"Intermediate",question:"Compare orders from 15,000 leads at 20% conversion versus 10,000 leads at 25%.",assumptions:["All leads have comparable quality and supply can fulfil demand.","Only compare order volume; acquisition cost is not included."],steps:["Lead growth: 15,000 × 20% = 3,000 orders.","Conversion improvement: 10,000 × 25% = 2,500 orders.","Lead growth generates 500 more orders before cost and capacity effects."],answer:3000,unit:"orders in higher-volume option",mistake:"Concluding the higher-order option is a better investment without comparing incremental CAC and capacity."},
  {id:"market-cac",category:"Customer acquisition",difficulty:"Intermediate",question:"Estimate blended CAC if ₹30 lakh is spent to acquire 6,000 new paying customers.",assumptions:["Spend ₹3,000,000.","6,000 incremental new paying customers attributable to the spend."],steps:["CAC = ₹3,000,000 ÷ 6,000 = ₹500 per customer."],answer:500,unit:"₹/customer",mistake:"Using leads, installs or all customers rather than incremental new paying customers."},
  {id:"retail-workforce",category:"Workforce",difficulty:"Intermediate",question:"How many store associates are needed for 1,200 customer visits/day if one associate serves 30 visits per shift?",assumptions:["One 8-hour shift covers the full day; ignore overlap initially.","Add 25% buffer for breaks, non-service work and demand peaks."],steps:["Base associates = 1,200 ÷ 30 = 40 per shift.","Buffered requirement = 40 × 1.25 = 50."],answer:50,unit:"associates/shift",mistake:"Ignoring simultaneous demand peaks and hours-of-operation coverage."},
  {id:"urban-prof-utilisation",category:"Capacity planning",difficulty:"Advanced",question:"Estimate required professional capacity for 1,800 jobs/month if a professional can complete 15 jobs/month at target utilisation.",assumptions:["Each active professional can complete 15 jobs/month at the chosen target utilisation.","Keep a 10% reserve for mismatched geography and leave."],steps:["Base professionals = 1,800 ÷ 15 = 120.","With reserve = 120 × 1.10 = 132."],answer:132,unit:"professionals",mistake:"Using theoretical maximum capacity instead of achievable productive capacity."},
  {id:"home-service-gmv",category:"Service demand",difficulty:"Beginner",question:"Estimate quarterly GMV for a home-service hub completing 900 jobs/month at ₹3,200 AOV.",assumptions:["900 completed jobs each month.","Average order value ₹3,200.","Three months in quarter."],steps:["Monthly GMV = 900 × ₹3,200 = ₹2,880,000.","Quarterly GMV = ₹2,880,000 × 3 = ₹8,640,000 = ₹86.4 lakh."],answer:8640000,unit:"₹/quarter GMV",mistake:"Multiplying leads by AOV instead of completed orders."}
];

let activeGuesstimateId = guesstimateBank[0].id;
let guesstimateElapsed = 0;
let guesstimateTimer = null;
let guesstimateSolutionVisible = false;
let guesstimateDraftSaveTimer = null;
let activeGuesstimateCategory = "";
let activeGuesstimateDifficulty = "";
let guesstimateBookmarksOnly = false;

function activeGuesstimate() {
  return guesstimateBank.find(question => question.id === activeGuesstimateId) || guesstimateBank[0];
}

function renderGuesstimates() {
  const question = activeGuesstimate();
  const categories = [...new Set(guesstimateBank.map(item=>item.category))].sort();
  const categoryFilter = document.getElementById("guess-category-filter");
  categoryFilter.innerHTML = `<option value="">All categories</option>${categories.map(category=>`<option value="${category}">${category}</option>`).join("")}`;
  categoryFilter.value = activeGuesstimateCategory;
  categoryFilter.onchange = () => { activeGuesstimateCategory = categoryFilter.value; };
  const difficultyFilter = document.getElementById("guess-difficulty-filter");
  difficultyFilter.value = activeGuesstimateDifficulty;
  difficultyFilter.onchange = () => { activeGuesstimateDifficulty = difficultyFilter.value; };
  const bookmarkFilter = document.querySelector("[data-action='toggle-bookmarks-filter']");
  bookmarkFilter.textContent = `☆ Bookmarks only: ${guesstimateBookmarksOnly ? "on" : "off"}`;
  document.getElementById("guess-question").textContent = question.question;
  document.getElementById("guess-difficulty").textContent = question.difficulty.toUpperCase();
  document.getElementById("guess-category").textContent = question.category;
  const bookmarkButton = document.querySelector("[data-action='bookmark-guesstimate']");
  if (bookmarkButton) bookmarkButton.textContent = (data.guesstimateBookmarks || []).includes(question.id) ? "★ Bookmarked" : "☆ Bookmark";
  const attempt = [...data.guesstimateAttempts].reverse().find(item => item.questionId === question.id);
  if (attempt) {
    document.getElementById("guess-answer").value = attempt.answerText;
    document.getElementById("guess-final-answer").value = attempt.numericAnswer;
  } else {
    document.getElementById("guess-answer").value = data.guesstimateDrafts[question.id]?.answerText || "";
    document.getElementById("guess-final-answer").value = data.guesstimateDrafts[question.id]?.numericAnswer ?? "";
  }
  const saveDraft = () => {
    data.guesstimateDrafts[question.id] = {
      answerText:document.getElementById("guess-answer").value,
      numericAnswer:document.getElementById("guess-final-answer").value
    };
    clearTimeout(guesstimateDraftSaveTimer);
    guesstimateDraftSaveTimer = setTimeout(save,300);
  };
  document.getElementById("guess-answer").oninput = saveDraft;
  document.getElementById("guess-final-answer").oninput = saveDraft;
  document.getElementById("guess-feedback").innerHTML = attempt
    ? `<p class="eyebrow">LAST ATTEMPT</p><h3>${attempt.feedback}</h3><p>Your answer: ${escapeHtml(attempt.answerText)}</p><button class="text-button" data-action="reveal-guesstimate">Reveal worked solution</button>`
    : `<p class="eyebrow">COACH FEEDBACK</p><h3>Structure before calculating.</h3><p>State the unit, market boundary and assumptions. Build the estimate with one transparent calculation chain.</p><button class="text-button" data-action="reveal-guesstimate">Reveal worked solution</button>`;
  const solvedIds = new Set(data.guesstimateAttempts.map(item=>item.questionId));
  document.getElementById("guess-history").innerHTML = `<p class="eyebrow">PRACTICE HISTORY</p><strong>${data.guesstimateAttempts.length} attempts</strong> · ${solvedIds.size} solved · ${guesstimateBank.length-solvedIds.size} unsolved · ${guesstimateBank.length} worked questions`;
  guesstimateSolutionVisible = false;
  document.getElementById("guess-timer").textContent = `${String(Math.floor(guesstimateElapsed/60)).padStart(2,"0")}:${String(guesstimateElapsed%60).padStart(2,"0")}`;
}

function revealGuesstimate() {
  const question = activeGuesstimate();
  const currentAnswer = document.getElementById("guess-answer")?.value.trim();
  document.getElementById("guess-feedback").innerHTML = `
    <p class="eyebrow">WORKED SOLUTION · ILLUSTRATIVE ASSUMPTIONS</p>
    <h3>${question.answer.toLocaleString("en-IN")} ${question.unit}</h3>
    <div class="solution-assumptions"><strong>Assumptions</strong><ul>${question.assumptions.map(item=>`<li>${item}</li>`).join("")}</ul></div>
    <div class="solution-steps"><strong>Calculation</strong><ol>${question.steps.map(item=>`<li>${item}</li>`).join("")}</ol></div>
    <p><strong>Common mistake:</strong> ${question.mistake}</p>
    <p><strong>Interview tip:</strong> State assumptions clearly, sanity-check magnitude, and identify which input most changes the result.</p>
    ${currentAnswer ? `<p>Your submission is preserved while viewing this solution.</p>` : ""}`;
  guesstimateSolutionVisible = true;
}

function submitGuesstimate() {
  const question = activeGuesstimate();
  const answerText = document.getElementById("guess-answer").value.trim();
  const numeric = Number(document.getElementById("guess-final-answer").value);
  if (!answerText || !document.getElementById("guess-final-answer").value || !Number.isFinite(numeric) || numeric < 0) {
    showNotice("Enter your working and a valid non-negative final estimate.", "error");
    return;
  }
  const previous = data.guesstimateAttempts[data.guesstimateAttempts.length-1];
  if (previous?.questionId === question.id && previous.answerText === answerText && previous.numericAnswer === numeric && Date.now()-new Date(previous.submittedAt).getTime() < 5000) {
    showNotice("This answer was just saved. Change it before submitting another attempt.", "error");
    return;
  }
  const errorRatio = Number.isFinite(numeric) && question.answer !== 0 ? Math.abs(numeric-question.answer)/question.answer : null;
  const score = errorRatio === null ? 0 : errorRatio <= .1 ? 10 : errorRatio <= .25 ? 8 : errorRatio <= .5 ? 6 : errorRatio <= 1 ? 4 : 2;
  const attempt = { id: createId(), questionId: question.id, answerText, numericAnswer:numeric, score, elapsedSeconds: guesstimateElapsed, feedback: errorRatio <= .25 ? `Strong estimate (${score}/10); check assumptions and capacity.` : `Estimate is ${Math.round(errorRatio*100)}% from the illustrative answer (${score}/10). Recheck the calculation chain.`, submittedAt: new Date().toISOString(), finalized: true };
  data.guesstimateAttempts.push(attempt);
  data.guesstimates = Math.max((Number(data.guesstimates)||0)+1,data.guesstimateAttempts.length);
  delete data.guesstimateDrafts[question.id];
  data.sessions.push({ topic: `Guesstimate: ${question.category}`, assignment: question.question, minutes: Math.max(1,Math.ceil(guesstimateElapsed/60)), score, lesson: attempt.feedback, date: attempt.submittedAt });
  data.scores.push(score);
  save();
  showNotice(`Attempt saved · score ${score}/10`);
  renderGuesstimates();
}

function renderLogs() {
  const list = document.getElementById("log-list");
  if (!data.sessions.length) { list.innerHTML = `<div class="log-row"><div></div><div><h3>No sessions logged</h3><p>Use the button above to add your first session.</p></div></div>`; return; }
  list.innerHTML = [...data.sessions].reverse().map(item => {
    const date = new Date(item.date);
    return `<article class="log-row"><div class="log-date"><strong>${date.getDate()}</strong><small>${date.toLocaleDateString("en-IN",{month:"short"})}</small></div><div><h3>${escapeHtml(item.topic)}</h3><p>${escapeHtml(item.assignment)} · ${item.minutes} min</p></div><div class="log-score"><small>Score</small><br><strong>${item.score ?? "—"}/10</strong></div></article>`;
  }).join("");
}

function calculateStreak() {
  const dates = new Set((data.sessions || []).map(session => new Date(session.date).toLocaleDateString("en-CA")));
  const today = new Date();
  let count = 0;
  for (let offset = 0; offset < 366; offset++) {
    const date = new Date(today);
    date.setDate(today.getDate() - offset);
    if (!dates.has(date.toLocaleDateString("en-CA"))) break;
    count++;
  }
  return count;
}

const calculators = [
  { id: "gmv", title: "GMV", fields: [["leads","Monthly leads",10000],["conversion","Conversion (%)",20],["aov","Average order value (₹)",25000]], formula:"GMV = leads × conversion × AOV", calculate:v=>({value:v.leads*v.conversion/100*v.aov,explain:"Gross transaction value before platform revenue recognition or costs."}) },
  { id: "revenue", title: "Marketplace revenue", fields: [["gmv","GMV (₹)",50000000],["take","Take rate (%)",15]], formula:"Revenue = GMV × take rate", calculate:v=>({value:v.gmv*v.take/100,explain:"Platform revenue estimate; excludes refunds, taxes and other recognition adjustments."}) },
  { id: "contribution", title: "Contribution margin", fields: [["aov","Order value (₹)",25000],["payout","Professional payout (%)",65],["variable","Other variable costs (%)",10]], formula:"Contribution/order = order value × (1 − payout% − other variable%)", calculate:v=>({value:v.aov*(1-(v.payout+v.variable)/100),explain:`Contribution margin is ${((1-(v.payout+v.variable)/100)*100).toFixed(1)}% of order value.`}) },
  { id: "gross-profit", title: "Gross profit", fields: [["revenue","Revenue (₹)",10000000],["cogs","Cost of goods/services (₹)",6000000]], formula:"Gross profit = revenue − cost of goods/services", calculate:v=>({value:v.revenue-v.cogs,explain:`Gross margin is ${v.revenue ? ((v.revenue-v.cogs)/v.revenue*100).toFixed(1) : 0}%.`}) },
  { id: "ebitda", title: "EBITDA", fields: [["revenue","Revenue (₹)",10000000],["variable","Direct and operating costs (₹)",6000000],["opex","Other operating expenses (₹)",2500000]], formula:"EBITDA = revenue − direct costs − operating expenses", calculate:v=>({value:v.revenue-v.variable-v.opex,explain:"Simplified EBITDA estimate before interest, tax, depreciation and amortisation."}) },
  { id: "break-even", title: "Break-even volume", fields: [["fixed","Fixed costs (₹)",1500000],["contribution","Contribution per unit (₹)",6250]], formula:"Break-even units = fixed costs ÷ contribution per unit", calculate:v=>({value:v.contribution>0?Math.ceil(v.fixed/v.contribution):null,unit:true,explain:"Minimum whole units needed to cover fixed costs; excludes capacity constraints."}) },
  { id: "cac", title: "Customer acquisition cost", fields: [["spend","Acquisition spend (₹)",500000],["customers","New paying customers",1000]], formula:"CAC = acquisition spend ÷ new paying customers", calculate:v=>({value:v.customers>0?v.spend/v.customers:null,explain:"Use incremental paying customers, not leads, for a comparable CAC."}) },
  { id: "ltv", title: "Lifetime value (gross contribution)", fields: [["aov","Average order value (₹)",2500],["frequency","Orders per year",8],["margin","Contribution margin (%)",25],["years","Expected active years",3]], formula:"LTV = AOV × annual order frequency × contribution margin × active years", calculate:v=>({value:v.aov*v.frequency*v.margin/100*v.years,explain:"Undiscounted contribution LTV; assumes constant frequency, margin and tenure."}) },
  { id: "cac-ltv", title: "LTV / CAC", fields: [["ltv","Contribution LTV (₹)",15000],["cac","CAC (₹)",5000]], formula:"LTV / CAC = contribution LTV ÷ CAC", calculate:v=>({value:v.cac>0?v.ltv/v.cac:null,multiple:true,explain:"Compare like-for-like customer cohorts and include retention uncertainty."}) },
  { id: "roi", title: "Return on investment", fields: [["return","Gross benefit (₹)",1800000],["investment","Investment (₹)",1500000]], formula:"ROI = (gross benefit − investment) ÷ investment", calculate:v=>({value:v.investment>0?(v.return-v.investment)/v.investment*100:null,percent:true,explain:"Simple ROI; confirm the time period and include execution risk."}) },
  { id: "roas", title: "Return on ad spend", fields: [["revenue","Attributed revenue (₹)",1200000],["spend","Advertising spend (₹)",300000]], formula:"ROAS = attributed revenue ÷ advertising spend", calculate:v=>({value:v.spend>0?v.revenue/v.spend:null,multiple:true,explain:"Revenue ROAS is not profit; compare against contribution after fulfilment costs."}) },
  { id: "pricing", title: "Target-margin pricing", fields: [["cost","Unit cost (₹)",1800],["margin","Target gross margin (%)",40]], formula:"Price = unit cost ÷ (1 − target gross margin)", calculate:v=>({value:v.margin<100?v.cost/(1-v.margin/100):null,explain:"Assumes unit cost is complete and target margin is measured on selling price."}) },
  { id: "forecast", title: "Revenue forecast", fields: [["revenue","Starting monthly revenue (₹)",10000000],["growth","Monthly growth (%)",5],["months","Forecast months",12]], formula:"Future revenue = starting revenue × (1 + growth rate)^months", calculate:v=>({value:v.revenue*Math.pow(1+v.growth/100,v.months),explain:"Compounded run-rate estimate, not cumulative revenue; validate seasonality and capacity."}) },
  { id: "workforce", title: "Workforce requirement", fields: [["orders","Monthly orders",50000],["capacity","Orders per person per month",250],["buffer","Capacity buffer (%)",20]], formula:"People required = orders ÷ capacity × (1 + buffer)", calculate:v=>({value:v.capacity>0?Math.ceil(v.orders/v.capacity*(1+v.buffer/100)):null,unit:true,explain:"Planning estimate; validate working hours, service mix and peak demand."}) },
  { id: "utilisation", title: "Capacity utilisation", fields: [["used","Productive hours used",6000],["available","Available productive hours",8000]], formula:"Utilisation = productive hours used ÷ available productive hours", calculate:v=>({value:v.available>0?v.used/v.available*100:null,percent:true,explain:"Very high utilisation can harm service levels; compare by time and geography."}) },
  { id: "cost-saving", title: "Cost optimisation", fields: [["baseline","Baseline monthly cost (₹)",10000000],["saving","Achievable reduction (%)",8]], formula:"Savings = baseline cost × reduction rate", calculate:v=>({value:v.baseline*v.saving/100,explain:`Estimated remaining monthly cost: ₹${(v.baseline*(1-v.saving/100)).toLocaleString("en-IN")}. Validate that savings do not reduce quality or capacity.`}) },
  { id: "marketplace", title: "Marketplace unit economics", fields: [["aov","GMV per completed order (₹)",25000],["take","Platform revenue take rate (%)",35],["variable","Other platform variable costs (%)",10]], formula:"Platform contribution/order = order value × (platform revenue take rate − other platform variable cost rate)", calculate:v=>({value:v.aov*(v.take-v.variable)/100,explain:`Modelled platform revenue at the entered take rate: ₹${(v.aov*v.take/100).toLocaleString("en-IN")}. Confirm payout treatment is reflected in the take rate and do not subtract it twice.`}) }
];

function formatCurrency(value) {
  return value === null || !Number.isFinite(value) ? "—" : `₹${value.toLocaleString("en-IN",{maximumFractionDigits:2})}`;
}

function renderFinance(selectedId = "gmv", selectedValues = null) {
  const select = document.getElementById("calculator-select");
  select.innerHTML = calculators.map(calc => `<option value="${calc.id}">${calc.title}</option>`).join("");
  select.value = calculators.some(calc => calc.id === selectedId) ? selectedId : "gmv";
  function draw() {
    const calculator = calculators.find(item => item.id === select.value);
    document.getElementById("calculator-fields").innerHTML = calculator.fields.map(([id,label,initial]) => `
      <label class="field-label">${label}<input type="number" step="any" min="0" data-calc-field="${id}" value="${selectedValues?.[id] ?? initial}"></label>
    `).join("");
    document.getElementById("calculator-formula").textContent = calculator.formula;
    document.querySelectorAll("[data-calc-field]").forEach(input => input.addEventListener("input", update));
    update();
  }
  function update() {
    const inputs = [...document.querySelectorAll("[data-calc-field]")];
    const invalid = inputs.find(input => !input.value || Number(input.value) < 0 || !Number.isFinite(Number(input.value)) || (["conversion","take","payout","variable","margin"].includes(input.dataset.calcField) && Number(input.value) > 100));
    if (invalid) {
      document.getElementById("calculator-result").textContent = "Enter valid values; percentage rates must be between 0 and 100.";
      document.getElementById("calculator-explanation").textContent = "";
      return;
    }
    const values = Object.fromEntries(inputs.map(input => [input.dataset.calcField,Number(input.value)]));
    if (calculator.id === "contribution" && values.payout + values.variable > 100) {
      document.getElementById("calculator-result").textContent = "Payout and variable cost rates cannot exceed 100% combined.";
      document.getElementById("calculator-explanation").textContent = "";
      return;
    }
    const result = calculator.calculate(values);
    const rendered = result.unit ? `${result.value ?? "—"} units` : result.percent ? `${result.value?.toFixed(2) ?? "—"}%` : result.multiple ? `${result.value?.toFixed(2) ?? "—"}×` : formatCurrency(result.value);
    document.getElementById("calculator-result").textContent = rendered;
    document.getElementById("calculator-explanation").textContent = result.explain;
  }
  select.addEventListener("change", () => { selectedValues = null; draw(); });
  draw();
  renderSavedScenarios();
}

function renderSavedScenarios() {
  const container = document.getElementById("saved-scenarios");
  if (!container) return;
  container.innerHTML = `<h4>Saved scenarios</h4>` + (data.savedScenarios.length ? data.savedScenarios.map((scenario,index) =>
    `<button class="scenario-link" type="button" data-action="load-scenario" data-scenario-index="${index}">${escapeHtml(scenario.name)} <small>${todayLabel(scenario.savedAt)}</small></button>`
  ).join("") : `<p>No scenarios saved yet.</p>`);
}

function renderSimulator() {
  const inputIds = ["sim-leads","sim-conversion","sim-aov","sim-payout","sim-variable","sim-fixed","sim-spend"];
  const fields = () => Object.fromEntries(inputIds.map(id => [id,Number(document.getElementById(id).value)]));
  function update() {
    const v = fields();
    const invalid = inputIds.some(id => !Number.isFinite(v[id]) || v[id] < 0) || v["sim-conversion"] > 100 || v["sim-payout"] + v["sim-variable"] > 100;
    if (invalid) {
      document.getElementById("sim-results").innerHTML = `<p class="form-error">Use non-negative values; conversion must be ≤100% and payout plus variable costs must be ≤100%.</p>`;
      return;
    }
    const orders = v["sim-leads"] * v["sim-conversion"] / 100;
    const gmv = orders * v["sim-aov"];
    const contributionPerOrder = v["sim-aov"] * (1-(v["sim-payout"]+v["sim-variable"])/100);
    const contribution = orders * contributionPerOrder;
    document.getElementById("sim-results").innerHTML = `
      <div class="sim-metric"><small>Completed orders</small><strong>${orders.toLocaleString("en-IN")}</strong></div>
      <div class="sim-metric"><small>Monthly GMV</small><strong>${formatCurrency(gmv)}</strong></div>
      <div class="sim-metric"><small>Contribution / order</small><strong>${formatCurrency(contributionPerOrder)}</strong></div>
      <div class="sim-metric"><small>Contribution after fixed cost & spend</small><strong>${formatCurrency(contribution-v["sim-fixed"]-v["sim-spend"])}</strong></div>`;
    const leadOrders = v["sim-leads"] * 1.5 * v["sim-conversion"] / 100;
    const conversionOrders = v["sim-leads"] * Math.min(v["sim-conversion"]+5,100) / 100;
    document.getElementById("sim-comparison").innerHTML = `
      <div class="comparison-row"><strong>Increase leads by 50%</strong><span>${leadOrders.toLocaleString("en-IN")} orders</span><small>${formatCurrency(leadOrders*contributionPerOrder)} contribution before acquisition costs</small></div>
      <div class="comparison-row"><strong>Improve conversion by 5 points</strong><span>${conversionOrders.toLocaleString("en-IN")} orders</span><small>${formatCurrency(conversionOrders*contributionPerOrder)} contribution before conversion investment</small></div>
      <p class="source-note">The comparison excludes incremental acquisition costs, supply constraints and quality effects. Include them before choosing.</p>`;
  }
  inputIds.forEach(id => document.getElementById(id).addEventListener("input", update));
  update();
}

const companyLibrary = [
  ["Urban Company","Managed home-services marketplace","Customers seeking convenient, quality-assured home services; professionals seeking demand and tools.","Two-sided marketplace with service, trust and fulfilment operations.","Professional supply, quality variance, utilisation and lead conversion.","https://www.urbancompany.com/"],
  ["Zomato","Food discovery, ordering and delivery ecosystem","Consumers, restaurants and advertisers.","Marketplace transactions and advertising-related services; validate current reporting in filings.","Delivery economics, customer frequency, restaurant economics and city density.","https://www.eternal.com/"],
  ["Swiggy","On-demand food and convenience platform","Consumers, restaurants, delivery partners and merchants.","Multi-category marketplace; use official investor materials for current segment detail.","Order density, delivery cost and balancing category expansion.","https://www.swiggy.com/"],
  ["Amazon","Global commerce, marketplace and cloud platform","Consumers, sellers, developers and organisations.","Retail, third-party seller services, subscriptions and AWS; segment detail in annual reports.","Scale, logistics investment, working capital and marketplace trust.","https://ir.aboutamazon.com/"],
  ["Flipkart","Indian digital commerce marketplace","Indian consumers and third-party sellers.","Marketplace-led commerce with logistics and related services; verify structure from official disclosures.","Peak-season capacity, returns, seller quality and delivery economics.","https://stories.flipkart.com/"],
  ["Apple","Integrated consumer technology ecosystem","Consumers, developers and enterprises.","Hardware, services and accessories; rely on annual reports for current segment mix.","Product cycles, supply chain concentration and ecosystem regulation.","https://investor.apple.com/"],
  ["Tesla","Electric vehicles, energy and charging ecosystem","Vehicle buyers, fleet operators and energy customers.","Vehicle, energy and software-related businesses; see SEC filings for reporting.","Manufacturing scale, capital intensity, pricing and technology execution.","https://ir.tesla.com/"],
  ["Airbnb","Asset-light accommodation and experiences marketplace","Guests and hosts.","Booking-related service fees; check annual reports for recognition and segment definitions.","Trust and safety, local regulation, supply quality and seasonality.","https://investors.airbnb.com/"],
  ["IKEA","Global home-furnishing retail and design system","Households seeking functional, affordable home products.","Retail sales and franchise system; company structure differs by market.","Low-cost design, sourcing, inventory and large-format fulfilment.","https://www.ikea.com/"],
  ["Zerodha","Indian online brokerage and financial services","Self-directed investors and traders.","Brokerage and related financial services; verify current details on official disclosures.","Trust, platform reliability, regulatory compliance and active-market cycles.","https://zerodha.com/"],
  ["Reliance Industries","Diversified Indian conglomerate","Consumers, enterprises and industrial customers.","Multiple reported segments; use official annual reports for current figures.","Capital allocation across businesses, integration and execution complexity.","https://www.ril.com/"],
  ["Lenskart","Omnichannel eyewear retailer and technology platform","Eyewear consumers with online and offline needs.","Retail product sales and omnichannel services; verify via official filings.","Store economics, inventory, customer experience and market expansion.","https://www.lenskart.com/"]
];

function renderCompanies(query = "") {
  const grid = document.getElementById("company-grid");
  const companies = companyLibrary.filter(company => company.slice(0,4).join(" ").toLowerCase().includes(query.toLowerCase()));
  grid.innerHTML = companies.map(company => `
    <article class="panel company-card">
      <div class="company-card-head"><span class="tag">${company[1]}</span><a href="${company[5]}" target="_blank" rel="noopener noreferrer">Official source ↗</a></div>
      <h3>${company[0]}</h3>
      <dl>
        <dt>Customers & value</dt><dd>${company[2]}</dd>
        <dt>Model to investigate</dt><dd>${company[3]}</dd>
        <dt>Strategic questions</dt><dd>${company[4]}</dd>
      </dl>
      <p class="source-note">Strategic analysis is educational interpretation, not a verified company statement. Check current reports for facts and financial data.</p>
    </article>`).join("");
  const search = document.getElementById("company-search");
  if (search) search.oninput = event => renderCompanies(event.target.value);
}

function renderSkills() {
  const container = document.getElementById("skill-summary");
  const skillRows = pillars.map((pillar,index) => {
    const lessons = curriculum[index].modules.flatMap(module => module.lessons.map((lesson,lessonIndex) => ({module,lesson,lessonIndex})));
    const completed = lessons.filter(item => data.lessonProgress[lessonKey(index,item.module.index ?? curriculum[index].modules.indexOf(item.module),item.lessonIndex,item.lesson)]).length;
    const earned = lessons.filter(item => {
      const mIndex = curriculum[index].modules.indexOf(item.module);
      const key = lessonKey(index,mIndex,item.lessonIndex,item.lesson);
      return data.assessmentAnswers[key] === item.lesson.assessment?.answer;
    }).length;
    const assessmentCount = lessons.filter(item => item.lesson.assessment).length;
    const progress = lessons.length ? completed / lessons.length : 0;
    const accuracy = assessmentCount ? earned / assessmentCount : 0;
    const score = Math.round(progress * 70 + accuracy * 30);
    const level = score >= 90 ? "Expert" : score >= 70 ? "Advanced" : score >= 45 ? "Intermediate" : score >= 20 ? "Developing" : score > 0 ? "Beginner" : "Not started";
    return `<article class="panel skill-card"><div><strong>${pillar[0]}</strong><span>${level}</span></div><div class="bar"><span style="width:${score}%"></span></div><small>${completed}/${lessons.length} lessons · ${assessmentCount ? Math.round(accuracy*100) : 0}% assessment accuracy</small></article>`;
  });
  container.innerHTML = skillRows.join("");
  const last7 = (data.sessions || []).filter(session => Date.now()-new Date(session.date).getTime() <= 7*86400000);
  const hours = last7.reduce((sum,session) => sum + Number(session.minutes || 0),0)/60;
  const isThisWeek = item => Date.now()-new Date(item.submittedAt || item.date).getTime() <= 7*86400000;
  const thisWeekCases = data.caseSubmissions.filter(isThisWeek).length;
  const thisWeekGuesses = data.guesstimateAttempts.filter(isThisWeek).length;
  const completedLessons = curriculum.reduce((sum,pillar,index)=>sum+pillar.modules.reduce((subtotal,module,moduleIndex)=>subtotal+module.lessons.filter((lesson,lessonIndex)=>data.lessonProgress[lessonKey(index,moduleIndex,lessonIndex,lesson)]).length,0),0);
  document.getElementById("weekly-review-content").innerHTML = `
    <ul><li>Learning sessions logged this week: <strong>${last7.length}</strong> (${hours.toFixed(1)} hours).</li>
    <li>Total lessons completed: <strong>${completedLessons}</strong>.</li>
    <li>Case submissions: <strong>${thisWeekCases}</strong>; guesstimate attempts: <strong>${thisWeekGuesses}</strong>.</li>
    <li>Next focus: complete a lesson in the lowest-progress pillar and revisit any incorrect assessment.</li></ul>`;
}

function renderMentor() {
  const textarea = document.getElementById("mentor-question");
  const latest = data.mentorHistory[data.mentorHistory.length-1];
  if (latest) textarea.value = latest.query;
  document.getElementById("mentor-response").innerHTML = latest ? `<p class="source-note">Most recent curriculum search: ${escapeHtml(latest.query)} · ${todayLabel(latest.date)}</p>` : "";
}

function searchCurriculum(query) {
  const terms = query.toLowerCase().split(/[^a-z0-9]+/).filter(term=>term.length>2);
  return curriculum.flatMap((pillar,pillarIndex)=>pillar.modules.flatMap(module=>module.lessons.map(lesson=>({pillarIndex,pillar:pillars[pillarIndex][0],module:module.title,lesson,searchText:[lesson.title,lesson.objective,...lesson.teaching,lesson.example,lesson.exercise].join(" ").toLowerCase()}))))
    .map(item=>({...item,score:terms.reduce((score,term)=>score+(item.searchText.includes(term)?1:0),0)}))
    .filter(item=>item.score>0)
    .sort((a,b)=>b.score-a.score)
    .slice(0,3);
}

document.querySelector(".nav").addEventListener("click", event => {
  const button = event.target.closest(".nav-item");
  if (button) render(button.dataset.view);
});

document.addEventListener("click", event => {
  const viewLink = event.target.closest("[data-view-link]");
  if (viewLink) render(viewLink.dataset.viewLink);
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "open-chapter") {
    renderPillar(Number(event.target.closest("[data-pillar-index]").dataset.pillarIndex));
  }
  if (action === "open-pillar") {
    renderPillar(Number(event.target.closest("[data-pillar-index]").dataset.pillarIndex));
  }
  if (action === "open-module") {
    const button = event.target.closest("[data-action='open-module']");
    renderPillar(Number(button.dataset.pillarIndex), Number(button.dataset.moduleIndex), 0);
  }
  if (action === "open-lesson") {
    const button = event.target.closest("[data-action='open-lesson']");
    renderPillar(Number(button.dataset.pillarIndex), Number(button.dataset.moduleIndex), Number(button.dataset.lessonIndex));
  }
  if (action === "complete-lesson") {
    const button = event.target.closest("[data-action='complete-lesson']");
    const pillarIndex = Number(button.dataset.pillarIndex);
    const moduleIndex = Number(button.dataset.moduleIndex);
    const lessonIndex = Number(button.dataset.lessonIndex);
    const lesson = curriculum[pillarIndex].modules[moduleIndex].lessons[lessonIndex];
    const key = lessonKey(pillarIndex, moduleIndex, lessonIndex, lesson);
    if (data.lessonProgress[key]) delete data.lessonProgress[key];
    else data.lessonProgress[key] = true;
    data.pillarProgress[pillarIndex] = Math.max(Number(data.pillarProgress[pillarIndex])||0,getPillarProgress(pillarIndex));
    save();
    updateSidebarProgress();
    renderPillar(pillarIndex, moduleIndex, lessonIndex);
  }
  if (action === "submit-assessment") {
    const button = event.target.closest("[data-action='submit-assessment']");
    const pillarIndex = Number(button.dataset.pillarIndex);
    const moduleIndex = Number(button.dataset.moduleIndex);
    const lessonIndex = Number(button.dataset.lessonIndex);
    const lesson = curriculum[pillarIndex].modules[moduleIndex].lessons[lessonIndex];
    const key = lessonKey(pillarIndex, moduleIndex, lessonIndex, lesson);
    const selected = document.querySelector('input[name="assessment"]:checked');
    const feedback = document.getElementById("assessment-feedback");
    if (!selected) {
      feedback.textContent = "Choose an answer before checking.";
      feedback.className = "assessment-incorrect";
      return;
    }
    const answer = Number(selected.value);
    data.assessmentAnswers[key] = answer;
    save();
    if (answer === lesson.assessment.answer) {
      feedback.textContent = "Correct.";
      feedback.className = "assessment-correct";
    } else {
      feedback.textContent = "Not quite. Re-read the assumptions and try again.";
      feedback.className = "assessment-incorrect";
    }
  }
  if (action === "save-scenario") {
    const calculator = calculators.find(item => item.id === document.getElementById("calculator-select").value);
    const values = Object.fromEntries([...document.querySelectorAll("[data-calc-field]")].map(input => [input.dataset.calcField,Number(input.value)]));
    const invalidPercent = Object.entries(values).some(([key,value]) => ["conversion","take","payout","variable","margin"].includes(key) && value > 100);
    const invalidContribution = calculator.id === "contribution" && values.payout + values.variable > 100;
    if (Object.values(values).some(value => !Number.isFinite(value) || value < 0) || invalidPercent || invalidContribution) {
      showNotice("Correct invalid calculator inputs before saving.", "error");
      return;
    }
    data.savedScenarios.push({ id: createId(), name: `${calculator.title} · ${todayLabel()}`, calculatorId: calculator.id, values, savedAt: new Date().toISOString() });
    save();
    renderSavedScenarios();
    showNotice("Scenario saved.");
  }
  if (action === "load-scenario") {
    const scenario = data.savedScenarios[Number(event.target.closest("[data-scenario-index]").dataset.scenarioIndex)];
    if (scenario) renderFinance(scenario.calculatorId,scenario.values);
  }
  if (action === "reset-calculator") renderFinance(document.getElementById("calculator-select").value);
  if (action === "save-case-draft") {
    const caseId = event.target.closest("[data-case-id]").dataset.caseId;
    data.caseDrafts[caseId] = document.getElementById("case-draft")?.value || "";
    save();
    showNotice("Case draft saved.");
  }
  if (action === "submit-case") {
    const caseId = event.target.closest("[data-case-id]").dataset.caseId;
    const answerText = (data.caseDrafts[caseId] || document.getElementById("case-draft")?.value || "").trim();
    if (answerText.length < 50) {
      showNotice("Add a fuller analysis (at least 50 characters) before submitting.", "error");
      return;
    }
    const checks = [
      ["Business understanding", /\b(customer|market|platform|business model|value|segment)\b/i, "Connect the issue to customer value, market or business-model economics."],
      ["Numerical reasoning", /(\d|₹|%|crore|lakh).*(×|x|\*|\/|per|versus|vs\.?)/i, "Show a calculation, its units and the assumptions used."],
      ["Logical reasoning", /\b(because|therefore|if|hypothesis|cause|impact|implies)\b/i, "Make the chain from evidence to diagnosis explicit."],
      ["Strategic depth", /\b(prioriti[sz]|trade.?off|recommend|bottleneck|alternative|risk)\w*/i, "Compare choices and explain the trade-off behind your recommendation."],
      ["Practical execution", /\b(owner|metric|pilot|week|90.?day|track|guardrail|capacity)\w*/i, "Specify an owner, metric, timeline and operational guardrail."]
    ];
    const dimensionScores = checks.map(([name,pattern,hint]) => {
      const found = (answerText.match(new RegExp(pattern.source,"gi")) || []).length;
      const score = found >= 2 && answerText.length >= 180 ? 8 : found ? 5 : 0;
      return { name, score, hint, met: found > 0 };
    });
    const score = dimensionScores.reduce((sum,item)=>sum+item.score,0)/dimensionScores.length;
    const feedback = dimensionScores.filter(item=>!item.met).map(item=>item.hint);
    const submission = { id: createId(), caseId, answerText, score, dimensionScores, feedback, submittedAt:new Date().toISOString() };
    data.caseSubmissions.push(submission);
    data.cases = Math.max((Number(data.cases)||0)+1,data.caseSubmissions.length);
    data.scores.push(score);
    save();
    const review = document.getElementById("case-review");
    review.innerHTML = `<h3>Completeness review · ${score.toFixed(1)}/10</h3><p>This transparent local heuristic checks for writing signals; it does not verify calculations or judge the quality of your business insight.</p><div class="rubric-grid">${dimensionScores.map(item=>`<div><strong>${item.name}</strong><span>${item.score}/10</span>${item.met?"":"<small>"+item.hint+"</small>"}</div>`).join("")}</div><button class="text-button" data-action="reveal-case-solution" data-case-id="${caseId}">Compare with worked solution</button>`;
    document.getElementById("case-status").textContent = "Attempted";
    showNotice("Submission saved. Review the rubric and compare with the worked solution.");
  }
  if (action === "reveal-case-solution") {
    const caseId = event.target.closest("[data-case-id]").dataset.caseId;
    const solutions = {
      urban:["2,000 orders; ₹5 crore GMV; ₹6,250 contribution/order; ₹1.25 crore total contribution; ₹1.10 crore after ₹15 lakh fixed cost.","Lead expansion gives 3,000 orders versus 2,500 from conversion improvement, before incremental acquisition cost or capacity effects.","A sound allocation depends on the diagnosed bottleneck. Use staged tests, CAC caps, available professional hours and cancellation/service-quality guardrails.","Run a baseline and pilot, review funnel and contribution weekly, expand only when incremental contribution exceeds acquisition and capacity cost."],
      zomato:["GMV = 1.2m × ₹420 = ₹50.4 crore. Modelled revenue = ₹10.08 crore. Variable cost = ₹5.4 crore. Contribution before fixed = ₹4.68 crore.","After ₹1.1 crore fixed costs, modelled surplus is ₹3.58 crore/month before other unlisted costs and cancellation effects. This is not actual company performance.","Validate metric definitions and fully-loaded cost, then segment cancellations and contribution by time, restaurant and order type.","Pilot one targeted intervention with customer experience, restaurant economics, cancellations and contribution per order as guardrails."],
      zerodha:["Unadjusted LTV/CAC = ₹3,000/₹1,200 = 2.5×.","A proportional 30% reduction gives adjusted LTV ₹2,100 and LTV/CAC 1.75×; this is only a sensitivity.","Run a controlled cohort test and validate contribution, retention, support burden and compliance before scaling acquisition.","Monitor funded-to-active conversion, complaint rates, resolution times and regulatory exceptions."]
    };
    const review = document.getElementById("case-review");
    review.innerHTML = `<div class="case-solution"><p class="eyebrow">WORKED SOLUTION · COMPARE YOUR ASSUMPTIONS</p><ol>${solutions[caseId].map(point=>`<li>${point}</li>`).join("")}</ol><p>Alternative answers are valid when assumptions, calculations, constraints and trade-offs are explicit.</p></div>`;
  }
  if (action === "save-uc-scenario") {
    const values = Object.fromEntries(["sim-leads","sim-conversion","sim-aov","sim-payout","sim-variable","sim-fixed","sim-spend"].map(id => [id,Number(document.getElementById(id).value)]));
    if (Object.values(values).some(value => !Number.isFinite(value) || value < 0) || values["sim-conversion"] > 100 || values["sim-payout"] + values["sim-variable"] > 100) {
      showNotice("Correct invalid simulator inputs before saving.", "error");
      return;
    }
    data.savedScenarios.push({ id: createId(), name: `UC Painting · ${todayLabel()}`, simulator: "urban-company-painting", values, savedAt: new Date().toISOString() });
    save();
    showNotice("Urban Company scenario saved.");
  }
  if (action === "export-data") exportData();
  if (action === "import-data") document.getElementById("backup-file").click();
  if (action === "ask-mentor") {
    const query = document.getElementById("mentor-question").value.trim();
    const response = document.getElementById("mentor-response");
    if (query.length < 3) {
      showNotice("Enter a question or a few search terms first.", "error");
      return;
    }
    const matches = searchCurriculum(query);
    data.mentorHistory.push({ id:createId(), query, date:new Date().toISOString() });
    save();
    response.innerHTML = matches.length
      ? `<p class="eyebrow">MATCHING CURRICULUM MATERIAL · OFFLINE SEARCH</p>${matches.map(match=>`<article class="mentor-result"><small>${match.pillar} · ${match.module}</small><h3>${escapeHtml(match.lesson.title)}</h3><p>${escapeHtml(match.lesson.objective)}</p><p>${escapeHtml(match.lesson.teaching[0])}</p></article>`).join("")}<div class="mentor-socratic"><strong>Think it through:</strong> What evidence would change your conclusion, and which assumption has the greatest impact?</div>`
      : `<p>No matching curriculum lesson found. Try terms such as marketplace, contribution, conversion, pricing, or MECE.</p>`;
    showNotice("Searched your saved curriculum. No external AI was called.");
  }
  if (action === "toggle-timer") toggleGuesstimateTimer(event.target.closest("[data-action]"));
  if (action === "bookmark-guesstimate") {
    const bookmarks = new Set(data.guesstimateBookmarks || []);
    if (bookmarks.has(activeGuesstimateId)) bookmarks.delete(activeGuesstimateId);
    else bookmarks.add(activeGuesstimateId);
    data.guesstimateBookmarks = [...bookmarks];
    save();
    event.target.textContent = bookmarks.has(activeGuesstimateId) ? "★ Bookmarked" : "☆ Bookmark";
  }
  if (action === "toggle-bookmarks-filter") {
    guesstimateBookmarksOnly = !guesstimateBookmarksOnly;
    renderGuesstimates();
  }
  if (action === "reveal-guesstimate") revealGuesstimate();
  if (action === "submit-guesstimate") submitGuesstimate();
  if (action === "back-learning") render("learning");
  if (action === "continue-case") render("cases");
  if (action === "new-case") document.querySelector(".nav-item[data-view='cases']").click();
  if (action === "add-log") document.getElementById("session-dialog").showModal();
  if (action === "close-dialog") document.getElementById("session-dialog").close();
  if (action === "start-guesstimate") {
    const filtered = guesstimateBank.filter(question =>
      (!activeGuesstimateCategory || question.category === activeGuesstimateCategory) &&
      (!activeGuesstimateDifficulty || question.difficulty === activeGuesstimateDifficulty) &&
      (!guesstimateBookmarksOnly || (data.guesstimateBookmarks || []).includes(question.id))
    );
    const unsolved = filtered.filter(question => !data.guesstimateAttempts.some(attempt => attempt.questionId === question.id));
    const pool = unsolved.length ? unsolved : filtered;
    if (!pool.length) {
      showNotice("No unsolved questions match these filters. Change a filter or add a bookmark.", "error");
      return;
    }
    activeGuesstimateId = pool[Math.floor(Math.random()*pool.length)].id;
    guesstimateElapsed = 0;
    document.getElementById("guess-answer").value = "";
    document.getElementById("guess-final-answer").value = "";
    renderGuesstimates();
  }
});

function toggleGuesstimateTimer(button) {
  if (guesstimateTimer) {
    clearInterval(guesstimateTimer);
    guesstimateTimer = null;
    button.textContent = "Resume timer";
    return;
  }
  button.textContent = "Pause timer";
  guesstimateTimer = setInterval(() => {
    guesstimateElapsed++;
    const label = document.getElementById("guess-timer");
    if (label) label.textContent = `${String(Math.floor(guesstimateElapsed/60)).padStart(2,"0")}:${String(guesstimateElapsed%60).padStart(2,"0")}`;
  },1000);
}

function exportData() {
  const backup = { format: "strategyos-backup", version: 1, exportedAt: new Date().toISOString(), data };
  const url = URL.createObjectURL(new Blob([JSON.stringify(backup,null,2)],{type:"application/json"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = `strategyos-backup-${new Date().toISOString().slice(0,10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
  showNotice("Backup exported.");
}

function mergeUnique(existing, incoming) {
  const result = [...existing];
  const signatures = new Set(existing.map(item => item.id || JSON.stringify(item)));
  incoming.forEach(item => {
    const signature = item.id || JSON.stringify(item);
    if (!signatures.has(signature)) {
      result.push(item);
      signatures.add(signature);
    }
  });
  return result;
}

document.addEventListener("change", async event => {
  if (event.target.id !== "backup-file") return;
  const file = event.target.files[0];
  if (!file) return;
  try {
    const payload = JSON.parse(await file.text());
    const imported = payload?.format === "strategyos-backup" ? payload.data : payload;
    if (!imported || typeof imported !== "object" || !Array.isArray(imported.sessions)) throw new Error("This file is not a valid StrategyOS backup.");
    const arrayFields = ["logs","scores","caseSubmissions","guesstimateAttempts","savedScenarios","mentorHistory","guesstimateBookmarks"];
    const objectFields = ["completedTopics","lessonProgress","assessmentAnswers","lessonNotes","caseDrafts","guesstimateDrafts"];
    if (arrayFields.some(key => imported[key] !== undefined && !Array.isArray(imported[key])) ||
        objectFields.some(key => imported[key] !== undefined && (!imported[key] || typeof imported[key] !== "object" || Array.isArray(imported[key])))) {
      throw new Error("This backup contains invalid fields and was not imported.");
    }
    if (!window.confirm("Merge this backup with the progress already in this browser? Existing records will be kept.")) return;
    const arrays = ["sessions","caseSubmissions","guesstimateAttempts","savedScenarios","mentorHistory","guesstimateBookmarks"];
    arrays.forEach(key => { data[key] = mergeUnique(data[key] || [], imported[key] || []); });
    data.scores = mergeScoreHistory(data.scores || [], imported.scores || []);
    ["completedTopics","lessonProgress","assessmentAnswers","lessonNotes","caseDrafts","guesstimateDrafts"].forEach(key => { data[key] = { ...(imported[key] || {}), ...(data[key] || {}) }; });
    data.logs = mergeUnique(data.logs || [],imported.logs || []);
    data.pillarProgress = pillars.map((_,index)=>Math.max(Number(data.pillarProgress?.[index])||0,Number(imported.pillarProgress?.[index])||0));
    data.cases = Math.max(Number(data.cases)||0,Number(imported.cases)||0);
    data.guesstimates = Math.max(data.guesstimateAttempts.length,Number(data.guesstimates)||0,Number(imported.guesstimates)||0);
    save();
    showNotice("Backup merged. Existing browser progress was preserved.");
    render("overview");
  } catch (error) {
    console.error("Could not import StrategyOS backup.",error);
    showNotice(error.message || "Could not read the backup.", "error");
  } finally {
    event.target.value = "";
  }
});

document.getElementById("session-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const score = form.get("score") === "" ? null : Number(form.get("score"));
  const entry = { topic: form.get("topic"), assignment: form.get("assignment"), minutes: Number(form.get("minutes")), score, lesson: form.get("lesson"), date: new Date().toISOString() };
  data.sessions.push(entry);
  if (score !== null) data.scores.push(score);
  save();
  event.currentTarget.reset();
  document.getElementById("session-dialog").close();
  render("log");
});

document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("strategyOS-theme", document.body.classList.contains("dark") ? "dark" : "light");
});
if (localStorage.getItem("strategyOS-theme") === "dark") document.body.classList.add("dark");
render();
initializeIndexedDb().then(() => render(currentView));
