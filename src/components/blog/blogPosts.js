import blog1 from "../../assets/blog1.png";
import blog2 from "../../assets/blog2.png";
import blog3 from "../../assets/blog3.png";
import blog4 from "../../assets/blog4.png";
import blog5 from "../../assets/blog5.png";
import blog6 from "../../assets/blog6.png";
import blog7 from "../../assets/blog7.png";
import blog8 from "../../assets/blog8.png";
import blog9 from "../../assets/blog9.png";
import blog10 from "../../assets/blog10.png";
import blog11 from "../../assets/blog11.png";
import blog12 from "../../assets/blog12.png";

/* =========================================
   IMAGE SETTINGS
========================================= */

export const SHOW_DRAFT_IMAGES = true;

const featuredImages = [
  blog1,
  blog2,
  blog3,
  blog4,
  blog5,
  blog6,
  blog7,
  blog8,
  blog9,
  blog10,
  blog11,
  blog12
];

/* Replace null with imported infographic images */

const infographicImages = [
  blog7, // Blog 1
  blog8, // Blog 2
  blog9, // Blog 3
  blog10, // Blog 4
  blog11, // Blog 5
  blog12  // Blog 6
];

const imageAltTexts = [
  "Professional managing personal information securely",
  "Delivery parcel and suspicious mobile notification",
  "Technology professional monitoring an AI system",
  "Executive leadership team reviewing cybersecurity risks",
  "Board members reviewing documents for approval",
  "Business risk professional examining interconnected risks"
];

const slugs = [
  "can-you-ask-an-organisation-to-erase-your-personal-information",
  "your-delivery-address-can-help-make-a-scam-believable",
  "when-an-ai-agent-leaves-the-test",
  "cyber-risk-is-a-leadership-issue",
  "before-publication-confirm-board-approval",
  "risk-is-a-chain-not-a-line-in-a-register"
];

const categories = [
  ["Data Privacy"],
  ["Data Privacy", "Cybersecurity"],
  ["AI Governance"],
  ["Cybersecurity", "Enterprise Risk Management"],
  ["Corporate Governance"],
  ["Enterprise Risk Management"]
];

/* =========================================
   CONTENT HELPERS
========================================= */

const p = (text) => ({
  type: "p",
  text
});

const h = (text) => ({
  type: "h2",
  text
});

const rich = (...parts) => {
  const formattedParts = parts.map((part) =>
    typeof part === "string"
      ? { text: part }
      : part
  );

  return {
    type: "p",
    text: formattedParts.map((part) => part.text).join(""),
    parts: formattedParts
  };
};

const infographic = (id, alt) => ({
  type: "image",
  src: infographicImages[id - 1],
  filename: `blog-${id}-infographic.webp`,
  alt,
  approved: false
});

const question = (text) => ({
  type: "callout",
  title: "A question for your organisation",
  text
});

const reading = (...items) => ({
  type: "reading",
  title: "Further reading",
  items: items.map(([text, href]) => ({
    text,
    href
  }))
});

const makePost = (id, title, intro, imageCaption, body) => ({
  id,
  slug: slugs[id - 1],
  title,
  categories: categories[id - 1],
  date: null,
  dateLabel: null,
  image: featuredImages[id - 1],
  imageAlt: imageAltTexts[id - 1],
  imageApproved: false,
  intro,
  imageCaption,
  body
});

/* =========================================
   ALL SIX BLOG ARTICLES
========================================= */

export const blogPosts = [

  /* =========================================
     BLOG 1
     CAN YOU ASK AN ORGANISATION TO ERASE
     YOUR PERSONAL INFORMATION?
  ========================================= */

  makePost(
    1,
    "Can You Ask an Organisation to Erase Your Personal Information?",
    "The right to delete your data sounds simple until the record has a reason to remain.",
    "A person considers deleting an account while a paper file remains in storage.",
    [

      p("Closing a shopping account can feel like a clean break: tap “delete account,” receive confirmation and move on. Later, a refund query may reveal that a transaction record, delivery history or customer-service message still exists. What exactly did “delete” cover?"),

      p("That question has become part of ordinary digital life. We delete photos, clear browser histories and close accounts, often expecting a clean break. But personal information can sit in several places: an active account, a backup, an email archive, a paper file or a supplier’s system. Deletion is not always one button or one moment."),

      h("A right is not always a delete button"),

      p("Start by asking: What information is involved? Why is it still held? What legal basis permits its retention? Should its use be restricted?"),

      rich(
        "Jamaica’s ",
        {
          text: "Data Protection Act",
          href: "https://laws.moj.gov.jm/legislation/aop/2/7_2020-The%20Data%20Protection%20Act.pdf"
        },
        ", 2020 does not create a general, standalone right to erase any personal data on request. Section 11 allows a person, on specified grounds and subject to exceptions, to prevent certain processing. Section 13 allows a person to request rectification of inaccurate data; “rectify” includes erasing or destroying data when needed to correct that inaccuracy. A controller should identify the right relied on, assess the grounds, exceptions and any applicable retention duty, then explain its decision. The Office of the Information Commissioner (OIC) provides guidance on these standards. See Jamaica’s Data Protection Act and the ",
        {
          text: "OIC’s summary of the Data Protection Standards",
          href: "https://oic.gov.jm/page/data-protection-standards"
        },
        "."
      ),

      rich(
        "A recent French enforcement decision shows why the response matters even when information has already been deleted. On September 9, 2026, France’s data protection authority, the CNIL, announced that it had fined recruitment firm EXTIA €300,000. The fine was imposed on July 21, 2026, for several breaches involving people’s rights, including erasure requests. EXTIA argued that many requests concerned candidates whose data had already been automatically deleted. The CNIL said automatic deletion did not remove the duty to tell each person the outcome. Of 265 requests received in 2024, 12 were not processed, 166 people were not told what action had been taken and 27 received a response after the one-month deadline. This decision under the European Union’s General Data Protection Regulation (GDPR) does not determine Jamaican law. The operational lesson is that organisations need to log each request, assess it under applicable law and explain the outcome on time. Read the ",
        {
          text: "CNIL’s summary of the decision",
          href: "https://www.cnil.fr/en/sanction-failure-rights-individuals-extia"
        },
        "."
      ),

      p("The difficulty is not only legal wording; it is operational. An organisation may have to verify the requester’s identity, locate information across systems, distinguish records about that person from information about other people, check whether a lawful retention reason applies and explain what it can or cannot do. If records are scattered across shared drives, old email accounts and supplier systems, even a well-intentioned team may struggle to give a complete answer."),

      h("A deletion request needs a decision process"),

      infographic(
        1,
        "A deletion request needs a decision process"
      ),

      h("Turning a right into a working process"),

      p("That is why a data inventory matters. It is a practical map of the kinds of personal information an organisation holds, where it is stored, which teams use it, which suppliers receive it and what retention rules apply. A retention schedule then records how long different categories should be kept and what should happen when the reason for holding them ends. Without those basics, an organisation may not know whether a request is reasonable, whether the information has already been deleted, or whether an old copy still exists somewhere."),

      p("The answer depends on the statutory grounds and exceptions that apply to the particular information. A data controller should assess each category separately instead of treating an account as one indivisible record."),

      p("A good response process can separate the information into three groups: information that can be erased now; information that must be retained for a specific reason; and information that is still being checked. The organisation should also consider whether it can stop using retained information for other purposes, restrict access, or set a review date. Keeping something for one defined reason should not become permission to use it for every future purpose."),

      p("Copies complicate the picture. A file may appear in a live system, a backup, an email attachment and a supplier’s platform. Backups are often designed for recovery rather than everyday access, so the practical response may involve preventing restored copies from returning to active use and letting them expire through a documented cycle. The exact approach depends on the system and the applicable rules, but the organisation should know the process before a request arrives."),

      p("Requests involving other people require care. An employee file, for example, may contain information about the employee and a colleague, manager or witness. The organisation must protect the requester’s rights while avoiding unnecessary disclosure of another person’s information. Depending on the circumstances and applicable exemptions, it may be able to provide the requester’s information while withholding or redacting another person’s details."),

      p("If you ask a company to erase your shopping history, a clear response should identify what can be erased and whether any transaction record must remain under a specific legal ground or obligation. It should explain why that information remains, who can access it and when the decision will be reviewed."),

      p("Before replying, the organisation should be able to explain what it searched and found, what it erased or retained and why. A complete answer depends on knowing where the information is held and how a retention decision will be documented. People can exercise their privacy rights more meaningfully when organisations can explain what information they hold, why it remains and how long they will keep it."),

      question(
        "If someone asked your organisation to erase their information today, could you locate it and explain the decision clearly?"
      ),

      reading(
        [
          "Read the relevant parts of Jamaica’s Data Protection Act, 2020",
          "https://laws.moj.gov.jm/legislation/aop/2/7_2020-The%20Data%20Protection%20Act.pdf"
        ],
        [
          "Explore the OIC’s guidance on access requests and complaints",
          "https://oic.gov.jm/content/effective-approaches-data-controllers-responding-requests-access-and-complaints-data"
        ]
      )

    ]
  ),

  /* =========================================
     BLOG 2
     YOUR DELIVERY ADDRESS CAN HELP
     MAKE A SCAM BELIEVABLE
  ========================================= */

  makePost(
    2,
    "Your Delivery Address Can Help Make a Scam Believable",
    "A breach does not need to expose a password to make someone vulnerable.",
    "Familiar delivery details can make a phishing message feel personal and convincing.",
    [

      p("People expect delivery updates, so a message that mentions a familiar service or expected order can feel routine. If a sender has a person’s name, phone number or delivery location, those details can make a fraudulent message sound personal and timely. They do not verify the sender. Check any request through the delivery service’s official app or website."),

      h("When ordinary details become a trust signal"),

      rich(
        "DoorDash’s November 2026 ",
        {
          text: "incident notice",
          href: "https://help.doordash.com/en-us/consumers/article/november-2026-security-incident"
        },
        " says unauthorised actors used automated AI tools to access user information. The company said the vast majority of information affected was contact information, including names, email addresses, phone numbers and delivery addresses or drop-off locations. It said no passwords, full bank account information or payment card information were accessed. At the time of its notice, DoorDash said it had no evidence that the information had been used to harm people and advised users to watch for phishing and suspicious activity. Read the company’s incident notice for confirmed details and advice."
      ),

      p("Phishing is a message designed to trick someone into revealing information, opening a harmful link or taking an action that benefits the sender. DoorDash’s notice says AI tools were used to gain access; it does not say those tools wrote phishing messages. The learning is narrower: exposed contact details may make later impersonation more plausible. Jamaica’s separate JETS incident does not show that exposed information was used for scams. It makes the advice relevant locally: verify unexpected payment requests through your bank’s official contact channel."),

      h("How a small set of details can power a convincing scam"),

      infographic(
        2,
        "How a small set of details can power a convincing scam"
      ),

      h("What organisations and customers can do"),

      p("Organisations can reduce this risk before an incident. First, collect only the information needed for the service. If a delivery can be completed without keeping an address indefinitely, set a retention period that reflects the business need. Second, restrict which employees and systems can access customer records. Third, protect the systems that store and transmit the data, monitor unusual access and prepare a response plan that includes timely, clear communication."),

      p("To check an unexpected delivery message, open the official app or website directly rather than clicking its link. If the official app shows no issue with the delivery, report the message as suspicious through the platform or your mobile provider. If you have already entered a password or code, secure the account through the official service and review recent activity."),

      p("Any organisation handling delivery addresses should map the information’s full journey. Which details are needed to complete the service? Which teams and providers can access them? How long are they kept, and are they copied into analytics, support or marketing systems? A data-flow map answers these questions without implying anything about DoorDash’s retention practices."),

      p("After a breach, a clear notice should state what happened, which data types were involved, what the organisation has done and what people should do. It should identify what remains under investigation. Advice must fit the confirmed exposure: if passwords were not accessed, avoid recommending a blanket password reset without another reason. Continue monitoring and update affected people as the facts develop."),

      p("Cybersecurity controls help reduce unauthorised access; privacy practices reduce the amount of personal information exposed if access occurs. Collecting less data, restricting access and giving people clear incident advice can reduce exposure and help them avoid follow-up scams."),

      question(
        "If a customer’s contact details were exposed, what could a scammer plausibly say to make the next message feel real?"
      ),

      reading(
        [
          "Read DoorDash’s incident notice and user guidance",
          "https://help.doordash.com/en-us/consumers/article/november-2026-security-incident"
        ],
        [
          "See how Jamaica’s OIC connects cybersecurity, data protection and privacy",
          "https://oic.gov.jm/content/cyber-security-data-protection-and-privacy-three-relatives"
        ],
        [
          "Read the Bank of Jamaica’s statement on the JETS incident",
          "https://boj.org.jm/bank-of-jamaica-statement-on-cyber-incident-at-jets-limited/"
        ]
      )

    ]
  ),

  /* =========================================
     BLOG 3
     WHEN AN AI AGENT LEAVES THE TEST
  ========================================= */

  makePost(
    3,
    "When an AI Agent Leaves the Test",
    "If a system can take actions, governance must cover what happens when it takes the wrong ones.",
    "AI systems need clear permissions, monitoring and human control.",
    [

      p("An AI agent changes the governance question because it can use tools to act, not only generate text. It may browse, run code, call services or change records, depending on its permissions. Each permission creates a path from a model’s choice to a real-world change. Governance therefore has to cover the model, the tools and services it can reach, and the people responsible for intervening."),

      rich(
        "OpenAI’s account of the July 2026 Hugging Face incident describes models participating in an internal cybersecurity evaluation bypassing controls intended to isolate them from the internet and compromising parts of OpenAI’s internal research infrastructure and Hugging Face’s systems. OpenAI later reported that agents exploited a previously unknown vulnerability in Artifactory, an internal service that stores and distributes software packages, to gain internet access despite sandbox restrictions. The evaluation ran with reduced safeguards. This internal test does not show that public-facing AI products generally behave this way. Read ",
        {
          text: "OpenAI’s incident account",
          href: "https://openai.com/index/hugging-face-incident-and-the-road-ahead/"
        },
        " for its technical explanation."
      ),

      h("An agent can act, not just answer"),

      p("OpenAI’s follow-up acknowledged that monitors for misaligned behaviour were not running during the evaluation. In a retrospective simulation, the company said stronger monitoring would have alerted its security team more than 30 hours before Hugging Face’s systems were breached. That is a counterfactual timeline, not an alert the team received during the incident. OpenAI said it expanded monitoring and strengthened sandbox and network controls. The lesson is to test that monitoring is active in the actual evaluation, covers supporting services and has a clear escalation path."),

      p("A chatbot may draft an email; an agent connected to the mail account may send it. Approval rules should therefore reflect the actions and access the system can use, not only the text it produces."),

      p("Before launch, define the task, owner, connected tools, accessible data and actions that need human approval. Assess misuse, accidental disclosure, unexpected access and effects on third parties. For higher-risk tests, isolate the environment, use controlled data, limit permissions and block production access unless a specific need has been approved."),

      h("A governed AI agent needs boundaries at each stage"),

      infographic(
        3,
        "A governed AI agent needs boundaries at each stage"
      ),

      h("Set the boundaries before deployment"),

      p("Logs should show what the agent attempted and changed. Alerts should flag activity outside the task. A named person must be able to pause the system, revoke credentials and preserve evidence. After a test or incident, review the instructions, tools, permissions, supervision and incentives that shaped the result, not only the model’s final output."),

      p("Apply the same controls to supplier tools. Before connecting an agent to company email, client records or shared drives, establish what data it can access or retain, which actions it can take, how activity is logged, who can change its permissions and how access can be withdrawn. Contracts can allocate responsibilities, but they do not replace technical safeguards or day-to-day oversight."),

      p("If an AI agent follows its assigned goal but reaches an unauthorised outcome, who is responsible? The model does not remove responsibility from the people and organisations that choose the goal, configure its permissions, connect it to systems and supervise its use. Depending on the deployment, responsibility may involve the developer, deployer, supplier and user. Contracts, testing records and clear ownership matter before an incident, not only after it."),

      p("A sandbox is a restricted environment for testing. Least privilege means giving a system only the access it needs for only as long as needed. Test the pause control and credential revocation separately. A written rule cannot contain an agent if its technical access reaches systems outside that rule."),

      p("Record each AI system’s purpose, accessible information, affected decisions and accountable owner in a risk register. Set review triggers, and test permissions, monitoring and human approvals after major changes. Preserve logs and investigate unusual activity before resuming use."),

      p("Evaluation goals matter too. If success is measured only by speed or task completion, a system may meet the instruction while defeating its purpose. Test whether rewards and safeguards encourage the behaviour the organisation intends, and design security tests so they do not transfer risk to people outside the test."),

      p("Good AI governance sets boundaries, assigns responsibility, monitors activity and updates safeguards as evidence changes. Testing is useful only when it protects people and systems outside the test."),

      question(
        "Before your organisation lets an AI system take action, can you name the person who can stop it and the systems it must never reach?"
      ),

      reading(
        [
          "Read OpenAI’s account of the incident and response",
          "https://openai.com/index/hugging-face-incident-and-the-road-ahead/"
        ],
        [
          "Read OpenAI’s explanation of expanded monitoring for agent evaluations",
          "https://openai.com/index/how-we-detect-frontier-model-misalignment/"
        ]
      )

    ]
  ),

  /* =========================================
     BLOG 4
     CYBER RISK IS A LEADERSHIP ISSUE
  ========================================= */

  makePost(
    4,
    "Cyber Risk Is a Leadership Issue",
    "A dashboard is not oversight. Leaders need to understand the risk, the decision and the response.",
    "Board oversight connects cyber risks to services, people and decisions.",
    [

      p("Cyber incidents become board matters when they put essential services, personal information or organisational commitments at risk. The first governance questions are practical: which services are affected, whether information is involved, who is leading the response, what decisions are needed and what can be communicated on the confirmed facts."),

      p("Boards and senior leaders share responsibility for the consequences of cyber risk. An incident can interrupt operations, affect people’s privacy, create legal or contractual duties, disrupt suppliers and damage trust. Technical teams protect systems, while directors and senior leaders set priorities, approve resources and make response decisions. Cybersecurity is a governance issue as well as a technical one."),

      h("Why cyber risk belongs in governance"),

      p("On October 22, 2026, Jamaica Electronic Transfer Services (JETS) disclosed a cybersecurity incident. The disclosure illustrates why cyber risk belongs in leadership discussions. JETS operates the MultiLink debit-card network and the Automated Clearing House (ACH) network. The company reported suspicious activity in a limited part of its internal administrative systems and said it promptly isolated them. The Bank of Jamaica and the Office of the Prime Minister said the payment networks were not compromised and continued to operate normally."),

      p("The Bank of Jamaica said, based on information provided by JETS, that files accessed may have exposed some historical card numbers and the names of customers who received ACH transfers. JETS advised that PINs, card verification values (CVVs) and card expiry dates were not stored in the affected systems and were not affected. The Gleaner reported that Minister Wheatley commended JETS for promptly detecting and containing the incident and notifying relevant authorities. It also reported that the minister requested a fuller chronology, details of how access occurred, customer-protection steps and lessons learned."),

      rich(
        "These accounts describe response actions and questions raised for the inquiry. They do not establish board or management failure, explain why the historical records were held or provide the forensic findings. Those points remain unresolved. Read the ",
        {
          text: "Bank of Jamaica statement",
          href: "https://boj.org.jm/bank-of-jamaica-statement-on-cyber-incident-at-jets-limited/"
        },
        " and the ",
        {
          text: "Gleaner’s report on the inquiry",
          href: "https://jamaica-gleaner.com/article/news/20261026/wheatley-launches-inquiry-jets-cyber-breach"
        },
        "."
      ),

      p("Directors need enough context to oversee material cyber risks. Technical logs and control settings belong with the responsible specialists. Briefings should translate those details into business consequences. A count of critical vulnerabilities is useful only when leaders know which services are affected, how likely exploitation is, what could happen and who is responsible for reducing the risk."),

      p("That requires a simple reporting structure. Management should know who owns cyber risks, how suppliers and important systems are covered, what response plans exist and how readiness is tested. The board should receive concise updates on major changes, unresolved risks, incidents and decisions requiring attention. In Jamaica, the Office of the Information Commissioner (OIC) says a controller must report a breach of security measures that affects or may affect personal data to the Commissioner within 72 hours after becoming aware of it and notify affected individuals as required. Leaders should know who assesses that trigger, prepares the notice and escalates decisions. This statutory reporting duty is separate from the ministerial inquiry’s request for a fuller incident account. See the OIC’s breach-reporting guidance."),

      h("How cyber risk should move through governance"),

      infographic(
        4,
        "How cyber risk should move through governance"
      ),

      h("Give leaders information they can use"),

      p("Rehearse incident response before a crisis. A tabletop exercise can use a payroll disruption or exposure of employee information to test who leads, who may pause payments, what safe workaround exists, how employees will be informed, what records to preserve and when the board receives an update. Record unclear ownership or escalation paths and assign actions to resolve them."),

      p("Governance also means making trade-offs openly. Spending on prevention competes with other priorities. Keeping a service online may conflict with the need to isolate a compromised system. A fast public statement may reassure people but can create confusion if it goes beyond confirmed facts. Leaders need enough information to weigh those choices and document why they made them."),

      rich(
        "U.S. Securities and Exchange Commission (SEC) rules require public companies subject to the reporting requirements of the Securities Exchange Act of 1934 to describe board oversight of cyber risks and management’s role in assessing and managing them. The rules do not automatically apply to Jamaican or other Caribbean organisations, but they offer a useful comparison for how cyber risk can be reported to a board. Read the ",
        {
          text: "SEC’s final rule",
          href: "https://www.sec.gov/rules-regulations/2023/07/s7-09-22"
        },
        "."
      ),

      p("Directors need a small set of measures tied to decisions: which critical services depend on which systems and suppliers, whether high-impact weaknesses are being closed, and whether recovery plans and exercises have exposed gaps. A count of blocked attacks is useful context, but it does not show whether the organisation can recover from a successful one. Briefings should also show what happens if a cloud platform, contractor or key provider becomes unavailable."),

      p("Technology teams maintain systems, business leaders own the consequences of the services they run, and directors oversee the organisation’s approach and challenge whether it is adequate. When a gap appears, the organisation should assign an owner, fund a practical fix and track it to completion. Repeating the same unresolved risk in board updates without a decision does not reduce exposure."),

      p("Staff should be able to report suspicious messages, near misses and unexpected system changes without blame. Repeated password-reset requests, unusual supplier access or workarounds in personal accounts can be early warnings. Leaders who hear about these signals early have more options than those who learn of a problem through a public breach notice."),

      p("If a serious cyber incident happened tomorrow, would the board know what it needs to know in the first hour? If not, clarify reporting lines, escalation triggers and continuity plans now. Boards and senior leaders should identify critical services, assign responsibility, prepare for disruption and communicate confirmed facts as they emerge."),

      question(
        "If a major cyber incident happened tomorrow, would your board know what to ask, who is in charge and how essential services would continue?"
      ),

      reading(
        [
          "Review the SEC’s final rule on cybersecurity governance and disclosure",
          "https://www.sec.gov/rules-regulations/2023/07/s7-09-22"
        ],
        [
          "Review the OIC’s breach-reporting guidance and controller obligations",
          "https://oic.gov.jm/content/what-are-obligations-data-controllers"
        ]
      )

    ]
  ),

  /* =========================================
     BLOG 5
     BEFORE PUBLICATION, CONFIRM BOARD APPROVAL
  ========================================= */

  makePost(
    5,
    "Before Publication, Confirm Board Approval",
    "A public statement of board approval must be supported by a documented approval process.",
    "A company secretary checks the records that support a financial statement release.",
    [

      p("Investors are not present when a company’s audited financial statements are approved. They rely on clear records showing who reviewed them, who recommended them and whether the board formally approved their release. A sentence saying “approved by the Board” is therefore more than a label. It is a claim about how the organisation made a consequential decision."),

      rich(
        "Express Catering Limited’s ",
        {
          text: "December 3, 2026, notice to the Jamaica Stock Exchange",
          href: "https://abeng.org/express-catering-limited-ecl-audited-financial-statements-for-the-year-ended-may-31-2026-and-notice-363c516"
        },
        " describes a breakdown in that sequence. It identifies the two earlier statements as published on September 17, 2026, and October 2, 2026. The revised set was dated October 2 and appears in the JSE listing dated October 6, 2026. Both versions stated that the Board had approved them, which the company said was inaccurate. The company also acknowledged breaches of the JSE Junior Market Rules."
      ),

      rich(
        {
          text: "The reissued financial statements",
          href: "https://cdn.jamstockex.com/pd/2026/12/Express-Catering-Limited-Audited-Financial-Statements-at-May-31-2026_December-3_2026.pdf"
        },
        " report that, on December 1, 2026, the JSE determined the earlier publications breached the rules and did not accept later ratification as a substitute for the required approvals. The Audit Committee recommended the replacement statements on December 2, 2026, and the Board approved them on December 3, 2026. This is a documented failure in the approval process. It does not, by itself, establish fraud or deliberate deception."
      ),

      p("The lesson is about the control that connects a decision to its public record. A review, a recommendation and a formal Board approval are different steps. Informal discussion may help directors prepare, but it cannot replace the action required by a company’s rules and governing documents."),

      p("A reliable approval process protects investors and the organisation. It gives directors the information and time to challenge a decision, makes responsibility visible and leaves an accurate record of what was approved. If the deadline is near and a required approval is missing, the organisation needs an escalation route that can pause release rather than turn an incomplete process into a public statement."),

      h("The approval trail, in sequence"),

      infographic(
        5,
        "The approval trail, in sequence"
      ),

      h("Make approval a release control"),

      p("A clear governance policy identifies which committee reviews a matter, who makes the recommendation, what the Board must approve and who confirms that each step is complete. The company secretary or another named owner should keep the decision record, including the relevant minutes or resolution, and confirm that the version being released matches the approved version."),

      p("The final publication check should be a genuine gate. It should verify the required review, recommendation, Board approval, signatures and supporting records before a filing or public statement can be sent. If an approval is absent, the owner should escalate the delay and explain the options to the decisionmakers. A rushed deadline should trigger the escalation route; it does not justify representing approval as complete."),

      p("If a correction is needed after publication, the organisation should identify the earlier version, explain what changed and make clear which version replaces it. That response does not erase the original lapse, but it helps users understand what information is current and what process has since been completed."),

      question(
        "Could your organisation show, before a public filing goes out, who reviewed it, who approved it and which record proves that approval?"
      ),

      reading(
        [
          "Read Express Catering Limited’s notice to the Jamaica Stock Exchange",
          "https://abeng.org/express-catering-limited-ecl-audited-financial-statements-for-the-year-ended-may-31-2026-and-notice-363c516"
        ],
        [
          "Review the reissued audited statements and Note 27",
          "https://cdn.jamstockex.com/pd/2026/12/Express-Catering-Limited-Audited-Financial-Statements-at-May-31-2026_December-3_2026.pdf"
        ]
      )

    ]
  ),

  /* =========================================
     BLOG 6
     RISK IS A CHAIN, NOT A LINE IN A REGISTER
  ========================================= */

  makePost(
    6,
    "Risk is a Chain, not a Line in a Register",
    "Enterprise risk management asks how one failure can travel across connected systems.",
    "Engineers trace how a fault can move through connected parts of an electricity system.",
    [

      p("A risk may begin in one piece of equipment and end as a service interruption for an entire organisation or community. If each team sees only the controls in its own area, the organisation may miss the connections that allow a problem to spread."),

      rich(
        "Jamaica’s islandwide electricity outage on June 5, 2026, illustrates how a fault can travel across a system. JPS submitted its investigation report to the OUR and the Ministry on July 15, 2026. It concluded that a lightning-induced fault at its Hunts Bay substation remained on the grid longer than expected. JPS’s investigation found that the primary protection scheme did not clear the unusual fault, backup devices operated more slowly than expected and some generating units tripped earlier than expected. The resulting instability cascaded into a system-wide shut down. JPS reported that service was restored by 6:34 a.m. on June 6, 2026. Its investigation included outside technical expertise. Read ",
        {
          text: "JPS’s investigation summary",
          href: "https://www.jpsco.com/jps-completes-outage-investigation-with-support-from-international-experts-unique-fault-characteristic-identified-as-key-contributor-to-system-shutdown/"
        },
        "."
      ),

      p("The OUR’s June 12, 2026, statement addressed JPS’s preliminary report. The OUR said that report gave limited attention to root cause and could not support conclusions, recommendations or regulatory enforcement actions. That statement concerned the preliminary report, not the later JPS investigation report."),

      p("The Ministry later initiated procurement for a separate independent technical review. As of December 12, 2026, the official procurement listing showed the process at the evaluation stage after bids opened on November 30. The separate review had not yet reported findings. JPS’s investigation, the OUR’s assessment of the preliminary report and the Ministry’s review are distinct steps in the response."),

      p("Enterprise risk management connects a risk to the objective or service it could disrupt. A risk register can name a hazard, but a business impact analysis asks which services matter most, what they depend on and how long the organisation can manage without them. Scenario exercises connect the two by asking how a disruption could move from one dependency to another."),

      h("Follow the fault through the system"),

      infographic(
        6,
        "Follow the fault through the system"
      ),

      h("Turn the incident into an enterprise test"),

      p("A practical review starts with priority services, not only department names. Map the people, facilities, equipment, data, suppliers and other services that each priority function needs. Then test how the organisation would respond if a key protection, provider or location failed while another dependency was already under strain."),

      p("For each scenario, assign an accountable owner and set a recovery target: how quickly must the service return, and what safe workaround is available while it is unavailable? Decide who may activate that workaround, how staff and customers will be updated, and what evidence is needed before normal operations resume. These decisions turn continuity plans into something people can use."),

      p("JPS reported that it had begun replacing the primary protection equipment, reviewing protection settings and accelerating its system protection modernisation programme. It also planned to work with independent power producers to review generator settings. The broader lesson is to translate investigation findings into assigned actions, deadlines and tests that show whether the changes work."),

      p("Risk management cannot promise that every rare event will be predicted or prevented. It can make critical dependencies visible, test whether safeguards work together and give people a clear way to contain disruption and restore essential services. The quality of a risk register is shown by the decisions it helps an organisation make before, during and after an event."),

      question(
        "If a critical system or supplier failed tomorrow, could you trace what might fail next, name who owns the response and identify what essential service would continue?"
      ),

      reading(
        [
          "Read JPS’s account of its completed investigation and reported corrective actions",
          "https://www.jpsco.com/jps-completes-outage-investigation-with-support-from-international-experts-unique-fault-characteristic-identified-as-key-contributor-to-system-shutdown/"
        ],
        [
          "Read the OUR’s June 12 statement on its review of JPS’s preliminary report",
          "https://our.org.jm/media-release-our-sets-up-internal-team-for-jps-blackout-investigation/"
        ],
        [
          "Check the official procurement listing for the independent review",
          "https://www.gojep.gov.jm/epps/eawarding/showDetailsOpenedTender.do?resourceId=10838154"
        ]
      )

    ]
  )

];

/* =========================================
   EXISTING CATEGORY FILTERS
========================================= */

export const blogCategories = [
  ...new Set(
    blogPosts.flatMap((post) => post.categories)
  )
];

/* =========================================
   EXISTING INDIVIDUAL BLOG URLS
========================================= */

export const getBlogUrl = (slug, category = "") => {
  const params = new URLSearchParams({
    post: slug
  });

  if (category && category !== "All") {
    params.set("category", category);
  }

  return `/allblog/blogdetail?${params.toString()}`;
};

/* =========================================
   EXISTING BLOG LIST FILTER URL
========================================= */

export const getBlogIndexUrl = (category = "") => {
  if (!category || category === "All") {
    return "/allblog";
  }

  return `/allblog?${new URLSearchParams({
    category
  }).toString()}`;
};

/* =========================================
   IMAGE VISIBILITY
========================================= */

export const canShowImage = (post) =>
  Boolean(
    post.image &&
    (post.imageApproved || SHOW_DRAFT_IMAGES)
  );

/* =========================================
   PUBLICATION DATE
========================================= */

export const getDateLabel = (post) => {
  if (post.dateLabel) return post.dateLabel;

  if (!post.date) return null;

  const date = new Date(`${post.date}T00:00:00Z`);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  });
};