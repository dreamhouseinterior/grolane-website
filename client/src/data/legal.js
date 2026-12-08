// English only on purpose: legal wording should be reviewed by your lawyer before it is translated.
// Update this date whenever you change the text.
export const LEGAL_UPDATED = '4 December 2026';

// Each section: h = heading, p = paragraphs, ul = bullet list (optional)
export const PRIVACY = {
  title: 'Privacy Policy',
  intro: 'This policy explains what personal information Grolane collects when you use this website or send us an enquiry, how we use it, and the choices you have.',
  sections: [
    { h: 'Who we are', p: ['Grolane ("we", "us") is a software development company. This policy applies to the website grolane.in and the enquiry and tracking features on it.'] },
    {
      h: 'Information we collect',
      p: ['When you send us an enquiry we collect only what you choose to enter:'],
      ul: [
        'Your name, phone or WhatsApp number and email address.',
        'Your preferred communication language.',
        'What you would like to build, your budget range (optional) and the description of your idea.',
        'Any scope summary created with our Quick Project Scope Builder, and whether you would like our team to work at your location.',
        'A record that you accepted this policy.',
        'A Reference ID that we generate so you can track your enquiry.',
      ],
    },
    { h: 'Technical information', p: ['Our web server keeps standard logs (such as IP address, browser type and the pages requested) for security, spam prevention and troubleshooting. We use your IP address to limit repeated form submissions.', 'At the time of writing this website does not use advertising or analytics trackers. If that changes, we will update this policy first.'] },
    { h: 'Your language choice', p: ['The language you pick on the website is saved in your own browser (local storage) so the site remembers it. This setting is not sent to us.'] },
    {
      h: 'How we use your information',
      p: ['We use your information to:'],
      ul: [
        'Respond to your enquiry, in your preferred language where our team can support it.',
        'Prepare quotations and share updates with you.',
        'Show you the status, updates and quotations for your enquiry when you use the tracking page.',
        'Keep internal records and follow up on your enquiry.',
        'Protect the website against misuse and meet legal obligations.',
      ],
    },
    { h: 'Enquiry tracking', p: ['You can view the status, updates and quotations for your enquiry on the Contact page using your Reference ID together with the email address you used. Please keep your Reference ID private.'] },
    { h: 'Where your information is stored and who can see it', p: ['Enquiry data is stored in a cloud database (MongoDB Atlas). The website is hosted on Amazon Web Services. Our team receives enquiry notifications by email. Only authorised members of our team can open the admin system, which is protected by a login.', 'We do not sell your personal information. We share it only with service providers who help us run the website (hosting, database and email), and where the law requires it.'] },
    { h: 'How long we keep it', p: ['We keep enquiry information for as long as it is needed to respond to you, carry out any project we agree, and maintain our business and legal records. After that we delete or anonymise it. You can ask us to delete it earlier, subject to any legal duty to keep certain records.'] },
    { h: 'Security', p: ['We use encrypted connections (HTTPS), password hashing for team accounts, access controls and rate limiting. No system is completely secure, so we cannot guarantee absolute security, but we work to protect your information.'] },
    {
      h: 'Your rights',
      p: ['Subject to applicable law, including the Digital Personal Data Protection Act, 2023, you may ask us to:'],
      ul: ['Tell you what personal information we hold about you.', 'Correct or update it.', 'Delete it.', 'Stop using it where you withdraw your consent (this does not affect what we did before you withdrew it).'],
    },
    { h: 'Children', p: ['This website is not meant for children under 18, and we do not knowingly collect their information.'] },
    { h: 'Changes to this policy', p: ['We may update this policy from time to time. The date at the top of the page shows when it was last changed.'] },
  ],
};

export const TERMS = {
  title: 'Terms & Conditions',
  intro: 'These terms apply when you use the Grolane website, send an enquiry or receive a quotation from us. By using the website you agree to them.',
  sections: [
    {
      h: 'Using this website',
      p: ['The website gives information about Grolane and lets you contact us. You agree not to:'],
      ul: ['Send spam, false or misleading information.', 'Try to break into, overload or interfere with the website or its systems.', 'Copy or scrape the website in bulk.'],
    },
    { h: 'Enquiries', p: ['Sending an enquiry does not create a contract between you and Grolane. Please give accurate information so that we can reach you. Your Reference ID lets you check the progress of your enquiry, so keep it private.'] },
    { h: 'How we work with you', p: ['Our process is: a conversation about your idea, requirement collection, wireframes, UI/UX design, then your sign-off on the design and a written project agreement. Development begins only after you have approved the finalised design and the agreement.', 'During development we share regular progress updates. Timelines are estimates and depend on timely feedback and approvals from you.'] },
    {
      h: 'Quotations',
      p: ['Quotations shown on the tracking page are prepared for your enquiry and show the items, taxes, validity date and terms stated in them.'],
      ul: ['Prices are in Indian rupees unless the quotation says otherwise.', 'A quotation is an offer for discussion. It becomes a binding commitment only when confirmed in a written project agreement.', 'We may revise or withdraw a quotation before it is confirmed. Revised versions will be shown on your tracking page.'],
    },
    { h: 'Payments', p: ['Payment amounts, stages and due dates are set out in the written project agreement.'] },
    { h: 'Ownership', p: ['The text, design, logo and other content of this website belong to Grolane. Ownership of the software and materials created for a project is decided in the written project agreement. Materials you give us remain yours, and you confirm that you have the right to share them.'] },
    { h: 'Our Work and Industries pages', p: ['Items shown on the Our Work and Industries pages labelled "Reference solution" or "Capability preview" are examples created by Grolane to show what we can build. They are not client projects. We publish a real client project only with that client\'s written permission.'] },
    { h: 'Third-party services', p: ['Some projects use third-party services such as payment gateways, maps and messaging providers. Those services have their own terms, and we are not responsible for their availability or changes.'] },
    { h: 'Disclaimer', p: ['The website is provided "as is". We try to keep it accurate and available but do not promise that it will always be error-free or uninterrupted. We do not guarantee any particular business result from the software we build.'] },
    { h: 'Limitation of liability', p: ['To the extent the law allows, Grolane is not liable for indirect or consequential loss arising from your use of this website. Responsibilities for a project are set out in the written project agreement.'] },
    { h: 'Governing law', p: ['These terms are governed by the laws of India, and the courts of competent jurisdiction in India will handle any dispute.'] },
    { h: 'Changes', p: ['We may update these terms from time to time. The date at the top of the page shows when they were last changed.'] },
  ],
};