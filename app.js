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
