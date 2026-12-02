import type { Unit } from "../types";

export const unit10: Unit = {
  id: "u10",
  number: 10,
  title: "Race and Ethnicity",
  subtitle: "Ethnicity vs. race, the micro/macro × unintentional/intentional grid, racialization, U.S. and global race history, migration, and the four ends of difference",
  sourceUrl: "https://nhwilson.github.io/chapters/Ch_10_Race.html",
  bigPoints: [
    {
      point: "Race is a special subset of ethnicity — the one drawn on (actual or purported) physical characteristics, and usually ranked.",
      detail:
        "Ethnicity is the set of cultural values that distinguish a group: typically at least one of language, dress, shared history, religion, and ancestry (the haredi line up on all of them; Bosniaks, Serbs, and Croats can be hard for outsiders to tell apart at all). Race is when the distinction is made on actual or purported physical characteristics — and modern racial categories are empirically special because they are arranged in a strong hierarchy with one group at the “top.”",
    },
    {
      point: "Racial inequality comes in a 2 × 2: micro or macro, unintentional or intentional.",
      detail:
        "Micro + unintentional = bias (acting unequally without being aware of it). Micro + intentional = prejudice (knowing race or ethnicity is the basis of your behavior). Macro + unintentional = institutional discrimination (the effect of organizational behavior is unequal, no matter the goal). Macro + intentional = segregation (inequality is the explicitly stated goal of the policy).",
    },
    {
      point: "Sociologists study racialization — socially constructed racial ascription — not the “natural truth” of race.",
      detail:
        "There is no persuasive account of biological causes for racial differences in social outcomes; the famous argument for them (Herrnstein, 1994) was debunked in Inequality by Design: within-group differences in measured intelligence dwarf between-group differences, and test results as a whole have improved over time. The census shows racialization at work: its categories track slavery, westward expansion, Chinese migration, and only in 1930 (then permanently in 1970) a Hispanic category. None of the central U.S. categories — White, Black, Latino, Asian-American — can be taken for granted.",
    },
    {
      point: "Globally, empire drew the boundaries; ethnic conflict, migration, and four “ends” of difference followed.",
      detail:
        "Imperial rulers ignored ethnic differences when drawing borders, so independent states inherited ethnic patchworks (the Middle East; India’s 1947 partition) riven by conflict — producing large-scale migration, once explained by crude push and pull factors, now by meso/micro networks and enclaves. Responses to difference run from assimilation (minority sheds its features) through pluralism (equal public life, different private life) and multiculturalism (difference in both) to retrenchment (enforced separation and inequality). There is no consensus — it is a value conflict, not an empirical disagreement.",
    },
  ],
  connections: [
    "The chapter opens from earlier units: other people categorize us, and those ascribed social identities shape our self-identities. Class was the first macro-context that structures those ascriptions; race/ethnicity (this unit) and gender (Unit 11) are the two that claim to connect much more directly to the material world — bodies, ancestry, biology.",
    "Unit 11 runs the same debate for gender: just as sociologists set aside the biological “truth” of race to study racialization, they reject both biological determinism and radical constructionism about sex and gender, and Black and intersectional feminism explicitly crosses race, class, and gender.",
    "Unit 13 picks up the global story: empires drew ethnically blind borders, nation-states tried to make “the nation” match “the state” (forced assimilation is one pathway), and many states remain incompletely integrated, facing ethnic-nationalist minorities. Unit 14 connects through labor: Latino labor is needed in agriculture and construction, and 19th-century Asian immigrants came as indentured laborers.",
  ],
  concepts: [
    {
      id: "u10-ethnicity",
      term: "Ethnicity",
      tier: 1,
      plainIdea:
        "The bundle of cultural stuff that makes a group “us” and others “them” — the language you speak at home, how you dress, the history and ancestors you claim, your religion. It’s the umbrella concept; race sits underneath it.",
      courseDefinition:
        "The set of cultural values that distinguish members of a group from others, and which typically include at least one of language, dress, shared history, religion, and ancestry, but can include all of them. It can be treated as the term for whatever marker creates durable in-group/out-group distinction — a marker transposed across multiple social settings in time and space.",
      freshExample:
        "In a fictional river valley, two villages look alike to visitors, but one speaks a different dialect, celebrates a different founding hero, and worships at a different shrine — they are ethnically distinct.",
      notToConfuse:
        "Race is the special case where the line is drawn on actual or purported physical characteristics. Ethnic difference often happens with no physical dimension at all.",
    },
    {
      id: "u10-race",
      term: "Race",
      tier: 1,
      plainIdea:
        "A kind of ethnicity where the group line is drawn on how bodies supposedly look — skin, hair, features — and where, in the modern world, the groups are usually stacked in a ranking with one on top.",
      courseDefinition:
        "A special type of ethnicity: when the distinction among groups is made according to actual or purported physical characteristics. Contemporary understandings of race are also empirically special because they are typically arranged in a strong hierarchy, placing one racial group at the “top” in status and economic measures.",
      freshExample:
        "A fictional colony sorts residents into “light” and “dark” categories by skin tone and reserves officer posts for the “light” group.",
      notToConfuse:
        "Not a separate thing from ethnicity — it’s a subset. If the distinction is language, religion, or dress with no physical marker, it’s ethnicity but not race.",
    },
    {
      id: "u10-bias",
      term: "Bias",
      tier: 1,
      plainIdea:
        "One person treating people unequally by race or ethnicity without realizing they’re doing it — the unintentional, face-to-face kind.",
      courseDefinition:
        "Micro level, unintentional: when someone persistently acts in a racially- or ethnically-unequal way without being consciously aware of doing so. Margin: bias is when individuals unintentionally racially or ethnically discriminate.",
      freshExample:
        "A tutor who sincerely believes they treat everyone the same keeps calling on students of one ethnic group less often, and is surprised when shown the tally.",
      notToConfuse:
        "Prejudice is the same level (an individual) but intentional — the person knows race/ethnicity is the basis of their behavior. Everyday “bias” can mean any slant; here it means unaware.",
    },
    {
      id: "u10-prejudice",
      term: "Prejudice",
      tier: 1,
      plainIdea:
        "One person treating people unequally by race or ethnicity and knowing that’s exactly why — the intentional, face-to-face kind.",
      courseDefinition:
        "Micro level, intentional: racial or ethnic inequality where a person knows that race or ethnicity is the basis for their interpersonal behavior. Margin: prejudice is when individuals discriminate and are aware of doing so.",
      freshExample:
        "A landlord tells a friend, “I won’t rent to people from that group,” and turns away every applicant from it.",
      notToConfuse:
        "Bias is unaware; prejudice is aware. Both are micro (individuals). If the unequal treatment is written into an organization’s policy as a goal, that’s segregation (macro).",
    },
    {
      id: "u10-institutional-discrimination",
      term: "Institutional discrimination",
      tier: 1,
      plainIdea:
        "An organization’s or government’s policy produces racially unequal results — even if nobody designed it to. You judge it by the effect, not the intent.",
      courseDefinition:
        "Macro level: the condition in which racial inequalities result from an organizational or government policy. Margin: when the effect of organizational behavior is racially or ethnically unequal, no matter the goal of the organization.",
      freshExample:
        "A city hires firefighters only through referrals from current firefighters. The rule never mentions ethnicity, but because the current force is almost all one group, new hires are too.",
      notToConfuse:
        "Segregation is also macro, but inequality is the policy’s explicitly stated goal. Bias is unintentional too, but it’s one person, not an organization’s policy.",
    },
    {
      id: "u10-segregation",
      term: "Segregation",
      tier: 1,
      plainIdea:
        "An organization or government sets out — openly, on paper — to keep racial or ethnic groups unequal or apart.",
      courseDefinition:
        "Macro level, intentional: the condition in which racial inequality is the explicitly stated goal of organizational or government policies. Margin: racial or ethnic inequality that is the result of explicit organizational goals.",
      freshExample:
        "A fictional country’s housing law states that members of the minority group may only buy homes in three designated districts.",
      notToConfuse:
        "Institutional discrimination is judged by unequal effects “no matter the goal”; segregation requires the unequal outcome to be the stated goal. Everyday “segregation” means physical separation — the course definition is about explicit organizational goals.",
    },
    {
      id: "u10-racialization",
      term: "Racialization",
      tier: 1,
      plainIdea:
        "Instead of asking whether races are “really” different by nature, sociologists ask how society sorts people into races — and how that sorting reflects society’s own interests and structures.",
      courseDefinition:
        "The effects of socially constructed racial ascriptions, labeled racialization to emphasize its socially constructed character. Racial social identities have powerful effects, while at the same time they reflect the interests and structures of society as a whole.",
      freshExample:
        "A fictional republic’s official forms add a new racial box the decade after it annexes a coastal province whose workers it wants to track — the category follows the state’s interests.",
      notToConfuse:
        "Not the claim that race has no effects — racial identities have powerful effects. The point is that the categories are socially made and mirror society’s structure, not that they’re unreal.",
    },
    {
      id: "u10-biological-race",
      term: "Biological race and outcomes (Inequality by Design)",
      tier: 3,
      thinker: "Herrnstein (1994); Fischer et al., Inequality by Design (1996)",
      plainIdea:
        "People spend a lot of energy arguing about whether races are naturally different in intelligence or behavior. The notes say no persuasive biological account exists, and the most famous claim was taken apart by sociologists.",
      courseDefinition:
        "The author is unaware of any persuasive account of biological causes for racial differences in sociological outcomes; one of the most famous arguments for racial differences (Herrnstein 1994) was decisively debunked in Inequality by Design. Key counter-arguments: within-group differences in intelligence are much larger than between-group differences, and intelligence test results as a whole have improved over time.",
      freshExample:
        "If a test’s average score rose a lot over two generations within the same families, that rise can’t come from fixed biological ancestry — something social changed.",
      notToConfuse:
        "This is about the weakness of biological explanations; racialization is the alternative sociologists study instead.",
    },
    {
      id: "u10-census",
      term: "Census racial categories, 1790–2010",
      tier: 3,
      plainIdea:
        "The boxes the U.S. census offered changed over time, and each change mirrors what the country was going through — evidence that racial categories are made by society.",
      courseDefinition:
        "1790–1840: three categories — “Slaves”/“Slaves and Free Colored Persons,” “Free White Males and Females,” and “All Other Free Persons” (a society dominated by slavery; no category for indigenous people). From 1860: “Indian” and “Chinese” (westward expansion, annexation of the Pacific Coast and Chinese migrants). 1930, then permanently 1970: the first Hispanic category (“Mexican”). The 20th century: increasing variety in every category except “White.”",
      freshExample:
        "A school district adds a new ethnic box to its enrollment form the year a large refugee community arrives — the form records the district’s changing structure.",
      notToConfuse:
        "This is evidence for racialization, not a list of natural groups.",
    },
    {
      id: "u10-whiteness",
      term: "Making whiteness (contested “white”)",
      tier: 3,
      plainIdea:
        "Who counts as “white” has never been obvious. Groups we now see as plainly white were once targeted as outsiders.",
      courseDefinition:
        "The top of the U.S. racial hierarchy has been occupied by Northern-European Protestant immigrants, so “white” is not self-evident and was contested, especially by Catholic immigrants from Southern and Eastern Europe arriving en masse in the 19th century. A 1924 Klan poster targeted Catholics; 1871 and 1881 cartoons targeted the Irish — groups considered un-problematically white today.",
      freshExample:
        "An old newspaper ad in a fictional town reads “No Valdorians need apply”; today Valdorian descendants check the same box as everyone else on the form.",
      notToConfuse:
        "A central axis of U.S. racial understanding is who counts as white and, by extension, who does not — whiteness is made, like other categories.",
    },
    {
      id: "u10-african-american-history",
      term: "African-Americans: slavery → Jim Crow → Civil Rights",
      tier: 3,
      plainIdea:
        "Freedom after the Civil War didn’t bring equality: a brief push for opportunity (Reconstruction) was defeated and replaced by Jim Crow, which lasted until mid-20th-century migration, returning soldiers, protest, and the courts broke it.",
      courseDefinition:
        "Most African-Americans arrived through slavery. Slaves were freed during and after the Civil War (1861–65) and by the 13th Amendment. Reconstruction (political and economic opportunity for freed Blacks) was defeated in the 1870s and replaced by Jim Crow — legal restrictions on political and economic life plus vigilante terror (e.g., the KKK), indirectly endorsed federally through Plessy v. Ferguson (1896, “separate but equal”). After WWII: northern migration, returning Black soldiers, the Civil Rights Movement, Brown v. Board of Education (1954) overturning Plessy, and the Civil Rights Act (1964). Today: a substantial Black middle and upper-middle class, but persistent economic inequality and de facto discrimination and segregation.",
      freshExample:
        "In the grid: a Jim Crow-era law that openly bars Black citizens from a public pool = segregation; a modern loan rule with unequal racial effects and no stated racial goal = institutional discrimination.",
      notToConfuse:
        "Plessy (1896) allowed “separate but equal”; Brown (1954) overturned it. Don’t swap them.",
    },
    {
      id: "u10-pan-ethnic",
      term: "Pan-ethnic categories: Latino and Asian-American",
      tier: 3,
      plainIdea:
        "“Latino” and “Asian-American” lump together many different national and ethnic groups. Many people inside them think of themselves first as Mexican, Cuban, Korean, Japanese — the umbrella label is partly a product of living in America.",
      courseDefinition:
        "Latino: a large variety of ethnic groups, and the category itself is disputed — comparatively few directly incorporate it into their self-identities and often prefer nation-of-origin descriptions. Two waves: people in the Southwest before the Mexican-American War (1848), then economic migration from Mexico, the Caribbean, and Latin America; policy has oscillated between accommodation (labor needed in agriculture and construction) and brutal repression. Outcomes differ (Cuban refugees in Florida do well; recent Mexican immigrants are among the most disadvantaged). Asian-American: also a composite; many identify that way only by living in America. Two waves: 19th-century West Coast Japanese and Chinese laborers (many under indentured “Coolie” contracts), then post-1950 war refugees from Southeast Asia and economic migrants from Korea, Taiwan, and China. As a whole they outperform whites on some measures (education, median household income), very unevenly by subgroup, and still face discrimination and violence.",
      freshExample:
        "A student whose parents are from Peru writes “Peruvian” on every form that allows it and only checks “Hispanic/Latino” when forced to choose.",
      notToConfuse:
        "These are examples of the general claim that none of the central U.S. racial categories can be taken for granted. Group averages hide large subgroup differences.",
    },
    {
      id: "u10-empire",
      term: "Empire and ethnic patchworks",
      tier: 3,
      plainIdea:
        "Empires drew borders without caring who lived where. When colonies became independent, they kept those borders — so ethnic majorities got chopped into minorities across several new states, and conflict followed.",
      courseDefinition:
        "Globally, the key element of modern race and ethnicity is the influence of empire. As a non-democratic form of political organization, imperial control almost never attended to ethnic differences when drawing boundaries. Many states kept colonial boundaries after independence — ethnic patchworks that cut ethnic majorities into smaller minorities in adjoining states (the Middle East). Newly independent states are often riven by ethnic conflict as minorities vie with the majority for control (Indian independence and partition after 1947).",
      freshExample:
        "A fictional empire draws a ruler-straight border through a mountain people’s homeland; after independence they are a minority in two different countries, each fighting the capital.",
      notToConfuse:
        "This is the macro, global cause; migration (push/pull, networks) is one of its results.",
    },
    {
      id: "u10-push",
      term: "Push factors",
      tier: 2,
      plainIdea: "What makes people leave a place — the shove out the door.",
      courseDefinition:
        "In the traditional, crude view of migration: the broad set of sociocultural factors that made people leave a country.",
      freshExample: "Ethnic violence in a home region drives families to flee.",
      notToConfuse:
        "Pull factors are what make the destination attractive. Recent research leaves both crude categories behind for meso/micro explanations.",
    },
    {
      id: "u10-pull",
      term: "Pull factors",
      tier: 2,
      plainIdea: "What makes a destination attractive — the magnet drawing people in.",
      courseDefinition: "In the traditional, crude view of migration: what made a place attractive to immigrate to.",
      freshExample: "A country’s booming nursing sector advertises good pay and visas for foreign-trained nurses.",
      notToConfuse:
        "Push = reasons to leave the origin; pull = reasons to choose the destination. Neither explains why migrants cluster in particular enclaves — that takes meso/micro research.",
    },
    {
      id: "u10-meso-micro-migration",
      term: "Meso/micro explanations of migration",
      tier: 3,
      plainIdea:
        "Newer research asks not just why people leave a country in general, but why they go to one particular neighborhood — following relatives, friends, and contacts who tell them where the jobs and housing are.",
      courseDefinition:
        "More recent research leaves crude push/pull distinctions behind and focuses on meso or even micro explanations for how and why people move from a particular place to another — e.g., not only why Taiwanese people emigrate to the U.S. in general, but why they concentrate in a few ethnic enclaves and the social networks by which they identify economic and social opportunities.",
      freshExample:
        "Most people from one small fishing town abroad end up in the same two streets of one U.S. city, because the first arrivals kept sending back word about jobs at a local seafood plant.",
      notToConfuse:
        "Push/pull = broad country-level factors (the crude view). Meso/micro = networks and enclaves that channel people to specific places.",
    },
    {
      id: "u10-assimilation",
      term: "Assimilation",
      tier: 1,
      plainIdea:
        "The minority blends into the majority until the difference disappears — it sheds its own features and adopts the majority’s culture. Can be chosen or forced.",
      courseDefinition:
        "At one extreme: the incorporation of a racial or ethnic minority into the majority of the population; the minority sheds its distinctive features and adopts the majority culture. Historically both consensual (the minority more-or-less freely chooses) and non-consensual (dominant elements force the minority to give up its traditions and culture).",
      freshExample:
        "Within three generations a fictional immigrant community stops speaking its language, changes its surnames, and celebrates only the majority’s holidays.",
      notToConfuse:
        "In pluralism and multiculturalism the difference persists. Retrenchment keeps the difference but enforces separation and inequality. Unit 13’s forced assimilation is the nation-building pathway where the state imposes cultural homogeneity.",
    },
    {
      id: "u10-pluralism",
      term: "Pluralism",
      tier: 1,
      plainIdea:
        "Same in public, different at home: minorities fully join work, politics, and school, while religion and family life stay their own.",
      courseDefinition:
        "An option in which difference persists: public and private life are separated; minorities enjoy full participation in public life (employment, politics, education, and so on), and the private sphere (religion, family, and other elements) remains different from majority life.",
      freshExample:
        "A minority family’s members work in mainstream firms, vote, and attend public schools, but keep their own language, faith, and wedding customs at home.",
      notToConfuse:
        "Multiculturalism lets difference show in both public and private life. Pluralism keeps public life shared.",
    },
    {
      id: "u10-multiculturalism",
      term: "Multiculturalism",
      tier: 1,
      plainIdea:
        "Difference shows up everywhere, in public and private — society stops having one dominant culture and looks like a quilt of many stitched together.",
      courseDefinition:
        "An option in which both public and private life are expressed and differentiated throughout society; society no longer seems to have a dominant culture but resembles a patchwork of many different cultures stitched together.",
      freshExample:
        "A fictional city runs schools, courts, and city council business in four languages, and each community’s holidays are official public holidays.",
      notToConfuse:
        "Pluralism: difference stays private, public life is shared. Multiculturalism: difference is public too, with no dominant culture.",
    },
    {
      id: "u10-retrenchment",
      term: "Retrenchment",
      tier: 1,
      plainIdea:
        "The other extreme from assimilation: the dominant group forces groups apart and unequal, brags that its culture is superior, and shuts minorities out of opportunity.",
      courseDefinition:
        "An extreme response to difference in which dominant social forces impose a strict separation, usually including marked inequality, between racial and ethnic majorities and minorities; usually includes a chauvinistic reassertion of the dominant culture’s superiority, denigration of minority culture, and reduced political and economic opportunities for the minority.",
      freshExample:
        "A new government bans a minority language from public life, closes minority schools, and bars minority members from civil-service jobs while celebrating the majority’s “true” culture.",
      notToConfuse:
        "Assimilation erases difference; retrenchment preserves it as a hierarchy. In everyday speech “retrenchment” means cutting back spending — not the course meaning.",
    },
    {
      id: "u10-value-conflict",
      term: "Value conflict, not empirical disagreement",
      tier: 3,
      plainIdea:
        "People don’t disagree about how to handle racial and ethnic difference because they have different facts — they disagree about what the social world should be like.",
      courseDefinition:
        "There is no consensus about how to “solve” racial and ethnic difference, nor agreement that it should be solved. It is a social problem rooted in people’s different commitments to what the social world should be like — a value conflict, not an empirical disagreement.",
      freshExample:
        "Two council members agree on every statistic about a neighborhood’s ethnic mix but still argue about whether the city should promote one shared language.",
      notToConfuse:
        "An empirical disagreement could be settled by more data; a value conflict cannot.",
    },
  ],
  contrastSets: [
    {
      id: "u10-cs-ethnicity-race",
      title: "Ethnicity vs. race",
      conceptIds: ["u10-ethnicity", "u10-race"],
      axis:
        "Ethnicity is the umbrella: cultural markers (language, dress, shared history, religion, ancestry). Race is the subset where the distinction rests on actual or purported physical characteristics — and is usually ranked in a strong hierarchy.",
      test: "Is the line drawn on physical characteristics (race) or on culture alone (ethnicity)? Every race is an ethnicity; not every ethnicity is a race.",
    },
    {
      id: "u10-cs-grid",
      title: "Bias vs. prejudice vs. institutional discrimination vs. segregation",
      conceptIds: ["u10-bias", "u10-prejudice", "u10-institutional-discrimination", "u10-segregation"],
      axis:
        "Two questions: micro (an individual, face to face) or macro (an organization’s or government’s policy)? Unintentional or intentional? Bias = micro/unaware. Prejudice = micro/aware. Institutional discrimination = macro/unequal effect regardless of goal. Segregation = macro/inequality is the explicitly stated goal.",
      test: "Who’s acting — a person or a policy? Then: did they know / was it the stated goal? Person+unaware = bias; person+aware = prejudice; policy+effect only = institutional discrimination; policy+stated goal = segregation.",
    },
    {
      id: "u10-cs-ends",
      title: "Assimilation vs. pluralism vs. multiculturalism vs. retrenchment",
      conceptIds: ["u10-assimilation", "u10-pluralism", "u10-multiculturalism", "u10-retrenchment"],
      axis:
        "Does difference survive, and where? Assimilation: it disappears (minority adopts majority culture). Pluralism: shared public life, different private life. Multiculturalism: different in public and private, no dominant culture. Retrenchment: difference enforced as strict separation and inequality.",
      test: "Gone (assimilation)? Private only (pluralism)? Everywhere, no dominant culture (multiculturalism)? Forced apart and ranked (retrenchment)?",
    },
    {
      id: "u10-cs-push-pull-networks",
      title: "Push vs. pull vs. meso/micro networks",
      conceptIds: ["u10-push", "u10-pull", "u10-meso-micro-migration"],
      axis:
        "Push: sociocultural reasons to leave a country. Pull: what makes a destination attractive. Meso/micro: the networks and enclaves that explain why people go to one particular place — the newer approach that leaves the crude push/pull pair behind.",
      test: "Reason to leave (push), reason to come (pull), or the specific contacts that channel people to one enclave (meso/micro)?",
    },
    {
      id: "u10-cs-biology-racialization",
      title: "Biological race claims vs. racialization",
      conceptIds: ["u10-biological-race", "u10-racialization", "u10-census"],
      axis:
        "Biological claims seek a natural “truth” of race behind social outcomes (no persuasive account; debunked in Inequality by Design). Racialization studies how socially constructed racial ascriptions have powerful effects while reflecting society’s interests and structures — the census categories are the evidence.",
      test: "Is the explanation in bodies (biological claim) or in how society sorts people and why (racialization)?",
    },
    {
      id: "u10-cs-race-gender-constructs",
      title: "Racialization vs. the sex/gender debate (Unit 11)",
      conceptIds: ["u10-racialization", "u10-biological-race", "u11-sociobiology", "u11-radical-constructionism", "u11-significance"],
      axis:
        "Both chapters reject letting biology settle social outcomes. For race, sociologists set aside the “small, controversial, and fragile” biological effects and study racialization. For gender, they reject both sociobiology (sex determines gender) and radical constructionism (no relationship): differences exist, but the significance attached to them matters far more.",
      test: "Does the claim say biology decides (sociobiology / biological race), nothing biological matters at all (radical constructionism), or social meaning is what does the work (racialization / the sociological consensus)?",
      crossUnit: true,
    },
    {
      id: "u10-cs-assimilation-nation",
      title: "Assimilation (Unit 10) vs. forced assimilation as nation-building (Unit 13)",
      conceptIds: ["u10-assimilation", "u10-retrenchment", "u13-forced-assimilation", "u13-identity-rituals"],
      axis:
        "Unit 10’s assimilation is one end of a spectrum of responses to racial/ethnic difference (consensual or not). Unit 13’s forced assimilation is a pathway for making the nation match the state — the state enforces cultural homogeneity (e.g., one national language in schools). Identity rituals overlay difference instead of erasing it; retrenchment preserves difference as enforced inequality.",
      test: "Is the question about how a society responds to a minority (Unit 10’s four ends) or about how a state builds a nation (Unit 13’s three pathways)?",
      crossUnit: true,
    },
  ],
  falseFriends: [
    {
      id: "u10-ff-bias",
      conceptId: "u10-bias",
      term: "Bias",
      everyday: "Any slant or unfairness, including openly stated dislike.",
      course: "Micro-level racial or ethnic inequality the person is not consciously aware of.",
      trap: "If the person knows race is why they act, it’s prejudice, not bias.",
    },
    {
      id: "u10-ff-segregation",
      conceptId: "u10-segregation",
      term: "Segregation",
      everyday: "Groups living or sitting apart, for whatever reason.",
      course: "Macro-level racial inequality that is the explicitly stated goal of organizational or government policy.",
      trap: "Unequal outcomes from a neutral-sounding policy are institutional discrimination; separation by personal choice isn’t segregation in the course sense at all.",
    },
    {
      id: "u10-ff-discrimination",
      conceptId: "u10-institutional-discrimination",
      term: "Discrimination",
      everyday: "A person deliberately treating someone badly because of who they are.",
      course: "Institutional discrimination: an organization’s behavior has racially unequal effects, no matter its goal.",
      trap: "You’ll look for a villain with intent; the course term is about policy effects even when nobody intended them.",
    },
    {
      id: "u10-ff-race",
      conceptId: "u10-race",
      term: "Race",
      everyday: "A natural, biological grouping of humans, separate from culture.",
      course: "A special type of ethnicity distinguished by actual or purported physical characteristics, usually ranked — studied as racialization.",
      trap: "Treating race as separate from ethnicity, or as a biological fact, misses that it is a subset of ethnicity and socially constructed.",
    },
    {
      id: "u10-ff-retrenchment",
      conceptId: "u10-retrenchment",
      term: "Retrenchment",
      everyday: "Cutting back — a company reducing costs or jobs.",
      course: "An extreme response to difference: enforced strict separation and inequality between majority and minority, plus chauvinism about the dominant culture.",
      trap: "The everyday sense makes it sound mild or financial; in the course it’s the harshest end of the spectrum.",
    },
    {
      id: "u10-ff-multiculturalism",
      conceptId: "u10-multiculturalism",
      term: "Multiculturalism",
      everyday: "Any diverse place, or simply being tolerant of diversity.",
      course: "Difference expressed in both public and private life, so society has no dominant culture — a patchwork.",
      trap: "A diverse society where minorities join a shared public life but keep differences private is pluralism, not multiculturalism.",
    },
  ],
  magnitudes: [
    {
      id: "u10-m-white-majority",
      prompt: "What share of the U.S. population identifies as white today, and for how long is that projected to hold?",
      answer: "Still a majority (≈60% non-Hispanic white in 2018), projected to hold for the next 30 years or so",
      whyItMatters:
        "The U.S. is racially diverse, but the majority category has persisted — and “white” itself was once contested, which is why the notes say no category can be taken for granted.",
    },
    {
      id: "u10-m-natural-increase",
      prompt: "From 2010 to 2019, where did Latino population growth mostly come from — immigration or natural increase (births minus deaths)?",
      answer: "Mostly natural increase (≈7.7 million vs. ≈2.4 million from immigration); for whites natural increase was negative (≈ −1.07 million), while Asian-American growth came mostly from immigration (≈3.3 vs. ≈1.2 million)",
      whyItMatters:
        "Changes in the racial makeup are not only about immigration; they reflect fertility and age structure too — part of why projected racial composition shifts.",
    },
    {
      id: "u10-m-hispanic-census",
      prompt: "When did the U.S. census first include a Hispanic category?",
      answer: "1930 (as “Mexican”), then permanently from 1970 — roughly 140–180 years after the first census in 1790",
      whyItMatters:
        "Categories appear when society’s structure and interests change — racialization in action.",
    },
    {
      id: "u10-m-iq",
      prompt: "In the debunking of biological race–IQ claims, how do differences within a racial group compare with differences between groups?",
      answer: "Within-group differences are much larger than between-group differences",
      whyItMatters:
        "If the spread inside each group dwarfs the gap between groups — and scores rise over time — a strong biological race–intelligence link is negated.",
    },
    {
      id: "u10-m-civil-rights",
      prompt: "About how long did legal Jim Crow / “separate but equal” last, from Plessy to Brown?",
      answer: "About 60 years (Plessy 1896 → Brown 1954; Civil Rights Act 1964)",
      whyItMatters:
        "Segregation — inequality as an explicit policy goal — was federally endorsed for most of a lifetime, which helps explain persistent inequality and de facto segregation today.",
    },
  ],
  questions: [
    // ───────────── Conceptual ─────────────
    {
      id: "u10-q1",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-ethnicity", "u10-race"],
      stem: "According to the notes, how are race and ethnicity related?",
      options: [
        {
          text: "Race is a special type of ethnicity, in which the distinction among groups is made on actual or purported physical characteristics",
          correct: true,
          why: "The notes call race “a special type of ethnicity” — a subset drawn on physical characteristics.",
        },
        {
          text: "Ethnicity is a special type of race, based on cultural rather than physical markers",
          why: "Reversed. Ethnicity is the larger concept; race sits inside it.",
        },
        {
          text: "They are unrelated: race is biological and ethnicity is cultural",
          why: "The notes treat race as a subset of ethnicity and study it as socially constructed (racialization), not as a separate biological category.",
        },
        {
          text: "They are two words for exactly the same thing",
          why: "Ethnic difference often happens with no physical dimension; race is specifically the physical-characteristics subset.",
        },
      ],
    },
    {
      id: "u10-q2",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-ethnicity"],
      stem: "The notes define ethnicity as a set of cultural values that typically include at least one of…",
      options: [
        {
          text: "Income, wealth, education, and occupation",
          why: "Those are the components of class from the previous unit, not ethnicity.",
        },
        {
          text: "Language, dress, shared history, religion, and ancestry",
          correct: true,
          why: "Exactly the notes’ list — a group may have one of these or all of them.",
        },
        {
          text: "Skin color, hair texture, and facial features only",
          why: "Physical characteristics are what make an ethnic distinction a racial one; ethnicity is broader and cultural.",
        },
        {
          text: "Citizenship, voting rights, and legal residence",
          why: "Those are political statuses (Unit 13’s citizens and rights), not the markers of ethnicity.",
        },
      ],
    },
    {
      id: "u10-q3",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-bias", "u10-prejudice", "u10-institutional-discrimination", "u10-segregation"],
      stem: "Which term describes racial or ethnic inequality at the micro level that is unintentional — the person is not consciously aware of doing it?",
      options: [
        { text: "Prejudice", why: "Prejudice is micro but intentional: the person knows race/ethnicity is the basis for their behavior." },
        { text: "Bias", correct: true, why: "Micro + unintentional = bias." },
        { text: "Institutional discrimination", why: "That’s macro — organizational or government policy with unequal effects." },
        { text: "Segregation", why: "That’s macro and intentional — inequality as the explicitly stated goal of policy." },
      ],
    },
    {
      id: "u10-q4",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-institutional-discrimination", "u10-segregation"],
      stem: "What separates institutional discrimination from segregation in the notes?",
      options: [
        {
          text: "Institutional discrimination happens between individuals; segregation happens in organizations",
          why: "Both are macro-level (organizational or government policy). Individuals are bias and prejudice.",
        },
        {
          text: "Institutional discrimination is defined by unequal effects no matter the goal; segregation is inequality that is the explicitly stated goal of policy",
          correct: true,
          why: "Effect regardless of goal vs. explicit goal — that’s the line.",
        },
        {
          text: "Segregation is only about physical separation of housing; institutional discrimination is about jobs",
          why: "The definitions are about intent and level, not about which domain (housing, jobs) is involved.",
        },
        {
          text: "There is no difference; the notes use them interchangeably",
          why: "The notes deliberately separate them on the unintentional/intentional axis.",
        },
      ],
    },
    {
      id: "u10-q5",
      skill: "conceptual",
      format: "tf",
      trap: "reversal",
      tier: 1,
      conceptIds: ["u10-prejudice", "u10-bias"],
      stem: "True/False: In the notes, prejudice is when individuals racially or ethnically discriminate without being aware that they are doing so.",
      options: [
        { text: "True", why: "Reversed — that’s bias. Prejudice is when the person is aware race or ethnicity is the basis of their behavior." },
        { text: "False", correct: true, why: "Right. Unaware = bias; aware = prejudice." },
      ],
    },
    {
      id: "u10-q6",
      skill: "conceptual",
      format: "mc",
      trap: "everyday-meaning",
      tier: 1,
      conceptIds: ["u10-racialization"],
      stem: "Why do sociologists use the term “racialization”?",
      options: [
        {
          text: "To emphasize that racial ascriptions are socially constructed — they have powerful effects while reflecting society’s interests and structures",
          correct: true,
          why: "The notes say the label emphasizes the socially constructed character of racial ascription.",
        },
        {
          text: "To describe the biological process by which human races evolved",
          why: "Sociologists set aside the “small, controversial, and fragile” biological effects; racialization is about social construction.",
        },
        {
          text: "To claim that race has no real effects on people’s lives",
          why: "The notes stress that racial social identities have powerful effects.",
        },
        {
          text: "To describe a minority group adopting majority culture",
          why: "That’s assimilation.",
        },
      ],
    },
    {
      id: "u10-q7",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 3,
      conceptIds: ["u10-biological-race"],
      stem: "Which were key arguments against a biological link between race and intelligence, according to the notes?",
      options: [
        {
          text: "IQ tests measure nothing at all, and every group scores identically",
          why: "The notes don’t say that. They point to the size of within-group differences and rising scores.",
        },
        {
          text: "Within-group differences in intelligence are much larger than between-group differences, and test results as a whole have improved over time",
          correct: true,
          why: "Both points negate a strong association between biological race and intelligence.",
        },
        {
          text: "Between-group differences are much larger than within-group differences, but they shrink over time",
          why: "Reversed: within-group differences are the larger ones.",
        },
        {
          text: "Only people raised in the U.S. take IQ tests",
          why: "Not an argument in the notes.",
        },
      ],
    },
    {
      id: "u10-q8",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-assimilation", "u10-pluralism", "u10-multiculturalism", "u10-retrenchment"],
      stem: "In which response to racial and ethnic difference do minorities fully participate in public life (employment, politics, education) while their private sphere (religion, family) remains different from the majority?",
      options: [
        { text: "Assimilation", why: "In assimilation the minority sheds its distinctive features — the private sphere doesn’t stay different." },
        { text: "Pluralism", correct: true, why: "Public life shared, private life different — pluralism." },
        { text: "Multiculturalism", why: "Multiculturalism has difference in public life too, with no dominant culture." },
        { text: "Retrenchment", why: "Retrenchment reduces the minority’s political and economic opportunities — not full public participation." },
      ],
    },
    {
      id: "u10-q9",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-multiculturalism", "u10-pluralism"],
      stem: "Which response to difference leaves society without a dominant culture, resembling “a patchwork of many different cultures stitched together”?",
      options: [
        { text: "Pluralism", why: "In pluralism, public life is shared, so a dominant public culture remains." },
        { text: "Assimilation", why: "Assimilation makes the majority culture the only one." },
        { text: "Multiculturalism", correct: true, why: "Both public and private life are differentiated — the patchwork image." },
        { text: "Retrenchment", why: "Retrenchment loudly reasserts the dominant culture’s superiority." },
      ],
    },
    {
      id: "u10-q10",
      skill: "conceptual",
      format: "mc",
      trap: "everyday-meaning",
      tier: 1,
      conceptIds: ["u10-retrenchment"],
      stem: "In the notes, “retrenchment” means…",
      options: [
        {
          text: "A government cutting back on spending and programs",
          why: "That’s the everyday economic meaning, not the course term.",
        },
        {
          text: "Dominant social forces imposing strict separation, usually with marked inequality, between majorities and minorities, plus chauvinistic reassertion of the dominant culture",
          correct: true,
          why: "The extreme response to difference opposite assimilation.",
        },
        {
          text: "A minority freely choosing to adopt the majority culture",
          why: "That’s consensual assimilation.",
        },
        {
          text: "Minorities participating fully in public life while keeping their private traditions",
          why: "That’s pluralism.",
        },
      ],
    },
    {
      id: "u10-q11",
      skill: "conceptual",
      format: "tf",
      trap: "reversal",
      tier: 1,
      conceptIds: ["u10-assimilation"],
      stem: "True/False: According to the notes, assimilation has historically happened only when minorities freely chose it.",
      options: [
        { text: "True", why: "The notes say it has been both consensual and non-consensual — dominant elements have forced minorities to give up their traditions." },
        { text: "False", correct: true, why: "Right — both consensual and non-consensual assimilation occur." },
      ],
    },
    {
      id: "u10-q12",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 2,
      conceptIds: ["u10-push", "u10-pull", "u10-meso-micro-migration"],
      stem: "How has recent research on migration moved beyond the traditional push/pull framework?",
      options: [
        {
          text: "It focuses on meso or micro explanations — e.g., why migrants concentrate in particular ethnic enclaves and the social networks they use to find opportunities",
          correct: true,
          why: "The notes say research leaves crude push/pull behind for meso/micro explanations (the Taiwanese-enclaves example).",
        },
        {
          text: "It replaces push factors with pull factors, since only destinations matter",
          why: "Both are crude, broad categories; the shift is to a different level of analysis, not to one side.",
        },
        {
          text: "It explains migration entirely by biology",
          why: "Nothing in the notes supports a biological explanation of migration.",
        },
        {
          text: "It argues migration is random and cannot be explained",
          why: "The point is that migration is explained more precisely, through networks.",
        },
      ],
    },
    {
      id: "u10-q13",
      skill: "conceptual",
      format: "mc",
      trap: "reversal",
      tier: 3,
      conceptIds: ["u10-empire"],
      stem: "According to the notes, why are many newly independent states riven by ethnic conflict?",
      options: [
        {
          text: "Imperial rulers carefully drew borders around each ethnic group, and independence erased them",
          why: "Reversed: imperial control almost never attended to ethnic differences when drawing boundaries.",
        },
        {
          text: "They kept colonial boundaries drawn without regard to ethnicity — patchworks that cut ethnic majorities into minorities across adjoining states — so minorities vie with the majority for control",
          correct: true,
          why: "Empire as a non-democratic form ignored ethnicity; the inherited patchworks breed conflict.",
        },
        {
          text: "Push and pull factors make everyone leave",
          why: "Migration is a result of this conflict, not its cause.",
        },
        {
          text: "Multiculturalism was imposed by the United Nations",
          why: "Not in the notes.",
        },
      ],
    },
    {
      id: "u10-q14",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 3,
      conceptIds: ["u10-value-conflict"],
      stem: "The notes describe disagreement about how (or whether) to “solve” racial and ethnic difference as…",
      options: [
        { text: "An empirical disagreement that more data would settle", why: "The footnote says the opposite: it is not an empirical disagreement." },
        { text: "A value conflict rooted in different commitments to what the social world should be like", correct: true, why: "Exactly the footnote’s phrasing." },
        { text: "A solved problem since the Civil Rights Act of 1964", why: "The notes say there is no consensus about how to solve it." },
        { text: "A purely biological question", why: "The notes reject biological framings of racial outcomes." },
      ],
    },
    {
      id: "u10-q15",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 3,
      conceptIds: ["u10-pan-ethnic"],
      stem: "What do the notes say is distinctive about the category “Latino” compared with “white” and “black”?",
      options: [
        {
          text: "It contains only one ethnic group",
          why: "Like the others, it comprises a large variety of ethnic groups.",
        },
        {
          text: "The category itself is disputed: comparatively few Latinos incorporate it into their self-identities, often preferring nation-of-origin descriptions",
          correct: true,
          why: "That’s the notes’ point about the pan-ethnic category.",
        },
        {
          text: "It has appeared on every U.S. census since 1790",
          why: "A Hispanic category first appeared in 1930 and permanently in 1970.",
        },
        {
          text: "All Latinos have the same economic outcomes",
          why: "Outcomes differ sharply — Cuban refugees in Florida vs. recent Mexican immigrants.",
        },
      ],
    },
    {
      id: "u10-q16",
      skill: "conceptual",
      format: "mc",
      trap: "not-all",
      tier: 3,
      conceptIds: ["u10-whiteness"],
      fixedOrder: true,
      stem: "Which of the following groups do the notes use as examples of people who were targeted as dubiously “white” but are considered white today?",
      options: [
        { text: "Catholics (the 1924 Klan poster)", why: "True, but so is another option." },
        { text: "Irish people (the 1871 and 1881 cartoons)", why: "True, but so is another option." },
        { text: "Catholic immigrants from Southern and Eastern Europe in general", why: "True, but so is another option." },
        { text: "All of the above", correct: true, why: "The notes use all of these to show that “white” was contested." },
      ],
    },
    {
      id: "u10-q17",
      skill: "conceptual",
      format: "tf",
      trap: "reversal",
      tier: 3,
      conceptIds: ["u10-african-american-history"],
      stem: "True/False: Plessy v. Ferguson (1896) struck down “separate but equal,” and Brown v. Board of Education (1954) later reinstated it.",
      options: [
        { text: "True", why: "Swapped. Plessy allowed segregation under “separate but equal”; Brown overturned Plessy." },
        { text: "False", correct: true, why: "Right — Plessy endorsed separate but equal; Brown overturned it." },
      ],
    },
    {
      id: "u10-q18",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-race"],
      stem: "Besides being based on physical characteristics, what else makes contemporary understandings of race “empirically special,” according to the notes?",
      options: [
        { text: "They are typically arranged in a strong hierarchy, with one group at the “top” in status and economic measures", correct: true, why: "The notes add this hierarchy as the second special feature." },
        { text: "They never change over time", why: "The census shows racial categories changing repeatedly." },
        { text: "They always align with religion and language", why: "That describes some ethnic groups (the haredi), not what makes race special." },
        { text: "They are chosen freely by each individual", why: "Race is an ascribed social identity — others categorize us." },
      ],
    },

    // ───────────── Application ─────────────
    {
      id: "u10-q19",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-bias", "u10-prejudice"],
      stem:
        "A volunteer coordinator insists they pick helpers purely on merit. A year of sign-up sheets shows they consistently pass over applicants from one ethnic group, and they’re genuinely shocked when shown. This is best described as…",
      options: [
        { text: "Prejudice", why: "Prejudice requires knowing race/ethnicity is the basis of the behavior — this person didn’t know." },
        { text: "Bias", correct: true, why: "One person, persistent unequal treatment, no conscious awareness — bias." },
        { text: "Segregation", why: "Segregation is an organizational policy with inequality as the stated goal." },
        { text: "Retrenchment", why: "Retrenchment is a society-wide response imposing separation and chauvinism." },
      ],
    },
    {
      id: "u10-q20",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-prejudice", "u10-bias"],
      stem: "A shop owner tells an employee, “Don’t let customers from that neighborhood’s ethnic group try on clothes.” Which concept fits?",
      options: [
        { text: "Bias", why: "Bias is unaware; this owner explicitly names ethnicity as the reason." },
        { text: "Prejudice", correct: true, why: "An individual, interpersonal, and aware of ethnicity as the basis — prejudice." },
        { text: "Institutional discrimination", why: "That’s about an organization’s policy effects regardless of goal — this is one owner’s openly stated personal choice." },
        { text: "Pluralism", why: "Pluralism is a society-level arrangement of public/private life." },
      ],
    },
    {
      id: "u10-q21",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-institutional-discrimination", "u10-segregation"],
      stem:
        "A university awards scholarships only to students who took a certain advanced test that is offered mainly in wealthy suburban schools. Nothing in the rule mentions race, but recipients are overwhelmingly from one racial group. Which concept fits?",
      options: [
        { text: "Segregation", why: "Segregation requires inequality to be the explicitly stated goal. This rule states no racial goal." },
        { text: "Institutional discrimination", correct: true, why: "An organizational policy whose effect is racially unequal, no matter the goal." },
        { text: "Prejudice", why: "No individual is knowingly acting on race; it’s a policy." },
        { text: "Racialization", why: "Racialization is about how racial categories are socially constructed, not about a specific policy’s unequal effect." },
      ],
    },
    {
      id: "u10-q22",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-segregation", "u10-institutional-discrimination"],
      stem: "A fictional nation’s transit law states: “Members of the minority group shall ride only in the rear cars.” Which concept fits?",
      options: [
        { text: "Institutional discrimination", why: "Close — it is macro — but here inequality is the explicit stated goal, which makes it segregation." },
        { text: "Bias", why: "Bias is an individual acting without awareness." },
        { text: "Segregation", correct: true, why: "Government policy with racial/ethnic inequality as its explicit goal." },
        { text: "Pluralism", why: "Pluralism grants minorities full participation in public life." },
      ],
    },
    {
      id: "u10-q23",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-ethnicity", "u10-race"],
      stem:
        "On a fictional island, two groups look physically identical to visitors, but they speak different languages, attend different churches, and tell different stories about their ancestors. The distinction between them is best called…",
      options: [
        { text: "Racial, because they are in conflict", why: "Conflict doesn’t make it race — race requires a distinction drawn on (purported) physical characteristics." },
        { text: "Ethnic, but not racial", correct: true, why: "Cultural markers (language, religion, ancestry) with no physical dimension — ethnicity without race (like the Bosnia example)." },
        { text: "Neither — groups that look alike can’t be distinct", why: "The notes’ Bosnia example shows deep ethnic division between groups outsiders can’t tell apart." },
        { text: "A caste system", why: "Nothing here involves religiously prescribed birth-status with bans on movement." },
      ],
    },
    {
      id: "u10-q24",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-assimilation", "u10-pluralism", "u10-multiculturalism", "u10-retrenchment"],
      stem:
        "In a fictional country, the minority’s language is used alongside the majority’s in parliament, schools, and courts; each group’s holidays are national holidays; and no single culture is treated as the national default. This is…",
      options: [
        { text: "Pluralism", why: "Pluralism keeps public life shared; here difference is expressed in public institutions too." },
        { text: "Multiculturalism", correct: true, why: "Difference in public and private life, no dominant culture — multiculturalism." },
        { text: "Assimilation", why: "Nobody is shedding their culture." },
        { text: "Retrenchment", why: "There’s no enforced separation or chauvinism." },
      ],
    },
    {
      id: "u10-q25",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-retrenchment", "u10-assimilation"],
      stem:
        "After an election, a new government closes minority-language schools, bars minority members from the civil service, and runs ads celebrating the majority’s “superior” heritage — while also forbidding intermarriage. This is…",
      options: [
        { text: "Non-consensual assimilation", why: "Assimilation folds the minority into the majority; this keeps them strictly separate and unequal." },
        { text: "Retrenchment", correct: true, why: "Strict separation, marked inequality, chauvinism, and reduced opportunity — retrenchment." },
        { text: "Pluralism", why: "Pluralism gives minorities full public participation." },
        { text: "Multiculturalism", why: "Multiculturalism has no dominant culture." },
      ],
    },
    {
      id: "u10-q26",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-assimilation", "u10-pluralism"],
      stem:
        "The grandchildren of immigrants to a fictional country speak only the majority language, have changed their family names, and no longer practice their grandparents’ religion — by their own choice. This is…",
      options: [
        { text: "Consensual assimilation", correct: true, why: "The minority sheds its distinctive features and adopts majority culture, more-or-less freely." },
        { text: "Pluralism", why: "Pluralism keeps the private sphere (religion, family) different; here it’s gone." },
        { text: "Retrenchment", why: "Nothing is being imposed, and there’s no enforced separation." },
        { text: "Multiculturalism", why: "Difference isn’t being expressed anywhere." },
      ],
    },
    {
      id: "u10-q27",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 2,
      conceptIds: ["u10-push", "u10-pull", "u10-meso-micro-migration"],
      stem:
        "A researcher wants to explain why nearly all migrants from one small Andean town settle on the same few blocks of one U.S. city, where cousins help them find construction jobs. Which approach fits best?",
      options: [
        { text: "Push factors", why: "Push factors explain why people leave a country in general, not why they cluster on particular blocks." },
        { text: "Pull factors", why: "Pull factors explain broad attraction to a destination, not the specific enclave and kin networks." },
        { text: "A meso/micro explanation focused on social networks and ethnic enclaves", correct: true, why: "Exactly the newer research focus — why people concentrate in enclaves and how networks channel opportunities." },
        { text: "Biological race", why: "Nothing biological is involved." },
      ],
    },
    {
      id: "u10-q28",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 2,
      conceptIds: ["u10-push", "u10-pull"],
      stem: "A civil war breaks out and families flee their home region. In the traditional migration framework, the war is a…",
      options: [
        { text: "Pull factor", why: "Pull factors are what attract people to a destination." },
        { text: "Push factor", correct: true, why: "A sociocultural reason that makes people leave a country — push." },
        { text: "Form of pluralism", why: "Pluralism is a way a society handles difference, not a migration cause." },
        { text: "Form of institutional discrimination", why: "That’s an organizational policy with unequal racial effects." },
      ],
    },
    {
      id: "u10-q29",
      skill: "application",
      format: "mc",
      trap: "wrong-lens",
      tier: 1,
      conceptIds: ["u10-racialization", "u10-census"],
      stem:
        "A fictional republic adds the census category “Coastal Islander” right after annexing an island chain whose workers it wants to recruit for its shipyards. Which concept is this the best evidence for?",
      options: [
        { text: "Racialization — categories reflect the interests and structures of society", correct: true, why: "Like the U.S. census adding “Chinese” after annexing the Pacific Coast, the category follows the state’s changing structure." },
        { text: "Biological race — the islanders are a natural group finally recognized", why: "The timing tracks annexation and labor needs, not biology." },
        { text: "Pluralism", why: "Adding a census box says nothing about public/private participation." },
        { text: "Push factors", why: "Nobody is being driven out of a country here." },
      ],
    },
    {
      id: "u10-q30",
      skill: "application",
      format: "mc",
      trap: "wrong-lens",
      tier: 1,
      conceptIds: ["u10-institutional-discrimination", "u10-bias"],
      stem:
        "Two friends who each prefer to eat lunch with people who share their hobby end up at different tables. No organization or policy is involved, and race plays no role. Which concept from the unit applies?",
      options: [
        { text: "Segregation", why: "Segregation is an organization’s explicit goal of racial inequality — there’s no policy and no racial dimension here." },
        { text: "Institutional discrimination", why: "No organizational policy and no racially unequal effect." },
        { text: "Bias", why: "Bias is unintentional racial or ethnic inequality; race plays no role here." },
        { text: "None of these — no racial or ethnic inequality is involved", correct: true, why: "Simply sitting apart isn’t any of the four. The everyday sense of “segregation” is the trap." },
      ],
    },
    {
      id: "u10-q31",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 3,
      conceptIds: ["u10-empire"],
      stem:
        "A fictional mountain people are split among three countries whose borders were drawn by a former empire. In each country they are a minority demanding self-rule. The notes trace this kind of situation mainly to…",
      options: [
        { text: "Pull factors in the mountains", why: "Pull factors explain migration destinations, not borders." },
        { text: "Imperial boundary-drawing that ignored ethnic differences, inherited at independence", correct: true, why: "Empire’s ethnically blind borders created patchworks that cut majorities into minorities." },
        { text: "Multiculturalism", why: "Multiculturalism is a response to difference, not the source of the borders." },
        { text: "Racialization on the census", why: "Census categories don’t explain international borders." },
      ],
    },
    {
      id: "u10-q32",
      skill: "application",
      format: "mc",
      trap: "everyday-meaning",
      tier: 1,
      conceptIds: ["u10-segregation", "u10-institutional-discrimination"],
      stem:
        "Two neighborhoods are almost entirely of different racial groups today. No law or organizational policy says anything about race; the pattern results from how a bank’s lending rules played out. In the course’s terms, the bank’s rules are…",
      options: [
        { text: "Segregation, since the groups live apart", why: "That’s the everyday meaning. Course segregation requires inequality to be the stated goal of policy." },
        { text: "Institutional discrimination, since the policy’s effect is racially unequal regardless of goal", correct: true, why: "Effect, not stated intent, defines institutional discrimination." },
        { text: "Prejudice, since someone must have intended it", why: "Prejudice is an individual knowingly acting on race; here it’s an organizational rule with no stated racial aim." },
        { text: "Pluralism, since each group keeps its own private life", why: "Pluralism is about full public participation with private differences." },
      ],
    },
    {
      id: "u10-q33",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 3,
      conceptIds: ["u10-pan-ethnic"],
      stem:
        "A survey of “Asian-Americans” shows high average household income. A researcher warns this average is misleading. Based on the notes, why?",
      options: [
        { text: "Asian-Americans don’t experience any discrimination", why: "The notes say they continue to suffer discrimination and even ethnic violence." },
        { text: "Performance is highly uneven depending on which sub-category of Asian-American is considered", correct: true, why: "The category is a composite; the group-wide average hides large differences." },
        { text: "Asian-Americans arrived only in the 21st century", why: "The first wave came in the 19th century." },
        { text: "Income isn’t measured for Asian-Americans", why: "Not in the notes." },
      ],
    },
    {
      id: "u10-q34",
      skill: "application",
      format: "mc",
      trap: "wrong-lens",
      tier: 3,
      conceptIds: ["u10-value-conflict"],
      stem:
        "Two legislators agree on every statistic about immigrant language use, but one wants all public schooling in one language and the other wants schooling in several. More data won’t resolve their dispute because…",
      options: [
        { text: "It is a value conflict about what the social world should be like", correct: true, why: "The notes’ footnote: the dispute over difference is a value conflict, not an empirical disagreement." },
        { text: "It is an empirical disagreement about the facts", why: "They already agree on the facts." },
        { text: "Language is a biological trait", why: "Language is a cultural (ethnic) marker." },
        { text: "It is an example of bias", why: "Bias is unaware individual-level unequal treatment, not a policy debate." },
      ],
    },
    {
      id: "u10-q35",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-pluralism", "u10-multiculturalism"],
      stem:
        "A minority community’s members work in mainstream firms, vote, and attend public schools taught in the national language, but keep their own faith, language at home, and marriage customs. This is…",
      options: [
        { text: "Pluralism", correct: true, why: "Full participation in shared public life with a different private sphere." },
        { text: "Multiculturalism", why: "Multiculturalism would express difference in public institutions too." },
        { text: "Assimilation", why: "They haven’t shed their distinctive features." },
        { text: "Retrenchment", why: "They aren’t excluded from public life." },
      ],
    },
    {
      id: "u10-q36",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 3,
      conceptIds: ["u10-african-american-history", "u10-segregation", "u10-institutional-discrimination"],
      stem:
        "The notes say that today Black Americans still face “de facto” discrimination and segregation, after the Civil Rights Act of 1964 ended legal segregation. Which grid concept best describes a present-day policy that never mentions race but produces racially unequal results?",
      options: [
        { text: "Segregation", why: "Segregation needs inequality as the stated goal of policy, as under Jim Crow." },
        { text: "Institutional discrimination", correct: true, why: "Unequal effect of organizational behavior, no matter its goal." },
        { text: "Prejudice", why: "Prejudice is an individual knowingly acting on race." },
        { text: "Assimilation", why: "Assimilation is the minority adopting majority culture." },
      ],
    },

    // ───────────── Cross-chapter (Units 10, 11, 13, 14) ─────────────
    {
      id: "u10-q37",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-assimilation", "u13-forced-assimilation"],
      stem:
        "A newly independent state requires that all schooling be in one national language so its many ethnic groups will share one culture. Which pair of concepts best describes this, from Units 10 and 13?",
      options: [
        { text: "Non-consensual assimilation (U10) — and forced assimilation as a nation-building pathway (U13)", correct: true, why: "The minority is made to shed its culture, and the state is enforcing cultural homogeneity to make nation and state congruent." },
        { text: "Pluralism (U10) and identity rituals (U13)", why: "Pluralism lets private differences persist; identity rituals overlay difference without erasing it." },
        { text: "Multiculturalism (U10) and anticolonialism (U13)", why: "Multiculturalism keeps difference public; anticolonialism binds groups by shared opposition to former rulers." },
        { text: "Retrenchment (U10) and social rights (U13)", why: "Retrenchment preserves difference as enforced inequality; social rights are welfare provisions." },
      ],
    },
    {
      id: "u10-q38",
      skill: "conceptual",
      format: "mc",
      trap: "sibling",
      tier: 1,
      conceptIds: ["u10-racialization", "u11-significance", "u11-sociobiology"],
      stem:
        "Units 10 and 11 take a similar stance on biology. Which statement captures it?",
      options: [
        { text: "Biology fully determines both race and gender outcomes", why: "That’s the sociobiological extreme the notes reject; for race, no persuasive biological account exists." },
        { text: "Biological differences may exist, but the social significance attached to categories (racialization; the meaning given to sex differences) does far more to shape outcomes", correct: true, why: "Both chapters set biology aside in favor of how society constructs and weighs categories." },
        { text: "Neither race nor gender has any real effect on people’s lives", why: "Both chapters stress powerful effects on social and self-identity." },
        { text: "Race is socially constructed but gender is purely biological", why: "Unit 11 rejects sociobiological determinism of gender too." },
      ],
    },
    {
      id: "u10-q39",
      skill: "application",
      format: "mc",
      trap: "sibling",
      tier: 3,
      conceptIds: ["u10-pan-ethnic", "u14-commodity"],
      stem:
        "The notes say U.S. policy toward Latino migrants has oscillated between accommodation and repression. Which reason for accommodation connects to Unit 14’s view of labor?",
      options: [
        { text: "Latino labor is needed in difficult and dangerous occupations like agriculture and construction — labor sold as a commodity on a market", correct: true, why: "Unit 10 gives the labor-need reason; Unit 14 frames workers as selling labor as a commodity." },
        { text: "Latino migrants are present “illegally”", why: "That belief is the notes’ reason for repression, not accommodation." },
        { text: "Latinos were the first group on the 1790 census", why: "A Hispanic category first appeared in 1930." },
        { text: "Latino migrants all arrived as war refugees", why: "Refugees are part of the Asian-American second wave (and Cuban refugees), not the general labor story." },
      ],
    },

    // ───────────── Big empirical ─────────────
    {
      id: "u10-q40",
      skill: "empirical",
      format: "mc",
      trap: "magnitude",
      tier: 3,
      conceptIds: ["u10-race"],
      fixedOrder: true,
      stem: "About what share of the U.S. population identifies as (non-Hispanic) white today?",
      options: [
        { text: "About 10%", why: "Far too low — whites are still the majority." },
        { text: "About 30%", why: "Too low; the notes say the majority still identifies as white." },
        { text: "About 60% — still a majority", correct: true, why: "The figure shows ≈60% in 2018; the majority is projected to hold for ~30 years." },
        { text: "About 95%", why: "Too high — the U.S. is racially diverse today." },
      ],
    },
    {
      id: "u10-q41",
      skill: "empirical",
      format: "mc",
      trap: "magnitude",
      tier: 3,
      conceptIds: ["u10-race"],
      fixedOrder: true,
      stem: "For how long is the white majority in the U.S. projected to hold, according to the notes?",
      options: [
        { text: "It has already ended", why: "The notes say the majority still identifies as white." },
        { text: "About 30 more years", correct: true, why: "“Projected to hold for the next 30 years or so.”" },
        { text: "About 300 more years", why: "Far too long given the projected composition shifts." },
        { text: "Forever — composition is fixed", why: "The projection charts show the composition changing." },
      ],
    },
    {
      id: "u10-q42",
      skill: "empirical",
      format: "mc",
      trap: "magnitude",
      tier: 3,
      conceptIds: ["u10-census", "u10-racialization"],
      fixedOrder: true,
      stem: "When did a Hispanic category (“Mexican”) first appear on the U.S. census?",
      options: [
        { text: "1790, on the first census", why: "1790–1840 had only three categories, centered on slavery." },
        { text: "1860", why: "1860 added “Indian” and “Chinese.”" },
        { text: "1930, and permanently from 1970", correct: true, why: "Racialization: categories appear as society’s structure changes." },
        { text: "2010", why: "Much earlier — 1930." },
      ],
    },
    {
      id: "u10-q43",
      skill: "empirical",
      format: "tf",
      trap: "reversal",
      tier: 3,
      conceptIds: ["u10-census"],
      stem: "True/False: The earliest U.S. censuses (1790–1840) included a separate category for indigenous people.",
      options: [
        { text: "True", why: "The notes point out that a category for indigenous people is absent, despite their manifest presence." },
        { text: "False", correct: true, why: "Right — the three categories were about slavery and freedom; indigenous people had no category until “Indian” appeared from 1860." },
      ],
    },
    {
      id: "u10-q44",
      skill: "empirical",
      format: "mc",
      trap: "magnitude",
      tier: 3,
      conceptIds: ["u10-race"],
      fixedOrder: true,
      stem: "From 2010 to 2019, what was the natural increase (births minus deaths) of the non-Hispanic white population?",
      options: [
        { text: "Negative — slightly more deaths than births (≈ −1 million)", correct: true, why: "The figure shows −1.07 million for whites, offset by ≈1.06 million immigration." },
        { text: "Roughly zero but positive", why: "It was negative." },
        { text: "About +8 million, the largest of any group", why: "≈7.7 million was the Latino natural increase." },
        { text: "About +30 million", why: "Far too large." },
      ],
    },
    {
      id: "u10-q45",
      skill: "empirical",
      format: "mc",
      trap: "magnitude",
      tier: 3,
      conceptIds: ["u10-african-american-history"],
      fixedOrder: true,
      stem: "About how long did federally endorsed “separate but equal” last, from Plessy v. Ferguson to Brown v. Board of Education?",
      options: [
        { text: "About 6 years", why: "Much longer — 1896 to 1954." },
        { text: "About 60 years", correct: true, why: "1896 → 1954: segregation was federally endorsed for most of a lifetime." },
        { text: "About 160 years", why: "Too long; Plessy came after the Civil War." },
        { text: "It never had federal endorsement", why: "The notes say Plessy indirectly endorsed Jim Crow federally." },
      ],
    },
    {
      id: "u10-q46",
      skill: "empirical",
      format: "tf",
      trap: "reversal",
      tier: 3,
      conceptIds: ["u10-pan-ethnic"],
      stem: "True/False: By some measures, such as educational achievement and median household income, Asian-Americans as a whole outperform whites in the U.S.",
      options: [
        { text: "True", correct: true, why: "The notes say so — while stressing that performance is highly uneven by subgroup." },
        { text: "False", why: "The notes state this directly, with the caveat about unevenness." },
      ],
    },
    {
      id: "u10-q47",
      skill: "empirical",
      format: "mc",
      trap: "magnitude",
      tier: 3,
      conceptIds: ["u10-empire"],
      fixedOrder: true,
      stem: "The notes use which event as the tragic example of ethnic conflict in a newly independent state?",
      options: [
        { text: "Indian independence and partition after 1947", correct: true, why: "The map shows Hindu/Sikh and Muslim refugee flows and inter-communal conflict after 1947." },
        { text: "The American Civil War (1861–65)", why: "That’s in the African-American history section, not the global empire section." },
        { text: "The Mexican-American War (1848)", why: "That’s part of the Latino history section." },
        { text: "The breakup of Yugoslavia (1991)", why: "The Balkans appear as an example of subtle ethnic markers, not the post-imperial independence example." },
      ],
    },
  ],
};
