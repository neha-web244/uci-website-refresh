import React, { useState } from 'react';
import actuarialBanner from "../../assets/actuarial-risk-visual.png";
import actuarialLogo from "../../assets/UCI-Actuarial-Logo.png";
import './UCIActuarialConsulting.css';


const PUBLIC_BASE =
    (typeof process !== 'undefined' && process.env.PUBLIC_URL) || '';

const asset = (file) =>
    `${PUBLIC_BASE.replace(/\/$/, '')}/actuarial/${file}`;

const ACTUARIAL_IMAGE_URL = asset('actuarial-risk-visual.png');

// Add only the approved subsidiary logo here.
const APPROVED_LOGO_URL = actuarialLogo;

export default function UCIActuarialConsulting() {

    const [visualFailed, setVisualFailed] = useState(false);
    const [logoFailed, setLogoFailed] = useState(false);

    return (

        <main
            className="uci-actuarial-page"
            aria-labelledby="uci-actuarial-brand"
        >

                     {/* BRAND HEADER */}

<section className="uci-actuarial-brand">

    <div className="container">

        <h1 id="uci-actuarial-brand" className="mb-0">

            <img
                src={actuarialLogo}
                className="uci-actuarial-logo"
                alt="UCI Actuarial Consulting"
            />

        </h1>
        <p className="uci-actuarial-intro">
            A subsidiary of United Consulting International Limited
        </p>
    </div>

</section>

            {/* HERO SECTION */}

            <section
  className="uci-actuarial-hero"
  aria-labelledby="uci-actuarial-heading"
  style={{ backgroundImage: `url("${actuarialBanner}")` }}
>
  <div className="container uci-actuarial-hero-content">

    <h2 id="uci-actuarial-heading">
      Actuarial and IFRS 9 Services
    </h2>

  </div>
</section>

            {/* SERVICES SECTION */}

            <section
                className="uci-actuarial-services"
                aria-label="Actuarial and IFRS 9 services"
            >

                <div className="container">

                    <p className="uci-actuarial-intro">

                        Our Actuarial &amp; IFRS9 Services are tailored to
                        support organizations in navigating the complexities
                        of financial reporting and risk management.
                        Leveraging our deep actuarial expertise, we provide
                        comprehensive solutions for IFRS9 compliance,
                        including expected credit loss modeling, risk
                        assessment, and valuation services. Our approach
                        is designed to enhance financial accuracy and
                        strategic decision-making, ensuring our clients
                        meet regulatory requirements with confidence
                        while optimizing their financial and operational
                        performance.

                    </p>

                    <div className="uci-actuarial-grid">

                        {/* ACTUARIAL SERVICES */}

                        <article className="uci-actuarial-card">

                            <h3>Actuarial Services</h3>

                            <h4>Group and Health insurance</h4>

                            <ul className="uci-actuarial-list">

                                <li>Group Life &amp; AD&amp;D</li>

                                <li>Personal Accident (PA) insurance</li>

                                <li>Individual Health (IH) insurance</li>

                                <li>Group Health (GH) insurance</li>

                            </ul>

                        </article>

                        {/* IFRS 9 SERVICES */}

                        <article className="uci-actuarial-card">

                            <h3>IFRS 9 Services</h3>

                            <h4>IFRS 9</h4>

                            <ul className="uci-actuarial-list">

                                <li>IFRS 9 Loans</li>

                                <li>IFRS 9 Investments</li>

                            </ul>

                        </article>

                        {/* CREDIT RISK MANAGEMENT */}

                        <article className="uci-actuarial-card uci-actuarial-crm">

                            <h3>
                                Credit Risk Management (CRM)
                            </h3>

                            <ul className="uci-actuarial-list">

                                <li>
                                    Credit scorecard development and implementation
                                </li>

                                <li>

                                    Risk based pricing (RBP) development
                                    and implementation

                                    <ul className="uci-actuarial-sublist">

                                        <li>
                                            Allocate Expenses % of loan balance
                                        </li>

                                        <li>
                                            Allocate Unit Cost by expenses
                                            and by risk class for each loan type
                                        </li>

                                        <li>
                                            Derive interest rate by risk class
                                            for each loan type
                                        </li>

                                    </ul>

                                </li>

                            </ul>

                        </article>

                    </div>

                </div>

            </section>

        </main>

    );
}