import type { Unit } from "../types";

export const unit11: Unit = {
  id: "u11",
  number: 11,
  title: "Gender",
  subtitle: "Sex vs. gender, the two extremes and the sociological middle, five theories of gender inequality, and where gender inequality is shrinking or persisting",
  sourceUrl: "https://nhwilson.github.io/chapters/Ch_11_Gender.html",
  bigPoints: [
    {
      point: "Sex is biological; gender is social expectation — and both are central to social and self-identity.",
      detail:
        "Sex: the biological and anatomical differences distinguishing females from males (the two modal categories), usually assessed at birth; about 1.5% of live births can’t be categorized at birth and about 0.1–0.2% need specialist attention. Gender: the social expectations about behavior regarded as appropriate for each sex (masculine/feminine), with a substantial and ambiguous “inter-gender” category. Like race, they form a crucial, salient aspect of who you think you are and who others think you are.",
    },
    {
      point: "Two extremes, both probably fatally flawed — and a sociological middle.",
      detail:
        "Sociobiologists: biological sex largely determines gender (evidence: early sexual divisions of labor, hormones and brain activity) — but they can’t easily handle epigenetics or agree on a biological definition of sex. Radical gender constructionism: no relationship at all (evidence: performing/passing, children raised as the opposite gender) — but it can ignore norms, coercive power, and organizations that make gender identity durable. Most sociologists: biological differences exist and usually correlate with sex, but the significance we attach to them has a far larger effect than the differences themselves. Mainstream U.S. culture inscribes gender from birth (dress, gender reveal parties).",
    },
    {
      point: "Five theories of gender inequality, from most conservative to most deconstructive.",
      detail:
        "Functionalism: inequality persists because it contributes to social continuity, with a “best fit” between roles and dispositions (Murdock 1949; “Family First”). Liberal feminism: inequality comes from discrimination; fix it by reform within existing structures (laws, enforcement, the failed constitutional amendment). Radical feminism: society is structured by patriarchy; social structures must be fundamentally restructured. Black and intersectional feminism: “all women” claims reflected white, middle- and upper-class women; identity is an intersection of race, class, and gender, so start with coalition-building and listening. Postmodern feminism: no essential sex–gender link and no essential basis for “womanhood”; “trouble” and “deconstruct” the arbitrary links between symbols and gendered reality.",
    },
    {
      point: "Parity is rising in school and work; inequality persists in the home and in violence.",
      detail:
        "Delayed marriage is (ironically) a sign of rising opportunity: U.S. median age at marriage went from 20 (women) / 22 (men) in 1960 to 27 / 29 in 2010. Women now exceed men in college degrees (40% vs. 31% by age 39), about 60% of adult women worldwide are in the labor force, U.S. men’s participation has fallen since the 1950s (still ~10 points higher), and the pay gap is just 5% for young workers. But cohabiting women save men an hour of housework a week while doing seven more hours themselves, and 1 in 6 U.S. women vs. 1 in 33 men have experienced attempted or completed rape — a pattern in every reporting country except Iceland.",
    },
  ],
  connections: [
    "Unit 11 is the second of the two ascriptions (with Unit 10’s race/ethnicity) that claim to connect directly to the material world. The structure mirrors Unit 10: race is a socially weighted reading of purported physical traits (racialization); gender is the social significance attached to sex differences.",
    "Black and intersectional feminism is the explicit bridge to Unit 10: claims for “all women” hid race and class, so gender has to be studied at the intersection of race, class, and gender.",
    "The workforce section connects to Unit 14 (labor-force participation, wages, occupations; housework as unpaid effort that may or may not count as “work”), and liberal vs. radical feminism mirror Unit 13’s reform-vs.-revolution split in social movements.",
  ],
  concepts: [
    {
      id: "u11-sex",
      term: "Sex",
      tier: 1,
      plainIdea:
        "The body side: the biological and anatomical differences between females and males. “Male” and “female” are the two most common categories, but not every birth fits neatly.",
      courseDefinition:
        "The set of biological and anatomical differences distinguishing females from males; we speak of “males” and “females” to refer to the two modal categories of sex. Usually assessed at birth; about 1.5% of live births cannot be categorized at birth, and about 0.1 or 0.2% require specialist attention and gender assignment surgery.",
      freshExample: "A hospital birth record lists a newborn’s anatomy — that is a record of sex, not gender.",
      notToConfuse:
        "Gender is social expectations (masculine/feminine), not anatomy. “Modal” means most common, not the only two possibilities.",
    },
    {
      id: "u11-gender",
      term: "Gender",
      tier: 1,
      plainIdea:
        "The social side: what people expect men and women to do, wear, and act like. “Masculine” and “feminine” are expectations, not body parts — and a lot of activity today doesn’t fit either cleanly.",
      courseDefinition:
        "The set of social expectations about behavior regarded as appropriate for the members of each sex; we speak of “masculine” and “feminine” social expectations, and there is a substantial “inter-gender” category — much social activity today carries an ambiguous significance.",
      freshExample: "The expectation that a boy shouldn’t take ballet lessons is about gender, not sex.",
      notToConfuse:
        "Sex = biology (male/female). Gender = social expectations (masculine/feminine). Everyday speech often uses “gender” to mean sex.",
    },
    {
      id: "u11-inter-gender",
      term: "Inter-gender category and ambiguity",
      tier: 3,
      plainIdea:
        "Lots of everyday life isn’t clearly “for men” or “for women” anymore — and what counts as in-between is itself debated.",
      courseDefinition:
        "There is a substantial “inter-gender” category: while some aspects of social life seem almost purely related to men or women, today a great deal of social activity carries an ambiguous significance, and there is significant ambiguity over the nature of inter-gender categories and activities.",
      freshExample: "Jogging, coding, and cooking dinner are done by everyone and carry little gender coding for most people.",
      notToConfuse: "Not the same as the ~1.5% of births that can’t be categorized by sex — that’s about sex, this is about gender.",
    },
    {
      id: "u11-sociobiology",
      term: "Sociobiologists",
      tier: 1,
      plainIdea:
        "One extreme: your biological sex mostly decides your gender and how you behave. Biology is the driver; society just follows.",
      courseDefinition:
        "At one extreme stand sociobiologists, who argue that biological sex largely determines gender and social behaviors related to it. Evidence they cite: archaeological evidence of very early sexual divisions of labor going back to hunter-gatherer societies; hormones and brain activity during stereotypically masculine or feminine behaviors correlating with biological sex. Flaws: they can’t easily account for epigenetic influences, and must agree on a biological definition of sex, which is surprisingly difficult.",
      freshExample: "A podcast host claims men dominate engineering because “male brains are wired for machines” — a sociobiological argument.",
      notToConfuse:
        "Functionalism (a theory of gender inequality) also sees a “best fit” between roles and dispositions, but its claim is about social continuity; sociobiology is about biology determining gender.",
    },
    {
      id: "u11-radical-constructionism",
      term: "Radical gender constructionism",
      tier: 1,
      plainIdea:
        "The other extreme: there is no connection at all between sex and gender — gender (and even sex) is pure social performance.",
      courseDefinition:
        "The opposite argument: that there is absolutely no relationship between sex and gender. Evidence: the power of “performing” or “passing” as one gender or another, and limit cases like very young children raised as the opposite gender from their biological sex. Flaw: in some formulations it exaggerates gender fluidity until ordinary social constraints — norms in social settings, coercive power that imposes and enforces gender categories, and organizational forces that make gender identity durable — fall away, leaving gender (and even sex) seemingly elective; it can ignore core sociological realities of identity formation.",
      freshExample: "An essay claims anyone can switch gender as easily as changing a jacket, with no social pushback — radical constructionism.",
      notToConfuse:
        "The sociological middle doesn’t deny biology; radical constructionism does. Postmodern feminism echoes this view (no essential sex–gender connection).",
    },
    {
      id: "u11-epigenetics",
      term: "Epigenetic influences",
      tier: 3,
      plainIdea:
        "Social and environmental conditions can become inherited biological features over generations — so “biology” isn’t a pure, society-free starting point.",
      courseDefinition:
        "The ways that social and environmental factors become heritable biological features of lines of human descent. Sociobiologists can’t easily account for them, which undermines the idea that biological factors are asocial determinants of behavior.",
      freshExample: "Children of people who lived through a famine show biological differences linked to their parents’ conditions.",
      notToConfuse: "A flaw in sociobiology, not in radical constructionism.",
    },
    {
      id: "u11-significance",
      term: "The sociological middle: significance > difference",
      tier: 1,
      plainIdea:
        "Yes, there are biological differences, often lining up with sex. But what society makes of those differences matters far more than the differences themselves.",
      courseDefinition:
        "Almost all sociologists subscribe to: there are biological differences among people, some usually correlating with sexual differences between men and women; however, the effect of the significance we attach to those differences is far larger than any effect of the differences themselves. Example: only people with particular biological characteristics can conceive and gestate, but there is no inherent reason this should be the most important fact in understanding men’s, women’s, and non-binary people’s lives, or the most important way to categorize sex or gender.",
      freshExample:
        "Height differs on average between men and women, but a company that only promotes tall people is making the difference matter — the significance is social.",
      notToConfuse:
        "Not sociobiology (biology determines) and not radical constructionism (no relationship). It grants differences and stresses their social weight.",
    },
    {
      id: "u11-inscribing",
      term: "Inscribing gender from birth",
      tier: 3,
      plainIdea: "American culture starts stamping a gender on kids immediately — through clothes and rituals like gender reveal parties.",
      courseDefinition:
        "Mainstream American culture is oriented around inscribing gender identities onto people from the moment they are born: gendered dress early in life (a boy baby in a skirt would be unusual; a girl baby in one wouldn’t), and social rituals (most famously the gender reveal party) that are essentially markers of gendered identity.",
      freshExample: "A baby shower where guests are told to bring only blue gifts because “it’s a boy.”",
      notToConfuse: "Shows the social significance being attached — the middle position’s point in action.",
    },
    {
      id: "u11-gender-inequality",
      term: "Gender inequality",
      tier: 2,
      plainIdea: "Life outcomes — pay, work, housework, safety — being unequally divided by gender.",
      courseDefinition:
        "The way that social outcomes are unequally distributed around gender. Sociological theories of gender tend to address it and debate how best to address and remediate it.",
      freshExample: "One gender doing most of the unpaid caregiving in a society.",
      notToConfuse: "The five theories differ on why it exists and what to do — not on whether outcomes differ.",
    },
    {
      id: "u11-functionalism",
      term: "Functionalism (gender)",
      tier: 1,
      thinker: "Murdock (1949)",
      plainIdea:
        "The most conservative view: gender inequality sticks around because it helps society hold together, and men and women are each “best fit” for different roles.",
      courseDefinition:
        "The most intellectually and politically conservative variety: gender inequality persists because such division contributes to the overall continuity of society, and at a micro level there is a “best-fit” connection between social roles and the underlying dispositions of men and women. Murdock (1949) argued women are “best suited” to childrearing and housework; “Family First” emphasizes the stay-at-home mother and father in “masculine” work as the best setting for childrearing.",
      freshExample: "A pamphlet argues families function best when mothers stay home and fathers earn, because that keeps society stable.",
      notToConfuse:
        "Liberal feminism denies divisions are natural or contribute to continuity. Sociobiology is about biology determining gender; functionalism is about inequality serving society.",
    },
    {
      id: "u11-liberal-feminism",
      term: "Liberal feminism",
      tier: 1,
      plainIdea:
        "Inequality comes from discrimination, and we can fix it by changing laws and enforcing them — working within the system, not overthrowing it.",
      courseDefinition:
        "Does not accept that gendered divisions are natural or that they contribute to social continuity; inequalities result from gendered discrimination (usually of women), best addressed through social reform along institutional pathways — passing gender-equality laws (most famously the failed effort to amend the U.S. Constitution to explicitly protect women’s rights) and vigilantly advocating enforcement through protest, lawsuits, and political pressure. “Liberal” = faith that only reform, not revolutionary change, is required, pursued within existing social structures.",
      freshExample: "A group sues employers under equal-pay law and lobbies legislators for paid family leave.",
      notToConfuse:
        "“Liberal” here isn’t about left vs. right party politics — it means reform within existing structures. Radical feminism demands fundamental restructuring.",
    },
    {
      id: "u11-radical-feminism",
      term: "Radical feminism",
      tier: 1,
      plainIdea:
        "Men’s domination of women is built into society nearly everywhere and always — so tweaking laws won’t do it; the whole structure has to be rebuilt.",
      courseDefinition:
        "Differs from liberal feminism in two ways: (1) society is structured nearly everywhere by patriarchy; (2) so any response cannot simply reform social structures piecemeal but must fundamentally restructure them.",
      freshExample: "Activists argue that marriage, workplaces, and religion are all organized around male dominance and must be redesigned from the ground up.",
      notToConfuse: "Liberal feminism: reform within existing structures. Radical feminism: patriarchy everywhere → fundamental restructuring.",
    },
    {
      id: "u11-patriarchy",
      term: "Patriarchy",
      tier: 1,
      plainIdea: "Men dominating women — not in one office, but woven through the whole social structure, across history.",
      courseDefinition: "The domination of women by men throughout social structure and over time (the core claim of radical feminism).",
      freshExample: "A society where law, property, religion, and family all place men above women, generation after generation.",
      notToConfuse: "Not a single sexist person (that’s individual behavior); patriarchy is structural and long-lasting.",
    },
    {
      id: "u11-intersectional-feminism",
      term: "Black and intersectional feminism",
      tier: 1,
      plainIdea:
        "“Women” isn’t one group with one set of interests. Claims made for “all women” often really described white, middle-class women. Every identity is a crossing of race, class, and gender — so start by listening and building coalitions.",
      courseDefinition:
        "Challenges the idea (shared by functionalism, liberal, and radical feminism) that “woman” is self-evident. Origin: many claims made on behalf of “all women” reflected the interests and perspectives of white, middle- and upper-class women. Emphasizes that all identities, gender in particular, are complex “intersections” of all salient aspects of identity, including race, class, and gender; rather than reducing “womanhood” to one intersection, any social change — even identifying shared interests — must begin with coalition-building and listening to the needs of different groups of women before presuming shared interests.",
      freshExample:
        "A campaign for “women’s” flexible office hours is criticized because many working-class women of color hold hourly service jobs where office flexibility means nothing; organizers start holding listening sessions.",
      notToConfuse:
        "Postmodern feminism also rejects an essential “womanhood,” but via the arbitrariness of symbols and deconstruction; intersectional feminism focuses on race–class–gender intersections and coalition-building.",
    },
    {
      id: "u11-postmodern-feminism",
      term: "Postmodern feminism",
      tier: 1,
      plainIdea:
        "There’s no built-in link between sex and gender, and no shared essence of “womanhood.” The links we take for granted between symbols (pink, skirts, dolls) and gender are arbitrary — so take them apart and show they could be otherwise.",
      courseDefinition:
        "Draws no essential connection between sex and gender (echoing radical gender constructionism) and sees no essential shared basis for “womanhood.” Drawing on theories of language and meaning that stress the arbitrariness of the connection between a cultural symbol and what it represents, it seeks to “trouble” the habitual connections people make between symbols and supposed gendered reality, and to “deconstruct” social phenomena to show how they enact and reinforce gendered categories, and how these codings are contingent and arbitrary.",
      freshExample: "A critic analyzes why razors marketed to women are pink and cost more, showing the “feminine” coding is arbitrary.",
      notToConfuse: "Intersectional feminism builds coalitions across real groups; postmodern feminism deconstructs the symbols themselves.",
    },
    {
      id: "u11-delayed-marriage",
      term: "Delayed marriage as a sign of parity",
      tier: 3,
      plainIdea:
        "Ironically, people marrying later is good news for equality: those with better job and school prospects tend to marry later.",
      courseDefinition:
        "One of the best signs of increasing education and labor-force participation is delayed marriage, because, all else equal, men and women with higher job prospects and better educational opportunities marry later. U.S. median age at marriage: 20 (women) and 22 (men) in 1960 → 27 and 29 in 2010. Southeast Asia: 39% of women born 1970–1989 married at least once between 15 and 19, vs. 32.3% of those born 1990–2000.",
      freshExample: "In a fictional country, the average bride’s age rises from 19 to 25 over the same decades that women’s university enrollment triples.",
      notToConfuse: "Not a sign of declining interest in marriage in the notes — it’s used as an indicator of opportunity.",
    },
    {
      id: "u11-workforce-parity",
      term: "Parity in education and the workforce",
      tier: 3,
      plainIdea: "In school and paid work, the gender gap has been shrinking — and in college degrees, women are now ahead.",
      courseDefinition:
        "Evidence of increasing parity in U.S. educational and workforce outcomes: women’s achievement exceeds men’s in education (bachelor’s by 27th birthday: 32% vs. 25%; by 39th: 40% vs. 31%; some college by 39: 77% vs. 67%). Globally about 60% of adult women work or look for work. In the U.S. this rise came while men’s participation fell since the 1950s, though it remains about 10% higher than women’s. The pay gap has narrowed to just 5% for young workers.",
      freshExample: "A graduating class where 58% of the diplomas go to women.",
      notToConfuse: "Parity is rising in school and paid work; housework and gendered violence are where inequality persists.",
    },
    {
      id: "u11-housework",
      term: "Gendered housework",
      tier: 3,
      plainIdea:
        "At home, inequality hangs on: when a man and woman move in together, he does a bit less housework and she does a lot more.",
      courseDefinition:
        "Since the 1950s a central U.S. gendered assumption has been that maintaining a clean and functioning home is women’s responsibility. When men and women cohabit, women save men an hour a week of housework but themselves do seven hours more than when living alone. Advertising (1950s–2020s) consistently shows women’s responsibility for chores, products to make housework easier (freeing women’s time for leisure), and the socialization of gendered housework to children.",
      freshExample: "A cleaning-product commercial in which a mother and daughter scrub the kitchen while the father watches TV.",
      notToConfuse: "One of the two domains where inequality persists (with gendered violence), unlike education and paid work.",
    },
    {
      id: "u11-gendered-violence",
      term: "Gendered sexual harassment and violence",
      tier: 3,
      plainIdea: "Women are much more likely than men to experience sexual harassment and violence — everywhere the data exist.",
      courseDefinition:
        "A tragic, continuing gendered inequality. Hard to measure (difficulty defining it; shame among perpetrators and victims means under-reporting). Best U.S. evidence: 1 in 6 women and 1 in 33 men have been subject to attempted or completed rape. Globally, every reporting country except Iceland shows women more likely than men to be victims of sexual assault (2022).",
      freshExample: "A campus survey finds far more women than men reporting unwanted sexual contact — and suspects many cases went unreported.",
      notToConfuse: "Persists even as education and labor-force gaps close.",
    },
  ],
  contrastSets: [
    {
      id: "u11-cs-sex-gender",
      title: "Sex vs. gender",
      conceptIds: ["u11-sex", "u11-gender", "u11-inter-gender"],
      axis:
        "Sex: biological and anatomical differences (male/female, the modal categories; ~1.5% of births not categorizable). Gender: social expectations about appropriate behavior for each sex (masculine/feminine), with a substantial, ambiguous inter-gender category.",
      test: "Is it about bodies (sex) or about expectations for behavior (gender)?",
    },
    {
      id: "u11-cs-extremes",
      title: "Sociobiology vs. radical gender constructionism vs. the sociological middle",
      conceptIds: ["u11-sociobiology", "u11-radical-constructionism", "u11-significance"],
      axis:
        "Sociobiology: sex largely determines gender. Radical constructionism: no relationship at all. The middle: differences exist and often correlate with sex, but the significance attached to them matters far more.",
      test: "Does biology decide (sociobiology), not matter at all (radical constructionism), or matter mostly through the meaning society gives it (the middle)?",
    },
    {
      id: "u11-cs-flaws",
      title: "Which extreme has which evidence — and which flaw?",
      conceptIds: ["u11-sociobiology", "u11-radical-constructionism", "u11-epigenetics"],
      axis:
        "Sociobiology’s evidence: early sexual divisions of labor, hormones/brain activity. Its flaws: epigenetics; no agreed biological definition of sex. Radical constructionism’s evidence: performing/passing; children raised as the opposite gender. Its flaw: ignores norms, coercive power, and organizations that make gender identity durable.",
      test: "Hunter-gatherers and hormones → sociobiology. Passing and limit cases → radical constructionism. Epigenetics is a strike against sociobiology; “ignores social constraints” is a strike against radical constructionism.",
    },
    {
      id: "u11-cs-theories",
      title: "Functionalism vs. liberal vs. radical vs. intersectional vs. postmodern feminism",
      conceptIds: [
        "u11-functionalism",
        "u11-liberal-feminism",
        "u11-radical-feminism",
        "u11-intersectional-feminism",
        "u11-postmodern-feminism",
      ],
      axis:
        "Why inequality exists and what to do: functionalism (it serves social continuity; best fit) · liberal (discrimination → reform within existing structures) · radical (patriarchy everywhere → fundamental restructuring) · Black/intersectional (“woman” isn’t self-evident; race–class–gender intersections → coalition-building and listening) · postmodern (no essential sex–gender link or womanhood → deconstruct arbitrary symbols).",
      test: "Defends the division? Functionalism. Change the laws? Liberal. Rebuild everything because of patriarchy? Radical. “Which women?” Intersectional. “Why is pink feminine at all?” Postmodern.",
    },
    {
      id: "u11-cs-liberal-radical",
      title: "Liberal vs. radical feminism",
      conceptIds: ["u11-liberal-feminism", "u11-radical-feminism", "u11-patriarchy"],
      axis:
        "Liberal: inequality is discrimination; reform, not revolution, working within existing structures. Radical: inequality is patriarchy structured nearly everywhere and over time; structures must be fundamentally restructured.",
      test: "Can existing institutions fix it (liberal), or are the institutions themselves the problem (radical)?",
    },
    {
      id: "u11-cs-woman-self-evident",
      title: "Who takes “woman” for granted?",
      conceptIds: ["u11-functionalism", "u11-liberal-feminism", "u11-radical-feminism", "u11-intersectional-feminism", "u11-postmodern-feminism"],
      axis:
        "Functionalism, liberal, and radical feminism take “woman” as self-evident (to different extents). Black/intersectional feminism challenges it through race and class intersections; postmodern feminism denies any essential shared basis of womanhood at all.",
      test: "Does the theory assume women already know who they are and what their interests are? If yes: functionalism/liberal/radical.",
    },
    {
      id: "u11-cs-parity-persistence",
      title: "Where gender inequality is shrinking vs. where it persists",
      conceptIds: ["u11-workforce-parity", "u11-delayed-marriage", "u11-housework", "u11-gendered-violence"],
      axis:
        "Shrinking: education (women ahead), labor-force participation, pay gap (5% for young workers), delayed marriage as a sign. Persisting: housework (+7 hours for cohabiting women) and sexual harassment and violence (1 in 6 women vs. 1 in 33 men).",
      test: "School, jobs, pay → narrowing. Home and violence → persisting.",
    },
    {
      id: "u11-cs-intersection-race",
      title: "Intersectional feminism × race and ethnicity (Unit 10)",
      conceptIds: ["u11-intersectional-feminism", "u10-race", "u10-ethnicity", "u10-pan-ethnic"],
      axis:
        "Unit 10 shows that racial categories are internally diverse and socially made (pan-ethnic categories hide big subgroup differences). Intersectional feminism applies the same insight to “woman”: a single category hides intersections of race, class, and gender, so shared interests can’t be presumed.",
      test: "Is the claim that one big label (“women,” “Asian-American,” “Latino”) hides very different groups? That’s the intersectional / pan-ethnic point.",
      crossUnit: true,
    },
    {
      id: "u11-cs-reform-revolution",
      title: "Liberal vs. radical feminism and reform vs. revolution (Unit 13)",
      conceptIds: ["u11-liberal-feminism", "u11-radical-feminism", "u13-social-movements", "u13-revolution"],
      axis:
        "Unit 13: most social movements seek to reform the social order; exceptionally they escalate to revolution — violent overthrow of the political and social order and reconstruction by plan. Liberal feminism is explicitly reform (not revolutionary change) within existing structures; radical feminism calls for fundamental restructuring, but the notes describe it as restructuring, not specifically violent overthrow.",
      test: "Working within existing structures → reform/liberal. Rebuilding structures → radical. Violent overthrow of political and social order → revolution (Unit 13).",
      crossUnit: true,
    },
  ],
  falseFriends: [
    {
      id: "u11-ff-gender",
      conceptId: "u11-gender",
      term: "Gender",
      everyday: "A polite word for whether someone is male or female.",
      course: "Social expectations about behavior appropriate for each sex (masculine/feminine) — distinct from biological sex.",
      trap: "An answer about anatomy or chromosomes is about sex, not gender.",
    },
    {
      id: "u11-ff-liberal",
      conceptId: "u11-liberal-feminism",
      term: "Liberal (feminism)",
      everyday: "Left-wing, progressive, Democratic.",
      course: "Faith that gender inequality needs only reform, not revolution, pursued within existing social structures.",
      trap: "The word signals method (reform within the system), not party politics — radical feminism is further from “the system,” not just further left.",
    },
    {
      id: "u11-ff-radical",
      conceptId: "u11-radical-feminism",
      term: "Radical (feminism)",
      everyday: "Extreme, angry, or militant.",
      course: "The view that patriarchy structures society nearly everywhere, so structures must be fundamentally restructured rather than reformed piecemeal.",
      trap: "“Radical” means going to the roots of social structure, not a tone of voice.",
    },
    {
      id: "u11-ff-functionalism",
      conceptId: "u11-functionalism",
      term: "Functional",
      everyday: "Working well, practical, useful.",
      course: "The conservative theory that gender inequality persists because it contributes to social continuity, with a “best fit” between roles and dispositions.",
      trap: "It isn’t a claim that equality “works better”; it defends the division as serving society.",
    },
    {
      id: "u11-ff-postmodern",
      conceptId: "u11-postmodern-feminism",
      term: "Deconstruct",
      everyday: "Take apart or analyze anything in detail.",
      course: "Postmodern feminism’s method: show how phenomena enact gendered categories and that those links are contingent and arbitrary.",
      trap: "It’s specifically about arbitrary symbol–gender links, not general analysis.",
    },
  ],
  magnitudes: [
    {
      id: "u11-m-intersex",
      prompt: "About what share of live births cannot be categorized by sex at birth? What share require specialist attention?",
      answer: "About 1.5% cannot be categorized; about 0.1–0.2% need specialist attention and gender assignment surgery",
      whyItMatters: "“Male” and “female” are modal categories, not exhaustive — and defining sex biologically is harder than it sounds (a problem for sociobiology).",
    },
    {
      id: "u11-m-marriage",
      prompt: "How has the U.S. median age at first marriage changed since 1960?",
      answer: "From 20 (women) / 22 (men) in 1960 to 27 / 29 in 2010 — about seven years later",
      whyItMatters: "Delayed marriage is a sign of rising educational and job opportunities — growing gender parity.",
    },
    {
      id: "u11-m-degrees",
      prompt: "By age 39, how do women and men compare in holding a bachelor’s degree or higher?",
      answer: "Women ahead: 40% vs. 31% (and 32% vs. 25% by age 27; some college 77% vs. 67%)",
      whyItMatters: "Education is a place where women’s achievement now exceeds men’s.",
    },
    {
      id: "u11-m-lfp",
      prompt: "About what share of adult women worldwide are working or looking for work? How do U.S. men compare?",
      answer: "About 60% of adult women; U.S. men’s participation has fallen since the 1950s but stays about 10 points higher",
      whyItMatters: "Parity in paid work is rising from both directions.",
    },
    {
      id: "u11-m-paygap",
      prompt: "How big is the gender pay gap for young U.S. workers in the most recent data?",
      answer: "Just about 5% (women 25–34 earn ≈95% of men; ≈85% across all workers)",
      whyItMatters: "The pay gap has been narrowing — one more sign of workforce parity.",
    },
    {
      id: "u11-m-housework",
      prompt: "When men and women cohabit, how does housework change?",
      answer: "Women save men about 1 hour a week but do about 7 more hours themselves",
      whyItMatters: "The home is one of the two domains where gendered inequality persists.",
    },
    {
      id: "u11-m-violence",
      prompt: "In the U.S., how many women vs. men have been subject to attempted or completed rape?",
      answer: "About 1 in 6 women vs. 1 in 33 men — and every reporting country except Iceland shows women more often victimized",
      whyItMatters: "Gendered violence is the other domain where inequality persists, despite measurement difficulties.",
    },
  ],
  questions: [
    // ───────────── Conceptual ─────────────
    {
      id: "u11-q1",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-sex", "u11-gender"],
      stem: "In the notes, “gender” refers to…",
      options: [
        { text: "The biological and anatomical differences distinguishing females from males", why: "That’s sex." },
        { text: "The set of social expectations about behavior regarded as appropriate for the members of each sex", correct: true, why: "Gender = social expectations (masculine/feminine)." },
        { text: "Whether a person is legally a citizen", why: "Unrelated (that’s Unit 13)." },
        { text: "The domination of women by men throughout social structure", why: "That’s patriarchy." },
      ],
    },
    {
      id: "u11-q2",
      skill: "conceptual",
      format: "mc",
      trap: "everyday-meaning",
      tier: 1,
      conceptIds: ["u11-sex", "u11-gender"],
      stem: "Which pair of terms do the notes use for sex, as opposed to gender?",
      options: [
        { text: "“Masculine” and “feminine”", why: "Those describe gender — social expectations." },
        { text: "“Males” and “females” — the two modal categories of sex", correct: true, why: "The notes reserve male/female for sex." },
        { text: "“Liberal” and “radical”", why: "Those are feminist theories." },
        { text: "“Inter-gender” and “cisgender”", why: "Inter-gender refers to gender; the notes don’t use the second term." },
      ],
    },
    {
      id: "u11-q3",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-sociobiology", "u11-radical-constructionism", "u11-significance"],
      stem: "Which position argues that biological sex largely determines gender and related social behaviors?",
      options: [
        { text: "Radical gender constructionism", why: "The opposite extreme — no relationship at all." },
        { text: "Sociobiology", correct: true, why: "Sociobiologists: sex largely determines gender." },
        { text: "Postmodern feminism", why: "Postmodern feminism draws no essential sex–gender connection." },
        { text: "Liberal feminism", why: "Liberal feminism blames discrimination, not biology." },
      ],
    },
    {
      id: "u11-q4",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-significance"],
      stem: "Which formulation do almost all sociologists subscribe to, according to the notes?",
      options: [
        { text: "There is absolutely no relationship between sex and gender", why: "That’s radical gender constructionism, which the notes call deeply flawed." },
        { text: "Biological sex determines gender and social behavior", why: "That’s sociobiology, also rejected." },
        { text: "Biological differences exist and often correlate with sex, but the significance we attach to them has a far larger effect than the differences themselves", correct: true, why: "The sociological middle." },
        { text: "Gender is entirely elective for each individual", why: "That’s the exaggeration the notes criticize in some radical constructionism." },
      ],
    },
    {
      id: "u11-q5",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-sociobiology", "u11-epigenetics"],
      stem: "Which is a flaw in sociobiology identified in the notes?",
      options: [
        { text: "It ignores norms, coercive power, and organizations that make gender identity durable", why: "That’s the flaw in radical gender constructionism." },
        { text: "It can’t easily account for epigenetic influences, and it must agree on a biological definition of sex, which is surprisingly difficult", correct: true, why: "Both are the notes’ flaws for sociobiology." },
        { text: "It relies on cases of people passing as another gender", why: "Passing is radical constructionism’s evidence." },
        { text: "It assumes the category “woman” is defined by race and class", why: "Not in the notes; that’s closer to intersectional feminism’s critique." },
      ],
    },
    {
      id: "u11-q6",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-radical-constructionism"],
      stem: "What do the notes say radical gender constructionism can overlook?",
      options: [
        { text: "Epigenetic influences on biology", why: "That’s a problem for sociobiology." },
        { text: "Ordinary social constraints — norms in social settings, coercive social power that imposes gender categories, and organizational forces that make gender identity durable", correct: true, why: "It can make gender (even sex) seem elective, ignoring core sociological realities." },
        { text: "Archaeological evidence of early divisions of labor", why: "That’s sociobiology’s evidence, but the notes’ critique of constructionism is about social constraints." },
        { text: "The interests of white, middle-class women", why: "That’s intersectional feminism’s critique of earlier feminism." },
      ],
    },
    {
      id: "u11-q7",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-functionalism", "u11-liberal-feminism", "u11-radical-feminism"],
      stem: "Which theory argues that gender inequality persists because the division contributes to the overall continuity of society?",
      options: [
        { text: "Functionalism", correct: true, why: "Continuity of society plus a “best fit” between roles and dispositions (Murdock 1949)." },
        { text: "Liberal feminism", why: "Liberal feminism rejects that divisions contribute to continuity." },
        { text: "Radical feminism", why: "Radical feminism sees patriarchy as domination to be dismantled." },
        { text: "Postmodern feminism", why: "Postmodern feminism deconstructs the arbitrary links between symbols and gender." },
      ],
    },
    {
      id: "u11-q8",
      skill: "conceptual",
      format: "mc",
      trap: "everyday-meaning",
      tier: 1,
      conceptIds: ["u11-liberal-feminism"],
      stem: "What does the word “liberal” signal in “liberal feminism,” according to the notes?",
      options: [
        { text: "Support for the Democratic Party", why: "That’s the everyday political meaning, not the notes’." },
        { text: "Faith that gender inequality requires only reform, not revolutionary change, pursued within existing social structures", correct: true, why: "The notes’ parenthetical explanation." },
        { text: "The belief that society is structured everywhere by patriarchy", why: "That’s radical feminism." },
        { text: "A commitment to free markets", why: "Not the meaning here." },
      ],
    },
    {
      id: "u11-q9",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-radical-feminism", "u11-patriarchy", "u11-liberal-feminism"],
      stem: "In which two ways does radical feminism differ from liberal feminism?",
      options: [
        { text: "It believes society is structured nearly everywhere by patriarchy, and therefore that social structures must be fundamentally restructured rather than reformed piecemeal", correct: true, why: "Patriarchy + restructuring — the two differences the notes list." },
        { text: "It believes biology determines gender, and that inequality serves social continuity", why: "Those are sociobiology and functionalism." },
        { text: "It denies any essential basis for “womanhood,” and it deconstructs symbols", why: "That’s postmodern feminism." },
        { text: "It focuses on lawsuits and passing equality laws", why: "That’s liberal feminism’s reform pathway." },
      ],
    },
    {
      id: "u11-q10",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-patriarchy"],
      stem: "Patriarchy is defined in the notes as…",
      options: [
        { text: "A single man treating a woman unfairly", why: "Patriarchy is structural, not one person’s behavior." },
        { text: "The domination of women by men throughout social structure and over time", correct: true, why: "The notes’ definition, central to radical feminism." },
        { text: "Rule by a monarch chosen by descent", why: "That’s monarchy (Unit 13)." },
        { text: "Gender roles that are a “best fit” for natural dispositions", why: "That’s functionalism’s claim." },
      ],
    },
    {
      id: "u11-q11",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-intersectional-feminism"],
      stem: "What observation lies at the origin of Black and intersectional feminism?",
      options: [
        { text: "That biology determines women’s interests", why: "Not in the notes." },
        { text: "That many claims made on behalf of “all women” in fact reflected the interests and perspectives of white, middle- and upper-class women", correct: true, why: "That’s the origin the notes give." },
        { text: "That symbols are arbitrarily connected to gendered reality", why: "That’s postmodern feminism’s starting point." },
        { text: "That gender inequality contributes to social continuity", why: "That’s functionalism." },
      ],
    },
    {
      id: "u11-q12",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-intersectional-feminism", "u11-postmodern-feminism"],
      stem: "Which theory seeks to “trouble” the habitual connections people make between cultural symbols and a supposed underlying gendered reality?",
      options: [
        { text: "Black and intersectional feminism", why: "Intersectional feminism focuses on race–class–gender intersections and coalition-building." },
        { text: "Postmodern feminism", correct: true, why: "Drawing on theories of the arbitrariness of symbols, it “troubles” and “deconstructs.”" },
        { text: "Liberal feminism", why: "Liberal feminism pursues legal reform." },
        { text: "Functionalism", why: "Functionalism defends the existing division." },
      ],
    },
    {
      id: "u11-q13",
      skill: "conceptual",
      format: "tf",
      trap: "reversal",
      tier: 1,
      conceptIds: ["u11-intersectional-feminism", "u11-functionalism", "u11-liberal-feminism", "u11-radical-feminism"],
      stem: "True/False: According to the notes, functionalism, liberal feminism, and radical feminism each take for granted (to different extents) that the category “woman” is self-evident.",
      options: [
        { text: "True", correct: true, why: "That’s the shared assumption Black and intersectional feminism challenges." },
        { text: "False", why: "The notes say exactly this before introducing intersectional feminism." },
      ],
    },
    {
      id: "u11-q14",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-postmodern-feminism", "u11-radical-constructionism"],
      stem: "Postmodern feminism echoes which position from the sex/gender debate?",
      options: [
        { text: "Sociobiology", why: "Postmodern feminism draws no essential connection between sex and gender — the opposite of sociobiology." },
        { text: "Radical gender constructionism", correct: true, why: "The notes say postmodern feminism echoes the radical constructionist perspective." },
        { text: "Functionalism", why: "Functionalism sees a best fit between roles and dispositions." },
        { text: "The sociological middle", why: "The middle grants biological differences; postmodern feminism denies any essential link." },
      ],
    },
    {
      id: "u11-q15",
      skill: "conceptual",
      format: "tf",
      trap: "reversal",
      tier: 1,
      conceptIds: ["u11-functionalism"],
      stem: "True/False: The notes describe functionalism as the most intellectually and politically progressive variety of gender theory.",
      options: [
        { text: "True", why: "Reversed — the notes call it the most intellectually and politically conservative." },
        { text: "False", correct: true, why: "Right — functionalism is the most conservative." },
      ],
    },
    {
      id: "u11-q16",
      skill: "conceptual",
      format: "mc",
      trap: "reversal",
      tier: 3,
      conceptIds: ["u11-delayed-marriage"],
      stem: "Why do the notes call delayed marriage one of the best signs of increasing gender parity?",
      options: [
        { text: "Because people no longer want to marry", why: "The notes don’t argue that." },
        { text: "Because, all else equal, people with better job prospects and educational opportunities tend to marry later", correct: true, why: "Later marriage tracks expanding opportunity." },
        { text: "Because marriage causes inequality", why: "Not the reasoning in the notes." },
        { text: "Because laws now forbid early marriage everywhere", why: "Not in the notes." },
      ],
    },
    {
      id: "u11-q17",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 3,
      conceptIds: ["u11-housework", "u11-gendered-violence", "u11-workforce-parity"],
      stem: "According to the notes, in which two domains does gendered inequality persist despite gains in education and the labor force?",
      options: [
        { text: "College degrees and median age at marriage", why: "Those show growing parity." },
        { text: "Housework and sexual harassment/violence", correct: true, why: "The notes name these two domains." },
        { text: "Labor-force participation and pay for young workers", why: "Both show narrowing gaps." },
        { text: "Voting and citizenship", why: "Not discussed in this chapter." },
      ],
    },

    // ───────────── Application ─────────────
    {
      id: "u11-q18",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-sex", "u11-gender"],
      stem: "A school dress code says boys may not wear nail polish but girls may. This rule is about…",
      options: [
        { text: "Sex, since it divides students into boys and girls", why: "The rule is about expected behavior and appearance, which is gender." },
        { text: "Gender — social expectations about behavior appropriate for each sex", correct: true, why: "Nail polish has no anatomical basis; the rule enforces masculine/feminine expectations." },
        { text: "Patriarchy, by definition", why: "Patriarchy is domination throughout social structure over time; one rule isn’t the definition." },
        { text: "Epigenetics", why: "Nothing heritable or biological here." },
      ],
    },
    {
      id: "u11-q19",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-sociobiology", "u11-radical-constructionism", "u11-significance"],
      stem:
        "A columnist argues: “Testosterone levels and the hunting patterns of early humans prove that men are naturally suited to competitive careers.” Which position is this?",
      options: [
        { text: "Sociobiology", correct: true, why: "Hormones and early divisions of labor are the sociobiologists’ favorite evidence." },
        { text: "Radical gender constructionism", why: "Constructionists deny any link between sex and gender." },
        { text: "The sociological middle", why: "The middle stresses that the significance attached to differences matters more than the differences." },
        { text: "Postmodern feminism", why: "Postmodern feminism denies an essential sex–gender connection." },
      ],
    },
    {
      id: "u11-q20",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-radical-constructionism", "u11-sociobiology"],
      stem:
        "A blogger argues that because some people successfully “pass” as another gender, sex and gender have nothing whatsoever to do with each other. Which position is this?",
      options: [
        { text: "Sociobiology", why: "Sociobiology says sex largely determines gender." },
        { text: "Radical gender constructionism", correct: true, why: "Passing is its evidence; “no relationship whatsoever” is its claim." },
        { text: "Functionalism", why: "Functionalism is a theory of inequality and social continuity." },
        { text: "Liberal feminism", why: "Liberal feminism is about reforming discriminatory structures." },
      ],
    },
    {
      id: "u11-q21",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-significance"],
      stem:
        "A sociologist says: “Yes, on average there are some physical differences between men and women. But a society that decides those differences should determine who gets promoted is making a social choice — and that choice matters far more.” This is…",
      options: [
        { text: "Sociobiology", why: "Sociobiology would say the differences themselves determine outcomes." },
        { text: "Radical gender constructionism", why: "Radical constructionism denies any relationship at all; this speaker grants differences." },
        { text: "The sociological middle position", correct: true, why: "Differences exist, but the significance attached to them has a far larger effect." },
        { text: "Functionalism", why: "Functionalism would defend the division as serving social continuity." },
      ],
    },
    {
      id: "u11-q22",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-functionalism", "u11-liberal-feminism"],
      stem:
        "A political group argues that children are best raised when mothers stay home and fathers work outside it, because this arrangement keeps families and society stable. Which theory does this reflect?",
      options: [
        { text: "Liberal feminism", why: "Liberal feminism rejects the idea that gendered divisions are natural or contribute to continuity." },
        { text: "Functionalism", correct: true, why: "Best fit between roles and dispositions, and continuity of society — like “Family First.”" },
        { text: "Radical feminism", why: "Radical feminism would see this arrangement as patriarchy." },
        { text: "Postmodern feminism", why: "Postmodern feminism would deconstruct the “natural” coding of these roles." },
      ],
    },
    {
      id: "u11-q23",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-liberal-feminism", "u11-radical-feminism"],
      stem:
        "An organization lobbies for an equal-pay law, then files lawsuits and organizes protests to make sure employers obey it. Which theory guides this strategy?",
      options: [
        { text: "Liberal feminism", correct: true, why: "Reform through institutional pathways — pass laws, then enforce through protest, lawsuits, and pressure." },
        { text: "Radical feminism", why: "Radical feminism says piecemeal reform won’t work; structures must be fundamentally restructured." },
        { text: "Functionalism", why: "Functionalism defends existing divisions." },
        { text: "Postmodern feminism", why: "Postmodern feminism deconstructs symbols rather than lobbying." },
      ],
    },
    {
      id: "u11-q24",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-radical-feminism", "u11-patriarchy", "u11-liberal-feminism"],
      stem:
        "A collective argues that male domination is built into family, religion, law, and the economy across history, so passing new laws inside these institutions will never be enough. Which theory is this?",
      options: [
        { text: "Liberal feminism", why: "Liberal feminism trusts reform within existing structures." },
        { text: "Radical feminism", correct: true, why: "Patriarchy throughout structure and time → fundamental restructuring." },
        { text: "Black and intersectional feminism", why: "Its starting point is that “all women” claims hide race and class differences." },
        { text: "Sociobiology", why: "Sociobiology attributes gender to biology, not domination." },
      ],
    },
    {
      id: "u11-q25",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-intersectional-feminism", "u11-postmodern-feminism"],
      stem:
        "A women’s rights group realizes its campaign priorities were set entirely by college-educated white members. It pauses, holds listening sessions with immigrant, working-class, and Black women, and only then decides on shared goals. Which theory does this follow?",
      options: [
        { text: "Postmodern feminism", why: "Postmodern feminism deconstructs symbols; this is about whose interests count and coalition-building." },
        { text: "Black and intersectional feminism", correct: true, why: "Coalition-building and listening before presuming shared interests across intersections of race, class, and gender." },
        { text: "Liberal feminism", why: "Liberal feminism focuses on legal reform and assumes “woman” is self-evident." },
        { text: "Functionalism", why: "Functionalism defends existing gender roles." },
      ],
    },
    {
      id: "u11-q26",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-postmodern-feminism", "u11-intersectional-feminism"],
      stem:
        "A scholar analyzes why toy aisles code blue as “boy” and pink as “girl,” showing that these links are historically contingent and arbitrary. Which theory is this?",
      options: [
        { text: "Postmodern feminism", correct: true, why: "Deconstructing arbitrary links between symbols and supposed gendered reality." },
        { text: "Black and intersectional feminism", why: "Intersectional feminism centers race–class–gender intersections, not symbol arbitrariness." },
        { text: "Radical feminism", why: "Radical feminism focuses on patriarchy and structural restructuring." },
        { text: "Sociobiology", why: "Sociobiology would claim the preferences are biological." },
      ],
    },
    {
      id: "u11-q27",
      skill: "application",
      format: "mc",
      trap: "wrong-lens",
      tier: 3,
      conceptIds: ["u11-inscribing", "u11-sociobiology"],
      stem:
        "Before a baby is born, relatives hold a party where cutting a cake reveals pink or blue frosting, and then buy only matching clothes. Which idea from the notes does this illustrate?",
      options: [
        { text: "Sociobiology — the baby’s biology determines its future behavior", why: "The party is a social ritual, not evidence of biology determining behavior." },
        { text: "Mainstream American culture inscribing gender identity from birth", correct: true, why: "The notes cite the gender reveal party and early gendered dress." },
        { text: "Epigenetics", why: "Nothing is becoming heritable." },
        { text: "Liberal feminism", why: "No reform or legal advocacy is involved." },
      ],
    },
    {
      id: "u11-q28",
      skill: "application",
      format: "mc",
      trap: "wrong-lens",
      tier: 3,
      conceptIds: ["u11-delayed-marriage", "u11-workforce-parity"],
      stem:
        "In a fictional country, the median age at first marriage for women rose from 19 to 26 over three decades, while women’s university enrollment tripled. Using the notes’ reasoning, the rise in marriage age is best read as…",
      options: [
        { text: "A sign of increasing educational and labor-force opportunity", correct: true, why: "People with better prospects marry later — delayed marriage as a sign of parity." },
        { text: "Proof that gender inequality is growing", why: "The notes read delayed marriage the opposite way." },
        { text: "Evidence for sociobiology", why: "It’s a social trend tracking opportunity, not biology." },
        { text: "An example of patriarchy", why: "Nothing here shows domination; it tracks opportunity." },
      ],
    },
    {
      id: "u11-q29",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 3,
      conceptIds: ["u11-housework"],
      stem:
        "When Jordan (a man) and Priya (a woman) move in together, Jordan’s weekly housework drops slightly while Priya’s rises a lot. The notes would describe this as…",
      options: [
        { text: "Evidence of growing parity in the home", why: "The notes use this pattern to show that inequality persists at home." },
        { text: "The typical cohabitation pattern: women save men about an hour a week but do about seven more hours themselves", correct: true, why: "Exactly the finding in the notes." },
        { text: "Retrenchment", why: "That’s a Unit 10 response to ethnic difference." },
        { text: "Delayed marriage", why: "Unrelated — that’s about age at marriage." },
      ],
    },
    {
      id: "u11-q30",
      skill: "application",
      format: "mc",
      trap: "wrong-lens",
      tier: 1,
      conceptIds: ["u11-patriarchy", "u11-gender-inequality"],
      stem:
        "One manager at a firm makes a single sexist joke in a meeting; the firm otherwise has equal pay and promotion rates. Is this, by itself, what the notes mean by patriarchy?",
      options: [
        { text: "Yes — any sexist act is patriarchy", why: "Patriarchy is domination throughout social structure and over time, not a single act." },
        { text: "No — patriarchy is structural domination of women by men across social structure and time, not one incident", correct: true, why: "The definition is structural and long-lasting." },
        { text: "Yes — because it is gender inequality", why: "One remark isn’t a structural pattern; patriarchy is a specific structural claim." },
        { text: "No — because patriarchy only refers to monarchies", why: "Patriarchy here is about gender domination, not monarchy." },
      ],
    },

    // ───────────── Cross-chapter ─────────────
    {
      id: "u11-q31",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-intersectional-feminism", "u10-pan-ethnic"],
      stem:
        "Units 10 and 11 make a parallel point about big umbrella categories. Which pairing shows it?",
      options: [
        { text: "“Asian-American” hides very uneven outcomes across subgroups (U10); “all women” claims hid the interests of women of color and working-class women (U11)", correct: true, why: "Both chapters show a single category concealing intersections — the pan-ethnic and intersectional points." },
        { text: "Race is biological (U10); gender is biological (U11)", why: "Both chapters reject biological determinism." },
        { text: "Assimilation (U10) and functionalism (U11) both demand fundamental restructuring", why: "Neither demands restructuring; functionalism defends the status quo." },
        { text: "Push factors (U10) and liberal feminism (U11) are both about migration", why: "Liberal feminism isn’t about migration." },
      ],
    },
    {
      id: "u11-q32",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u11-liberal-feminism", "u11-radical-feminism", "u13-social-movements", "u13-revolution"],
      stem:
        "Unit 13 says social movements usually seek to reform the social order and only exceptionally call for revolution. Which feminist theory explicitly holds that gender inequality requires only reform, not revolutionary change?",
      options: [
        { text: "Liberal feminism", correct: true, why: "“Liberal” = reform, not revolution, within existing structures." },
        { text: "Radical feminism", why: "Radical feminism demands fundamental restructuring of social structures." },
        { text: "Postmodern feminism", why: "Postmodern feminism deconstructs symbols; it isn’t defined by the reform/revolution choice." },
        { text: "Functionalism", why: "Functionalism doesn’t seek to change gender inequality at all." },
      ],
    },
    {
      id: "u11-q33",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 3,
      conceptIds: ["u11-housework", "u14-work"],
      stem:
        "Unit 14 notes a tension over whether any effortful activity counts as “work” or only activity oriented to producing socially necessary goods and services. Which Unit 11 finding does this tension bear on most directly?",
      options: [
        { text: "Women doing about seven more hours of unpaid housework a week when cohabiting", correct: true, why: "Housework is effortful and necessary but unpaid — whether and how it “counts” as work is exactly the definitional tension." },
        { text: "The 1.5% of births that cannot be categorized by sex", why: "That’s about sex categories, not work." },
        { text: "Gender reveal parties", why: "That’s inscription of gender, not the definition of work." },
        { text: "Postmodern feminism’s deconstruction of symbols", why: "Not about what counts as work." },
      ],
    },

    // ───────────── Big empirical ─────────────
    {
      id: "u11-q34",
      skill: "empirical",
      format: "mc",
      trap: "magnitude",
      tier: 3,
      conceptIds: ["u11-sex"],
      fixedOrder: true,
      stem: "About what share of live births cannot be categorized by sex at birth?",
      options: [
        { text: "About 0.0001% — essentially none", why: "Too low; the notes call it small but noteworthy." },
        { text: "About 1.5%", correct: true, why: "A small but noteworthy category; ~0.1–0.2% need specialist attention." },
        { text: "About 15%", why: "Ten times too high." },
        { text: "About half", why: "Far too high — male and female are the modal categories." },
      ],
    },
    {
      id: "u11-q35",
      skill: "empirical",
      format: "mc",
      trap: "magnitude",
      tier: 3,
      conceptIds: ["u11-delayed-marriage"],
      fixedOrder: true,
      stem: "The U.S. median age at first marriage for women in 1960 was about 20. What was it in 2010?",
      options: [
        { text: "About 18", why: "It rose, not fell." },
        { text: "About 21", why: "Too small a change." },
        { text: "About 27", correct: true, why: "20 → 27 for women (22 → 29 for men)." },
        { text: "About 40", why: "Far too high." },
      ],
    },
    {
      id: "u11-q36",
      skill: "empirical",
      format: "mc",
      trap: "magnitude",
      tier: 3,
      conceptIds: ["u11-workforce-parity"],
      fixedOrder: true,
      stem: "By their 39th birthday, how do U.S. women and men compare in holding a bachelor’s degree or higher?",
      options: [
        { text: "Men far ahead (about 40% vs. 10%)", why: "Reversed — women are ahead." },
        { text: "Roughly equal", why: "There is a clear gap in women’s favor." },
        { text: "Women ahead (about 40% vs. 31%)", correct: true, why: "Education is a domain where women’s achievement exceeds men’s." },
        { text: "Women ahead (about 95% vs. 5%)", why: "Far too extreme." },
      ],
    },
    {
      id: "u11-q37",
      skill: "empirical",
      format: "mc",
      trap: "magnitude",
      tier: 3,
      conceptIds: ["u11-workforce-parity"],
      fixedOrder: true,
      stem: "About what share of adult women worldwide are working or looking for work?",
      options: [
        { text: "About 5%", why: "Far too low." },
        { text: "About 25%", why: "Too low." },
        { text: "About 60%", correct: true, why: "The notes: about 60% of adult women." },
        { text: "About 99%", why: "Too high." },
      ],
    },
    {
      id: "u11-q38",
      skill: "empirical",
      format: "tf",
      trap: "reversal",
      tier: 3,
      conceptIds: ["u11-workforce-parity"],
      stem: "True/False: In the U.S., men’s labor-force participation has risen steadily since the 1950s, alongside women’s.",
      options: [
        { text: "True", why: "Reversed — men’s participation has fallen since the 1950s (though still about 10% higher than women’s)." },
        { text: "False", correct: true, why: "Right — women’s rose while men’s fell." },
      ],
    },
    {
      id: "u11-q39",
      skill: "empirical",
      format: "mc",
      trap: "magnitude",
      tier: 3,
      conceptIds: ["u11-workforce-parity"],
      fixedOrder: true,
      stem: "How large is the gender pay gap for young U.S. workers in the most recent data the notes cite?",
      options: [
        { text: "About 5%", correct: true, why: "Narrowed to just 5% for young workers." },
        { text: "About 25%", why: "Closer to the gap decades ago." },
        { text: "About 50%", why: "Far too large." },
        { text: "Women now earn about twice what men do", why: "Not in the data." },
      ],
    },
    {
      id: "u11-q40",
      skill: "empirical",
      format: "mc",
      trap: "magnitude",
      tier: 3,
      conceptIds: ["u11-housework"],
      fixedOrder: true,
      stem: "When men and women cohabit, about how much more housework do women do per week than when living alone?",
      options: [
        { text: "About 7 minutes", why: "Far too small." },
        { text: "About 1 hour", why: "One hour is what women save men." },
        { text: "About 7 hours", correct: true, why: "Women do about seven more hours a week." },
        { text: "About 70 hours", why: "Far too large." },
      ],
    },
    {
      id: "u11-q41",
      skill: "empirical",
      format: "mc",
      trap: "magnitude",
      tier: 3,
      conceptIds: ["u11-gendered-violence"],
      fixedOrder: true,
      stem: "In the U.S., about how many women vs. men have been subject to attempted or completed rape?",
      options: [
        { text: "About 1 in 6 women vs. 1 in 33 men", correct: true, why: "The best evidence the notes cite." },
        { text: "About 1 in 33 women vs. 1 in 6 men", why: "Reversed." },
        { text: "About 1 in 1,000 for both", why: "Far too low and not gendered." },
        { text: "About half of both women and men", why: "Not the figures cited, and erases the gender difference." },
      ],
    },
    {
      id: "u11-q42",
      skill: "empirical",
      format: "tf",
      trap: "reversal",
      tier: 3,
      conceptIds: ["u11-gendered-violence"],
      stem: "True/False: In the 2022 cross-national data, every reporting country except Iceland shows women more likely than men to be victims of sexual assault.",
      options: [
        { text: "True", correct: true, why: "The notes say every reporting country (except Iceland) shows the same pattern." },
        { text: "False", why: "The notes state this pattern directly." },
      ],
    },
  ],
};
