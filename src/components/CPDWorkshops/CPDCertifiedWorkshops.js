
import React from 'react';
import cpdBanner from '../../assets/CPD-Certified-Workshops.webp';
const workshops = [
  {
    id: 'data-protection-action',
    title: 'Data Protection in Action',
    duration: 7,
    cpd: 5,
    description: '',
    registrationUrl: 'https://zcal.co/uciconsults'
  },
  {
    id: 'data-protection-work',
    title: 'Data Protection at Work: Practical Compliance Strategies',
    duration: 2,
    cpd: 2,
    description: '',
    registrationUrl: 'https://zcal.co/uciconsults'
  },
  {
    id: 'ai-governance-action',
    title: 'AI Governance in Action: Empowering the Workforce and Safeguarding Innovation',
    duration: 2,
    cpd: 2,
    description: '',
    registrationUrl: 'https://zcal.co/uciconsults'
  }
];

export default function CPDCertifiedWorkshops() {
  return (
    <main className="uci-cpd-page">

   
    <section
  className="background_blog"
  aria-labelledby="uci-cpd-heading"
  style={{ backgroundImage: `url(${cpdBanner})` }}
>
  <div className="container blog_slider_head text-center">
    <h1 id="uci-cpd-heading" className="accent">
      CPD Certified Workshops
    </h1>
  </div>
</section>

      {/* Workshops Section */}
      <section className="uci-cpd-section">
        <div className="container uci-cpd-container">

          {/* Section Heading */}
          <header className="uci-cpd-header">

            <p className="uci-cpd-eyebrow">
              Professional Development
            </p>

            <h2>Enhance Your Knowledge with CPD Certified Workshops</h2>

            <p className="uci-cpd-intro">
              Explore our CPD certified workshops in data protection, practical compliance and AI governance. Develop your professional knowledge and earn accredited CPD hours through focused learning
            </p>

          </header>

          {/* Workshop Cards */}
          <div className="uci-cpd-grid">

            {workshops.map((workshop) => (

              <article
                className="uci-cpd-card"
                key={workshop.id}
                aria-labelledby={workshop.id}
              >

                <p className="uci-cpd-eyebrow">
                  Workshop
                </p>

                <h4 id={workshop.id}>
                  {workshop.title}
                </h4>

                {workshop.description && (
                  <p className="uci-cpd-description">
                    {workshop.description}
                  </p>
                )}

                {/* Workshop Information */}
                <dl className="uci-cpd-details">

                  <div>
                    <dt>Duration</dt>
                    <dd>{workshop.duration} hours</dd>
                  </div>

                  <div>
                    <dt>Accredited CPD</dt>
                    <dd>{workshop.cpd} CPD hours</dd>
                  </div>

                </dl>

                {/* Registration Button */}
                <div className="uci-cpd-actions">

                  {workshop.registrationUrl ? (

                    <a
                      className="btn btn-warning uci-cpd-register"
                      href={workshop.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Register
                    </a>

                  ) : (

                    <>
                      <button
                        type="button"
                        className="btn btn-warning uci-cpd-register"
                        disabled
                      >
                        Register
                      </button>

                      <small className="uci-cpd-pending">
                        Registration opening details pending
                      </small>
                    </>

                  )}

                </div>

              </article>

            ))}

          </div>
        </div>
      </section>

    </main>
  );
}
