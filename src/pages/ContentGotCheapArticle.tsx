import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight } from "../components/icons";
import PageMeta from "../components/PageMeta";
import JsonLd from "../components/JsonLd";

const URL = "https://orangebanana.co/insights/content-got-cheap";
const HEADLINE = "Content got cheap. Then placement got cheap. What's left is the decision.";
const DESCRIPTION =
  "AI made writing, paperwork and placement cheap for every agency at once. What hasn't gotten cheaper is deciding what your firm actually stands for.";

const FAQ: { q: string; a: string }[] = [
  {
    q: "What changed in insurance marketing in 2026?",
    a: 'AI moved into everyday agency work, and marketing is where it landed first. The 2026 Agency Universe Study (Big "I" and Future One, September 2026) found 46% of agencies use AI, up from 15% in 2024, and that among them, generating marketing content is the most common use, at 49%. Average marketing budgets rose to $20,600 from $14,300 over the same two years.',
  },
  {
    q: "Is the E&S market still growing?",
    a: "Much more slowly. ALIRT reported in November 2026 that surplus lines premium grew at an annualized 2.8% through the first half of 2026, in line with the overall property and casualty market, after rising about 187% across the 2018 to 2025 hard market. Specialty carriers are seeing more submissions but winning fewer of them at lower premiums.",
  },
  {
    q: "Does AI replace wholesale brokers?",
    a: 'Not on what we can see so far. Tools like XPT Specialty\'s comparative rater, launched 1 October 2026, give retail agents faster access to more markets, but XPT says its specialists review every risk and stay accountable for final placement. WSIA CEO Brady Kelley put it this way in September 2026: "The opportunity isn\'t simply about finding capacity; it\'s about finding the right solution."',
  },
  {
    q: "How can an MGA or wholesaler stand out when every firm uses the same AI tools?",
    a: "Decide first what the firm stands for, who it's for and what it turns down. Then say that one thing the same way everywhere the market meets you, including the places AI assistants read. AI is good at producing and spreading a message. It can't pick one for you.",
  },
  {
    q: "Why do insurance agencies struggle to sell on value rather than price?",
    a: "Often because the value has never been put into words the whole team shares. In the 2026 Agency Universe Study, 57% of agencies said there's a significant need to train CSRs and producers to sell on value rather than price.",
  },
  {
    q: "Does a cyber policy cover AI-generated marketing mistakes?",
    a: "Not automatically. Jennifer Wilson at WTW has warned that AI is a tool rather than a peril, so a loss could fall under cyber, tech E&O, D&O or employment practices depending on the wording. Joe Earle at C3 adds media liability to that list. More than 60 P&C insurance groups have filed AI exclusions. Ask your broker how your own policies respond.",
  },
  {
    q: "Are Applied Epic Conductor's AI results proven?",
    a: "The figures announced at Applied Net 2026, including 99% extraction accuracy and 55 minutes saved per submission, are Applied's own launch claims. Applied didn't publish a methodology, baselines or participating agencies.",
  },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="pt-6">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight leading-tight mb-4">
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Quote({ children }: { children: ReactNode }) {
  return (
    <blockquote className="border-l-4 border-brand-orange pl-5 sm:pl-6 py-1 text-lg sm:text-xl font-semibold italic text-brand-dark leading-snug">
      {children}
    </blockquote>
  );
}

function Bullet({ mark = "•", children }: { mark?: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <span className="text-brand-orange font-bold shrink-0">{mark}</span> <span>{children}</span>
    </li>
  );
}

function B({ children }: { children: ReactNode }) {
  return <strong className="text-brand-dark">{children}</strong>;
}

export default function ContentGotCheapArticle() {
  return (
    <main className="flex-grow bg-brand-light text-brand-dark">
      <PageMeta
        title={"Content Got Cheap. Then Placement Got Cheap. What's Left Is the Decision. · Orange Banana"}
        description={DESCRIPTION}
        path="/insights/content-got-cheap"
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              "@id": `${URL}#article`,
              headline: HEADLINE,
              description: DESCRIPTION,
              datePublished: "2026-11-15",
              dateModified: "2026-11-15",
              mainEntityOfPage: URL,
              author: { "@id": "https://orangebanana.co#founder" },
              publisher: { "@id": "https://orangebanana.co#practice" },
              isPartOf: { "@id": "https://orangebanana.co#website" },
              image: "https://orangebanana.co/og-image.png",
              inLanguage: "en-US",
              about: ["Insurance marketing", "Insurance distribution", "Artificial intelligence"],
            },
            {
              "@type": "BreadcrumbList",
              "@id": `${URL}#breadcrumb`,
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://orangebanana.co/" },
                { "@type": "ListItem", position: 2, name: "Insights", item: "https://orangebanana.co/insights" },
                { "@type": "ListItem", position: 3, name: HEADLINE },
              ],
            },
            {
              "@type": "FAQPage",
              "@id": `${URL}#faq`,
              mainEntity: FAQ.map(({ q, a }) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a },
              })),
            },
          ],
        }}
      />
      <article className="pt-28 pb-16 sm:pt-36 sm:pb-24">
        {/* BREADCRUMBS */}
        <div className="max-w-2xl mx-auto px-4 sm:px-6 mb-8 text-xs font-mono text-slate-500">
          <Link to="/" className="hover:text-brand-orange transition-colors text-center">
            Home
          </Link>{" "}
          <span className="mx-2">/</span>{" "}
          <Link to="/insights" className="hover:text-brand-orange transition-colors text-center">
            Insights
          </Link>{" "}
          <span className="mx-2">/</span>{" "}
          <span className="text-brand-dark font-semibold">Content Got Cheap</span>
        </div>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12">
          {/* ARTICLE HEADER */}
          <header className="space-y-4 border-b border-slate-300 pb-8 sm:pb-10">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15] text-brand-dark">
              Content got cheap. Then placement got cheap. What's left is the{" "}
              <span className="inline-block bg-brand-orange text-white px-3 sm:px-4 py-1 rounded-full shadow transform -rotate-1">
                decision.
              </span>
            </h1>
            <div className="flex items-center gap-3 text-xs font-mono text-slate-500 pt-2">
              <span>Updated 15 November 2026</span> <span>·</span> <span>14 min read</span>
            </div>
          </header>
          {/* KEY TAKEAWAYS BLOCK */}
          <div className="bg-white border-2 border-brand-orange/40 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-orange">
              Key takeaways
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              <Bullet>
                AI made the writing, the paperwork and the placement cheaper within a few weeks of each other,
                and for every firm at once.
              </Bullet>
              <Bullet>46% of agencies now use AI, up from 15%. The most common use is generating marketing content.</Bullet>
              <Bullet>
                Surplus lines premium grew at an annualized 2.8% through the first half of 2026, after about 187%
                across the 2018 to 2025 hard market.
              </Bullet>
              <Bullet>Specialty carriers are seeing more submissions, fewer wins and less premium per win.</Bullet>
              <Bullet>
                57% of agencies say their people need help selling on value rather than price. Deciding what the
                firm stands for is the part that hasn't gotten cheaper.
              </Bullet>
            </ul>
          </div>
          {/* ARTICLE BODY CONTENT */}
          <div className="space-y-6 text-slate-800 text-base sm:text-lg leading-relaxed">
            <p>
              At the start of October, three things landed within a few days of each other, and I haven't
              stopped thinking about them since.
            </p>
            <p>
              Applied Systems put AI into Epic that reads submission data straight from carrier documents and
              gets renewal quotes back in hours. XPT Specialty gave retail agents an AI rater that sends one risk
              to up to 20 markets at once. And a week before that, the channel's own study said the most common
              thing agencies use AI for is writing their marketing.
            </p>
            <p>
              So the writing got cheaper. The paperwork got cheaper. Getting a risk in front of markets got
              cheaper. All in the same few weeks.
            </p>
            <p>
              Six weeks later, every one of those threads has moved further in the same direction. The soft
              market now shows up in specialty carriers' own numbers. AI has started deciding which agencies get
              recommended. And insurers have started writing exclusions for what happens when AI content goes
              wrong.
            </p>
            <p>
              What still hasn't gotten cheaper is deciding what your firm actually stands for. And more than half
              of agencies say their people still need help selling on value instead of price.
            </p>

            <Section title="It started with two launches">
              <p>
                Applied went first. At Applied Net 2026 in Washington, DC, it launched Epic Conductor, an AI
                platform built into Applied Epic. The numbers it shared were big: 99% data-extraction accuracy
                across more than 90 carriers, 55 minutes saved per submission, renewal quotes in three hours
                instead of more than three days.
              </p>
              <p>
                Those are Applied's own launch figures, with no published methodology behind them. They tell you
                what agencies are being sold, not what any agency has achieved yet.
              </p>
              <p>
                The number I found more interesting was the one Applied used to set the launch up. In an Ivans
                survey from August, 74% of agents said rekeying risk data was their biggest pain point. The thing
                agents complain about most is data entry, and their software vendor is now automating it.
              </p>
              <p>
                On 1 October, XPT Specialty rolled out three AI tools across its wholesale operation, aimed at
                small and mid-sized accounts. One is a comparative rater that sends a risk to up to 20 markets in
                parallel. Another, a market finder, looks at opportunities across 100. Again, the performance
                claims are XPT's own. XPT also says its specialists review every risk and stay accountable for
                final placement. What stayed with me was how CEO Tom Ruggieri described it:
              </p>
              <Quote>"Retail agents should not have to change how they work to benefit from better technology."</Quote>
              <p>
                If you run a wholesale brokerage, read that twice. When a retail agent can see 20 markets on an
                account without leaving their own system, "we have markets you don't" stops being a reason to
                call you.
              </p>
              <p>
                Two days earlier, on 29 September, Brady Kelley, CEO of the Wholesale &amp; Specialty Insurance
                Association, said something very close to it:
              </p>
              <Quote>"The opportunity isn't simply about finding capacity; it's about finding the right solution."</Quote>
              <p>
                He added that wholesale brokers "understand these unique risks thoroughly and know which markets
                have the appetite, capacity and expertise to address them." When the association for the entire
                wholesale channel talks like that, access on its own isn't the product anymore.
              </p>
            </Section>

            <Section title="What agencies say about themselves">
              <p>
                Now put that next to the 2026 Agency Universe Study from the Big "I" and Future One. It came out
                on 24 September, with 1,376 responses. Three numbers from it:
              </p>
              <ul className="space-y-3">
                <Bullet>
                  Average agency marketing budget is <B>$20,600 in 2026</B>. Two years ago it was <B>$14,300</B>.
                </Bullet>
                <Bullet>
                  <B>46% of agencies now use AI, up from 15%.</B> Of those, the most common use is{" "}
                  <B>generating marketing content (49%)</B>, ahead of coverage form analysis (43%) and contract
                  review (35%).
                </Bullet>
                <Bullet>
                  <B>57% say there's a significant need to train CSRs and producers to sell on value rather than price.</B>
                </Bullet>
              </ul>
              <p>
                Other surveys put individual use even higher. In J.D. Power's study, fielded this summer, 67% of
                independent agents said they use AI tools.
              </p>
              <p>
                Budgets are going up. Writing costs almost nothing. And more than half the channel says its own
                people struggle to sell on anything but price. Those three don't sit well together.
              </p>
              <p>
                The study also shows where the marketing money goes. Social and digital first, then Google
                Business, SEO and websites. Every one of those is a way to get something out there. None of them
                helps you decide what that something should be.
              </p>
            </Section>

            <Section title="Production, paperwork, placement">
              <p>Each of these used to be a reason someone picked one firm over another, so let's go one by one.</p>
              <p>
                <B>Production</B> is the writing. Posts, newsletters, landing pages. A language model does it now
                for next to nothing, and often better than a busy team does on a Friday afternoon. But it does it
                for your competitors too, at the same quality, on the same day.
              </p>
              <p>
                <B>Paperwork</B> is rekeying, policy checking, commission reconciliation, renewal quotes. Being
                faster than the agency down the street used to be something clients noticed. When that speed
                comes from a platform any of the roughly 37,000 independent agencies can buy, it isn't really
                yours.
              </p>
              <p>
                <B>Placement</B> is knowing which markets exist and getting the account in front of them. For
                wholesalers that was the edge for a long time. A rater that reaches 20 markets in one go doesn't
                kill that edge, but it turns a good part of it into a utility.
              </p>
              <p>
                I don't think any of this is bad news. Most of what's being automated is slow, repetitive work,
                and nobody will miss it. The catch is that everyone loses it at the same time. When producing,
                processing and placing stop being scarce, judgment is what's left. And judgment only wins business
                when someone else understands it well enough to repeat it.
              </p>
            </Section>

            <Section title="Six weeks later, you can measure it">
              <p>In October, "placement is getting cheap" was an argument. By November it was in the quarterly results.</p>
              <p>
                ALIRT's annual surplus lines report, published on 4 November, put it in one line. Surplus lines
                premium grew about <B>187% across the 2018 to 2025 hard market</B>. Through the first half of 2026
                it was growing at an annualized <B>2.8%</B>, the same pace as the rest of property and casualty.
                For the first time in nearly a decade, the specialty market isn't outgrowing everything else.
              </p>
              <p>
                Then Skyward Specialty reported its third quarter. Submissions to its E&amp;S property unit were up{" "}
                <B>60%</B>. Its hit ratio was down by <B>about a third</B>. Its average premium was down{" "}
                <B>about 20%</B>. James River said its own submissions were up 8% while its E&amp;S premium fell
                19%.
              </p>
              <p>
                More deals, fewer wins, less money per win. That's what a soft market looks like from the
                underwriter's chair.
              </p>
              <p>
                Why it's happening depends on who you ask. Brown &amp; Brown says admitted carriers are taking back
                the cleaner commercial risks. AIG, which owns the largest E&amp;S operation in the country, says
                it hasn't seen that at any real scale. Its CEO, Eric Andersen, put the pressure down to something
                else:
              </p>
              <Quote>"new entrants and excess capacity have intensified competition in our Lexington business."</Quote>
              <p>
                You could see that capacity arrive in real time. In November, Pinion, a new Barings-backed
                carrier, got approval to buy a U.S. surplus lines company specifically to give MGAs capacity. Its
                U.S. CEO, Gary Maier, described the offer as "a materially better experience for MGAs." Capacity
                is now marketing itself, which tells you how much of it is looking for a home.
              </p>
              <p>
                Both explanations end in the same place. Markets got easier to reach, so being able to reach them
                is worth less. When everyone is seeing more of the same business, the question is why any one
                firm gets the bind.
              </p>
            </Section>

            <Section title="Why AI makes everyone sound the same">
              <p>
                A language model writes the most likely next sentence. Ask it for a broker's "about us" page and
                you get the most likely broker's "about us" page, built from the words the category already uses.
                Trusted partner. Tailored solutions. Decades of combined experience. It reads fine. It's even
                accurate. It also describes every other firm in your city.
              </p>
              <p>
                So when a whole channel starts writing with AI before each firm has decided what it stands for,
                the channel doesn't just stay the same. It gets more alike. The writing gets better and the firms
                get harder to tell apart.
              </p>
              <p>
                There's a newer side to this, and it moved fast this fall. People now ask AI which agency to call.
                About 3 in 10 auto and home customers already use AI somewhere in researching, buying or
                servicing insurance, according to J.D. Power. A Conductor study of 3.6 million insurance-brand
                citations found that half of Google's AI Overview citations came from pages outside the top 10
                search results, and no single brand dominated.
              </p>
              <p>
                That's good news for a smaller firm, with one condition. The answer gets pieced together from
                what's been said about you in public, over and over. If your firm describes itself five different
                ways across the website, LinkedIn and your producers' pitches, the assistant has nothing stable to
                repeat. In the 2026 Agency Universe Study, only 13% of agencies list AI search among their top
                marketing priorities, against 24% for SEO. Casey Rotary, quoted in IA Magazine, put it simply:
              </p>
              <Quote>"you do not have to be a household name to get cited in an AI recommendation."</Quote>
              <p>You do have to be clear, though.</p>
              <p>
                I use AI every day, including on pieces like this one. Ask it to "write a blog about insurance
                marketing" and you'll get exactly the page I described above. What makes it useful is everything
                that has to exist before you type anything. In my case that's a positioning document I've
                rewritten more times than I'd like to admit, a homepage on its fourth version, a one-pager on its
                eleventh, a weekly market brief that decides which numbers are safe to quote, and a list of words
                I don't use. All of it argued over, rewritten and thrown out by a person first.
              </p>
              <p>The model is fast. The context took months. And the context is the part that's actually yours.</p>
            </Section>

            <Section title="Cheap content isn't free">
              <p>There's one more thing that changed since October, and it comes from inside insurance itself.</p>
              <p>
                When content costs nothing, people stop checking it. Joe Earle at C3 Risk and Insurance Services
                told Insurance Business that businesses increasingly skip graphic designers and some approval
                steps when they use AI for content. Insurance Business gave an example: an AI-made banner that
                changed a student's race in the image. One picture like that can touch employment practices,
                D&amp;O, media liability and cyber all at once.
              </p>
              <p>
                And plenty of businesses assume their cyber policy has it covered. Jennifer Wilson at WTW was blunt
                about that:
              </p>
              <Quote>"AI is a technology. AI is the tool. It's not the peril."</Quote>
              <p>
                The market is responding. A Coalition underwriting executive wrote in November that more than 60
                property and casualty insurance groups have filed AI exclusions. And from 1 January 2027, Cowbell
                will sell a standalone AI liability policy whose triggers include an AI tool producing inaccurate
                output and infringing someone's copyright or trademark.
              </p>
              <p>
                I'm not going to tell you what to buy. That's your broker's job, and it's a conversation worth
                having. My point is simpler. When insurers start writing exclusions and new policies around
                something, they're telling you what they think it costs when it goes wrong. Cheap content has a
                price. It just doesn't show up on the invoice.
              </p>
            </Section>

            <Section title="Where this leaves a wholesaler or an MGA">
              <p>There's still real money moving behind specialist expertise.</p>
              <p>
                According to WSIA, surplus lines premium grew <B>10.4% in 2025, while the broader market grew 5.1%</B>.
                Wholesale brokers <B>without binding authority handled about 45% of surplus lines premium</B> that
                year, so nearly half the segment runs through firms whose whole job is placement judgment. And on
                30 September, AXA XL said it's moving its U.S. E&amp;S business onto a new carrier that will work
                only with wholesale brokers, writing new casualty business from early 2027.
              </p>
              <p>
                That's a lot of capital betting on specialist judgment. The problem is that judgment doesn't show
                until someone puts it into words. A retail agent with 20 quotes on one screen still has to decide
                who to call when a risk is actually hard. That call usually goes to a name they remember, with a
                reason they can repeat to their own client.
              </p>
              <p>
                "Good markets, very responsive" is something they'd say about a dozen firms. A specific reason is
                the one they remember.
              </p>
              <p>
                Some of the biggest firms are already saying this out loud. Scott Davis, who runs national
                specialties at EPIC, a $1.4 billion broker, put it in one sentence:
              </p>
              <Quote>"We're not all things to all people, but where we are specialized, our strategy is to get deeper."</Quote>
              <p>
                If a firm that size thinks it needs to say what it isn't, a firm a fraction of the size needs it
                even more.
              </p>
              <p>
                The soft market makes all of this more urgent, not less. As I wrote in{" "}
                <Link to="/insights/renewal-book-2027" className="text-brand-orange hover:underline font-semibold">
                  How far will your renewal book take you in 2027?
                </Link>
                , once rate stops doing the work, growth has to come out of someone else's book. With more
                submissions chasing fewer wins, a firm that's easy to describe starts ahead of one that's simply
                good.
              </p>
            </Section>

            <Section title="Three questions you can ask this week">
              <p>You don't need a workshop for these.</p>
              <ol className="space-y-3">
                <Bullet mark="1.">
                  <B>Can three of your producers describe the firm in one sentence, and is it the same sentence?</B>{" "}
                  If you get three versions, so does your market, and so does every AI assistant reading about you.
                </Bullet>
                <Bullet mark="2.">
                  <B>
                    If a retail agent compared you with two competitors, what would they say is different, in their
                    own words?
                  </B>{" "}
                  "Responsive" and "good markets" don't count. That's the category talking, not you.
                </Bullet>
                <Bullet mark="3.">
                  <B>What do you say no to?</B> If nobody can name the accounts, classes or clients you turn down,
                  the firm hasn't really decided what it's for.
                </Bullet>
              </ol>
              <p>
                If the answers come easily, AI will help you say it louder, faster and more consistently. That's
                what it's good at. If they don't, it'll help you sound like everyone else, just quicker.
              </p>
            </Section>

            <Section title="The part the tools can't do">
              <p>
                None of this is an argument against the tools. Use them. They take a lot of slow work off your
                plate, and I wouldn't go back.
              </p>
              <p>
                But everyone has them now. What you say, who you're for and what you won't do is still a decision
                only you can make. It's the one thing here that hasn't gotten any cheaper.
              </p>
              <p>Most brands don't fail, they blur.</p>
              <p>
                <B>Content got cheap. Placement got cheap. Clarity didn't.</B>
              </p>
            </Section>
          </div>
          {/* FAQ BLOCK */}
          <section className="bg-white rounded-2xl border border-slate-300 p-6 sm:p-10 space-y-8 shadow-sm my-12">
            <div className="border-b border-slate-200 pb-4">
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-teal">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="space-y-6 text-xs sm:text-sm">
              {FAQ.map(({ q, a }, i) => (
                <div key={q} className={i === 0 ? "space-y-2" : "space-y-2 border-t border-slate-100 pt-5"}>
                  <h3 className="font-bold text-base text-brand-dark">{q}</h3>
                  <p className="text-slate-600 leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </section>
          {/* DISCLAIMER */}
          <div className="bg-white rounded-2xl border-l-4 border-brand-terracotta p-5 sm:p-7 space-y-2.5">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-terracotta block">
              Important
            </span>{" "}
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              This article is published for general information and marketing purposes. It is not financial,
              legal, actuarial, underwriting, regulatory, or investment advice, and it is not a substitute for
              advice from a professional who knows your situation. Orange Banana is a brand and marketing
              practice, not an insurance broker, agent, carrier, or licensed adviser.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Figures are attributed to the sources listed and were reported as stated at the date of
              publication. We do not independently verify them, markets move, and a number that was correct
              then may not be correct now. Go to the original source before relying on any of it. See our{" "}
              <Link to="/terms" className="text-brand-orange hover:underline font-semibold text-center">
                Terms of Use
              </Link>
              .
            </p>
          </div>
          {/* AUTHOR LINE */}
          <div className="pt-4 border-t border-slate-300 text-xs sm:text-sm text-slate-500 font-mono leading-relaxed">
            Written from nearly a decade inside insurance marketing, including eight years at an insurance KPO
            serving U.S. carriers, MGAs and brokers, and time building the marketing function at a Bermuda and
            London based specialty MGU.
          </div>
          {/* SOURCES */}
          <div className="bg-white rounded-2xl border border-slate-300 p-6 sm:p-8 space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">Sources</h2>
            <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
              <li>
                Agency marketing budgets, AI use, spending categories and value selling: 2026 Agency Universe
                Study, Big "I" and Future One, as reported by Insurance Journal and IA Magazine.
              </li>
              <li>
                Epic Conductor figures and the Ivans rekeying survey: Applied Systems at Applied Net 2026, as
                reported by Insurance Business. These are Applied's own launch claims, with no published
                methodology.
              </li>
              <li>
                XPT Specialty AI tools and Tom Ruggieri quote: XPT Specialty announcement, 1 October 2026.
                Performance claims are XPT's own.
              </li>
              <li>
                Surplus lines growth in 2025, wholesale share of premium, Brady Kelley quotes and the AXA XL
                wholesale-only carrier: WSIA figures and Insurance Business reporting, September 2026.
              </li>
              <li>Hard market growth and 2026 slowdown: ALIRT U.S. Surplus Lines Overview, November 2026.</li>
              <li>
                Submissions, hit ratio and premium: Skyward Specialty and James River third quarter 2026 results.
                Eric Andersen quote: AIG third quarter 2026 earnings call. Admitted carrier comment: Brown &amp;
                Brown third quarter 2026 earnings call.
              </li>
              <li>Pinion and MGA capacity: Insurance Journal, November 2026.</li>
              <li>
                Agent and consumer AI use, AI search citations and marketing priorities, Casey Rotary quote: J.D.
                Power, Conductor and IA Magazine, November 2026.
              </li>
              <li>
                AI content and coverage, Joe Earle and Jennifer Wilson: Insurance Business, October 2026. AI
                exclusions and Cowbell's AI liability policy: Insurance Journal, November 2026.
              </li>
              <li>Scott Davis quote and EPIC revenue: Insurance Business, November 2026.</li>
            </ul>
          </div>
          {/* ARTICLE CLOSING CTA */}
          <div className="axios-card axios-card-orange bg-brand-dark text-white p-8 sm:p-12 rounded-2xl border border-brand-taupe/40 text-center space-y-6">
            <div className="space-y-3 max-w-xl mx-auto">
              <h2 className="text-2xl sm:text-4xl font-extrabold">
                Can three of your producers say it in the same sentence?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base">Thirty minutes, no deck, no obligation.</p>
            </div>
            <div className="flex justify-center pt-2">
              <Link
                to="/start-a-conversation"
                className="px-8 py-4 rounded-full bg-brand-orange text-white font-bold text-sm sm:text-base hover:bg-white hover:text-brand-dark transition-all shadow-xl flex items-center gap-3 text-center"
              >
                Start a conversation <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
