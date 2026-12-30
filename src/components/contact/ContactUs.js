import React, { useState } from 'react';

import {
    MdOutlineEmail,
    MdOutlinePhoneInTalk,
    MdOutlineCalendarToday
} from 'react-icons/md';

import Swal from 'sweetalert2';
import axios from 'axios';

// Add approved UCI Zcal consultation URL here.
const CONSULTATION_BOOKING_URL = 'https://zcal.co/uciconsults';

const MAIL_API =
    'https://development81.shrinkcom.com/smtp_mailsss/send-mail-uci.php';

const INITIAL_ENQUIRY = {
    fullName: '',
    email: '',
    message: ''
};

const INITIAL_CALLBACK = {
    fullName: '',
    phone: '',
    message: ''
};

const showAlert = (text, icon) => {
    return Swal.fire({
        text,
        icon,
        confirmButtonText: 'OK',
        confirmButtonColor: '#e8b923'
    });
};

const isBookingUrl = (value) => {
    try {
        return new URL(value).protocol === 'https:';
    } catch {
        return false;
    }
};

const validateMailResponse = (response) => {
    const data = response.data;

    if (data && typeof data === 'object') {
        const status = String(data.status ?? '').toLowerCase();

        if (
            data.success === false ||
            data.error ||
            ['error', 'failed', 'failure', 'false'].includes(status)
        ) {
            throw new Error('Mail API reported a failure');
        }
    }

    if (
        typeof data === 'string' &&
        /^\s*(error|failed|failure)\b/i.test(data)
    ) {
        throw new Error('Mail API reported a failure');
    }
};

const ContactUs = () => {

    const [formData, setFormData] = useState({
        ...INITIAL_ENQUIRY
    });

    const [callbackData, setCallbackData] = useState({
        ...INITIAL_CALLBACK
    });

    const [isChecked, setIsChecked] = useState(false);

    const [sendingEnquiry, setSendingEnquiry] =
        useState(false);

    const [sendingCallback, setSendingCallback] =
        useState(false);

    const canBook = isBookingUrl(
        CONSULTATION_BOOKING_URL
    );

    /* =========================================
       ENQUIRY FORM INPUT CHANGE
    ========================================= */

    const handleInputChange = (e) => {

        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    /* =========================================
       CALLBACK FORM INPUT CHANGE
    ========================================= */

    const handleCallbackInputChange = (e) => {

        const { name, value } = e.target;

        setCallbackData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleChange = (e) => {
        setIsChecked(e.target.checked);
    };

    /* =========================================
       SEND ENQUIRY
    ========================================= */

    const handleSend = async () => {

        if (sendingEnquiry) return;

        const name = formData.fullName.trim();
        const email = formData.email.trim();
        const message = formData.message.trim();

        if (!name || !email || !message) {

            await showAlert(
                'Please fill in all required fields.',
                'error'
            );

            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            await showAlert(
                'Please enter a valid email address.',
                'error'
            );

            return;
        }

        setSendingEnquiry(true);

        try {

            const response = await axios.post(MAIL_API, {
                type: 'contactUs',
                name,
                email,
                message
            });

            validateMailResponse(response);

            setFormData({
                ...INITIAL_ENQUIRY
            });

            await showAlert(
                'Thank you for contacting UCI. Your enquiry has been submitted successfully.',
                'success'
            );

        } catch {

            await showAlert(
                'Failed to send message. Please try again later.',
                'error'
            );

        } finally {

            setSendingEnquiry(false);
        }
    };

    /* =========================================
       REQUEST A CALLBACK
    ========================================= */

    const handleCallbackRequest = async (event) => {

        event.preventDefault();

        if (sendingCallback) return;

        const name = callbackData.fullName.trim();

        const rawPhone = callbackData.phone.trim();

        const phone = rawPhone.replace(/\D/g, '');

        if (!name || !rawPhone || !isChecked) {

            await showAlert(
                'Please fill in all required fields.',
                'error'
            );

            return;
        }

        if (
            !/^[0-9()\s+-]+$/.test(rawPhone) ||
            phone.length !== 10
        ) {

            await showAlert(
                'Please enter a 10-digit contact number.',
                'error'
            );

            return;
        }

        setSendingCallback(true);

        try {

            const response = await axios.post(MAIL_API, {
                type: 'callRequest',
                name,
                phone,
                message: callbackData.message.trim()
            });

            validateMailResponse(response);

            setCallbackData({
                ...INITIAL_CALLBACK
            });

            setIsChecked(false);

            await showAlert(
                'Thank you. Your callback request has been submitted successfully.',
                'success'
            );

        } catch {

            await showAlert(
                'Failed to send callback request. Please try again later.',
                'error'
            );

        } finally {

            setSendingCallback(false);
        }
    };

    return (

        <div>

            {/* =================================
                ORIGINAL CONTACT HERO SECTION
                Existing classes unchanged
            ================================= */}

            <div className="background-contactus">

                <div className="layer-contactus">

                    <div className="container my-auto">

                        <h1 className="fs5-3 text-white text-center mb-3">
                            Contact Us
                        </h1>

                        <div className="row gx-4">

                            <div className="col-md-8 col-lg-6 mx-auto">

                                <div className="contactus-form mx-auto p-3">

                                    <div className="mb-3">

                                        <label
                                            htmlFor="fullName"
                                            className="form-label"
                                        >
                                            Full Name
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            id="fullName"
                                            placeholder="Enter Full Name"
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="mb-3">

                                        <label
                                            htmlFor="email"
                                            className="form-label"
                                        >
                                            Email
                                        </label>

                                        <input
                                            type="email"
                                            className="form-control"
                                            id="email"
                                            placeholder="Enter Email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="mb-2">

                                        <label
                                            htmlFor="message"
                                            className="form-label"
                                        >
                                            Message
                                        </label>

                                        <textarea
                                            className="form-control"
                                            id="message"
                                            rows="3"
                                            placeholder="Enter Message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <button
                                        type="button"
                                        className="mb-3 mt-1 text-white btn btn-warning"
                                        onClick={handleSend}
                                        disabled={sendingEnquiry}
                                    >
                                        Send
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* =================================
                UPDATED LOWER CONTACT SECTION
            ================================= */}

            <section
                className="uci-contact-lower"
                aria-label="Contact details and consultation booking"
            >

                <div className="container my-6">

                    <div className="uci-contact-layout">

                        {/* LEFT COLUMN */}

                        <div className="uci-contact-panel">

                            <h3 id="uci-contact-details-heading">
                                Contact details
                            </h3>

                            <div
                                className="uci-contact-information"
                                aria-labelledby="uci-contact-details-heading"
                            >

                                <p className="uci-contact-company">

                                    UNITED CONSULTING INTERNATIONAL LTD

                                </p>

                                {/* Email */}

                                <div className="contactus-details uci-contact-detail-row">

                                    <MdOutlineEmail
                                        className="uci-contact-detail-icon"
                                        aria-hidden="true"
                                    />

                                    <p className="contact-detail">

                                        <a href="mailto:info@uciconsult.com">
                                            info@uciconsult.com
                                        </a>

                                    </p>

                                </div>

                                {/* Phone */}

                                <div className="contactus-details uci-contact-detail-row">

                                    <MdOutlinePhoneInTalk
                                        className="uci-contact-detail-icon"
                                        aria-hidden="true"
                                    />

                                    <p className="contact-detail">

                                        <a href="tel:+18762391727">
                                            (876) 239-1727
                                        </a>

                                    </p>

                                </div>

                            </div>

                            <hr className="uci-contact-divider" />

                            {/* CALLBACK FORM */}

                            <h3 id="uci-callback-heading">
                                Request a callback
                            </h3>

                            <form
                                className="uci-contact-callback-form"
                                aria-labelledby="uci-callback-heading"
                                aria-busy={sendingCallback}
                                onSubmit={handleCallbackRequest}
                            >

                                <div className="uci-contact-field">

                                    <label
                                        htmlFor="callbackFullName"
                                        className="uci-contact-visually-hidden"
                                    >
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control-request"
                                        id="callbackFullName"
                                        name="fullName"
                                        placeholder="Full Name"
                                        autoComplete="name"
                                        value={callbackData.fullName}
                                        onChange={handleCallbackInputChange}
                                        required
                                    />

                                </div>

                                <div className="uci-contact-field">

                                    <label
                                        htmlFor="callbackPhone"
                                        className="uci-contact-visually-hidden"
                                    >
                                        Contact Number
                                    </label>

                                    <input
                                        type="tel"
                                        inputMode="tel"
                                        className="form-control-request"
                                        id="callbackPhone"
                                        name="phone"
                                        placeholder="Contact Number"
                                        autoComplete="tel"
                                        value={callbackData.phone}
                                        onChange={handleCallbackInputChange}
                                        required
                                    />

                                </div>

                                <div className="form-check uci-contact-check">

                                    <input
                                        className="form-check-input input_check"
                                        type="checkbox"
                                        id="flexCheckDefault"
                                        checked={isChecked}
                                        onChange={handleChange}
                                        required
                                    />

                                    <label
                                        className="form-check-label fs14"
                                        htmlFor="flexCheckDefault"
                                    >
                                        I'm interested in discussing
                                    </label>

                                </div>

                                {isChecked && (

                                    <div className="uci-contact-field">

                                        <label
                                            htmlFor="callbackMessage"
                                            className="uci-contact-visually-hidden"
                                        >
                                            Discussion topic (optional)
                                        </label>

                                        <textarea
                                            className="form-control-request"
                                            id="callbackMessage"
                                            name="message"
                                            rows={3}
                                            placeholder="Type your discussion topic..."
                                            value={callbackData.message}
                                            onChange={handleCallbackInputChange}
                                        />

                                    </div>

                                )}

                                <button
                                    type="submit"
                                    className="btn btn-dark uci-contact-full-button"
                                    disabled={!isChecked || sendingCallback}
                                >

                                    {sendingCallback
                                        ? 'Sending...'
                                        : 'Request a Callback'}

                                </button>

                            </form>

                        </div>

                        {/* RIGHT COLUMN */}

                        <div className="uci-contact-panel uci-contact-booking">

                            <MdOutlineCalendarToday
                                className="uci-contact-calendar-icon"
                                aria-hidden="true"
                            />

                            <h3>
                                Book a consultation
                            </h3>

                            <p className="uci-contact-booking-text">

                                Schedule a consultation at a convenient
                                date and time through UCI's booking calendar.

                            </p>

                            {canBook ? (

                                <a
                                    href={CONSULTATION_BOOKING_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-warning uci-contact-full-button"
                                >

                                    Book a consultation

                                </a>

                            ) : (

                                <>

                                    <button
                                        type="button"
                                        className="btn btn-warning uci-contact-full-button"
                                        disabled
                                        aria-describedby="uci-booking-pending"
                                    >

                                        Book a consultation

                                    </button>

                                    <p
                                        className="uci-contact-booking-pending"
                                        id="uci-booking-pending"
                                    >

                                        Online booking is not available yet.

                                    </p>

                                </>

                            )}

                        </div>

                    </div>

                </div>

            </section>

        </div>

    );
};

export default ContactUs;