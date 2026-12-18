import type { Article, ArticleImage } from "@/lib/articles/types";

function cover(slug: string, alt: string): ArticleImage {
  return { src: `/images/articles/${slug}.svg`, alt, width: 1200, height: 630 };
}

export const articles: Article[] = [
  {
    slug: "streaming-first-rendering-goes-mainstream",
    title: "Streaming-first rendering goes mainstream",
    excerpt:
      "Teams are rebuilding pages around what can be shown immediately and what can arrive later, and the results are changing how apps feel.",
    category: "engineering",
    author: { name: "Maya Okafor", role: "Staff Engineer" },
    publishedAt: "2026-12-12T09:00:00Z",
    coverImage: cover(
      "streaming-first-rendering-goes-mainstream",
      "Layered gradient shapes suggesting data streaming into a page",
    ),
    isFeatured: true,
    trendingRank: 1,
    content: [
      "For years, the fastest page was the one that did the least work before responding. Streaming-first rendering flips that idea: send the shell right away, then fill in the parts that depend on slower data as they become ready.",
      "The shift is less about new APIs and more about how teams slice a page. Instead of asking what the whole page needs, they ask which pieces are stable, which are personal, and which can safely arrive a moment later. Each answer maps to a different caching and loading strategy.",
      "Early adopters report that the biggest win is perceived speed. Navigation feels instant because the static frame is already on screen, and skeletons that match the final layout keep the page from jumping when content lands.",
      "There are trade-offs. Every boundary is a decision about what a visitor sees first, and too many boundaries turn a calm page into a flickering one. The teams doing it well keep boundaries few, meaningful, and close to the data they wait on.",
      "The practical advice is consistent: start with the slowest, least important section, wrap it, and measure. If the page already feels fast, stop. If it does not, move the next boundary up one level.",
    ],
  },
  {
    slug: "how-teams-are-shipping-ai-features-without-the-chaos",
    title: "How teams are shipping AI features without the chaos",
    excerpt:
      "From scoped prototypes to staged rollouts, product teams are building a repeatable path for putting language models in front of users.",
    category: "ai",
    author: { name: "Daniel Reyes", role: "Product Lead" },
    publishedAt: "2026-12-10T14:30:00Z",
    coverImage: cover(
      "how-teams-are-shipping-ai-features-without-the-chaos",
      "Abstract nodes connected by soft glowing lines",
    ),
    isFeatured: true,
    trendingRank: 3,
    content: [
      "Shipping an AI feature used to mean a long prototype phase and a nervous launch. Now a growing number of teams treat it like any other product surface, with clear scopes, owners, and a path to production that does not depend on heroics.",
      "The common starting point is a narrow job. Rather than a general assistant, teams pick one task, such as summarising a thread or drafting a reply, and define what a good result looks like before writing a single prompt.",
      "Rollouts follow the same discipline. Internal users go first, then a small cohort, then everyone, with feedback captured at each step. Fallbacks to non-AI behaviour are designed up front instead of added after the first incident.",
      "Cost and latency are tracked as product metrics rather than infrastructure footnotes. When a feature is too slow or too expensive for its value, teams cut scope instead of hoping the models get cheaper.",
    ],
  },
  {
    slug: "design-systems-are-becoming-living-products",
    title: "Design systems are becoming living products",
    excerpt:
      "The most effective systems now have roadmaps, release notes, and users, and they are measured like any other product.",
    category: "design",
    author: { name: "Priya Nair", role: "Design Systems Lead" },
    publishedAt: "2026-12-08T11:15:00Z",
    coverImage: cover(
      "design-systems-are-becoming-living-products",
      "Overlapping rounded rectangles in a soft colour palette",
    ),
    isFeatured: true,
    trendingRank: 5,
    content: [
      "A design system used to be a library that shipped once and slowly drifted. The ones that last now behave like products, with a backlog, a release cadence, and people whose job is to listen to the teams that depend on them.",
      "Tokens are the foundation of that approach. Colour, spacing, type, and radius live as named decisions, so a change to the brand ripples through every surface without a coordinated rewrite.",
      "Adoption is the real metric. Teams track which components are used, which are worked around, and where custom code keeps reappearing. Those gaps become the next quarter's roadmap.",
      "The lesson from long-running systems is humility. A component that nobody uses is not a success because it is well designed, and a rough pattern that everyone relies on deserves care before it deserves a rewrite.",
    ],
  },
  {
    slug: "edge-security-practices-for-small-teams",
    title: "Edge security practices for small teams",
    excerpt:
      "You do not need a dedicated security group to close the most common gaps. A short checklist covers most of the risk.",
    category: "security",
    author: { name: "Lena Fischer", role: "Security Engineer" },
    publishedAt: "2026-12-05T08:45:00Z",
    coverImage: cover(
      "edge-security-practices-for-small-teams",
      "Geometric shield shapes in cool blue tones",
    ),
    isFeatured: true,
    trendingRank: 7,
    content: [
      "Small teams often assume security is a problem for later. In practice, a handful of habits applied early prevent the incidents that are hardest to recover from.",
      "Start with access. Use short-lived credentials, remove accounts the day someone leaves, and keep secrets out of repositories and build logs. These three changes alone remove a large share of real-world breaches.",
      "Next, treat the request boundary as the place to enforce rules. Validate input where it enters, check permissions before work is done, and prefer deny-by-default when a rule is missing.",
      "Finally, rehearse. A one-hour exercise that walks through a leaked key or a compromised dependency reveals more gaps than a long policy document ever will.",
    ],
  },
  {
    slug: "open-source-maintainers-share-lessons-from-a-decade",
    title: "Open source maintainers share lessons from a decade of work",
    excerpt:
      "Long-time maintainers talk about burnout, boundaries, and the small habits that keep projects healthy.",
    category: "community",
    author: { name: "Tomás Herrera", role: "Community Editor" },
    publishedAt: "2026-12-03T16:00:00Z",
    coverImage: cover(
      "open-source-maintainers-share-lessons-from-a-decade",
      "Clustered circles in warm tones suggesting a community",
    ),
    isFeatured: true,
    trendingRank: 9,
    content: [
      "Ten years is a long time to maintain anything, let alone software that thousands of people depend on. The maintainers we spoke with agree on one thing: the work only lasts when it is sustainable.",
      "Boundaries came up in every conversation. Clear contribution guidelines, honest response times, and the freedom to say no to a feature are not signs of a closed project; they are what keep it open.",
      "Several maintainers credit small rituals for keeping them going, such as a weekly triage hour, a public roadmap, and a habit of thanking contributors by name in release notes.",
      "Their advice to newcomers is simple. Start with documentation and small fixes, ask before starting large changes, and remember that a maintainer's time is the scarcest resource in the project.",
    ],
  },
  {
    slug: "caching-is-a-product-decision-not-a-flag",
    title: "Caching is a product decision, not a flag",
    excerpt:
      "How long content can be stale is a question about your users and your business, and engineers should not answer it alone.",
    category: "engineering",
    author: { name: "Maya Okafor", role: "Staff Engineer" },
    publishedAt: "2026-11-30T10:20:00Z",
    coverImage: cover(
      "caching-is-a-product-decision-not-a-flag",
      "Stacked translucent layers in teal and violet",
    ),
    isFeatured: true,
    trendingRank: 2,
    content: [
      "Every cache embeds a promise about freshness. A headline that is a minute old is fine for most readers, but a price or an inventory count might not be. Deciding which is which is a product conversation.",
      "Teams that do this well write the promise down next to the data. A lifetime of seconds, minutes, or hours is attached to each source, along with the event that should expire it early.",
      "Tags make that expiry precise. Instead of clearing everything when one article changes, you invalidate the group of pages that actually depend on it and leave the rest warm.",
      "The result is a system you can explain. When a stakeholder asks why a change took a minute to appear, the answer is a documented choice rather than a mystery.",
    ],
  },
  {
    slug: "prompt-evaluations-belong-in-your-ci-pipeline",
    title: "Prompt evaluations belong in your CI pipeline",
    excerpt:
      "Treating prompts like code means testing them on every change. Here is what a lightweight evaluation suite looks like.",
    category: "ai",
    author: { name: "Daniel Reyes", role: "Product Lead" },
    publishedAt: "2026-11-27T13:05:00Z",
    coverImage: cover(
      "prompt-evaluations-belong-in-your-ci-pipeline",
      "A grid of dots with a rising diagonal gradient",
    ),
    isFeatured: true,
    trendingRank: 4,
    content: [
      "A prompt change can quietly break a feature that worked yesterday. Without tests, the first signal is often a confused user rather than a failing build.",
      "A useful evaluation suite is small. A few dozen representative inputs, each with a clear check for what a good answer contains, will catch most regressions and run in minutes.",
      "Checks do not have to be exact matches. Many teams combine simple rules, such as required fields or banned phrases, with a second model that grades tone and accuracy against a rubric.",
      "Once the suite exists, it changes how the team works. Prompt edits arrive in pull requests with results attached, and arguments about quality turn into a look at the same set of examples.",
    ],
  },
  {
    slug: "typography-at-scale-variable-fonts-in-production",
    title: "Typography at scale: variable fonts in production",
    excerpt:
      "One file, many weights. Variable fonts are reducing payloads and giving designers finer control over the page.",
    category: "design",
    author: { name: "Priya Nair", role: "Design Systems Lead" },
    publishedAt: "2026-11-24T09:40:00Z",
    coverImage: cover(
      "typography-at-scale-variable-fonts-in-production",
      "Flowing curved bands in pink and amber",
    ),
    isFeatured: true,
    trendingRank: 8,
    content: [
      "Variable fonts pack a range of weights and widths into a single file. For teams that once shipped four or five static files, that is a meaningful reduction in requests and bytes.",
      "The design benefit is just as real. Instead of choosing between regular and bold, designers can tune weight to context, a little heavier for small captions and a little lighter for large headlines.",
      "Performance still needs care. Subsetting to the characters you use, preloading the primary face, and choosing a sensible fallback keep layout shift close to zero.",
      "The teams seeing the best results treat type as part of the system, with named scales and tokens, so the flexibility of the font never turns into inconsistency on the page.",
    ],
  },
  {
    slug: "zero-trust-for-frontend-deployments",
    title: "Zero trust for frontend deployments",
    excerpt:
      "Preview environments, build hooks, and third-party scripts all widen the surface. Here is how to narrow it.",
    category: "security",
    author: { name: "Lena Fischer", role: "Security Engineer" },
    publishedAt: "2026-11-20T15:25:00Z",
    coverImage: cover(
      "zero-trust-for-frontend-deployments",
      "Concentric rings fading into a dark background",
    ),
    isFeatured: true,
    trendingRank: 6,
    content: [
      "Frontend deployments touch more systems than they used to. A single push can trigger builds, previews, analytics, and integrations, each with its own credentials and permissions.",
      "Zero trust applies cleanly here. Assume every environment could be reached by someone who should not be there, and give each one only the access it truly needs.",
      "In practice that means protecting preview URLs, scoping tokens to a single project, and reviewing third-party scripts the way you review dependencies.",
      "None of it is exotic. The hard part is consistency, which is why teams that automate these checks see far fewer surprises than those that rely on memory.",
    ],
  },
  {
    slug: "local-meetups-are-back-and-bigger-than-ever",
    title: "Local meetups are back and bigger than ever",
    excerpt:
      "After years of virtual-only events, in-person developer meetups are drawing record crowds in cities around the world.",
    category: "community",
    author: { name: "Tomás Herrera", role: "Community Editor" },
    publishedAt: "2026-11-17T18:00:00Z",
    coverImage: cover(
      "local-meetups-are-back-and-bigger-than-ever",
      "Warm overlapping circles like lights at an evening event",
    ),
    isFeatured: false,
    trendingRank: 10,
    content: [
      "Organisers describe a clear change in mood. Attendees who spent years on video calls are arriving early, staying late, and filling the rooms that used to feel half empty.",
      "Smaller formats are doing especially well. Lightning talks, hands-on workshops, and open demo nights lower the bar for first-time speakers and keep the energy high.",
      "Venues matter less than people expect. A shared table and a clear topic beat a fancy space, and many groups rotate between offices, cafés, and community halls.",
      "For anyone thinking of starting one, organisers say the same thing: pick a date, tell a few friends, and let the group find its own shape.",
    ],
  },
  {
    slug: "server-actions-and-the-end-of-the-api-boilerplate",
    title: "Server Actions and the end of API boilerplate",
    excerpt:
      "Mutations that live next to the components that trigger them are removing layers of glue code from everyday apps.",
    category: "engineering",
    author: { name: "Maya Okafor", role: "Staff Engineer" },
    publishedAt: "2026-11-13T12:10:00Z",
    coverImage: cover(
      "server-actions-and-the-end-of-the-api-boilerplate",
      "Diagonal bands of colour converging to a point",
    ),
    isFeatured: false,
    trendingRank: 11,
    content: [
      "The usual path for a mutation involved a form, a client handler, an endpoint, and a response parser. Server Actions collapse most of that into a function the form can call directly.",
      "Because the action runs on the server, it can read cookies, talk to a database, and invalidate cached data in one place. The client only needs to know whether the work is pending.",
      "Validation still matters. An action is a public entry point, so inputs must be checked and permissions verified exactly as they would be in any other endpoint.",
      "Used well, the pattern shortens the distance between an idea and a working feature, and leaves less code to maintain along the way.",
    ],
  },
  {
    slug: "agents-need-guardrails-before-they-need-more-tools",
    title: "Agents need guardrails before they need more tools",
    excerpt:
      "As agents gain access to more systems, the teams doing it safely are investing in limits first and capabilities second.",
    category: "ai",
    author: { name: "Daniel Reyes", role: "Product Lead" },
    publishedAt: "2026-11-09T10:50:00Z",
    coverImage: cover(
      "agents-need-guardrails-before-they-need-more-tools",
      "Interlocking hexagon shapes in green and blue",
    ),
    isFeatured: false,
    trendingRank: 12,
    content: [
      "It is tempting to give an agent every tool it might need. Teams with real deployments have learned to do the opposite and start with the smallest set that gets the job done.",
      "Guardrails come in layers. Permissions limit what an agent can touch, budgets limit how much it can spend, and approvals put a person in the loop for actions that are hard to undo.",
      "Logging is the quiet hero. A complete record of what an agent did and why makes it possible to debug surprises and to build the trust needed to expand its role.",
      "Capabilities can grow once the limits hold. Each new tool arrives with its own tests, its own permissions, and a plan for what happens when it fails.",
    ],
  },
];
