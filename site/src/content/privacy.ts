/**
 * Privacy Policy — supplied by George (2026-11-28), published as written.
 * Edits: "[INSERT … EMAIL]" placeholders filled with the site contact email; the mailing-address line is
 * omitted until an address is supplied; two internal notes about confirming the legal entity removed.
 * Lawyer review recommended (see PLACEHOLDERS.md).
 */
import { SITE } from './en.ts';

const E = `<a href="mailto:${SITE.contactEmail}">${SITE.contactEmail}</a>`;
const ul = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const ol = (items: string[]) => `<ol>${items.map((i) => `<li>${i}</li>`).join('')}</ol>`;
const p = (...xs: string[]) => xs.map((x) => `<p>${x}</p>`).join('');
const h3 = (x: string) => `<h3 class="legal-h3">${x}</h3>`;

export const PRIVACY = {
  title: 'Privacy Policy',
  company: 'STACKPROOF AI',
  effective: 'Effective Date: November 29, 2026',
  updated: 'Last Updated: November 29, 2026',
  sections: [
    ['1. Introduction',
      p('Stackproof AI (“Stackproof,” “we,” “our,” or “us”) respects your privacy and is committed to protecting personal information.',
        'This Privacy Policy explains how we collect, use, disclose, store, and protect information when you:') +
      ul(['Visit our website.', 'Contact our business.', 'Request an automation assessment.', 'Schedule a consultation.', 'Submit information through our forms.', 'Purchase or inquire about our services.', 'Communicate with our team.']) +
      p('Stackproof AI is operated by Soulectiv3 LLC, doing business as Stackproof AI.', 'By using our website or services, you acknowledge this Privacy Policy.')],
    ['2. Information we collect',
      p('We may collect the following categories of information.') +
      h3('A. Information You Provide') + p('Depending on how you interact with us, we may collect:') +
      ul(['Full name.', 'Business name.', 'Business email address.', 'Telephone number.', 'Job title or professional role.', 'Website address.', 'Business industry.', 'Information about your business operations.', 'Automation requirements and business objectives.', 'Information submitted through contact or assessment forms.', 'Communications sent to our business.']) +
      p('Please do not submit passwords, API keys, financial account credentials, or other sensitive information through general website forms.') +
      h3('B. Automatically Collected Information') + p('When you visit our website, certain technical information may be collected automatically, including:') +
      ul(['IP address.', 'Browser type and version.', 'Device type.', 'Operating system.', 'Pages visited.', 'Referring website.', 'Approximate geographic location.', 'Date and time of website visits.', 'Website interaction and diagnostic information.']) +
      p('This information may be collected through hosting infrastructure, security services, analytics tools, and similar technologies where enabled.') +
      h3('C. Cookies and Similar Technologies') + p('Our website and service providers may use cookies, pixels, or similar technologies to:') +
      ul(['Maintain website functionality.', 'Improve website performance.', 'Understand website traffic.', 'Identify technical issues.', 'Protect against suspicious activity.', 'Remember certain website preferences.']) +
      p('You can manage cookies through your browser settings. Where legally required, we will request consent before using non-essential cookies or similar tracking technologies.')],
    ['3. How we use your information',
      p('We may use collected information to:') +
      ol(['Respond to inquiries and customer requests.', 'Schedule consultations and business assessments.', 'Evaluate potential automation opportunities.', 'Prepare proposals and service recommendations.', 'Deliver consulting and automation services.', 'Communicate about projects and service updates.', 'Improve our website and business operations.', 'Maintain website security and prevent fraud.', 'Troubleshoot technical problems.', 'Maintain business records.', 'Comply with applicable legal obligations.', 'Protect our legal rights and business interests.']) +
      p('We will not use personal information for purposes materially different from those described in this policy without providing appropriate notice or obtaining consent where required.')],
    ['4. AI, automation, and third-party processing',
      p('Stackproof AI provides AI consulting, workflow automation, business operations, and related technology services.', 'Depending on the services requested, information may be processed through third-party technology providers.', 'These providers may include:') +
      ul(['Cloud hosting and infrastructure providers.', 'Website security and performance providers.', 'Appointment scheduling platforms.', 'Customer relationship management platforms.', 'Email service providers.', 'Database and storage providers.', 'AI model and API providers.', 'Workflow automation platforms.', 'Analytics providers.']) +
      p('Examples of technologies that may be used include Cloudflare, Cal.com, Supabase, HubSpot, n8n, Google, Anthropic, and Google Gemini.', 'The actual providers used will depend on the website configuration and services delivered.', 'These providers may process information on our behalf to provide their services.', 'We take reasonable steps to use providers with appropriate security and privacy protections.',
        '<strong>AI processing:</strong> When AI tools are used to deliver services, information may be transmitted to an AI service provider for processing. We will use appropriate safeguards and contractual protections where applicable.',
        'We do not authorize third-party providers to use confidential customer information for unrelated purposes unless permitted by the applicable agreement or law.')],
    ['5. How we share information',
      p('We may disclose information in the following circumstances:') +
      h3('A. Service Providers') + p('We may share information with trusted service providers that help us operate our website, manage communications, deliver services, and maintain our infrastructure.') +
      h3('B. Business Operations') + p('Information may be shared with authorized personnel and contractors who need access to perform legitimate business functions.') +
      h3('C. Legal Requirements') + p('We may disclose information when reasonably necessary to:') +
      ul(['Comply with applicable laws.', 'Respond to lawful legal requests.', 'Protect our rights and property.', 'Investigate suspected fraud.', 'Address security incidents.', 'Protect individuals from serious harm.']) +
      h3('D. Business Transfers') + p('Information may be transferred as part of a merger, acquisition, restructuring, financing, or sale of business assets, subject to applicable privacy laws.',
        'We do not sell personal information for monetary consideration as a business practice.', 'Where applicable privacy laws define selling or sharing more broadly, including certain advertising or tracking activities, we will provide the required disclosures and choices.')],
    ['6. Data retention',
      p('We retain personal information only for as long as reasonably necessary to:') +
      ul(['Provide requested services.', 'Maintain business relationships.', 'Fulfill contractual obligations.', 'Resolve disputes.', 'Maintain appropriate business records.', 'Meet legal and regulatory requirements.', 'Protect our legitimate business interests.']) +
      p('Retention periods depend on the type of information, its purpose, applicable legal requirements, and operational needs.', 'When information is no longer required, we will take reasonable steps to delete, anonymize, or securely dispose of it.')],
    ['7. Data security',
      p('We use reasonable administrative, technical, and organizational safeguards designed to protect personal information.', 'These safeguards may include:') +
      ul(['Access controls.', 'Authentication requirements.', 'Encryption where appropriate.', 'Secure hosting infrastructure.', 'Restricted access to confidential information.', 'Monitoring and security reviews.', 'Secure handling of business records.']) +
      p('No method of electronic storage or internet transmission is completely secure.', 'Although we take reasonable precautions, we cannot guarantee absolute security.', 'If a personal information breach occurs, we will respond and provide notifications as required by applicable law.')],
    ['8. Your privacy rights',
      p('Depending on your location and applicable privacy laws, you may have rights concerning your personal information.', 'These rights may include:') +
      ul(['Requesting access to personal information.', 'Requesting correction of inaccurate information.', 'Requesting deletion of personal information.', 'Requesting a copy of certain information.', 'Requesting information about how personal information is processed.', 'Objecting to certain processing activities.', 'Withdrawing consent where processing relies on consent.', 'Opting out of certain targeted advertising or data-sharing activities.', 'Requesting that we limit certain uses of sensitive personal information where applicable.', 'Appealing certain privacy-related decisions where required by law.']) +
      h3('How to Exercise Your Rights') + p('To submit a privacy request, contact:', `Email: ${E}`, 'Please include:') +
      ul(['Your name.', 'Your contact information.', 'The nature of your request.', 'Sufficient information to help us identify the relevant records.']) +
      p('We may need to verify your identity before processing certain requests.', 'We will respond within the timeframes required by applicable law.', 'We will not unlawfully discriminate against individuals for exercising their privacy rights.')],
    ['9. California privacy rights',
      p('California residents may have additional rights under the California Consumer Privacy Act, as amended by the California Privacy Rights Act (CCPA/CPRA), where applicable.', 'These rights may include:') +
      ul(['The right to know what categories of personal information are collected.', 'The right to access specific personal information.', 'The right to request deletion.', 'The right to correct inaccurate information.', 'The right to opt out of the sale or sharing of personal information.', 'The right to limit certain uses of sensitive personal information.', 'The right to receive equal service and pricing when exercising applicable privacy rights.']) +
      p('We will provide additional disclosures and mechanisms where required by applicable California law.', 'To submit a California privacy request, contact:', E)],
    ['10. International visitors',
      p('Stackproof AI may provide services to businesses and individuals located in different countries.', 'Depending on your location, personal information may be processed or stored in countries other than your country of residence.', 'Where applicable, we use appropriate safeguards for international data transfers.',
        'Individuals located in the European Economic Area, United Kingdom, or other jurisdictions with applicable data protection laws may have additional rights.', 'Where the General Data Protection Regulation (GDPR) applies, our processing may rely on one or more of the following legal bases:') +
      ul(['Consent.', 'Performance of a contract.', 'Compliance with legal obligations.', 'Legitimate interests, where those interests are not overridden by individual rights.']) +
      p('Individuals may contact us to exercise their applicable data protection rights.')],
    ['11. Third-party websites',
      p('Our website may contain links to third-party websites, applications, or services.', 'These third parties operate under their own privacy policies and terms.', 'Stackproof AI is not responsible for the privacy practices, security, or content of external websites.', 'We encourage visitors to review the privacy policies of third-party services before providing information.')],
    ['12. Children’s privacy',
      p('Our website and business services are intended for businesses, professionals, and individuals aged 18 or older.', 'We do not knowingly collect personal information directly from children under 13.', 'If we become aware that we have collected personal information from a child in circumstances where parental consent is required, we will take appropriate steps to address the information.')],
    ['13. Marketing communications',
      p('We may use contact information to send relevant business communications, service updates, or marketing messages where permitted by applicable law.', 'You may opt out of marketing emails by using the unsubscribe instructions included in the communication or by contacting us.', 'Opting out of marketing communications does not prevent us from sending essential service, security, legal, or transactional messages.', 'We do not authorize deceptive or misleading marketing communications.')],
    ['14. Changes to this privacy policy',
      p('We may update this Privacy Policy to reflect changes in:') +
      ul(['Our business operations.', 'Our website functionality.', 'Our technology providers.', 'Applicable privacy laws.', 'Our data collection and processing practices.']) +
      p('When changes are made, we will update the Last Updated date displayed at the top of this page.', 'Where legally required, we will provide additional notice or obtain consent before implementing material changes.')],
    ['15. Contact information',
      p('For questions, concerns, or requests relating to this Privacy Policy, contact:') +
      `<dl class="legal-contact"><div><dt>Business</dt><dd>Stackproof AI</dd></div><div><dt>Legal Operator</dt><dd>Soulectiv3 LLC</dd></div><div><dt>Email</dt><dd>${E}</dd></div><div><dt>Website</dt><dd><a href="${SITE.origin}/">${SITE.origin.replace('https://', '')}</a></dd></div></dl>` +
      p('We welcome privacy-related questions and will make reasonable efforts to address them in accordance with applicable law.')],
  ] as Array<[string, string]>,
};
