import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import image1 from "./instagram/image1.png";
import image2 from "./instagram/image2.png";
import image3 from "./instagram/image3.png";
import image4 from "./instagram/image4.png";
import image5 from "./instagram/image5.png";
import image6 from "./instagram/image6.png";
import image7 from "./instagram/image7.png";
import image8 from "./instagram/image8.png";
import image9 from "./instagram/image9.png";
import image10 from "./instagram/image10.png";
import image11 from "./instagram/image11.png";
import image12 from "./instagram/image12.png";
import image13 from "./instagram/image13.png";
import image14 from "./instagram/image14.png";
import image15 from "./instagram/image15.png";
import image16 from "./instagram/image16.png";
import image17 from "./instagram/image17.png";
import image18 from "./instagram/image18.png";
import image19 from "./instagram/image19.png";
import galleryBanner from '../../assets/gallery.jpg';

import newsletter202510 from "./newsletter/2025-10.png";
import newsletter202511 from "./newsletter/2025-11.jpg";
import newsletter202512 from "./newsletter/2025-12.png";

import newsletter202601 from "./newsletter/2026-01.png";
import newsletter202602 from "./newsletter/2026-02.png";
import newsletter202603 from "./newsletter/2026-03.png";
import newsletter202604 from "./newsletter/2026-04.jpg";
import newsletter202605 from "./newsletter/2026-05.jpg";
import newsletter202606 from "./newsletter/2026-06.jpg";
import newsletter202607 from "./newsletter/2026-07.jpg";
import newsletter202608 from "./newsletter/2026-08.jpg";
import newsletter202609 from "./newsletter/2026-09.jpg";
import newsletter202610 from "./newsletter/2026-10.jpg";
import newsletter202611 from "./newsletter/2026-11.png";
/* ==========================================
   GALLERY SETTINGS
========================================== */

// Private staging website ke liye true kar sakti hain.
// Live website par false rakhein.
const FORCE_STAGING_PREVIEW = false;

const isLocalHost =
  typeof window !== "undefined" &&
  ["localhost", "127.0.0.1", "[::1]"].includes(
    window.location.hostname
  );

const isDevelopment = (() => {
  try {
    return process.env.NODE_ENV === "development";
  } catch {
    return false;
  }
})();

const PREVIEW_MODE =
  FORCE_STAGING_PREVIEW ||
  isLocalHost ||
  isDevelopment;

const BASE = (() => {
  try {
    return process.env.PUBLIC_URL || "";
  } catch {
    return "";
  }
})();

const assetPath = (folder, file) =>
  `${BASE.replace(/\/$/, "")}/gallery/${folder}/${file}`;

// Gallery hero image add karne ke liye URL yaha set karein.
const GALLERY_HERO = "";

/* ==========================================
   INSTAGRAM POST DATA
========================================== */

const makePost = (
  id,
  year,
  title,
  imageNumbers,
  caption,
  extra = {}
) => ({
  id,
  year,
  title,
  images: imageNumbers.map((file) =>
  typeof file === "number"
    ? assetPath("instagram", `image${file}.jpg`)
    : file
),
  caption: caption.trim().split("\n"),
  instagramUrl: "",
  approved: false,
  needsCaptionReview: false,
  ...extra,
});

const instagramPosts = [

  makePost(
    "employee-data-privacy-workshops",
    2025,
    "Personalised Data Privacy Workshops",
    [image1],
    `Employees are the guardians of personal data who interact with information each day.
Sometimes, we're just doing our jobs, not really giving much thought to personal data processing. Therefore, crafting personalised data privacy workshops for your organisation/each department brings a microscopic focus to your current data handling processes and helps you to evaluate the changes you may need to explore in keeping with data protection laws and those that apply to your industry.
The more we explore a sense of awareness, the more we are able to adopt and integrate impactful changes.`,

  ),

  makePost(
    "venice-privacy-symposium",
    2025,
    "Privacy and Data Governance Symposium, Venice",
    [image2],
    `In May, I had the honour of participating in the Privacy and Data Governance Symposium in Venice, Italy, which was a transformative experience that brought together global regulators, privacy experts, and tech leaders to engage in cross-border dialogue on data protection. As a session chair and scientific reviewer, I was immersed in discussions on AI governance, cybersecurity, compliance, and the evolving global regulatory landscape.
A clear message echoed throughout the Symposium: privacy has moved from being a niche legal concern to a central pillar of digital development. From live breach simulations to debates on synthetic data and cross-border data flows, the event emphasized that privacy frameworks must be agile, inclusive, and prepared for the realities of a rapidly evolving digital economy.
Artificial Intelligence emerged as a dominant theme, highlighting both its transformative potential and its ethical challenges. Experts stressed the urgent need for international cooperation to ensure AI innovation aligns with human rights and data protection.
As a Caribbean representative, I saw the opportunity for Jamaica to help shape global privacy standards through proactive participation, policy innovation, and partnerships. The Symposium underscored that privacy is no longer the responsibility of one sector but it requires collaboration across governments, industries, and civil society.
As Jamaica advances its data governance journey, the lessons from Venice remind us that courage, global engagement, and strategic foresight are essential to building a resilient, privacy-driven future.`
  ),

  makePost(
    "venice-symposium-reflections",
    2025,
    "Reflections from the Venice Privacy Symposium",
    [image3],
    `As I reflect on the snapshots from the Privacy Symposium recently held in Venice, I'm still trying to resonate with the pages of notes and lessons I've learnt. The lesson: Data Privacy is a global and ongoing exploration.`
  ),

  makePost(
    "mohw-ict-week",
    2025,
    "Ministry of Health and Wellness ICT Week",
    [image4],
    `I am honoured to have been invited as a guest speaker at the Ministry of Health and Wellness ICT Week 2025, under the theme: CTRL+ALT+WORK: Rebooting the Workplace with ICT.
I had the opportunity to explore data privacy in the modern workplace, shedding light on how organisations can protect personal data, while embracing digital transformation. It was inspiring to share the stage with other dynamic speakers who tackled AI in HEALTH and Cybersecurity, two equally critical pillars in reshaping how we work, care and innovate in today's ICT-driven environment.
Grateful to MOHW for creating spaces for these timely conversations and for recognising that privacy, security and technology must go hand in hand to build trust in our evolving digital workplaces.`
  ),

  makePost(
    "public-sector-data-privacy",
    2025,
    "Strengthening Data Privacy in the Public Sector",
    [image5],
    `Strengthening data privacy in the public sector is more critical than ever.
UCI had the privilege of engaging with members of Jamaica’s public sector to explore the challenges and opportunities in protecting personal data. Alongside my colleague, I shared practical strategies and sparked important conversations on how public institutions can align with data protection standards while delivering trusted services to citizens.
These discussions come at a crucial time, as the public sector has faced significant data breaches and cybersecurity attacks exposing huge volumes of sensitive personal data belonging to thousands of data subjects. The risks are real, and they underscore the urgent need for robust privacy and security frameworks.`
  ),

  makePost(
    "ucc-research-conference",
    2025,
    "UCC Annual Research Conference",
    [image6],
    `The University of the Commonwealth Caribbean recently held its 9th Annual Research Conference under the theme, 'Living and Working with Artificial Intelligence.' The event brought together global researchers who shared deep insights on AI in health and education, from its role in diagnostics and patient care, to transforming teaching and learning while safeguarding ethics and equity.
Students also showcased impressive machine learning innovations, proving the next generation is ready to push boundaries with practical, context-sensitive solutions.
I was honored to present my paper
'Surveillance Capitalism in the Era of AI: Who Owns Our Digital Identity?' This is a concept coined by Havard Professor, Shoshanna Zuboff. I examined how AI intensifies data extraction, the risks of identity being controlled by big tech, and why stronger governance and digital sovereignty are urgently needed.
The conference reinforced one truth: research is critical to shaping policies and raising awareness on AI and data privacy to ensure technology serves people, not the other way around.`
  ),

  makePost(
    "career-tuesdays",
    2025,
    "Career Tuesdays with Radio Jamaica",
    [image7],
    `I was honored to be invited into the Radio Jamaica studio for Career Tuesdays with Dahlia Harris and Christopher “Johnny” Daley.
Dahlia was a gracious, probing interviewer, the conversation felt effortless and genuine from start to finish.
During the discussion, I reflected on my career journey and shared some of the lessons I’ve learned along the way:
-Do what you believe in. Whatever path you choose, it will come with challenges.
-God prepares you. Every experience, good or bad, plays a role in your development.
-Make an impact. Always seek ways to add value in whatever you do.
-It’s a journey, not a straight line. You might change jobs, migrate, switch careers, or find yourself not exactly where you hoped, but trust that all your experiences contribute to God’s master plan.
Thank you, Dahlia and Johnny, for the platform and meaningful conversation. I pray that my story encourages someone else to lean into the process, even when the path isn’t clear.`
  ),

  makePost(
    "unesco-partnership",
    2025,
    "UCI and JNC-UNESCO Partnership",
    [image8],
    `UCI and the Jamaica National Commission for UNESCO stand together to strengthen data privacy awareness through training and education, building resilience in a world where information is our most valuable resource.
As we weather this hurricane season, may we also strengthen our digital and personal defences, protecting what truly matters: people, privacy, and progress.
Applauding JNC-UNESCO's Secretary General for this partnership.`
  ),

  makePost(
    "sme-data-protection-workshop",
    2025,
    "SME Data Protection Workshop",
    [image9],
    `What an incredible day at our SME Data Protection Workshop! 🌟
Thank you to everyone who joined us and helped make the event such a meaningful and impactful experience.
These snapshots capture just a few moments from a day filled with learning, collaboration, and powerful insights on strengthening data protection within our SME community.
A special thank-you to our guest speaker, Najuequa Barnes, for delivering an engaging and inspiring session that truly resonated with everyone. 🙌
We appreciate your support and look forward to continuing this journey toward safer, smarter data practices for all SMEs.`
  ),

  makePost(
    "alevs-data-privacy-workshop",
    2025,
    "ALEVS Data Privacy Workshop",
    [image10],
    `Data privacy only works when it makes sense in real life, not just on paper.
Data privacy truly comes alive when theory meets practice.
`
  ),

  makePost(
    "data-privacy-week-school-tour",
    2026,
    "Data Privacy Week School Tour",
    [image11],
    `It's Data Privacy Week!
Proud to partner with the Office of the Information Commissioner on its School Tour Initiative!
We recently visited @ardenneoptima Ardenne High School and @stjagoonline Jago High School, engaging students through fun, interactive activities on “Your Data, Your Power: Staying Safe in the Digital World.”
From skits to songs and poems, students solved real-life privacy challenges with creativity and confidence.
There’s no better place to start than with our youth; empowering them early builds a safer digital future.`
  ),

  makePost(
    "dbj-data-privacy-week",
    2026,
    "Development Bank of Jamaica Data Privacy Week",
    [image12],
    `I was honoured to be invited as a guest speaker for @dbjamaica Data Privacy Week, under the global theme “Taking Control of Your Data.”
With DBJ’s critical mandate in advancing Jamaica’s business and economic development, the session focused on data privacy in practice, exploring how each department plays a role in secure personal data processing, and how organisations can responsibly manage data across partners and stakeholders within an interconnected ecosystem.
The discussions reinforced an important truth:
data privacy is not just a legal requirement, it is a governance, trust, and accountability issue.
I commend DBJ for its leadership in embedding data protection into its organisational culture and for recognising that strong privacy practices are essential to sustainable development, innovation, and stakeholder confidence.
Grateful for the opportunity to contribute to this important conversation and to support institutions that are taking meaningful steps toward stronger data protection frameworks.`
  ),

  makePost(
    "mfaft-data-privacy-session",
    2026,
    "Data Privacy Awareness for Diplomacy",
    [image13],
    `Honoured to be invited by the Ministry of Foreign Affairs and Foreign Trade @mfaftja as a guest speaker to facilitate a Data Privacy Awareness Session for local staff and members of Jamaica’s overseas missions.
This engagement was especially meaningful given the Ministry’s critical role in shaping Jamaica’s foreign policy, managing international partnerships, and representing our national interests globally. In today’s digital world, data privacy is a key pillar of modern diplomacy, supporting trust, secure cross-border information sharing, and strong international relationships.
We explored how responsible data protection practices help safeguard sensitive diplomatic and personal information, strengthen Jamaica’s credibility on the global stage, and reinforce trust with international partners.
I commend the Ministry for its proactive leadership in advancing data privacy and building capacity across its local and overseas teams. Proud to support Jamaica’s continued leadership in privacy, trust, and good governance.`
  ),

  makePost(
    "real-estate-valuation-fieldwork",
    2026,
    "Data Privacy in Practice: Fieldwork",
    [image14],
    `Recently, I stepped out of the boardroom and into the field for some hands-on immersion work with one of UCI’s clients, a Real Estate Valuation Surveyor.
And let me tell you… I had SO much fun! 😄
From measuring structures and observing site conditions, to understanding how property data is collected, recorded, and verified, it was an eye-opening experience.
But here’s what stood out most: Data privacy is practical.
It’s not just policies, audits, and frameworks.
It lives in:
-Field notes that contain client names and property details
-Measurements linked to ownership records
-Site photographs with identifiable information
-Valuation reports that contain financial and asset data
Every measurement, every note, every image is personal data or commercially sensitive information that must be handled securely.
Standing there in the field, notebook in hand, I was reminded that compliance doesn’t begin in the office, it begins at the point of data collection.
And that’s the beauty of immersion.
You can’t build a strong data protection framework unless you understand how the industry actually operates.
Thank you to our client for allowing me to experience the practical side of valuation surveying. I left with muddy shoes, new knowledge, and an even deeper appreciation for how governance meets reality.`
  ),

  makePost(
    "janaac-data-privacy-workshops",
    2026,
    "JANAAC Data Privacy Workshops",
    [image15],
    `Last week, UCI had the privilege of delivering tailored data privacy workshops for the team at Jamaica National Agency for Accreditation (JANAAC Global Accreditation). As Jamaica’s national accreditation body serving 11 Caribbean islands, JANAAC handles highly sensitive business and technical data across laboratories, inspection bodies, and certification entities. Strong governance isn’t optional, it’s essential.
Our sessions moved beyond theory into real-world application across audits, assessments, records management, and cross-border data transfers, reinforcing that data privacy is not separate from accreditation integrity, it is central to it. By embedding accountability, confidentiality, and risk-based thinking into daily operations, JANAAC continues to strengthen trust, credibility, and international confidence in its mandate.
Excellence in accreditation begins with excellence in data protection.
We commend JANAAC for embracing this very important journey by integrating data privacy as part of its strategic direction.`,
    {
      needsCaptionReview: true,
    }
  ),

  makePost(
    "uwi-law-pageant",
    2026,
    "UWI Mona Law Pageant",
    [image16],
    `UCI was delighted to be a sponsor of the Mr. and Ms. Law Pageant at the Faculty of Law, UWI Mona, where we proudly presented a special sash, Miss Data Protection.
This recognition highlights the growing importance of data privacy within the legal profession. As Jamaica continues to advance its data protection framework, future legal professionals must understand the critical role they will play in safeguarding personal information, promoting responsible data practices, and upholding trust in an increasingly digital society.
It was a pleasure to be present alongside UCI’s Deputy Managing Director, Mr. Charmon Cushnie, supporting an initiative that connects law, leadership, and data protection awareness. Congratulations to the recipient of the sash and to all the participants who showcased excellence, confidence, and intellect.
At UCI, we believe that building a culture of data protection starts with empowering the next generation.`
  ),

  makePost(
    "diaspora-conference",
    2026,
    "Diaspora Conference 2026",
    [image17],
    `Curiosity, innovation, meaningful conversations and plenty of great connections.
That was our experience at the recent Diaspora Conference, where United Consulting International Limited and The AI Transformation Partner proudly exhibited and connected with so many amazing people.
Our booth became a space for exciting discussions around Artificial Intelligence and data privacy Data Privacy, with many visitors asking important questions about how AI can transform businesses while still protecting trust, security, and personal data.
We loved sharing insights, learning from others, and connecting with fellow exhibitors across diverse industries throughout the diaspora.
One thing became very clear: the future is being built now and responsible innovation will shape it.
Thank you to everyone who stopped by, connected, and made this experience so memorable.
✨ Conversations that matter.
✨ Connections that inspire.
✨ Innovation with purpose.`
  ),

  makePost(
    "risk-assessment",
    2026,
    "Risk Assessment and Data Privacy",
    [image18],
    `Not every risk is equal, and that's why risk assessment is at the heart of effective data privacy.
With limited resources, organisations can't do everything at once. The key is knowing where the greatest risks exist and focusing time, people, and investment where they'll have the biggest impact.
Our Director of Risk & Advisory and Actuarial Consultant, Mr. Cleveland Barnes, shared why understanding risk is the foundation of smarter governance, stronger privacy, and better decision-making.
Don't just protect data, prioritise what matters most.`
  ),

  makePost(
    "risk-in-business-processes",
    2026,
    "Risk in Real-World Business Processes",
    [image19],
    `Risk doesn't live in policies. Risk lives within business processes.
The best governance decisions aren't made from behind a desk, they're made by understanding how organisations operate in the real world.
This week, members of the UCI team were in the field, observing operations firsthand, engaging with stakeholders, and gaining the insights needed to build governance frameworks that are practical, effective, and built for the realities of business.
Whether it's Data Privacy, AI Governance, Cybersecurity, or Enterprise Risk Management, meaningful solutions begin with understanding people, processes, and technology. Great governance isn't just written.
It's experienced. It's tested. It's lived.
At UCI, we're committed to helping organisations build trust, strengthen resilience, and innovate with confidence.`
  ),

];

/* ==========================================
   NEWSLETTER ARCHIVE
========================================== */

const datedNewsletters = [

  {
    id: "2025-10",
    month: "October 2025",
    title: "In the Wake of Hurricane Melissa: A Call to Compassion, Community, and Rebuilding",
    preview: newsletter202510,
    campaignUrl: "",
  },

  {
    id: "2025-11",
    month: "November 2025",
    title: "Strengthening SME Resilience: Through Practical Data Privacy Engagement",
    preview: newsletter202511,
    campaignUrl: "",
  },

  {
    id: "2025-12",
    month: "December 2025",
    title: "From Fieldwork to Frameworks: Data Privacy Comes Alive at the UCI-ALEVS Workshop",
    preview: newsletter202512,
    campaignUrl: "",
  },

  {
    id: "2026-01",
    month: "January 2026",
    title: "Taking Control of Your Data: From Awareness to Action",
    preview: newsletter202601,
    campaignUrl: "",
  },

  {
    id: "2026-02",
    month: "February 2026",
    title: "Data Privacy & Diplomacy: Strengthening Jamaica’s Global Footprint",
    preview: newsletter202602,
    campaignUrl: "",
  },

  {
    id: "2026-03",
    month: "March 2026",
    title: "Empowering the Next Generation: Cyberbullying Awareness at Edith Dalton James High School",
    preview: newsletter202603,
    campaignUrl: "",
  },

  {
    id: "2026-04",
    month: "April 2026",
    title: "Conference Spotlight: Advancing AI, Privacy, and Regulatory Integrity in the Caribbean",
    preview: newsletter202604,
    campaignUrl: "",
  },

  {
    id: "2026-05",
    month: "May 2026",
    title: "From Policy to Practice: Why Organisational Privacy Sensitisation Matters",
    preview: newsletter202605,
    campaignUrl: "",
  },

  {
    id: "2026-06",
    month: "June 2026",
    title: "From Privacy to Possibility: UCI and The AI Transformation Partner at the Diaspora Conference 2026",
    preview: newsletter202606,
    campaignUrl: "",
  },

  {
    id: "2026-07",
    month: "July 2026",
    title: "Privacy in Practice: Why Walking the Ground Matters",
    preview: newsletter202607,
    campaignUrl: "",
  },

  {
    id: "2026-08",
    month: "August 2026",
    title: "Beyond Compliance: What Jamaica’s Proposed NPO Framework Teaches Us About Risk-Based Governance",
    preview: newsletter202608,
    campaignUrl: "",
  },

  {
    id: "2026-09",
    month: "September 2026",
    title: "Governance, Innovation & the Cost of Getting Privacy Wrong",
    preview: newsletter202609,
    campaignUrl: "",
  },

  {
    id: "2026-10",
    month: "October 2026",
    title: "Spotlight: JANAAC Puts Privacy at the Heart of Strategy",
    preview: newsletter202610,
    campaignUrl: "",
  },

 {
  id: "2026-11",
  month: "November 2026",
  title: "A Month of Learning, Leadership & Practical Governance",
  preview: newsletter202611,
  campaignUrl: "",
},
].map((issue) => ({
  ...issue,
  preview: issue.preview || assetPath(
    "newsletters",
    `${issue.id}.webp`
  ),
  campaignUrl: issue.campaignUrl || "",
}));

/* ==========================================
   UNDATED NEWSLETTER FEATURES
========================================== */

const undatedFeatures = [

  {
    id: "cybersecurity-corner",
    title: "Cybersecurity Corner: Jamaica Is a Target. Are You Ready?",
    preview: assetPath(
      "newsletters",
      "cybersecurity-corner.jpg"
    ),
    campaignUrl: "",
    approved: false,
  },

  {
    id: "ucc-research-feature",
    title: "Reflecting on UCC’s 9th Annual Research Conference.",
    preview: assetPath(
      "newsletters",
      "ucc-research-feature.jpg"
    ),
    campaignUrl: "",
    approved: false,
  },

];

/* ==========================================
   GALLERY TABS
========================================== */

const TABS = [

  {
    id: "instagram",
    label: "Instagram posts",
  },

  {
    id: "newsletters",
    label: "Newsletters",
  },

];

/* ==========================================
   URL VALIDATION
========================================== */

const isInstagramPermalink = (url) =>
  /^https:\/\/(?:www\.)?instagram\.com\/(?:p|reel|tv)\/[A-Za-z0-9_-]+\/?(?:\?.*)?$/.test(url || "") ||
  /^https:\/\/(?:www\.)?instagram\.com\/ucicooperate\/?(?:\?.*)?$/.test(url || "");

const isPublicCampaign = (url) =>
  /^https:\/\//i.test(url || "");

/* ==========================================
   IMAGE LOADING CHECK
   Prevent broken images and disappearing
   cards during local development.
========================================== */

const probeImage = (src) =>
  new Promise((resolve) => {

    const img = new Image();

    let settled = false;
    let timer;

    const finish = (ok) => {

      if (settled) return;

      settled = true;

      clearTimeout(timer);

      img.onload = null;
      img.onerror = null;

      resolve(ok ? src : null);

    };

    img.onload = () =>
      finish(
        img.naturalWidth > 0 &&
        img.naturalHeight > 0
      );

    img.onerror = () => finish(false);

    timer = setTimeout(
      () => finish(false),
      30000
    );

    img.src = src;

  });

/* Support multiple newsletter image formats */

const newsletterVariants = (src) => {

  if (!src) return [];

  const match = src.match(
    /\.(jpg|jpeg|png|webp)$/i
  );

  if (!match) return [src];

  const stem = src.slice(
    0,
    -match[0].length
  );

  return [

    ...new Set([

      src,

      ...["jpg", "jpeg", "png", "webp"].map(
        (extension) =>
          `${stem}.${extension}`
      ),

    ]),

  ];

};

/* ==========================================
   CHECKED MEDIA HOOK
========================================== */

const useCheckedMedia = (
  sources,
  firstOnly = false
) => {

  const sourceKey = JSON.stringify(sources);

  const [result, setResult] = useState({
    images: [],
    done: false,
  });

  useEffect(() => {

    let cancelled = false;

    const list = JSON.parse(sourceKey);

    setResult({
      images: [],
      done: false,
    });

    const load = async () => {

      let images = [];

      if (firstOnly) {

        for (const src of list) {

          if (cancelled) return;

          const found = await probeImage(src);

          if (found) {

            images = [found];

            break;

          }

        }

      } else {

        for (
          let index = 0;
          index < list.length;
          index += 1
        ) {

          if (cancelled) return;

          const found = await probeImage(
            list[index]
          );

          if (!found) continue;

          images = [found];

          if (!cancelled) {

            setResult({
              images,
              done: false,
            });

          }

          const remaining = await Promise.all(
            list
              .slice(index + 1)
              .map(probeImage)
          );

          images = [

            found,

            ...remaining.filter(Boolean),

          ];

          break;

        }

      }

      if (!cancelled) {

        setResult({
          images,
          done: true,
        });

      }

    };

    load();

    return () => {

      cancelled = true;

    };

  }, [sourceKey, firstOnly]);

  return result;

};

/* ==========================================
   EXTERNAL LINK
========================================== */

const ExternalLink = ({
  href,
  children,
  className,
  label,
}) => (

  <a
    href={href}
    className={className}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
  >

    {children}

  </a>

);

/* ==========================================
   IMAGE PLACEHOLDER
========================================== */

const MediaPlaceholder = ({
  category,
  day,
  loading,
  file,
}) => (

  <div
    className="uci-gallery-placeholder"
    role="status"
  >

    <span className="uci-gallery-placeholder-category">

      {category}

    </span>

    {day && (

      <span className="uci-gallery-placeholder-month">

        {day}

      </span>

    )}

    <span className="uci-gallery-placeholder-message">

      {loading
        ? "Loading image..."
        : "Image pending"}

    </span>

    {!loading &&
      PREVIEW_MODE &&
      file && (

      <span className="uci-gallery-placeholder-file">

        {file}

      </span>

    )}

  </div>

);

/* ==========================================
   INSTAGRAM POST CARD
========================================== */

const GalleryPostCard = ({ post, onStatus }) => {

  const { images, done } = useCheckedMedia(post.images);

  const [index, setIndex] = useState(0);
  const [displayErrors, setDisplayErrors] = useState([]);

  const available = images.filter(
    (src) => !displayErrors.includes(src)
  );

  const active = available.length
    ? index % available.length
    : 0;

  const current = available[active];

  const hasLink = isInstagramPermalink(
    post.instagramUrl
  );

  const ready = Boolean(current);

  useEffect(() => {

    onStatus(
      "instagram",
      post.id,
      done,
      ready
    );

  }, [onStatus, post.id, done, ready]);

  if (!PREVIEW_MODE && !current) {
    return null;
  }

  return (

    <article
      className={`uci-gallery-card uci-gallery-instagram-card ${
        hasLink && current ? "is-linked" : ""
      }`}
    >

      {/* Entire Card Instagram Link */}
 <a
    href="https://www.instagram.com/ucicooperate/"
    target="_blank"
    rel="noopener noreferrer"
    className="uci-instagram-card-link"
    aria-label="Visit UCI Instagram"
  />

      {/* Image */}

      <div className="uci-gallery-media">

        {current ? (

          <img
            key={current}
            src={current}
            alt={post.title}
            className="uci-gallery-image"
            decoding="async"
            onError={() => {

              setDisplayErrors((previous) => [
                ...previous,
                current,
              ]);

              setIndex(0);

            }}
          />

        ) : (

          <MediaPlaceholder
            category="Instagram post"
            loading={!done}
            file={post.images[0]?.split("/").pop()}
          />

        )}

        {/* Image Carousel */}

        {available.length > 1 && current && (

          <div className="uci-gallery-controls">

            <button
              type="button"
              aria-label="Previous image"
              onClick={() =>
                setIndex(
                  (active - 1 + available.length) %
                  available.length
                )
              }
            >
              ‹
            </button>

            <span>
              {active + 1} / {available.length}
            </span>

            <button
              type="button"
              aria-label="Next image"
              onClick={() =>
                setIndex(
                  (active + 1) % available.length
                )
              }
            >
              ›
            </button>

          </div>

        )}

      </div>

      {/* Original Instagram Caption */}

{(current || PREVIEW_MODE) && (
  <div className="uci-gallery-card-body">

    <span className="uci-gallery-meta">
      {post.year}
    </span>

    <div className="uci-instagram-original-caption">
      {post.caption.join("\n\n")}
    </div>

  </div>
)}

    </article>

  );

};


/* ==========================================
   NEWSLETTER CARD
========================================== */

const NewsletterCard = ({
  issue,
  onStatus,
}) => {

  const { images, done } = useCheckedMedia(
    newsletterVariants(issue.preview),
    true
  );

  const [broken, setBroken] = useState(false);

  const dialogRef = useRef(null);

  const scrollRef = useRef(null);

  const current = broken ? null : images[0];

  const ready = Boolean(current);


  useEffect(() => {

    onStatus(
      "newsletters",
      issue.id,
      done,
      ready
    );

  }, [
    onStatus,
    issue.id,
    done,
    ready,
  ]);


  /* Open Newsletter Popup */

  const openNewsletter = () => {

    const dialog = dialogRef.current;

    if (!current || !dialog || dialog.open) {
      return;
    }

    dialog.showModal();

    if (scrollRef.current) {

      scrollRef.current.scrollTop = 0;

      scrollRef.current.scrollLeft = 0;

    }

  };


  /* Close Newsletter Popup */

  const closeNewsletter = () => {

    if (dialogRef.current?.open) {

      dialogRef.current.close();

    }

  };


  /* Hide Missing Images on Production */

  if (!PREVIEW_MODE && !current) {

    return null;

  }


  return (

    <article className="uci-gallery-card uci-newsletter-card">

      {/* =================================
          NEWSLETTER THUMBNAIL
      ================================= */}

      <div className="uci-gallery-media">

        {current ? (

          <button
            type="button"
            className="uci-gallery-image-link uci-newsletter-thumbnail"
            onClick={openNewsletter}
            aria-label={`Preview newsletter: ${issue.title}`}
          >

            <img
              src={current}
              alt={`Privacy Pulse newsletter: ${issue.title}`}
              className="uci-gallery-image"
              decoding="async"
              onError={() => setBroken(true)}
            />

          </button>

        ) : (

          <MediaPlaceholder
            category="Privacy Pulse"
            day={issue.month || "Special feature"}
            loading={!done}
            file={issue.preview.split("/").pop()}
          />

        )}

      </div>


      {/* =================================
          EXISTING CARD CONTENT
      ================================= */}

      <div className="uci-gallery-card-body">

        {issue.month && (

          <span className="uci-gallery-meta">

            {issue.month}

          </span>

        )}

        <h5>

          {issue.title}

        </h5>


        {/* Read Newsletter Button */}

       <div className="uci-gallery-card-links">

  {isPublicCampaign(issue.campaignUrl) ? (

    <a
      href={issue.campaignUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="uci-newsletter-read-btn"
    >
      Read Newsletter
    </a>

  ) : (

    <button
      type="button"
      className="uci-newsletter-read-btn"
      onClick={openNewsletter}
      disabled={!current}
    >
      Read Newsletter
    </button>

  )}

</div>
      </div>


      {/* =================================
          NEWSLETTER POPUP
      ================================= */}

      {current && (

        <dialog
          ref={dialogRef}
          className="uci-newsletter-dialog"
          aria-labelledby={`newsletter-heading-${issue.id}`}
          onClick={(event) => {

            if (event.target === event.currentTarget) {

              closeNewsletter();

            }

          }}
        >

          {/* Popup Header */}

          <header className="uci-newsletter-dialog-header">

            <div>

              <span className="uci-gallery-meta">

                {issue.month ? `${issue.month} — ` : ""}

                Newsletter Image Preview

              </span>

              <h3 id={`newsletter-heading-${issue.id}`}>

                {issue.title}

              </h3>

            </div>


            {/* Close Button */}

            <button
              type="button"
              className="uci-newsletter-close"
              onClick={closeNewsletter}
              aria-label="Close newsletter preview"
            >

              &times;

            </button>

          </header>


          {/* Scrollable Full Newsletter Image */}

          <div
            ref={scrollRef}
            className="uci-newsletter-dialog-body"
            role="region"
            aria-label="Scrollable newsletter image"
            tabIndex={0}
          >

            <img
              src={current}
              className="uci-newsletter-full-image"
              alt={`Full newsletter image preview: ${issue.title}`}
              decoding="async"
            />

          </div>

        </dialog>

      )}

    </article>

  );

};

/* ==========================================
   MAIN GALLERY PAGE
========================================== */

const Gallery = () => {

  const [activeTab, setActiveTab] =
    useState("instagram");

  const [
    visitedNewsletters,
    setVisitedNewsletters,
  ] = useState(false);

  const [mediaStatus, setMediaStatus] =
    useState({

      instagram: {},

      newsletters: {},

    });

  const tabRefs = useRef([]);

  /* Image loading status */

  const reportStatus = useCallback(
    (category, id, done, ready) => {

      setMediaStatus((previous) => {

        const existing =
          previous[category][id];

        if (
          existing &&
          existing.done === done &&
          existing.ready === ready
        ) {

          return previous;

        }

        return {

          ...previous,

          [category]: {

            ...previous[category],

            [id]: {
              done,
              ready,
            },

          },

        };

      });

    },
    []
  );

  /* Tab selection */

  const selectTab = (id) => {

    setActiveTab(id);

    if (id === "newsletters") {

      setVisitedNewsletters(true);

    }

  };

  /* Keyboard accessibility */

  const handleTabKey = (
    event,
    index
  ) => {

    let next;

    if (event.key === "ArrowRight") {

      next =
        (index + 1) % TABS.length;

    } else if (event.key === "ArrowLeft") {

      next =
        (index - 1 + TABS.length) %
        TABS.length;

    } else if (event.key === "Home") {

      next = 0;

    } else if (event.key === "End") {

      next = TABS.length - 1;

    } else {

      return;

    }

    event.preventDefault();

    selectTab(TABS[next].id);

    tabRefs.current[next]?.focus();

  };

  /* Missing image status for production */

  const panelMessage = (
    category,
    items
  ) => {

    if (
      PREVIEW_MODE ||
      !items.length
    ) {

      return null;

    }

    const statuses = items.map(
      (item) =>
        mediaStatus[category][item.id]
    );

    if (
      statuses.some(
        (status) => status?.ready
      )
    ) {

      return null;

    }

    const allDone = statuses.every(
      (status) => status?.done
    );

    if (allDone) {

      return category === "instagram"
        ? "No approved Instagram images are available yet."
        : "No newsletter previews are available yet.";

    }

    return category === "instagram"
      ? "Loading Instagram images..."
      : "Loading newsletter previews...";

  };

  /* Client-selected Instagram posts */

  const posts = instagramPosts

    .filter(
      (post) =>
        PREVIEW_MODE ||
        (
          post.approved &&
          !post.needsCaptionReview
        )
    )

    .sort(
      (a, b) => b.year - a.year
    );

  /* Latest newsletters first */

  const newsletters = [

    ...datedNewsletters,

  ].sort(
    (a, b) =>
      b.id.localeCompare(a.id)
  );

  /* Undated features require approval */

  const features = undatedFeatures.filter(
    (issue) => issue.approved
  );

  return (

    <div className="uci-gallery-v3">

      {/* =================================
          GALLERY HERO
      ================================= */}

      {/* Gallery Hero Section */}

<section
  className="background_blog"
  aria-labelledby="uci-gallery-heading"
  style={{ backgroundImage: `url(${galleryBanner})` }}
>
  <div className="container blog_slider_head text-center">
    <h1 id="uci-gallery-heading" className="accent">
      Gallery
    </h1>
  </div>
</section>

      {/* =================================
          GALLERY SECTION
      ================================= */}

      <section className="uci-gallery-section">

        <div className="container uci-gallery-container">

          {/* Gallery Tabs */}

          <div
            className="uci-gallery-tabs"
            role="tablist"
            aria-label="Gallery categories"
          >

            {TABS.map((tab, index) => (

              <button
                key={tab.id}
                ref={(element) => {

                  tabRefs.current[index] =
                    element;

                }}
                type="button"
                role="tab"
                id={`uci-tab-${tab.id}`}
                aria-selected={
                  activeTab === tab.id
                }
                aria-controls={
                  `uci-panel-${tab.id}`
                }
                tabIndex={
                  activeTab === tab.id
                    ? 0
                    : -1
                }
                className={`uci-gallery-tab ${
                  activeTab === tab.id
                    ? "is-active"
                    : ""
                }`}
                onClick={() =>
                  selectTab(tab.id)
                }
                onKeyDown={(event) =>
                  handleTabKey(event, index)
                }
              >

                {tab.label}

              </button>

            ))}

          </div>

          {/* =================================
              INSTAGRAM POSTS TAB
          ================================= */}

          <div
            id="uci-panel-instagram"
            role="tabpanel"
            aria-labelledby="uci-tab-instagram"
            hidden={
              activeTab !== "instagram"
            }
            tabIndex={0}
          >

            {posts.length > 0 ? (

              <>

                {panelMessage(
                  "instagram",
                  posts
                ) && (

                  <p
                    className="uci-gallery-empty"
                    role="status"
                  >

                    {panelMessage(
                      "instagram",
                      posts
                    )}

                  </p>

                )}

                <div className="uci-gallery-grid">

                  {posts.map((post) => (

                    <GalleryPostCard
                      key={post.id}
                      post={post}
                      onStatus={reportStatus}
                    />

                  ))}

                </div>

              </>

            ) : (

              <p className="uci-gallery-empty">

                No approved Instagram posts
                are available yet.

              </p>

            )}

          </div>

          {/* =================================
              NEWSLETTERS TAB
          ================================= */}

          <div
            id="uci-panel-newsletters"
            role="tabpanel"
            aria-labelledby="uci-tab-newsletters"
            hidden={
              activeTab !== "newsletters"
            }
            tabIndex={0}
          >

            {visitedNewsletters && (

              <>

                {panelMessage(
                  "newsletters",
                  newsletters
                ) && (

                  <p
                    className="uci-gallery-empty"
                    role="status"
                  >

                    {panelMessage(
                      "newsletters",
                      newsletters
                    )}

                  </p>

                )}

                <div className="uci-gallery-grid">

                  {newsletters.map((issue) => (

                    <NewsletterCard
                      key={issue.id}
                      issue={issue}
                      onStatus={reportStatus}
                    />

                  ))}

                </div>

                {/* Separate Undated Features */}

                {features.length > 0 && (

                  <div
                    className="uci-gallery-features"
                    hidden={
                      !PREVIEW_MODE &&
                      !features.some(
                        (issue) =>
                          mediaStatus
                            .newsletters[
                              issue.id
                            ]?.ready
                      )
                    }
                  >

                    <h2>

                      Newsletter features

                    </h2>

                    <div className="uci-gallery-grid">

                      {features.map((issue) => (

                        <NewsletterCard
                          key={issue.id}
                          issue={issue}
                          onStatus={reportStatus}
                        />

                      ))}

                    </div>

                  </div>

                )}

              </>

            )}

          </div>

        </div>

      </section>

    </div>

  );

};

export default Gallery;