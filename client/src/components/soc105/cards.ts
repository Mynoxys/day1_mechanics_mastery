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

  // ------------------------------------------------------------ Exam 3 (Units 10, 11, 13, 14)
  // One question per card; the back answers exactly that question, first line first.
  {
    id: "u10-f01",
    unitId: "u10",
    anchor: "u10-ethnicity",
    front: "What is ethnicity?",
    back: [
      "The set of cultural values that set a group apart from others — usually at least one of: language, dress, shared history, religion, ancestry (it can be all of them).",
      "Example from the notes: the haredi (Ultra-Orthodox Jews) differ from mainstream society on all five.",
    ],
  },
  {
    id: "u10-f02",
    unitId: "u10",
    anchor: "u10-race",
    front: "What is race — and how is it related to ethnicity?",
    back: [
      "Race is a special type of ethnicity: the groups are told apart by actual or purported physical characteristics.",
      "Modern race is also usually ranked — one group placed at the “top.” Every race is an ethnicity; not every ethnicity is a race.",
    ],
  },
  {
    id: "u10-f03",
    unitId: "u10",
    anchor: "u10-ethnicity",
    front: "Can two groups be ethnically different if outsiders can’t tell them apart by looking?",
    back: [
      "Yes. Ethnicity can rest on culture alone — language, religion, history.",
      "The notes’ example: Bosniaks, Serbs, and Croats in Bosnia fought a brutal ethnic war yet can be hard for outsiders to tell apart.",
    ],
  },
  {
    id: "u10-f04",
    unitId: "u10",
    anchor: "u10-bias",
    front: "What are the two questions that sort bias, prejudice, institutional discrimination, and segregation?",
    back: [
      "1) Is it one person (micro) or an organization’s / government’s policy (macro)?",
      "2) Is it unintentional or intentional?",
    ],
  },
  {
    id: "u10-f05",
    unitId: "u10",
    anchor: "u10-bias",
    front: "What is bias?",
    back: [
      "A person treats people unequally by race or ethnicity without being aware of it.",
      "One person + unaware. (If they know race is why, it’s prejudice.)",
    ],
  },
  {
    id: "u10-f06",
    unitId: "u10",
    anchor: "u10-prejudice",
    front: "What is prejudice?",
    back: [
      "A person treats people unequally by race or ethnicity and knows that’s the reason.",
      "One person + aware.",
    ],
  },
  {
    id: "u10-f07",
    unitId: "u10",
    anchor: "u10-institutional-discrimination",
    front: "What is institutional discrimination?",
    back: [
      "An organization’s or government’s policy produces racially or ethnically unequal results — no matter what the goal was.",
      "Judged by the effect, not the intent.",
    ],
  },
  {
    id: "u10-f08",
    unitId: "u10",
    anchor: "u10-segregation",
    front: "What does “segregation” mean in this course?",
    back: [
      "Racial or ethnic inequality that is the explicitly stated goal of an organization’s or government’s policy.",
      "Not just “groups living apart.” A policy with unequal effects but no stated racial goal is institutional discrimination.",
    ],
  },
  {
    id: "u10-f09",
    unitId: "u10",
    anchor: "u10-institutional-discrimination",
    front: "A hiring rule never mentions race, but in practice it shuts out one racial group. Which term fits?",
    back: [
      "Institutional discrimination — a policy with unequal effects, whatever its goal.",
      "If the rule openly said its aim was to exclude that group, it would be segregation.",
    ],
  },
  {
    id: "u10-f10",
    unitId: "u10",
    anchor: "u10-racialization",
    front: "What is racialization?",
    back: [
      "Sociologists’ term for how society assigns people to races — it stresses that racial categories are socially constructed.",
      "Racial identities have powerful effects, but they reflect society’s interests and structures, not nature.",
    ],
  },
  {
    id: "u10-f11",
    unitId: "u10",
    anchor: "u10-biological-race",
    front: "What two facts undercut the claim that race biologically causes differences in intelligence?",
    back: [
      "1) Differences within a racial group are much larger than differences between groups.",
      "2) Intelligence test scores as a whole have risen over time.",
      "(The famous pro-biology argument, Herrnstein 1994, was debunked in Inequality by Design.)",
    ],
  },
  {
    id: "u10-f12",
    unitId: "u10",
    anchor: "u10-census",
    front: "How do the changing U.S. census categories show racialization?",
    back: [
      "The boxes follow what society was going through, not nature:",
      "1790–1840 built around slavery (no category for indigenous people) → “Indian” and “Chinese” from 1860 (westward expansion, Chinese migrants) → first Hispanic category in 1930, permanent from 1970.",
    ],
  },
  {
    id: "u10-f13",
    unitId: "u10",
    anchor: "u10-whiteness",
    front: "What do the Klan poster and the anti-Irish cartoons show?",
    back: [
      "That “white” was contested: Catholics and the Irish were once targeted as outsiders, and today they count as white without question.",
      "Whiteness is made, not a given.",
    ],
  },
  {
    id: "u10-f14",
    unitId: "u10",
    anchor: "u10-african-american-history",
    front: "What was Jim Crow, and which court cases mark its start and end?",
    back: [
      "After Reconstruction was defeated (1870s): legal limits on Black political and economic life plus vigilante terror (e.g., the KKK).",
      "Plessy v. Ferguson (1896) allowed “separate but equal”; Brown v. Board of Education (1954) overturned it; the Civil Rights Act followed in 1964.",
    ],
  },
  {
    id: "u10-f15",
    unitId: "u10",
    anchor: "u10-pan-ethnic",
    front: "Why is “Latino” a disputed category?",
    back: [
      "It lumps many different groups together, and comparatively few Latinos use it in their own identity — many prefer their nation of origin.",
      "Outcomes also vary a lot: Cuban refugees in Florida do well; recent Mexican immigrants are among the most disadvantaged.",
    ],
  },
  {
    id: "u10-f16",
    unitId: "u10",
    anchor: "u10-pan-ethnic",
    front: "Asian-Americans as a whole outperform whites on some measures. Why is that summary misleading?",
    back: [
      "Performance is very uneven depending on the subgroup — the umbrella average hides big differences.",
      "Asian-Americans also still face discrimination and ethnic violence.",
    ],
  },
  {
    id: "u10-f17",
    unitId: "u10",
    anchor: "u10-empire",
    front: "Why are so many newly independent states torn by ethnic conflict?",
    back: [
      "Empires drew borders without regard to ethnicity. New states kept those borders, so ethnic majorities were cut into minorities across neighboring states — and minorities fight the majority for control.",
      "Examples: the Middle East; India’s partition after 1947.",
    ],
  },
  {
    id: "u10-f18",
    unitId: "u10",
    anchor: "u10-push",
    front: "What are push and pull factors in migration?",
    back: [
      "Push: reasons that make people leave a country. Pull: what makes a destination attractive.",
      "The notes call this the old, crude way of explaining migration.",
    ],
  },
  {
    id: "u10-f19",
    unitId: "u10",
    anchor: "u10-meso-micro-migration",
    front: "How does newer research explain migration instead of push/pull?",
    back: [
      "With meso/micro explanations: why migrants go to particular enclaves, through social networks that point them to jobs and opportunities.",
      "Example: why Taiwanese immigrants cluster in a few U.S. enclaves.",
    ],
  },
  {
    id: "u10-f20",
    unitId: "u10",
    anchor: "u10-assimilation",
    front: "What is assimilation?",
    back: [
      "A minority sheds its distinctive features and adopts the majority’s culture — the difference disappears.",
      "It can be chosen (consensual) or forced (non-consensual).",
    ],
  },
  {
    id: "u10-f21",
    unitId: "u10",
    anchor: "u10-pluralism",
    front: "What is pluralism?",
    back: [
      "Minorities take full part in public life (work, politics, school) while their private life (religion, family) stays different.",
    ],
  },
  {
    id: "u10-f22",
    unitId: "u10",
    anchor: "u10-multiculturalism",
    front: "What is multiculturalism?",
    back: [
      "Difference shows in both public and private life, so society has no dominant culture — it’s a patchwork of cultures stitched together.",
      "vs. pluralism: there, public life is shared.",
    ],
  },
  {
    id: "u10-f23",
    unitId: "u10",
    anchor: "u10-retrenchment",
    front: "What is retrenchment?",
    back: [
      "Dominant groups force strict separation and inequality on minorities, proclaim their own culture superior, and cut minorities’ political and economic opportunities.",
      "Not the everyday meaning (cutting costs).",
    ],
  },
  {
    id: "u10-f24",
    unitId: "u10",
    anchor: "u10-value-conflict",
    front: "Why is there no agreement on how to handle racial and ethnic difference?",
    back: [
      "It’s a value conflict — people want different kinds of society — not an empirical disagreement that more data could settle.",
    ],
  },
  {
    id: "u10-f25",
    unitId: "u10",
    anchor: "u10-race",
    front: "What share of the U.S. identifies as white today, and how long is that majority projected to last?",
    back: [
      "About 60% — a majority projected to hold for roughly the next 30 years.",
    ],
  },
  {
    id: "u10-f26",
    unitId: "u10",
    anchor: "u10-race",
    front: "From 2010 to 2019, did Latino population growth come mostly from immigration or from births?",
    back: [
      "Mostly births (natural increase ≈ 7.7 million vs. ≈ 2.4 million from immigration).",
      "For whites, natural increase was negative (≈ −1 million); Asian-American growth came mostly from immigration.",
    ],
  },
  {
    id: "u11-f01",
    unitId: "u11",
    anchor: "u11-sex",
    front: "What is sex?",
    back: [
      "The biological and anatomical differences between females and males.",
      "“Male” and “female” are the two modal (most common) categories — about 1.5% of births can’t be categorized at birth.",
    ],
  },
  {
    id: "u11-f02",
    unitId: "u11",
    anchor: "u11-gender",
    front: "What is gender?",
    back: [
      "The social expectations about behavior seen as appropriate for each sex — masculine and feminine.",
      "Much of social life today is ambiguous (“inter-gender”).",
    ],
  },
  {
    id: "u11-f03",
    unitId: "u11",
    anchor: "u11-gender",
    front: "A school rule says boys can’t wear nail polish but girls can. Is that about sex or gender?",
    back: [
      "Gender — it’s an expectation about behavior and appearance, not anatomy.",
    ],
  },
  {
    id: "u11-f04",
    unitId: "u11",
    anchor: "u11-sociobiology",
    front: "What do sociobiologists argue about sex and gender?",
    back: [
      "That biological sex largely determines gender and related social behavior.",
      "Their evidence: early sexual divisions of labor (hunter-gatherers); hormones and brain activity that correlate with sex.",
    ],
  },
  {
    id: "u11-f05",
    unitId: "u11",
    anchor: "u11-sociobiology",
    front: "What are the two flaws in sociobiology?",
    back: [
      "1) It can’t easily account for epigenetics — social conditions becoming heritable biology.",
      "2) It needs a biological definition of sex, which is surprisingly hard to agree on.",
    ],
  },
  {
    id: "u11-f06",
    unitId: "u11",
    anchor: "u11-radical-constructionism",
    front: "What does radical gender constructionism argue?",
    back: [
      "That there is no relationship at all between sex and gender.",
      "Its evidence: people “performing” or “passing” as another gender; children raised as the opposite gender.",
    ],
  },
  {
    id: "u11-f07",
    unitId: "u11",
    anchor: "u11-radical-constructionism",
    front: "What is the flaw in radical gender constructionism?",
    back: [
      "It ignores the social forces that make gender durable — norms, coercive power that enforces gender categories, and organizations — so gender starts to look like a free choice.",
    ],
  },
  {
    id: "u11-f08",
    unitId: "u11",
    anchor: "u11-significance",
    front: "What view of sex and gender do most sociologists hold?",
    back: [
      "Biological differences exist and often line up with sex, but the meaning society attaches to them has a far bigger effect than the differences themselves.",
    ],
  },
  {
    id: "u11-f09",
    unitId: "u11",
    anchor: "u11-inscribing",
    front: "How does American culture stamp gender on people from birth?",
    back: [
      "Through gendered baby clothes and rituals like the gender reveal party.",
    ],
  },
  {
    id: "u11-f10",
    unitId: "u11",
    anchor: "u11-functionalism",
    front: "What does functionalism say about gender inequality?",
    back: [
      "It persists because it helps society keep running, and men and women are each a “best fit” for different roles (Murdock 1949: women best suited to childrearing and housework).",
      "The most conservative theory.",
    ],
  },
  {
    id: "u11-f11",
    unitId: "u11",
    anchor: "u11-liberal-feminism",
    front: "What does liberal feminism say causes gender inequality — and how should it be fixed?",
    back: [
      "Cause: discrimination (usually against women).",
      "Fix: reform within the existing system — pass equality laws (e.g., the failed amendment to protect women’s rights in the Constitution) and enforce them with protest, lawsuits, and political pressure.",
    ],
  },
  {
    id: "u11-f12",
    unitId: "u11",
    anchor: "u11-liberal-feminism",
    front: "What does the word “liberal” mean in “liberal feminism”?",
    back: [
      "Reform, not revolution, carried out within existing social structures.",
      "It is not about left vs. right party politics.",
    ],
  },
  {
    id: "u11-f13",
    unitId: "u11",
    anchor: "u11-patriarchy",
    front: "What is patriarchy?",
    back: [
      "The domination of women by men throughout social structure and over time.",
      "Structural and long-lasting — not one sexist act.",
    ],
  },
  {
    id: "u11-f14",
    unitId: "u11",
    anchor: "u11-radical-feminism",
    front: "How does radical feminism differ from liberal feminism?",
    back: [
      "It sees patriarchy structuring society nearly everywhere, so the structures must be fundamentally rebuilt — piecemeal reform isn’t enough.",
    ],
  },
  {
    id: "u11-f15",
    unitId: "u11",
    anchor: "u11-intersectional-feminism",
    front: "What observation started Black and intersectional feminism?",
    back: [
      "Many claims made on behalf of “all women” actually reflected the interests of white, middle- and upper-class women.",
    ],
  },
  {
    id: "u11-f16",
    unitId: "u11",
    anchor: "u11-intersectional-feminism",
    front: "What does Black and intersectional feminism say to do about gender inequality?",
    back: [
      "Treat identity as an intersection of race, class, and gender — and build coalitions and listen to different groups of women before assuming they share interests.",
    ],
  },
  {
    id: "u11-f17",
    unitId: "u11",
    anchor: "u11-postmodern-feminism",
    front: "What does postmodern feminism argue?",
    back: [
      "There’s no essential link between sex and gender and no essential “womanhood.” The links between symbols and gender are arbitrary, so it “troubles” and “deconstructs” them.",
      "Example kind: asking why pink is coded as feminine at all.",
    ],
  },
  {
    id: "u11-f18",
    unitId: "u11",
    anchor: "u11-intersectional-feminism",
    front: "Which three theories assume “woman” is a self-evident category?",
    back: [
      "Functionalism, liberal feminism, and radical feminism.",
      "Black/intersectional and postmodern feminism both challenge it.",
    ],
  },
  {
    id: "u11-f19",
    unitId: "u11",
    anchor: "u11-delayed-marriage",
    front: "Why is people marrying later a sign of progress toward gender equality?",
    back: [
      "People with better education and job prospects tend to marry later — so later marriage tracks rising opportunity.",
    ],
  },
  {
    id: "u11-f20",
    unitId: "u11",
    anchor: "u11-housework",
    front: "Where does gender inequality persist even as school and job gaps close?",
    back: [
      "In housework and in sexual harassment and violence.",
    ],
  },
  {
    id: "u11-f21",
    unitId: "u11",
    anchor: "u11-delayed-marriage",
    front: "What was the U.S. median age at first marriage in 1960 vs. 2010?",
    back: [
      "Women: 20 → 27. Men: 22 → 29.",
    ],
  },
  {
    id: "u11-f22",
    unitId: "u11",
    anchor: "u11-workforce-parity",
    front: "By age 39, what share of U.S. women vs. men hold a bachelor’s degree or higher?",
    back: [
      "Women 40% vs. men 31% — women are ahead.",
    ],
  },
  {
    id: "u11-f23",
    unitId: "u11",
    anchor: "u11-workforce-parity",
    front: "How big is the gender pay gap for young U.S. workers now?",
    back: [
      "About 5%.",
    ],
  },
  {
    id: "u11-f24",
    unitId: "u11",
    anchor: "u11-workforce-parity",
    front: "About what share of adult women worldwide work or look for work — and what’s happened to U.S. men’s rate?",
    back: [
      "About 60% of adult women.",
      "U.S. men’s rate has fallen since the 1950s but is still about 10 points higher than women’s.",
    ],
  },
  {
    id: "u11-f25",
    unitId: "u11",
    anchor: "u11-housework",
    front: "When a man and a woman move in together, what happens to their housework?",
    back: [
      "She saves him about 1 hour a week — but does about 7 more hours herself than when living alone.",
    ],
  },
  {
    id: "u11-f26",
    unitId: "u11",
    anchor: "u11-gendered-violence",
    front: "In the U.S., how many women vs. men have experienced attempted or completed rape?",
    back: [
      "About 1 in 6 women vs. 1 in 33 men.",
      "Women are more often victims in every reporting country except Iceland.",
    ],
  },
  {
    id: "u13-f01",
    unitId: "u13",
    anchor: "u13-power",
    front: "What is power?",
    back: [
      "The ability of individuals or groups to achieve their aims or further their interests.",
      "Narrow version: “even when others resist.” Broad version: also the ability to shape identities and social relations.",
    ],
  },
  {
    id: "u13-f02",
    unitId: "u13",
    anchor: "u13-power-definitions",
    front: "Why is there no single definition of power?",
    back: [
      "Because picking a definition is a social choice — each definition implies a different set of institutions (e.g., power as “no interference” vs. power as “capacity to get things done”).",
      "Not because power is poorly understood.",
    ],
  },
  {
    id: "u13-f03",
    unitId: "u13",
    anchor: "u13-legitimacy",
    front: "What makes power legitimate?",
    back: [
      "It is justified by widely shared beliefs about how it should be used.",
      "Most power works this way — brute force is rare.",
    ],
  },
  {
    id: "u13-f04",
    unitId: "u13",
    anchor: "u13-citizens",
    front: "What does legitimate power create, and what do they have?",
    back: [
      "Citizens — people with duties (obey legitimate commands) and rights (limits on what power can do to them).",
    ],
  },
  {
    id: "u13-f05",
    unitId: "u13",
    anchor: "u13-direct-democracy",
    front: "What is direct democracy, and why was it replaced?",
    back: [
      "Everyone in the society debates and reaches consensus (how hunter-gatherers seem to have decided).",
      "It doesn’t scale, so settled agricultural societies switched to representation.",
    ],
  },
  {
    id: "u13-f06",
    unitId: "u13",
    anchor: "u13-monarchy-empire",
    front: "For most of history, how were rulers chosen?",
    back: [
      "Not by the people: monarchies and empires picked rulers by descent or by a claim to supernatural powers (“undesignated” representation).",
    ],
  },
  {
    id: "u13-f07",
    unitId: "u13",
    anchor: "u13-state",
    front: "What is the state?",
    back: [
      "The organization that claims a monopoly on the legitimate use of force in a territory.",
    ],
  },
  {
    id: "u13-f08",
    unitId: "u13",
    anchor: "u13-nation",
    front: "What is the nation?",
    back: [
      "A cultural formation claiming that the people in a territory share one common ethnic identity.",
    ],
  },
  {
    id: "u13-f09",
    unitId: "u13",
    anchor: "u13-nation-state",
    front: "When did nation-states appear, and why did they replace monarchies and empires?",
    back: [
      "About 250 years ago. They were extremely efficient at mobilizing for and fighting wars.",
      "They became the worldwide system only recently, through the two World Wars.",
    ],
  },
  {
    id: "u13-f10",
    unitId: "u13",
    anchor: "u13-rights-for-war",
    front: "What do citizens of nation-states get in exchange for paying for and fighting in wars?",
    back: [
      "Rights — civil, political, and social.",
    ],
  },
  {
    id: "u13-f11",
    unitId: "u13",
    anchor: "u13-civil-rights",
    front: "What are civil rights?",
    back: [
      "Legal rights that set the limits of legitimate state power.",
      "Example: police need a warrant to search your home.",
    ],
  },
  {
    id: "u13-f12",
    unitId: "u13",
    anchor: "u13-political-rights",
    front: "What are political rights?",
    back: [
      "The right to choose representatives — or to be one.",
      "Example: voting, running for office.",
    ],
  },
  {
    id: "u13-f13",
    unitId: "u13",
    anchor: "u13-social-rights",
    front: "What are social rights?",
    back: [
      "Expectations that the state will provide welfare — healthcare, education, other social provisions.",
    ],
  },
  {
    id: "u13-f14",
    unitId: "u13",
    anchor: "u13-forced-assimilation",
    front: "What is forced assimilation as a way of building a nation?",
    back: [
      "The state enforces cultural sameness on everyone — for example, requiring schooling in one national language.",
    ],
  },
  {
    id: "u13-f15",
    unitId: "u13",
    anchor: "u13-identity-rituals",
    front: "What are identity rituals as a way of building a nation?",
    back: [
      "The state lays newly invented national ceremonies over existing ethnic differences — e.g., celebrating military victories or national sacrifices.",
    ],
  },
  {
    id: "u13-f16",
    unitId: "u13",
    anchor: "u13-anticolonialism",
    front: "What is anticolonialism as a way of building a nation?",
    back: [
      "Different groups are united by their shared desire to be free of former imperial or monarchical rule.",
    ],
  },
  {
    id: "u13-f17",
    unitId: "u13",
    anchor: "u13-invented-nation",
    front: "Has any nation existed as it is today “from time immemorial”?",
    back: [
      "No known case — even though communities very often claim it.",
    ],
  },
  {
    id: "u13-f18",
    unitId: "u13",
    anchor: "u13-incomplete-integration",
    front: "What is an “incompletely integrated” nation-state?",
    back: [
      "One still struggling with ethnic nationalist minorities inside it — sometimes up to demands for independence.",
    ],
  },
  {
    id: "u13-f19",
    unitId: "u13",
    anchor: "u13-social-movements",
    front: "What is a social movement?",
    back: [
      "A large group of people trying to bring about — or block — a social change.",
      "Most seek reform.",
    ],
  },
  {
    id: "u13-f20",
    unitId: "u13",
    anchor: "u13-revolution",
    front: "What is a revolution (course meaning)?",
    back: [
      "The violent overthrow of the political and social order, then rebuilding society to a supposedly better plan.",
      "Exceptional. A big peaceful change is reform, not revolution.",
    ],
  },
  {
    id: "u13-f21",
    unitId: "u13",
    anchor: "u13-structural-contradictions",
    front: "What are structural contradictions, and who does the idea come from?",
    back: [
      "Built-in tensions in how a society develops that grow until they become intolerable and spark movements. The idea descends from Karl Marx.",
    ],
  },
  {
    id: "u13-f22",
    unitId: "u13",
    anchor: "u13-absolute-relative",
    front: "What two things can fuel structural contradictions?",
    back: [
      "Absolute inequality (people are objectively badly off — Marx’s focus) or relative deprivation (people feel worse off compared with others).",
    ],
  },
  {
    id: "u13-f23",
    unitId: "u13",
    anchor: "u13-restorative",
    front: "Besides pushing for change, why else do social movements form?",
    back: [
      "To block change and restore an (often imagined) better time.",
    ],
  },
  {
    id: "u13-f24",
    unitId: "u13",
    anchor: "u13-structural-opportunity",
    front: "What three things does a social movement need to succeed?",
    back: [
      "1) Structural opportunity — pockets away from state power to organize in.",
      "2) People and resources — personnel, places, money.",
      "3) Collective goals — at least a minimal shared vision.",
    ],
  },
  {
    id: "u13-f25",
    unitId: "u13",
    anchor: "u13-collective-goals",
    front: "What tension do movements face over collective goals?",
    back: [
      "To grow they cast a wide net across many groups, but to last they need a shared vision — and the two pull against each other.",
    ],
  },
  {
    id: "u13-f26",
    unitId: "u13",
    anchor: "u13-nation-state",
    front: "In the war-deaths chart (since 1400), which conflicts stand out as deadliest relative to world population?",
    back: [
      "The First and Second World Wars (with the Thirty Years’ War) — fought in the era when nation-states replaced empires.",
    ],
  },
  {
    id: "u14-f01",
    unitId: "u14",
    anchor: "u14-work",
    front: "What is work — and what’s the debate about it?",
    back: [
      "Doing tasks that take mental and physical effort.",
      "Debate: does any effort count, or only effort aimed at a social good like producing what society needs? (Is “art for art’s sake” real work?)",
    ],
  },
  {
    id: "u14-f02",
    unitId: "u14",
    anchor: "u14-economy",
    front: "What is the economy?",
    back: [
      "How work is organized — the social system that gets the products of work to the people who want or need them.",
    ],
  },
  {
    id: "u14-f03",
    unitId: "u14",
    anchor: "u14-occupation",
    front: "What is an occupation?",
    back: [
      "The paid employment a person regularly does to produce goods or services.",
    ],
  },
  {
    id: "u14-f04",
    unitId: "u14",
    anchor: "u14-division-of-labor",
    front: "What are the two universal features of economic life?",
    back: [
      "1) A division of labor — people specialize, and the specialties fit into one interdependent system.",
      "2) Technology — how humans apply knowledge to the material world, and the tools they use.",
    ],
  },
  {
    id: "u14-f05",
    unitId: "u14",
    anchor: "u14-trade",
    front: "What is trade, and why did it grow?",
    back: [
      "The exchange of goods between societies. It grew as population increased and the division of labor became more complex.",
    ],
  },
  {
    id: "u14-f06",
    unitId: "u14",
    anchor: "u14-subsistence",
    front: "What is subsistence production, and until when was it the norm?",
    back: [
      "Small units producing almost everything they need to survive, trading only for things like salt or luxuries. The norm until about 400 years ago.",
    ],
  },
  {
    id: "u14-f07",
    unitId: "u14",
    anchor: "u14-industrial",
    front: "What is industrial manufacturing, and when did it take off?",
    back: [
      "Making goods with concentrated, highly specialized labor and trading them for everything else you need. It exploded 300–400 years ago.",
    ],
  },
  {
    id: "u14-f08",
    unitId: "u14",
    anchor: "u14-command",
    front: "How do command and market economies decide who gets what?",
    back: [
      "Command: a central authority (e.g., a government board) decides.",
      "Market: prices decide — what producers charge and what consumers will pay.",
    ],
  },
  {
    id: "u14-f09",
    unitId: "u14",
    anchor: "u14-commodity",
    front: "What is a commodity — and what counts as one in a market economy?",
    back: [
      "Something of value created to be sold on a market.",
      "In a market economy: goods, services, and labor.",
    ],
  },
  {
    id: "u14-f10",
    unitId: "u14",
    anchor: "u14-commodity",
    front: "What does it mean that a worker’s labor is a commodity?",
    back: [
      "It has a price, like anything else sold on a market — and that price shapes life choices (e.g., picking a major for its “earning power”).",
    ],
  },
  {
    id: "u14-f11",
    unitId: "u14",
    anchor: "u14-market-economy",
    front: "What is the mainstream view of capitalism?",
    back: [
      "Capitalism is a market economy run by prices; when markets work well, they’re the most efficient way we know to allocate labor and investment.",
    ],
  },
  {
    id: "u14-f12",
    unitId: "u14",
    anchor: "u14-marx-capitalism",
    front: "What does Marx’s M = M′ mean?",
    back: [
      "Money = money + interest: people with money lend it wherever it earns interest, no matter what is actually being done with it.",
    ],
  },
  {
    id: "u14-f13",
    unitId: "u14",
    anchor: "u14-marx-capitalism",
    front: "Why did Marx think capitalism makes society unstable?",
    back: [
      "Interest hides exploitation — which is immoral and unfair — and makes society more divided and less stable over time.",
      "Both views agree on a lot; stability is where they split.",
    ],
  },
  {
    id: "u14-f14",
    unitId: "u14",
    anchor: "u14-fordism",
    front: "What is Fordism?",
    back: [
      "Mass production of identical goods: the job is split into tiny steps for less-skilled workers, and one big firm controls everything from raw materials to the finished product.",
      "Example: the Model T — “any color… so long as it’s black.”",
    ],
  },
  {
    id: "u14-f15",
    unitId: "u14",
    anchor: "u14-post-fordism",
    front: "What is post-Fordism?",
    back: [
      "Flexible, customizable products (within strict limits), fewer workers, production contracted out to other firms, and the product sold as a mark of individuality.",
      "Example: Apple’s iPhone — Apple designs it; other companies make it.",
    ],
  },
  {
    id: "u14-f16",
    unitId: "u14",
    anchor: "u14-standardization",
    front: "What is standardization (in post-Fordism)?",
    back: [
      "Coordinating technical formats so different goods and services work together.",
      "Example: the shipping container — it doesn’t matter what’s inside.",
    ],
  },
  {
    id: "u14-f17",
    unitId: "u14",
    anchor: "u14-price",
    front: "How are prices set — in classical economics vs. how economists see it today?",
    back: [
      "Classical: by supply and demand.",
      "Today: by a mix of economic, social, and psychological forces — basically “whatever people are willing to pay.”",
    ],
  },
  {
    id: "u14-f18",
    unitId: "u14",
    anchor: "u14-price",
    front: "What does the Beats headphones example show?",
    back: [
      "Price can be far above production cost: they sold for about $100–$200 but cost about $14 to make. The gap is the profit margin.",
    ],
  },
  {
    id: "u14-f19",
    unitId: "u14",
    anchor: "u14-hidden-labor",
    front: "What does the price tag hide from consumers?",
    back: [
      "The labor — and the human and environmental exploitation — that went into making the product.",
    ],
  },
  {
    id: "u14-f20",
    unitId: "u14",
    anchor: "u14-salary",
    front: "What is the difference between a salary, a wage, and contractual labor?",
    back: [
      "Salary: paid the same regardless of time spent on a task.",
      "Wage: paid for periods of time worked (e.g., per hour).",
      "Contractual labor: a flat fee for one specific task.",
    ],
  },
  {
    id: "u14-f21",
    unitId: "u14",
    anchor: "u14-contractual-labor",
    front: "A freelancer is paid $600 to design one logo, however long it takes. Which kind of pay is that?",
    back: [
      "Contractual labor — a flat fee for a specific task.",
    ],
  },
  {
    id: "u14-f22",
    unitId: "u14",
    anchor: "u14-limits-of-markets",
    front: "Why do markets have limits?",
    back: [
      "They depend on the fiction that people can freely choose whether to pay a price. That breaks down when you can’t walk away — in a famine or an emergency medical crisis.",
    ],
  },
  {
    id: "u14-f23",
    unitId: "u14",
    anchor: "u14-perverse-incentives",
    front: "What is a perverse incentive (from the limits of markets)?",
    back: [
      "A pressure to save money now that makes things much worse and costlier later — e.g., skipping preventive care without insurance, then needing expensive emergency care.",
    ],
  },
  {
    id: "u14-f24",
    unitId: "u14",
    anchor: "u14-monopoly",
    front: "What happens to markets left to pure competition?",
    back: [
      "They tend toward monopoly — one or a few big firms dominate and stifle competition.",
    ],
  },
  {
    id: "u14-f25",
    unitId: "u14",
    anchor: "u14-regulated-composites",
    front: "Are real-world market economies “pure” markets?",
    back: [
      "No — they’re mixes of market mechanisms and regulation of different strengths, because of the limits of markets.",
    ],
  },
  {
    id: "u14-f26",
    unitId: "u14",
    anchor: "u14-casualization",
    front: "What is casualization of work?",
    back: [
      "Firms hire fewer people directly and for shorter periods, so workers move between many companies as contractors — usually without benefits like health insurance.",
    ],
  },
  {
    id: "u14-f27",
    unitId: "u14",
    anchor: "u14-outsource",
    front: "What does it mean for a company to outsource?",
    back: [
      "It contracts key parts of production to other firms instead of doing them in-house — and those firms control (and squeeze) workers’ pay and conditions.",
    ],
  },
  {
    id: "u14-f28",
    unitId: "u14",
    anchor: "u14-gig-economy",
    front: "What is the gig economy?",
    back: [
      "Work with no traditional employer: people act as independent contractors for one or several services (e.g., one delivery driver serving hundreds of restaurants through apps).",
    ],
  },
  {
    id: "u14-f29",
    unitId: "u14",
    anchor: "u14-labor-unions",
    front: "What are labor unions, and what role have they played?",
    back: [
      "Organizations of workers in a sector pushing for better conditions and pay — historically the main counterweight to concentrated corporate power.",
    ],
  },
  {
    id: "u14-f30",
    unitId: "u14",
    anchor: "u14-strikes",
    front: "Why is strike activity near all-time lows?",
    back: [
      "Mainly government hostility to labor organizing and looser limits on union-busting (companies stopping unions from forming).",
    ],
  },
  {
    id: "u14-f31",
    unitId: "u14",
    anchor: "u14-corporate-concentration",
    front: "How big is Apple compared with countries’ economies?",
    back: [
      "About $5.15 trillion — only the U.S., China, and Germany have bigger GDPs.",
      "(The notes admit this compares total value with yearly output.)",
    ],
  },
  {
    id: "u14-f32",
    unitId: "u14",
    anchor: "u14-gordon-growth",
    front: "Where did the 20th century’s economic boom come from, according to Gordon?",
    back: [
      "A cluster of inventions that made workers far more productive — e.g., electric light let people work longer, more predictably.",
      "Nothing comparable since the internet, now 30+ years old.",
    ],
  },
  {
    id: "u14-f33",
    unitId: "u14",
    anchor: "u14-ai-tension",
    front: "What does the current evidence say about AI and productivity?",
    back: [
      "Gains are hard to find — time spent fixing AI’s mistakes roughly cancels what it adds.",
      "Also: products are heavily subsidized, claimed breakthroughs are often exaggerated, and heavy use hurts learning.",
    ],
  },
  {
    id: "u11-f27",
    unitId: "u11",
    anchor: "u11-intersectional-feminism",
    front: "How do Units 10 and 11 make the same point about umbrella categories?",
    back: [
      "One big label hides very different groups.",
      "U10: “Latino” and “Asian-American” lump together groups with very different outcomes. U11: claims for “all women” really reflected white, middle-class women.",
    ],
  },
  {
    id: "u11-f28",
    unitId: "u11",
    anchor: "u11-significance",
    front: "How do Units 10 and 11 both handle biology vs. society?",
    back: [
      "Both refuse to let biology settle social outcomes.",
      "Race: no persuasive biological account → study racialization. Gender: reject both extremes → the meaning given to differences matters most.",
    ],
  },
  {
    id: "u13-f27",
    unitId: "u13",
    anchor: "u13-forced-assimilation",
    front: "How is Unit 10’s assimilation different from Unit 13’s forced assimilation?",
    back: [
      "U10: one of four ways a society responds to a minority (chosen or forced).",
      "U13: one of three ways a state builds a nation — it imposes cultural sameness so the nation matches the state.",
    ],
  },
  {
    id: "u13-f28",
    unitId: "u13",
    anchor: "u13-incomplete-integration",
    front: "How do empires connect Units 10 and 13?",
    back: [
      "Empires drew borders that ignored ethnicity (U10); the nation-states that replaced them (U13) inherited ethnic patchworks and are often incompletely integrated, facing minorities who want independence.",
    ],
  },
  {
    id: "u13-f29",
    unitId: "u13",
    anchor: "u13-revolution",
    front: "Which feminism is “reform” and which is closer to “restructuring,” in Unit 13’s terms?",
    back: [
      "Liberal feminism = reform within existing structures (like most social movements).",
      "Radical feminism = fundamentally restructure society. (Unit 13’s revolution adds violent overthrow.)",
    ],
  },
  {
    id: "u14-f34",
    unitId: "u14",
    anchor: "u14-strikes",
    front: "Using Unit 13, why does union-busting weaken labor so much?",
    back: [
      "It removes what any movement needs: structural opportunity (room to organize) and people and resources.",
    ],
  },
  {
    id: "u14-f35",
    unitId: "u14",
    anchor: "u14-regulated-composites",
    front: "How do Units 13 and 14 connect on inequality?",
    back: [
      "Markets fail where people can’t choose freely (U14) → states provide social rights and regulation (U13), making real economies regulated mixes.",
    ],
  },
  {
    id: "u14-f36",
    unitId: "u14",
    anchor: "u14-marx-capitalism",
    front: "Where does Marx appear in Units 13 and 14?",
    back: [
      "U13: structural contradictions — built-up tensions that spark social movements.",
      "U14: M = M′ — capitalism’s interest hides exploitation and makes society less stable.",
    ],
  },
  {
    id: "u14-f37",
    unitId: "u14",
    anchor: "u14-work",
    front: "Does unpaid housework count as “work”? Use Units 11 and 14.",
    back: [
      "On the broad definition (any effortful task) yes — but it isn’t an occupation (paid employment).",
      "U11: cohabiting women do about 7 more hours of it a week.",
    ],
  },
];
