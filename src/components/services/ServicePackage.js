import React from 'react'

const ServicePackage = () => {
    return (
        <div className='row px-0' >
            <div className='col-md-1 vertical-div text-center' >

                <p className='vertical-text margin-bottom py-md-3 py-lg-0' >
                    INTIAL DATA-PRIVACY PROGRAM IMPLEMENTATION (‘IDPI’)
                </p>

            </div>
            <div className='col-md-11 px-0' >
                <table class="table">
                    <thead >
                        <tr>
                            <th className='table-heading font hide-sm' scope="col">#</th>
                            <th className='table-heading font' scope="col">DELIVERABLES/WORK</th>
                            {/* <th className='table-heading font' scope="col">TIMELINE</th> */}
                        </tr>
                    </thead>
                    <tbody class="table-group-divider">
                        <tr>
                            <th className='hide-sm' scope="row">1</th>
                            <td>Data Privacy Gap Assessment & Report</td>
                            {/* <td>Within 30 days</td> */}
                        </tr>
                        <tr>
                            <th className='hide-sm' scope="row">2</th>
                            <td>Data Protection Officer Report Template</td>
                            {/* <td>Within 90 days</td> */}
                        </tr>
                        <tr>
                            <th className='hide-sm' scope="row">3</th>
                            <td>Data Protection Officer Job Description/ List of Duties</td>
                            {/* <td>Within 90 days</td> */}
                        </tr>
                        <tr>
                            <th className='hide-sm' scope="row">4</th>
                            <td>Privacy (consumer, website, employee) Notices</td>
                            {/* <td>Within 90 days</td> */}
                        </tr>
                        <tr>
                            <th className="hide-sm" scope="row">5</th>
                            <td>Subject Access Requests Instrument/Forms</td>
                            {/* <td>Within 90 days</td> */}
                        </tr>
                        <tr>
                            <th className="hide-sm" scope="row">6</th>
                            <td>Subject Access Request Process Charts/ Maps</td>
                            {/* <td>Within 90 days</td> */}
                        </tr>
                        <tr>
                            <th className="hide-sm" scope="row">7</th>
                            <td>Data Retention Schedule</td>
                            {/* <td>Within 90 days</td> */}
                        </tr>
                        <tr>
                            <th className="hide-sm" scope="row">8</th>
                            <td>Data Subject Consent Form (where applicable)</td>
                            {/* <td>Within 90 days</td> */}
                        </tr>
                        <tr>
                            <th className="hide-sm" scope="row">9</th>
                            <td>Data Subject Consent Withdrawal Form (where applicable)</td>
                            {/* <td>Within 90 days</td> */}
                        </tr>
                        <tr>
                            <th className="hide-sm" scope="row">10</th>
                            <td>Data Breach Register</td>
                            {/* <td>Within 90 days</td> */}
                        </tr>
                        <tr>
                            <th className="hide-sm" scope="row">11</th>
                            <td>Standard Form Data Breach Notification Letter to the Supervisory Authority</td>
                            {/* <td>Within 90 days</td> */}
                        </tr>
                        <tr>
                            <th className="hide-sm" scope="row">12</th>
                            <td>Standard Form Data Breach Notification to Data Subjects</td>
                            {/* <td>Within 90 days</td> */}
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ServicePackage
