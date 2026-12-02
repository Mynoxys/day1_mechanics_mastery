// Hand-picked SOC 105 flashcards. One card per idea you can be tested on:
// sibling concepts share a card (that's how the exam asks about them), and
// big facts are grouped instead of one card each. Backs stay short —
// if a card needs a paragraph, it belongs in the unit guide, not here.

import type { UnitId } from "./types";

// A back line is either plain text or [term, what it means].
export type CardLine = string | [string, string];

export interface StudyCard {
  id: string;
  unitId: UnitId;
  anchor?: string; // concept id in the unit guide
  front: string;
  frontSub?: string; // second question on the same card (usually a number)
  back: CardLine[];
  test?: string; // the one question that tells the options apart
}

export const CURATED_CARDS: StudyCard[] = [
  // ------------------------------------------------------------ Unit 5 · Socialization and Interaction
  {
    id: "u5-socialization",
    unitId: "u5",
    anchor: "u5-socialization",
    front: "Socialization — what is it, and how is it different from culture (U4)?",
    back: [
      "The lifelong process of learning how to act in your society — and becoming a particular someone along the way.",
      ["Culture", "what gets learned (values, norms, material culture)."],
      ["Socialization", "the learning itself. You can’t be born with it — there’s far too much."],
    ],
    test: "Naming what is learned (culture) or the learning (socialization)?",
  },
  {
    id: "u5-primary-secondary",
    unitId: "u5",
    anchor: "u5-primary-socialization",
    front: "Primary vs. secondary socialization",
    back: [
      ["Primary", "a young child learning the basics (talking, self-care, holding back urges) from caregivers."],
      ["Secondary", "everything else — media, work, friends — for the rest of your life, including things you seek out."],
      "Secondary runs alongside primary; it doesn’t wait for childhood to end.",
    ],
    test: "Caregiver + young child + basics → primary. Anything wider or lifelong → secondary.",
  },
  {
    id: "u5-identity",
    unitId: "u5",
    anchor: "u5-identity",
    front: "Social identity vs. self-identity",
    back: [
      ["Social identity", "the boxes other people put you in."],
      ["Self-identity", "how those boxes land inside you — your own sense of who you are."],
      "Identity = the tug between the two. Not a fixed inner essence.",
    ],
    test: "Who is doing the labeling — others or you?",
  },
  {
    id: "u5-setting-role",
    unitId: "u5",
    anchor: "u5-social-roles",
    front: "Social setting vs. social role",
    back: [
      ["Setting", "the whole scene — where, when, and what’s expected (party vs. funeral)."],
      ["Role", "the script for one position inside that scene (the host, the mourner)."],
    ],
    test: "Describing the whole scene (setting) or one person’s part in it (role)?",
  },
  {
    id: "u5-life-course",
    unitId: "u5",
    anchor: "u5-life-course",
    front: "Life course — what’s the sociological point?",
    back: [
      "Life comes in chapters (childhood, adulthood, retirement), each with its own roles and identities. Each move between chapters = a burst of new socialization.",
      "The chapters are made by society, not biology — they’ve changed a lot over time (Unit 2: social construction).",
    ],
  },
  {
    id: "u5-mead",
    unitId: "u5",
    anchor: "u5-mead-me",
    front: "Mead: the “I” vs. the “me” vs. the generalized other",
    back: [
      ["“I”", "raw impulse — wants it now, ignores who’s watching."],
      ["“me”", "you seeing yourself through others’ eyes (“what will they think?”). Growing up = this grows."],
      ["Generalized other", "when the audience in your head stops being specific people and becomes “people” in general."],
    ],
    test: "Impulse (I) or self-check (me)? Can you name who’s judging? If not → generalized other.",
  },
  {
    id: "u5-mead-piaget-becker",
    unitId: "u5",
    anchor: "u5-piaget",
    front: "Mead vs. Piaget vs. Becker",
    back: [
      "Mead and Piaget agree: growing up = thinking more abstractly. They differ on how.",
      ["Mead", "through other people (taking on their view of you)."],
      ["Piaget", "by handling the world directly, in four phases; others stay in the background."],
      ["Becker", "even getting high is learned — you’re taught how, what to notice, and that it feels good. Combines both."],
    ],
  },
  {
    id: "u5-interaction",
    unitId: "u5",
    anchor: "u5-interaction",
    front: "Interaction (U5) — what is it, and why does socialization need it?",
    back: [
      "Trading signals and meanings — words, looks, gestures — in some setting.",
      "Symbols don’t explain themselves (U4: the signifier–signified link is arbitrary), so the only way to learn what they mean is by interacting.",
      "U3 used interaction as the focus of symbolic interactionism; U5 breaks it into parts and makes it how socialization happens.",
    ],
  },
  {
    id: "u5-normal-civil-unequal",
    unitId: "u5",
    anchor: "u5-civil-inattention",
    front: "Normal interaction vs. civil inattention vs. unequal interaction",
    back: [
      ["Normal", "autopilot — taken for granted (not “average” or “good”). The vast majority of interaction."],
      ["Civil inattention", "noticing strangers but politely not engaging. Not rude — and still interaction."],
      ["Unequal", "the setting gives one side the superior role and the other the inferior one."],
    ],
  },
  {
    id: "u5-dramaturgy",
    unitId: "u5",
    anchor: "u5-dramaturgy",
    front: "Goffman: front stage vs. back stage vs. audience segregation",
    back: [
      "Dramaturgy = social life as theater: we perform roles for audiences. (Not “people are fake.”)",
      ["Front stage", "the audience is watching — you’re performing."],
      ["Back stage", "out of view, getting ready (often for the same role)."],
      ["Audience segregation", "keeping two audiences apart so one can’t undercut your act for the other."],
    ],
  },
  {
    id: "u5-eruptions",
    unitId: "u5",
    anchor: "u5-interactional-vandalism",
    front: "Eruption vs. breaching experiment vs. interactional vandalism",
    back: [
      "All three break the smooth order of interaction. The difference is why.",
      ["Eruption", "by accident — patched with an apology, joke, or reframing."],
      ["Breaching experiment", "on purpose, for research — to reveal a hidden rule."],
      ["Interactional vandalism", "on purpose, to gain something (pressure, advantage)."],
    ],
    test: "Mistake, research, or strategy?",
  },
  {
    id: "u5-mediation",
    unitId: "u5",
    anchor: "u5-mediation",
    front: "Mediation (mediated interaction)",
    back: [
      "A technology between people (writing, screens, apps) stretches interaction across time and space.",
      "Who controls the medium matters: control it and you use it; don’t and it works on you.",
      "Not a neutral third person settling a dispute.",
    ],
  },
  {
    id: "u5-facts",
    unitId: "u5",
    front: "Unit 5 big facts — guess each first",
    frontSub: "1940 life expectancy vs. retirement age? · Years lived after retiring today? · Share of interactions that are “normal”? · Social media and depression/anxiety?",
    back: [
      ["1940", "life expectancy was at or below the retirement age."],
      ["Today", "about 15 more years for men, 18 for women."],
      ["Normal interaction", "the vast majority."],
      ["Social media", "growing evidence of quite negative effects."],
    ],
  },

  // ------------------------------------------------------------ Unit 6 · Structures and Organizations
  {
    id: "u6-structures",
    unitId: "u6",
    anchor: "u6-social-structures",
    front: "Social structures — the three kinds",
    back: [
      "Regular, repeating patterns of interaction — the glue binding people into society.",
      ["Group", "people who interact regularly and feel like an “us.”"],
      ["Organization", "formal positions and rules (above all, bureaucracy)."],
      ["Network", "a map of who is tied to whom."],
    ],
  },
  {
    id: "u6-aggregate-group",
    unitId: "u6",
    anchor: "u6-aggregate",
    front: "Aggregate vs. group",
    back: [
      ["Aggregate", "people who only share a place (a bus, a waiting room)."],
      ["Group", "two tests: regular interaction AND a shared “us.”"],
    ],
    test: "If they scattered, would anyone feel they’d lost an “us”?",
  },
  {
    id: "u6-primary-secondary",
    unitId: "u6",
    anchor: "u6-primary-group",
    front: "Primary vs. secondary group",
    back: [
      ["Primary", "intense, emotional, face-to-face; belonging is part of who you are (family, closest friends)."],
      ["Secondary", "every other group — still a real group, just looser."],
    ],
  },
  {
    id: "u6-group-vs-socialization",
    unitId: "u6",
    anchor: "u6-primary-group",
    front: "Trap: primary/secondary GROUP (U6) vs. primary/secondary SOCIALIZATION (U5)",
    back: [
      "Same words, different scales.",
      ["Groups", "sorted by how intense and face-to-face they are."],
      ["Socialization", "sorted by life stage and source (caregivers early vs. everything after)."],
    ],
  },
  {
    id: "u6-in-out",
    unitId: "u6",
    anchor: "u6-in-out-group",
    front: "In-group/out-group vs. homophily",
    back: [
      ["In/out-group", "an “us vs. them” line with status and exclusion. Every group has one; what it’s drawn around is unpredictable."],
      ["Homophily", "a network finding: similar people tend to connect. No ranking, no exclusion."],
    ],
  },
  {
    id: "u6-reference",
    unitId: "u6",
    anchor: "u6-reference-group",
    front: "Reference group: concrete vs. imagined (vs. generalized other)",
    back: [
      "A group you use as a yardstick for your own behavior — “what would they think?”",
      ["Concrete", "real people you know (your family)."],
      ["Imagined", "a type of person you picture, often one you want to become (“what would doctors think?”)."],
      ["Generalized other (U5)", "“people” in general — no specific group."],
    ],
    test: "Can you name the people? Yes → concrete.",
  },
  {
    id: "u6-size",
    unitId: "u6",
    anchor: "u6-group-size-paradox",
    front: "Group size paradox",
    back: [
      "Bigger group = MORE stable (one exit doesn’t kill it) and LESS intense (too many relationships to spread across).",
      "Don’t flip it.",
    ],
  },
  {
    id: "u6-conformity",
    unitId: "u6",
    anchor: "u6-conformity",
    front: "Conformity: what did Asch and Milgram show?",
    frontSub: "How often did Asch’s subjects yield? How many of Milgram’s gave 300-volt shocks?",
    back: [
      "Groups pressure members hard — into false beliefs and into hurting people.",
      ["Asch (1951)", "yielded about a third of the time."],
      ["Milgram (1961)", "every participant reached 300 volts."],
      "The experiment is the method (U3); the pressure is the finding (U6).",
    ],
  },
  {
    id: "u6-bureaucracy",
    unitId: "u6",
    anchor: "u6-bureaucracy",
    front: "Bureaucracy (Weber) — and what’s an “ideal type”?",
    back: [
      "An organization built like a machine to deliver any goal efficiently. Its hallmark is FORMAL rationalization (U2). Not “red tape.”",
      ["Ideal type", "the pure, extreme version you measure real cases against — not the best one. Real bureaucracies don’t need all seven features."],
    ],
  },
  {
    id: "u6-weber-seven",
    unitId: "u6",
    anchor: "u6-ideal-type",
    front: "Weber’s 7 features of bureaucracy — name them",
    back: [
      ["Jurisdiction", "each position has its own turf."],
      ["Expert training", "hired for proven credentials."],
      ["Hierarchy", "everyone has a boss."],
      ["Written rules", "it’s all on file and in procedures."],
      ["Full-time officials", "it’s their only job."],
      ["Separation from private life", "any trained person could do it."],
      ["Organizational ownership", "the organization supplies the tools."],
    ],
  },
  {
    id: "u6-weber-mixups",
    unitId: "u6",
    anchor: "u6-jurisdiction",
    front: "Weber features that get mixed up",
    back: [
      ["Jurisdiction vs. hierarchy", "sideways (whose area?) vs. up-down (who answers to whom?)."],
      ["Separation vs. full-time", "the job doesn’t depend on the person vs. the person focuses only on the job."],
      ["Ownership", "the org owns the tools — not about who owns the company’s stock."],
    ],
  },
  {
    id: "u6-dysfunctions",
    unitId: "u6",
    anchor: "u6-decoupling",
    front: "Bureaucracy’s function vs. decoupling vs. panopticism",
    back: [
      ["Function", "a small staff keeping a huge society running."],
      ["Decoupling", "drifting from its designed goal and efficiently chasing a different one (“lost its way”)."],
      ["Panopticism (Foucault)", "you can’t tell if you’re watched, so you act as if you always are — a few control many."],
    ],
  },
  {
    id: "u6-crossunit-traps",
    unitId: "u6",
    anchor: "u6-panopticism",
    front: "Traps: decoupling vs. latent function (U3) · panopticism vs. conformity",
    back: [
      ["Latent function", "a side effect nobody notices."],
      ["Decoupling", "the organization has swapped its goal."],
      ["Conformity", "pressure from peers in a group."],
      ["Panopticism", "a few watchers + the possibility of being seen."],
    ],
  },
  {
    id: "u6-networks",
    unitId: "u6",
    anchor: "u6-networks",
    front: "Networks vs. organizations",
    back: [
      ["Network", "dots (people/orgs) and lines (ties) — horizontal webs. Not job “networking.”"],
      ["Organization", "vertical chain of command (an org chart)."],
      "Open question: are they two different things (ontological) or two ways of seeing the same thing (epistemological)?",
    ],
  },
  {
    id: "u6-network-findings",
    unitId: "u6",
    anchor: "u6-brokerage",
    front: "The five findings of network analysis",
    back: [
      ["Closure", "ties fill in over time."],
      ["Homophily", "similar connects with similar."],
      ["Contagion", "behaviors and feelings spread along ties."],
      ["Brokerage", "being the bridge between clusters = power (not rank)."],
      ["Weak ties", "new info and jobs come from distant friends of friends."],
    ],
  },
  {
    id: "u6-facts",
    unitId: "u6",
    front: "Unit 6 big facts — how big is government?",
    frontSub: "Federal civilian workers? All levels? Share of the US population? Mostly federal or local?",
    back: [
      ["Federal (no military)", "about 3 million."],
      ["All levels", "about 24–27 million."],
      ["Share of population", "just under 8% — well under a tenth."],
      ["Where", "mostly state, county, and local."],
    ],
  },

  // ------------------------------------------------------------ Unit 8 · Discipline (Deviance & Crime)
  {
    id: "u8-deviance-law",
    unitId: "u8",
    anchor: "u8-deviance",
    front: "Norms → deviance → law → crime",
    back: [
      ["Norms/values (U4)", "the shared expectations."],
      ["Deviance", "acting against what most people expect. Says nothing about the person being evil."],
      ["Law", "the deviance the state writes down and enforces. Breaking it = crime."],
      "Catch: there’s little agreement on how many people must share a norm (the consensus problem).",
    ],
    test: "Only eyebrows go up → deviance. Police and courts → law.",
  },
  {
    id: "u8-four-theories",
    unitId: "u8",
    anchor: "u8-control-theory",
    front: "The four theories of crime — what causes crime in each?",
    back: [
      ["Control", "the offender’s cost–benefit math. Fix: raise costs, cut benefits."],
      ["Conflict", "elites write laws to protect themselves."],
      ["Functionalist (Durkheim)", "institutions lose their grip (anomie)."],
      ["Interactionist", "crime is learned from a group, and society keeps redrawing what counts as crime."],
    ],
  },
  {
    id: "u8-control-conflict",
    unitId: "u8",
    anchor: "u8-conflict-theory",
    front: "Control vs. conflict: what is the law?",
    back: [
      ["Control", "the law is a given, neutral rulebook. Mainstream American common sense. No Unit 3 parent."],
      ["Conflict", "the law is the thing to explain — who wrote it, to protect whom?"],
      "“Control” isn’t surveillance; “conflict” isn’t fighting.",
    ],
  },
  {
    id: "u8-functionalist",
    unitId: "u8",
    anchor: "u8-anomie",
    front: "Functionalism: anomie vs. punishment rituals",
    back: [
      ["Anomie", "the SOURCE — institutions (family, church, neighborhood) weaken, so people do what they please. Not anxiety or anarchy."],
      ["Punishment ritual", "the RESPONSE — trials and vigils where the community restates its rules."],
      "Ritual ≠ control theory’s deterrence: it’s about the group recommitting, not the next offender’s math.",
    ],
    test: "Before the crime (weakening) or after (gathering)?",
  },
  {
    id: "u8-interactionist",
    unitId: "u8",
    anchor: "u8-interactionist-theory",
    front: "Interactionist theory: micro vs. macro claim",
    back: [
      ["Micro", "you’re socialized into crime by a subculture where it’s expected — doing it is conforming."],
      ["Macro", "the line between acceptable and criminal is a social construction (U2), so it moves over time."],
    ],
    test: "How did THIS person learn it (micro), or how did SOCIETY define it (macro)?",
  },
  {
    id: "u8-traditions",
    unitId: "u8",
    front: "Unit 3 traditions → Unit 8 crime theories",
    back: [
      ["Conflict (Marx)", "law as an elite code."],
      ["Structural functionalism", "anomie + punishment rituals."],
      ["Symbolic interactionism", "learning crime + the shifting definition of crime."],
      ["Control theory", "no Unit 3 parent."],
      "Also: “Discipline” in U2 = a science; in U8 = how societies enforce norms.",
    ],
  },
  {
    id: "u8-facts",
    unitId: "u8",
    front: "Unit 8 big facts",
    frontSub: "Is US crime rising or falling? Do immigrants commit more crime? How much agreement on what counts as deviance?",
    back: [
      ["Crime", "the US is safer than ever recorded — falling in cities and elsewhere, apart from a brief COVID bump."],
      ["Immigrants", "no — demonstrably false, then and now."],
      ["Agreement", "little consensus."],
    ],
  },

  // ------------------------------------------------------------ Unit 9 · Inequality
  {
    id: "u9-basics",
    unitId: "u9",
    anchor: "u9-structural-inequality",
    front: "Unequal distribution vs. scarcity vs. structural inequality",
    back: [
      ["Unequal distribution", "some have more, some less."],
      ["Scarcity", "there isn’t enough for everyone to have all they want."],
      ["Structural inequality", "WHO gets more follows social markers — a tilted table."],
    ],
  },
  {
    id: "u9-systems",
    unitId: "u9",
    anchor: "u9-caste",
    front: "Slavery vs. caste vs. ethnic inequality vs. class",
    back: [
      ["Slavery", "people are owned — free vs. unfree."],
      ["Caste", "rank fixed at birth by religion; no moving or mixing."],
      ["Ethnic", "groups sharing a cultural identity, set against other groups."],
      ["Class", "position from income, wealth, education, occupation — you can move."],
    ],
    test: "A low-wage worker who can quit is class, not slavery.",
  },
  {
    id: "u9-components",
    unitId: "u9",
    anchor: "u9-class",
    front: "The parts of class — 4 agreed + 1 controversial",
    back: [
      ["Real income", "your paycheck in what it buys."],
      ["Wealth", "what you own minus what you owe."],
      ["Education", "years or highest degree."],
      ["Occupation", "your work, paid or unpaid; jobs differ in prestige, not just pay."],
      ["Lifestyle (disputed)", "what you buy, who you hang out with, your taste."],
    ],
  },
  {
    id: "u9-income-wealth",
    unitId: "u9",
    anchor: "u9-wealth",
    front: "Income vs. wealth",
    frontSub: "Median wealth: top 10% vs. bottom quarter of US households?",
    back: [
      ["Income", "money flowing in each year."],
      ["Wealth", "the stock left after selling everything and paying all debts. A big salary with bigger debts = little wealth."],
      ["Gap", "≈ $5 million vs. ≈ $1,700 — almost 3,000×. (Median = middle household, so a few billionaires don’t skew it.)"],
    ],
  },
  {
    id: "u9-real-income",
    unitId: "u9",
    anchor: "u9-real-income",
    front: "Real income vs. inflation vs. regional purchasing power",
    frontSub: "What does $1 from 2005 cost today?",
    back: [
      ["Inflation", "the same dollar buys less over TIME → real income corrects for it."],
      ["Purchasing power", "the same salary buys more in some PLACES."],
      ["$1 in 2005", "≈ $1.75 today."],
    ],
    test: "Comparing years (inflation) or cities (purchasing power)?",
  },
  {
    id: "u9-lareau",
    unitId: "u9",
    anchor: "u9-concerted-cultivation",
    front: "Lareau: natural growth vs. concerted cultivation",
    back: [
      ["Natural growth (working class)", "lots of free time; little practice pushing back on authority."],
      ["Concerted cultivation (middle class)", "packed schedule of organized activities; taught to question adults."],
      "Shows class shapes primary socialization (U5) — evidence that lifestyle is part of class.",
    ],
  },
  {
    id: "u9-marx",
    unitId: "u9",
    anchor: "u9-marx-means-of-production",
    front: "Marx: means of production, bourgeoisie, proletariat",
    back: [
      "One question decides your class: do you own the machines and tools that make things?",
      ["Bourgeoisie", "owners."],
      ["Proletariat", "everyone who sells their labor power for a wage (labor as a commodity, U2)."],
      "Ignore earnings: a highly paid employee is still proletariat.",
    ],
  },
  {
    id: "u9-marx-prediction",
    unitId: "u9",
    anchor: "u9-immiseration",
    front: "What did Marx get right and wrong?",
    back: [
      ["Right", "left unregulated, capitalism worsens inequality (backed by Piketty)."],
      ["Wrong", "the inevitable workers’ revolution."],
    ],
  },
  {
    id: "u9-wright",
    unitId: "u9",
    anchor: "u9-contradictory-class-locations",
    front: "Wright: contradictory class locations",
    back: [
      "Many people are part owner, part worker (managers, owner-workers, retirees living off stocks) — Marx’s two boxes don’t fit them, and they’re spreading.",
      "Still about the economy — not Weber’s status.",
    ],
  },
  {
    id: "u9-davis-moore",
    unitId: "u9",
    anchor: "u9-functionalist-inequality",
    front: "Davis & Moore (functionalist) vs. Marx (conflict) on inequality",
    back: [
      ["Davis & Moore", "society needs inequality to reward its most valuable jobs. Flaw: the reward is then used as proof the job was valuable — circular."],
      ["Marx", "inequality is one group gaining at another’s expense."],
    ],
  },
  {
    id: "u9-status-capital",
    unitId: "u9",
    anchor: "u9-social-status",
    front: "Marx vs. Weber’s status vs. Bourdieu’s cultural capital",
    back: [
      ["Marx", "ranks you by what you own."],
      ["Weber: social status", "how much respect your position gets — even without money (a priest)."],
      ["Bourdieu: cultural capital", "the standing to declare what counts as good taste, and have people accept it. Can’t simply buy it."],
    ],
    test: "Simply respected (status), or their verdict on what’s good counts (cultural capital)?",
  },
  {
    id: "u9-poverty",
    unitId: "u9",
    anchor: "u9-absolute-poverty",
    front: "Absolute vs. relative poverty",
    frontSub: "How is the US poverty line set? What’s happened to world extreme poverty?",
    back: [
      ["Absolute", "can you cover basic needs? A fixed bar."],
      ["Relative", "far below what’s normal around you — and it harms health. The US has very high relative poverty."],
      ["Poverty line", "3× the cost of an adequate diet; not adjusted for local costs (except AK and HI)."],
      ["World", "extreme poverty has fallen dramatically over ~200 years."],
    ],
  },
  {
    id: "u9-explanations",
    unitId: "u9",
    anchor: "u9-culture-of-poverty",
    front: "Structural vs. cultural explanations of poverty",
    frontSub: "What share of the poor (16+) worked last year? What share of Americans blame Black poverty on lack of will?",
    back: [
      ["Structural", "forces no individual or group controls (U2 structure, U1 public issues)."],
      ["Cultural", "“cultures of poverty” — learned habits like not saving or not trying."],
      ["Poor who worked", "about a third."],
      ["Blame lack of will", "about a third."],
    ],
  },
  {
    id: "u9-class-matters",
    unitId: "u9",
    anchor: "u9-class-matters",
    front: "“Class Matters” — why is it a natural experiment?",
    back: [
      "Three people have the same heart attack; their outcomes split by class.",
      "Nobody intervened (so not a real experiment, U3) — but the same event holds everything constant except class.",
    ],
  },
  {
    id: "u9-facts-class",
    unitId: "u9",
    anchor: "u9-class-map",
    front: "The US class map — guess the shares",
    frontSub: "Upper? Middle? Working? Lower?",
    back: [
      ["Upper", "about 5%."],
      ["Middle", "about 55% — huge and blurry."],
      ["Working / lower", "about 20% each."],
    ],
  },
  {
    id: "u9-facts-education",
    unitId: "u9",
    anchor: "u9-education",
    front: "Education big facts — guess the shares",
    frontSub: "High-school degree (now vs. 1940s)? College (now vs. 1940)? PhD?",
    back: [
      ["High school", "≈ 90% now vs. under 40% in the 1940s."],
      ["College", "about a third now vs. ≈ 5% in 1940."],
      ["PhD", "≈ 2% (1 in 50)."],
    ],
  },
  {
    id: "u9-facts-gaps",
    unitId: "u9",
    front: "Two more Unit 9 facts",
    frontSub: "Older Black women living alone vs. White married elderly men — poverty risk? · How does liking classical music track class?",
    back: [
      ["Poverty risk", "about 10× higher."],
      ["Classical music", "liking rises with class; dislike rises as class falls."],
    ],
  },

  // ------------------------------------------------------------ Unit 10 · Race and Ethnicity
  {
    id: "u10-ethnicity-race",
    unitId: "u10",
    anchor: "u10-race",
    front: "Ethnicity vs. race",
    back: [
      ["Ethnicity", "cultural markers that set a group apart — at least one of language, dress, shared history, religion, ancestry."],
      ["Race", "a special type of ethnicity: the line is drawn on actual or purported physical characteristics — and usually ranked, one group on top."],
      "Every race is an ethnicity; not every ethnicity is a race (Bosnia: deep ethnic divides, hard for outsiders to see).",
    ],
    test: "Is the line drawn on bodies (race) or on culture alone (ethnicity)?",
  },
  {
    id: "u10-grid",
    unitId: "u10",
    anchor: "u10-bias",
    front: "Bias vs. prejudice vs. institutional discrimination vs. segregation",
    back: [
      ["Bias", "a person, unaware."],
      ["Prejudice", "a person, aware race/ethnicity is why."],
      ["Institutional discrimination", "a policy whose effect is unequal — no matter the goal."],
      ["Segregation", "a policy whose stated goal is inequality."],
    ],
    test: "Person or policy? Then: did they know / was it the stated goal?",
  },
  {
    id: "u10-racialization",
    unitId: "u10",
    anchor: "u10-racialization",
    front: "Racialization — and why sociologists don’t chase “natural” race",
    back: [
      "Racialization = socially constructed racial ascription. Powerful effects, but it reflects society’s interests and structures.",
      "No persuasive biological account; Herrnstein (1994) debunked in Inequality by Design: within-group gaps ≫ between-group gaps, and scores rise over time.",
      "Evidence: census boxes track slavery, expansion, migration (Hispanic first in 1930, permanently 1970).",
    ],
  },
  {
    id: "u10-us-categories",
    unitId: "u10",
    anchor: "u10-whiteness",
    front: "“No U.S. racial category can be taken for granted” — the four cases",
    back: [
      ["White", "contested: Catholics and the Irish were once targeted (1924 Klan poster, 1871/1881 cartoons)."],
      ["Black", "slavery → Reconstruction defeated → Jim Crow + Plessy (1896) → Brown (1954), Civil Rights Act (1964)."],
      ["Latino", "the label itself is disputed; accommodation (labor) vs. repression; Cubans in FL vs. recent Mexican immigrants."],
      ["Asian-American", "a composite; outperforms whites on some measures, very unevenly by subgroup."],
    ],
  },
  {
    id: "u10-empire-migration",
    unitId: "u10",
    anchor: "u10-empire",
    front: "Empire → ethnic conflict → migration",
    back: [
      "Empires drew borders ignoring ethnicity → states inherit patchworks → minorities vs. majority (Middle East; India 1947).",
      ["Push / pull", "the old, crude view: reasons to leave / reasons to come."],
      ["Meso / micro", "the newer view: networks and enclaves explain where people go (Taiwanese enclaves)."],
    ],
    test: "Why leave a country (push), why choose it (pull), or why this exact neighborhood (networks)?",
  },
  {
    id: "u10-ends",
    unitId: "u10",
    anchor: "u10-pluralism",
    front: "Assimilation vs. pluralism vs. multiculturalism vs. retrenchment",
    back: [
      ["Assimilation", "difference disappears — minority adopts majority culture (chosen or forced)."],
      ["Pluralism", "shared public life, different private life."],
      ["Multiculturalism", "different in public and private; no dominant culture — a patchwork."],
      ["Retrenchment", "forced separation + inequality + chauvinism."],
      "Why no consensus? A value conflict, not an empirical disagreement.",
    ],
    test: "Gone? Private only? Everywhere? Forced apart and ranked?",
  },
  {
    id: "u10-facts",
    unitId: "u10",
    anchor: "u10-race",
    front: "Unit 10 big facts — guess first",
    frontSub: "White share of the U.S. today, and for how long? Plessy → Brown? Where did 2010s Latino growth come from?",
    back: [
      ["White", "still a majority (≈60%), projected to hold ~30 more years."],
      ["Plessy → Brown", "1896 → 1954: about 60 years of “separate but equal.”"],
      ["Growth 2010–19", "Latino mostly natural increase; white natural increase negative; Asian-American mostly immigration."],
    ],
  },

  // ------------------------------------------------------------ Unit 11 · Gender
  {
    id: "u11-sex-gender",
    unitId: "u11",
    anchor: "u11-gender",
    front: "Sex vs. gender",
    back: [
      ["Sex", "biological and anatomical differences — male/female are the modal categories (~1.5% of births can’t be categorized)."],
      ["Gender", "social expectations for behavior — masculine/feminine, with a big, ambiguous inter-gender middle."],
    ],
    test: "About bodies (sex) or expectations (gender)?",
  },
  {
    id: "u11-extremes",
    unitId: "u11",
    anchor: "u11-significance",
    front: "Sociobiology vs. radical gender constructionism vs. the sociological middle",
    back: [
      ["Sociobiology", "sex largely determines gender. Evidence: hunter-gatherer divisions of labor, hormones. Flaws: epigenetics; can’t define sex biologically."],
      ["Radical constructionism", "no relationship at all. Evidence: passing, kids raised as the other gender. Flaw: ignores norms, coercion, organizations."],
      ["Middle", "differences exist, but the significance we attach to them matters far more."],
    ],
    test: "Biology decides? Biology irrelevant? Or meaning does the work?",
  },
  {
    id: "u11-theories-1",
    unitId: "u11",
    anchor: "u11-liberal-feminism",
    front: "Functionalism vs. liberal vs. radical feminism",
    back: [
      ["Functionalism", "inequality persists because it keeps society going; roles “best fit” dispositions (Murdock 1949). Most conservative."],
      ["Liberal", "discrimination → reform within existing structures (laws, lawsuits, protest)."],
      ["Radical", "patriarchy everywhere → fundamentally restructure society."],
    ],
    test: "Defend it, reform it, or rebuild it?",
  },
  {
    id: "u11-theories-2",
    unitId: "u11",
    anchor: "u11-intersectional-feminism",
    front: "Black & intersectional feminism vs. postmodern feminism",
    back: [
      "Both reject a self-evident “woman” (the first three theories assume one).",
      ["Intersectional", "“all women” claims reflected white, middle/upper-class women → race × class × gender; build coalitions, listen first."],
      ["Postmodern", "no essential sex–gender link, no essential womanhood → “trouble” and deconstruct arbitrary symbol–gender links."],
    ],
    test: "“Which women?” (intersectional) or “Why is pink feminine at all?” (postmodern)",
  },
  {
    id: "u11-patriarchy",
    unitId: "u11",
    anchor: "u11-patriarchy",
    front: "Patriarchy — and what “liberal” and “radical” really mean",
    back: [
      ["Patriarchy", "domination of women by men throughout social structure and over time — not one sexist act."],
      ["Liberal", "reform, not revolution, inside existing structures — not party politics."],
      ["Radical", "going to the roots of structure — not a tone."],
    ],
  },
  {
    id: "u11-parity",
    unitId: "u11",
    anchor: "u11-workforce-parity",
    front: "Where gender inequality is shrinking vs. persisting",
    back: [
      ["Shrinking", "education (women ahead), labor force, pay gap — and delayed marriage is the sign (better prospects → marry later)."],
      ["Persisting", "housework and sexual harassment/violence."],
      "Inscription starts at birth: gendered baby clothes, gender reveal parties.",
    ],
  },
  {
    id: "u11-facts",
    unitId: "u11",
    anchor: "u11-workforce-parity",
    front: "Unit 11 big facts — guess first",
    frontSub: "Median marriage age 1960 vs. 2010? Degrees by 39? Pay gap for young workers? Women in the global workforce?",
    back: [
      ["Marriage age", "20 / 22 (1960) → 27 / 29 (2010), women / men."],
      ["BA by 39", "women 40% vs. men 31%."],
      ["Pay gap", "≈5% for young workers."],
      ["Workforce", "≈60% of adult women worldwide; U.S. men’s rate fell since the 1950s, still ≈10 points higher."],
    ],
  },
  {
    id: "u11-facts-2",
    unitId: "u11",
    anchor: "u11-gendered-violence",
    front: "Housework and violence — guess first",
    frontSub: "Cohabiting: what happens to housework? U.S. attempted/completed rape, women vs. men?",
    back: [
      ["Housework", "women save men ≈1 hour/week but do ≈7 more hours themselves."],
      ["Violence", "≈1 in 6 women vs. 1 in 33 men; women more victimized in every reporting country except Iceland."],
    ],
  },

  // ------------------------------------------------------------ Unit 13 · Politics
  {
    id: "u13-power",
    unitId: "u13",
    anchor: "u13-power",
    front: "Power vs. legitimate power vs. citizens",
    back: [
      ["Power", "ability to achieve aims (narrow: even against resistance; broad: constituting identities and relations)."],
      ["Legitimate", "justified by widely shared beliefs — most power, not brute force."],
      ["Citizens", "what legitimate power creates: duties (obey) + rights (limits on power)."],
      "No single definition of power: picking one is social — it implies institutions.",
    ],
  },
  {
    id: "u13-history",
    unitId: "u13",
    anchor: "u13-nation-state",
    front: "Direct democracy → monarchies/empires → nation-states",
    back: [
      ["Direct democracy", "hunter-gatherers: everyone debates to consensus. Doesn’t scale."],
      ["Monarchies/empires", "undesignated rule by descent or supernatural claim — most of history."],
      ["Nation-states", "~250 years ago; efficient at war → worldwide only through the World Wars."],
    ],
  },
  {
    id: "u13-state-nation",
    unitId: "u13",
    anchor: "u13-state",
    front: "The state vs. the nation",
    back: [
      ["State", "an organization claiming a monopoly on legitimate force in a territory."],
      ["Nation", "a cultural formation claiming one common ethnic identity in a territory."],
      "Not naturally congruent — and no nation has existed as it is today from time immemorial (though many claim it).",
    ],
    test: "Force (state) or shared identity (nation)?",
  },
  {
    id: "u13-rights",
    unitId: "u13",
    anchor: "u13-civil-rights",
    front: "Civil vs. political vs. social rights",
    back: [
      ["Civil", "legal limits on state power."],
      ["Political", "choose representatives — or be one."],
      ["Social", "state welfare: healthcare, education."],
      "Given in exchange for citizens paying for and fighting wars.",
    ],
    test: "Protection from the state, a say in it, or something it provides?",
  },
  {
    id: "u13-pathways",
    unitId: "u13",
    anchor: "u13-identity-rituals",
    front: "Making the nation fit the state — three pathways",
    back: [
      ["Forced assimilation", "enforce sameness (one school language)."],
      ["Identity rituals", "overlay difference with invented national ceremonies."],
      ["Anticolonialism", "unite groups against former imperial or monarchical rule."],
    ],
    test: "Erase difference, cover it, or unite against the old rulers?",
  },
  {
    id: "u13-movements",
    unitId: "u13",
    anchor: "u13-social-movements",
    front: "Social movements vs. revolution — and why movements emerge",
    back: [
      ["Social movement", "large group seeking to accomplish or block change; usually reform."],
      ["Revolution", "violent overthrow of the political and social order, rebuilt to a plan. Exceptional."],
      ["Structural contradictions", "(from Marx) tensions become intolerable — absolute inequality or relative deprivation."],
      "Some movements want to restore an (often imagined) better time.",
    ],
  },
  {
    id: "u13-success",
    unitId: "u13",
    anchor: "u13-structural-opportunity",
    front: "What a movement needs to succeed",
    back: [
      ["Structural opportunity", "pockets away from state power to organize."],
      ["People and resources", "personnel, places, funds."],
      ["Collective goals", "a minimal shared vision — at odds with casting a wide net."],
    ],
    test: "Nowhere to meet, nobody/no money, or no agreement?",
  },

  // ------------------------------------------------------------ Unit 14 · Economics
  {
    id: "u14-basics",
    unitId: "u14",
    anchor: "u14-work",
    front: "Work vs. the economy vs. occupation",
    back: [
      ["Work", "tasks taking mental/physical effort — any effort, or only effort for a social good? (“art for art’s sake”)"],
      ["Economy", "how work is organized; the system that distributes its products."],
      ["Occupation", "your regular paid employment."],
    ],
  },
  {
    id: "u14-history",
    unitId: "u14",
    anchor: "u14-subsistence",
    front: "Division of labor, technology, trade — subsistence → industrial",
    back: [
      ["Universals", "division of labor (specialized, interdependent) + technology (knowledge applied to nature). Trade grows with both."],
      ["Subsistence", "make nearly everything yourself; until ~400 years ago."],
      ["Industrial", "concentrated specialized labor, trade for the rest; exploded 300–400 years ago."],
    ],
  },
  {
    id: "u14-command-market",
    unitId: "u14",
    anchor: "u14-market-economy",
    front: "Command vs. market economies — and commodities",
    back: [
      ["Command", "a central board allocates goods."],
      ["Market", "price allocates: what producers charge, what consumers pay."],
      ["Commodity", "made for sale on a market — goods, services, and your labor."],
    ],
    test: "Central decision or price?",
  },
  {
    id: "u14-capitalism",
    unitId: "u14",
    anchor: "u14-marx-capitalism",
    front: "Two views of capitalism",
    back: [
      ["Market economy", "governed by price; well-functioning markets = most efficient allocation we know."],
      ["Marx: M = M′", "money = money + interest — money chasing returns regardless of what’s done; hides exploitation, makes society more divided and less stable."],
      "They agree on basics, split on stability.",
    ],
  },
  {
    id: "u14-fordism",
    unitId: "u14",
    anchor: "u14-fordism",
    front: "Fordism vs. post-Fordism (+ standardization)",
    back: [
      ["Fordism", "identical goods, tiny steps for less-skilled workers, mass production, one firm owns raw material → finished car (Model T, “any color… so long as it’s black”)."],
      ["Post-Fordism", "customization within limits, fewer workers, contracted production, product as individuality (iPhone)."],
      ["Standardization", "shared technical frameworks so anything flows through one system (the shipping container)."],
    ],
    test: "One product made in-house at scale, or a menu of options built by contractors?",
  },
  {
    id: "u14-price",
    unitId: "u14",
    anchor: "u14-price",
    front: "Price — classical vs. today",
    back: [
      ["Classical", "supply and demand equilibrium."],
      ["Today", "“whatever people are willing to pay” → big profit margins (Beats: sold ~$100–200, ~$14 to make)."],
      "Prices hide the labor and exploitation behind what we buy.",
    ],
  },
  {
    id: "u14-pay",
    unitId: "u14",
    anchor: "u14-salary",
    front: "Salary vs. wage vs. contractual labor",
    back: [
      ["Salary", "paid regardless of time on any task (the professor)."],
      ["Wage", "paid for periods of time worked (TAs)."],
      ["Contract", "flat fee per task (lecturers paid per course) — increasingly common."],
    ],
    test: "Fixed, per hour, or per job?",
  },
  {
    id: "u14-limits",
    unitId: "u14",
    anchor: "u14-limits-of-markets",
    front: "Limits of markets",
    back: [
      "Markets rest on the fiction of free choice — it fails in famine and emergency care (you can’t shop around).",
      ["Consequences", "perverse incentives (skip prevention → costly emergencies), morally intolerable suffering, a drift to monopoly."],
      "So real economies are regulated composites, not pure markets.",
    ],
  },
  {
    id: "u14-work-today",
    unitId: "u14",
    anchor: "u14-casualization",
    front: "Work today: casualization, outsourcing, gig, concentration, unions",
    back: [
      ["Casualization", "fewer direct hires, shorter, no benefits."],
      ["Outsourcing", "contracting production to other firms that squeeze labor costs."],
      ["Gig economy", "independent contractors for one or many platforms."],
      ["Unions / strikes", "the counterweight to corporate power; strikes near record lows (government hostility, union-busting)."],
    ],
    test: "Worker’s short contracts (casualization) or firm handing off production (outsourcing)?",
  },
  {
    id: "u14-future",
    unitId: "u14",
    anchor: "u14-gordon-growth",
    front: "Gordon’s growth story and the AI tension",
    back: [
      "20th-century boom = a cluster of productivity innovations (electric light → work longer, predictably).",
      "Since the internet (30+ years old): no comparable cluster.",
      "AI: hyped (esp. by equity holders before an IPO); productivity gains hard to find, errors cancel gains; subsidized; harms learning.",
    ],
  },
  {
    id: "u14-facts",
    unitId: "u14",
    anchor: "u14-corporate-concentration",
    front: "Unit 14 big facts — guess first",
    frontSub: "Apple’s value vs. countries? Strike activity today? Subsistence until when?",
    back: [
      ["Apple", "≈$5.15 trillion — only the U.S., China, Germany have bigger GDPs."],
      ["Strikes", "near all-time recorded lows."],
      ["Subsistence", "the norm until ~400 years ago."],
    ],
  },

  // ------------------------------------------------------------ Exam 3 · cross-chapter threads
  {
    id: "x3-intersection",
    unitId: "u11",
    anchor: "u11-intersectional-feminism",
    front: "Cross-chapter: intersectionality (U10 × U11)",
    back: [
      "One big label hides very different groups.",
      ["U10", "“Latino” and “Asian-American” are pan-ethnic composites with uneven outcomes."],
      ["U11", "“all women” claims reflected white, middle/upper-class women → race × class × gender."],
    ],
  },
  {
    id: "x3-biology",
    unitId: "u11",
    anchor: "u11-significance",
    front: "Cross-chapter: biology vs. construction (U10 × U11)",
    back: [
      ["Race", "no persuasive biological account → study racialization."],
      ["Gender", "reject sociobiology and radical constructionism → significance attached > the differences."],
    ],
  },
  {
    id: "x3-assimilation",
    unitId: "u13",
    anchor: "u13-forced-assimilation",
    front: "Cross-chapter: assimilation (U10) vs. forced assimilation (U13)",
    back: [
      ["U10 assimilation", "one of four responses to difference; minority adopts majority culture — consensual or not."],
      ["U13 forced assimilation", "a nation-building pathway; the state imposes cultural homogeneity to make nation = state."],
      "Empires drew ethnically blind borders (U10) → incompletely integrated nation-states (U13).",
    ],
  },
  {
    id: "x3-reform",
    unitId: "u13",
    anchor: "u13-revolution",
    front: "Cross-chapter: reform vs. revolution (U11 × U13 × U14)",
    back: [
      ["U13", "movements usually reform; revolution = violent overthrow of political and social order."],
      ["U11", "liberal feminism = reform within structures; radical = fundamental restructuring."],
      ["U14", "unions are reform movements, weakened by union-busting (no opportunity, no resources)."],
    ],
  },
  {
    id: "x3-markets-rights",
    unitId: "u14",
    anchor: "u14-regulated-composites",
    front: "Cross-chapter: inequality across politics and economics (U13 × U14)",
    back: [
      ["Markets fail", "no free choice (emergency care), perverse incentives, monopoly."],
      ["Politics answers", "social rights (state welfare) + regulation → composites."],
      ["Power", "corporate concentration vs. unions as counterweight."],
      ["Marx twice", "structural contradictions (U13); M = M′ instability (U14)."],
    ],
  },
  {
    id: "x3-work-gender",
    unitId: "u14",
    anchor: "u14-work",
    front: "Cross-chapter: who does the work? (U10 × U11 × U14)",
    back: [
      ["Definition", "is unpaid housework “work”? Yes on the capacious definition — not an occupation."],
      ["Gender", "women ≈7 more hours of housework; paid-work gaps narrowing."],
      ["Race", "labor as a commodity: Latino labor accommodated in agriculture/construction; indentured 19th-century Asian laborers."],
    ],
  },
];
