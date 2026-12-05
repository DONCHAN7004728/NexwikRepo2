// Nexwik legal pages: Privacy Policy, Terms & Conditions, Refund Policy, Security.
// Company facts are from the MCA master data and the Memorandum of Association. Edit the wording here;
// app.js renders it at /privacy-policy, /terms-and-conditions, /refund-policy and /security.
(function () {
  const CO = {
    name: 'Nexwik Private Limited',
    cin: 'U63122DC2026PTC475614',
    roc: 'Registrar of Companies, Delhi II',
    incorporated: '6 October 2026',
    address: '4923, Basement, Gali No. 40, Reghar Pura, Karol Bagh, Central Delhi, New Delhi, Delhi – 110005, India',
    email: 'info.nexwik@gmail.com',
    updated: '2 November 2026',
  };

  // site: { supportEmail, supportPhone } from the server's settings.
  const mail = (e) => `<a href="mailto:${e}">${e}</a>`;
  const link = (path, text) => `<a href="${path}" data-link>${text}</a>`;
  // Escalation matrix: who to write to, and when to move to the next level.
  const ESC = { risk: 'compliance.nexwik@gmail.com', director: 'info.nexwik@gmail.com' };
  const escalation = (site) => `
    <div class="esc-wrap"><table class="esc-table">
      <thead><tr><th>Level</th><th>Who</th><th>Contact</th><th>When to write</th><th>Response</th></tr></thead>
      <tbody>
        <tr><td><span class="esc-lvl">1</span></td><td><b>Customer Support</b></td>
          <td>${mail(site.supportEmail || ESC.risk)}${site.supportPhone ? `<br>${site.supportPhone}` : ''}</td>
          <td>First point of contact for any query, request or complaint.</td><td>Acknowledged within 2 working days; resolved within 7 working days.</td></tr>
        <tr><td><span class="esc-lvl">2</span></td><td><b>Risk Team</b></td>
          <td>${mail(ESC.risk)}</td>
          <td>If Level 1 has not resolved it within 7 working days, or you are not satisfied with the reply. Report fraud, suspicious activity or security issues here directly.</td><td>Within 5 working days.</td></tr>
        <tr><td><span class="esc-lvl">3</span></td><td><b>Director</b></td>
          <td>${mail(ESC.director)}</td>
          <td>If Level 2 has not resolved it within 5 working days, or you are not satisfied with the reply.</td><td>Final reply within 30 days of your first complaint.</td></tr>
      </tbody></table></div>
    <p class="small">When escalating, write from your registered email address, use the subject <b>“Escalation – Level 2”</b> or <b>“Escalation – Level 3”</b>, and include your application or merchant ID, the transaction reference (if any), and the earlier correspondence.</p>`;
  const contactBlock = (site, role = 'Grievance Officer') => `
    <div class="legal-contact">
      <b>${role}</b><br>
      ${CO.name}<br>
      ${CO.address}<br>
      Email: ${mail(CO.email)}${site.supportEmail && site.supportEmail !== CO.email ? ` · Support: ${mail(site.supportEmail)}` : ''}${site.supportPhone ? `<br>Phone: ${site.supportPhone}` : ''}
    </div>`;

  const PAGES = {
    'privacy-policy': {
      title: 'Privacy Policy',
      intro: (site) => `<p>This Privacy Policy explains how ${CO.name} (“<b>Nexwik</b>”, “<b>we</b>”, “<b>us</b>”) collects, uses, shares and protects personal data when you visit nexwik.in, apply to become a Nexwik merchant through our onboarding portal, or use our services. It is issued under the Digital Personal Data Protection Act, 2023 (“DPDP Act”) and the rules made under it, the Information Technology Act, 2000 and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011.</p>
        <p>${CO.name} is a company incorporated in India (CIN ${CO.cin}), with its registered office at ${CO.address}. For the personal data described here, Nexwik is the <b>Data Fiduciary</b>.</p>`,
      sections: [
        ['What we collect', (site) => `
          <p><b>When you visit the website:</b> your enquiry or newsletter details if you send them to us (name, email, phone number, city, address), and basic technical data our servers record for security, such as IP address, browser type and the time of the request.</p>
          <p><b>When you apply as a merchant</b> (you, or a person authorised by your business):</p>
          <ul>
            <li>Your name, email address and mobile number, and your consent record (date, time and IP address).</li>
            <li>Business details: legal and trade name, constitution, PAN, GSTIN, CIN/LLPIN or registration number, address, website, nature of business, turnover and expected transaction volumes, and contact persons.</li>
            <li>Business documents: certificate of incorporation or registration, PAN, GST certificate, MOA/AOA or partnership deed, MCA master data, shareholding pattern, board resolution, photographs of the business premises.</li>
            <li>Bank details: account holder name, account number, IFSC, cancelled cheque and bank statements (and any password you give us to open a protected statement).</li>
            <li>KYC of directors, partners, proprietors, authorised signatories and beneficial owners: name, designation, DIN, PAN, date or year of birth, gender, address, photograph, and a <b>masked</b> Aadhaar (only the last 4 digits visible). We do not accept or store unmasked Aadhaar.</li>
            <li>Declarations and annexures you sign, the agreement, and its electronic-signature records and audit trail.</li>
          </ul>
          <p><b>When you use our services:</b> transaction details needed to carry them out, such as beneficiary details, amounts, virtual account details and transaction references.</p>`],
        ['Why we use it', () => `
          <ul>
            <li>To verify your identity and your business, and to complete Know Your Customer (KYC) and due-diligence checks required by law and by our partner banks and payment service providers.</li>
            <li>To prepare, sign and keep the agreement between you and Nexwik.</li>
            <li>To provide our services — the Nexwik platform, virtual account APIs and payout and reconciliation APIs, used through our Banking Partners (banks and other regulated entities) — and to handle settlements, reconciliation, reports and support.</li>
            <li>To send you sign-in codes, updates on your application and service messages.</li>
            <li>To prevent fraud and misuse, keep our systems secure, and meet our legal and regulatory obligations, including under the Prevention of Money-laundering Act, 2002.</li>
            <li>To answer your enquiries and, if you subscribed, to send you updates. You can unsubscribe at any time.</li>
          </ul>
          <p>We process your personal data on the basis of your <b>consent</b>, which you give when you sign up, and for <b>legitimate uses</b> allowed by the DPDP Act, such as complying with law. We do not sell your personal data, and we do not use it for advertising.</p>`],
        ['Documents are read on our own servers', () => `
          <p>To save you typing, the portal reads details such as PAN, GSTIN and names from the documents you upload. This happens on Nexwik’s own servers; documents are not sent to outside text-recognition services. Automatically read details can be wrong, so you check and correct them before you submit.</p>`],
        ['Who we share it with', () => `
          <p>Only as needed for the purposes above, and only under confidentiality and data-protection obligations:</p>
          <ul>
            <li><b>Our Banking Partners</b> (banks, payment system operators and other regulated entities), to onboard you and carry out transactions.</li>
            <li><b>Our electronic-signature provider (Leegality)</b> and the licensed eSign service providers it uses, to have the agreement signed with Aadhaar eSign. Aadhaar authentication is done by them with UIDAI; Nexwik does not receive your Aadhaar number or Aadhaar OTP.</li>
            <li><b>Service providers who run our systems</b>: our hosting provider (servers in India) and our email provider, which delivers sign-in codes and notices.</li>
            <li><b>Professional advisers</b> such as auditors and lawyers.</li>
            <li><b>Government, regulators and law-enforcement agencies</b> (for example the Financial Intelligence Unit – India) when the law requires it.</li>
          </ul>`],
        ['How long we keep it', () => `
          <p>We keep KYC records, the agreement and transaction records for as long as you are a Nexwik merchant and for <b>five years</b> after the relationship ends or the transaction is completed, or longer where the law requires. If your application is never submitted or is not approved, you may ask us to delete it; we will, unless the law requires us to keep it. Enquiries and newsletter sign-ups are kept until you ask us to delete them.</p>`],
        ['Your rights', (site) => `
          <p>Under the DPDP Act you may:</p>
          <ul>
            <li>ask for a summary of the personal data we hold about you and how we use it, and the names of those we shared it with;</li>
            <li>ask us to correct, complete or update it — you can also update most details yourself in the onboarding portal until you submit;</li>
            <li>ask us to erase it, unless we must keep it to provide the services or to comply with law;</li>
            <li>withdraw your consent — this does not affect processing already done, but we may then be unable to continue onboarding or providing services;</li>
            <li>nominate a person to exercise these rights on your behalf in case of death or incapacity;</li>
            <li>raise a grievance with us, and if you are not satisfied, approach the Data Protection Board of India.</li>
          </ul>
          <p>Write to us at ${mail(CO.email)} from your registered email address. We may need to verify your identity before acting on a request.</p>`],
        ['Cookies', () => `
          <p>We use only cookies that the website needs to work: a session cookie that keeps you signed in to the onboarding portal (and a similar one for Nexwik staff). They are marked secure and cannot be read by other websites. We do not use advertising or analytics cookies, and we do not track you across other websites.</p>
          <p>The website loads its fonts from Google Fonts, so your browser connects to Google’s servers to fetch them.</p>`],
        ['Security', () => `<p>We protect personal data with reasonable security safeguards, described on our ${link('/security', 'Security')} page. If a personal data breach occurs, we will inform affected persons and the Data Protection Board of India as the law requires.</p>`],
        ['Children', () => `<p>Our services are for businesses and for adults acting on their behalf. We do not knowingly collect personal data of children.</p>`],
        ['Changes to this policy', () => `<p>We may update this policy. The “Last updated” date above shows when it last changed. If the change is significant, we will tell merchants by email or on the portal.</p>`],
        ['Contact and grievances', (site) => `<p>For questions, requests or complaints about your personal data, use the escalation matrix below. Requests to exercise your data rights can also be sent straight to our Grievance Officer. We acknowledge complaints within 2 working days and resolve them within 30 days.</p>${escalation(site)}${contactBlock(site)}<p>If your grievance is not resolved, you may approach the Data Protection Board of India.</p>`],
      ],
    },

    'terms-and-conditions': {
      title: 'Terms & Conditions',
      intro: () => `<p>These Terms & Conditions (“<b>Terms</b>”) govern your use of nexwik.in, the Nexwik merchant onboarding portal and the Nexwik platform, operated by ${CO.name} (CIN ${CO.cin}), registered office at ${CO.address} (“<b>Nexwik</b>”, “<b>we</b>”, “<b>us</b>”). By using them you agree to these Terms.</p>
        <p>They summarise the key terms of the <b>Master Services Agreement</b> (“<b>Agreement</b>”) that every approved merchant signs with Nexwik, together with its Schedules and Annexures. Once you have signed the Agreement, the Agreement governs the services; if it differs from these Terms, the Agreement prevails.</p>`,
      sections: [
        ['What Nexwik is — and is not', () => `
          <ul>
            <li>Nexwik is an <b>independent technology infrastructure and software provider</b>. We build, host and provide application programming interfaces (APIs), a web platform and related tools that let businesses use financial services offered through banks and other regulated entities (“<b>Banking Partners</b>”).</li>
            <li>Nexwik is <b>not</b> a bank, non-banking financial company, payment aggregator, payment gateway, money transmitter, escrow agent or custodian of funds. We do not accept, hold or own your money or your customers’ money in our own name or account. All funds are held, moved and settled by Banking Partners under their own terms and the law.</li>
            <li>Nexwik does not guarantee, insure or underwrite any funds or transactions. Settlement, credit, chargeback and counterparty risk on money flows stays with the merchant and the relevant Banking Partner.</li>
          </ul>`],
        ['Our services', () => `
          <ul>
            <li><b>Virtual Account APIs</b> — to create and manage virtual accounts for collection, reconciliation and payment of funds.</li>
            <li><b>Payout and Reconciliation APIs</b> — to disburse payments to, and reconcile payments from, your own customers and beneficiaries.</li>
            <li>Documentation, training and support for these services, and related services agreed in writing.</li>
          </ul>
          <p>You may use the services only for the <b>Permitted Use Cases</b> you selected (such as merchant settlements, vendor or supplier payouts, utility bill payment settlements, refunds to your customers, or salary and payroll). To use them for anything else you must first tell us in writing. Higher-risk use cases — such as domestic money transfer, AEPS settlements, wallet loads and payouts to unverified individuals — need enhanced due diligence. The services may be used only within India, under the transaction limits set for you.</p>`],
        ['Becoming a merchant', () => `
          <ul>
            <li>The portal is for businesses established in India — companies, LLPs, partnership firms and sole proprietorships — acting through a person aged 18 or over who is authorised to act for the business.</li>
            <li>You must submit true, complete and current information and genuine, unaltered documents. The portal reads some details from your documents automatically; you must check and correct them before you submit, and you are responsible for the details you submit.</li>
            <li>Submitting an application does not mean it is approved. Nexwik and its Banking Partners may verify any information, ask for more documents, and approve or decline an application.</li>
            <li>An approved merchant signs the Agreement, its Schedules and Annexures by Aadhaar eSign; the e-stamp certificate forms part of it. Electronic signatures and the eSign audit trail are valid and binding proof of signing.</li>
          </ul>`],
        ['Your account and access', () => `
          <ul>
            <li>Keep your login details, access keys and the email account used for sign-in codes confidential. You are responsible for everything done through your account or access keys, including by your authorised users.</li>
            <li>Tell us at once of any unauthorised use of your account or the services.</li>
            <li>You are responsible for integrating the APIs with your own systems and for any software you use to connect to them.</li>
            <li>You must store data obtained through the services only on servers located in India.</li>
          </ul>`],
        ['Funding: only from your registered bank account', () => `
          <ul>
            <li>You may fund or load your balance <b>only from your Registered Bank Account</b> — the account in your own name whose bank statement and cancelled cheque were verified at onboarding.</li>
            <li>Money from any other source — another person, UPI ID, card, wallet or account, even if related to you — is <b>Third-Party Funds</b>. It is not treated as your balance, cannot be used for payouts, and may be held, reversed to the account it came from (less bank charges), or dealt with as an authority directs.</li>
            <li>A new or changed bank account can be used only after you submit a fresh bank statement and cancelled cheque and we approve it in writing.</li>
            <li>Any amount credited to you by mistake must be repaid on demand.</li>
          </ul>`],
        ['Your promises to us', () => `
          <p>Every day you use the services, you confirm that:</p>
          <ul>
            <li>all funds you load, route or pay out are your own lawful funds from the genuine business you declared;</li>
            <li>you are the real owner of those funds and are not acting as a front or nominee for anyone, and you do not lend your account or access keys to others;</li>
            <li>every payout is to a genuine beneficiary for a lawful purpose, and you keep proof of it;</li>
            <li>you hold every licence and registration your business needs, and no proceeding about any prohibited activity is pending or threatened against you or your directors, partners or owners;</li>
            <li>neither you nor your directors, owners or affiliates are on any sanctions list, and you have no ownership from the People’s Republic of China or any other country restricted by the Government of India or OFAC.</li>
          </ul>
          <p>Nexwik and its Banking Partners rely on these promises and on your Merchant Declaration. A false declaration may also have civil and criminal consequences, including under the Bharatiya Nyaya Sanhita, 2023.</p>`],
        ['Prohibited activities', () => `
          <p>You must never use the services for, or for any funds connected with:</p>
          <ul>
            <li>money laundering, proceeds of crime, black money, tax evasion or benami transactions;</li>
            <li>online money gaming, betting, gambling, wagering or lotteries (other than State-authorised), whether of skill or chance, including anything prohibited under the Promotion and Regulation of Online Gaming Act, 2025;</li>
            <li>fraud, cyber-fraud, mule accounts, identity theft, phishing, or investment or task scams;</li>
            <li>terror financing, or dealings with sanctioned persons or countries;</li>
            <li>breaches of FEMA, unauthorised deposit-taking, chit or collective investment schemes, or crypto and other virtual digital assets, NFTs or metaverse assets;</li>
            <li>anything prohibited or restricted by RBI, a Banking Partner, a payment network or Nexwik’s policies.</li>
          </ul>
          <p>You must also not split or route transactions to avoid limits or monitoring; copy, reverse-engineer, resell or share the software or APIs; bypass security; upload harmful code; or scrape the platform with automated tools.</p>`],
        ['Checks, holds and reporting', () => `
          <ul>
            <li>We may carry out due diligence, re-KYC, sanctions screening and transaction monitoring at any time. You must provide requested documents and information within <b>3 working days</b>, and tell us within 7 days of any change in your ownership, directors or partners, address, bank account or business — and within 24 hours of any investigation, sanctions listing, notice, freeze or FIR relating to you.</li>
            <li>Where there is a compliance concern — for example suspected fraud, Third-Party Funds, an instruction from an authority, or a breach of these Terms — we may hold or delay settlements, keep a reserve, set limits, set off amounts you owe us, or suspend the services, without prior notice where notice is not practicable or is not allowed by law.</li>
            <li>Amounts held are <b>held, not forfeited</b>: once the issue is resolved they are released to you, reversed to their source, or dealt with as an authority directs.</li>
            <li>We may report transactions to FIU-IND, other authorities and Banking Partners, share records with them and follow their directions, including freeze or debit orders.</li>
          </ul>`],
        ['Fees', () => `
          <ul>
            <li>Fees are set out in Schedule A of your Agreement and are exclusive of taxes, which are charged separately. You may deduct TDS as the law requires and give us the TDS certificates.</li>
            <li>You bear the stamp duty on the Agreement.</li>
            <li>Overdue amounts carry interest at 2.5% per month from the due date until paid.</li>
            <li>Refunds of fees are covered by our ${link('/refund-policy', 'Refund Policy')}.</li>
          </ul>`],
        ['Availability', () => `<p>The services are provided “as is” and depend on Banking Partners and other third parties. We are not responsible for delays, errors or interruptions caused by third parties. We may have scheduled maintenance, which we tell you about by email where practicable.</p>`],
        ['Liability', () => `
          <ul>
            <li>Neither party is liable for indirect, incidental or consequential loss, including loss of profit, business, goodwill or data.</li>
            <li>Nexwik’s total liability is limited to the fees you actually paid Nexwik in the <b>3 calendar months</b> before the claim arose.</li>
            <li>These limits do not protect a merchant for its own fraud or misrepresentation, breaches of AML, KYC or sanctions obligations, prohibited activities, Third-Party Funds, data breaches it causes, misuse of Nexwik’s intellectual property or confidential information, or regulatory penalties caused by it.</li>
          </ul>`],
        ['Indemnity', () => `<p>You agree to indemnify Nexwik, its affiliates, directors, employees and Banking Partners against all losses, claims, penalties, frozen or debited amounts and legal costs arising from your fraud or wrongful acts, breach of these Terms, the Agreement or the law, false declarations, prohibited activities, Third-Party Funds, chargebacks or disputed transactions of your business, actions by authorities concerning your funds or transactions, data breaches from your systems, or your lack of a required licence. If an authority freezes or debits an account of Nexwik or a Banking Partner because of your transactions, you must pay that amount immediately.</p>`],
        ['Confidentiality and intellectual property', () => `
          <ul>
            <li>Each party keeps the other’s confidential information confidential and uses it only for the Agreement. This does not stop Nexwik from sharing information with authorities or Banking Partners as described above.</li>
            <li>The platform, software, APIs, documentation, and the Nexwik name and logo belong to Nexwik or its licensors. You may use Nexwik’s marks only with our prior consent. Logos of partners shown on the website belong to their owners.</li>
            <li>Personal data is handled as described in our ${link('/privacy-policy', 'Privacy Policy')}.</li>
          </ul>`],
        ['Suspension and termination', () => `
          <ul>
            <li>Either party may end the Agreement on <b>30 days’</b> written notice without giving a reason, or by notice if the other party becomes insolvent or does not cure a material breach within 30 days.</li>
            <li>Nexwik may suspend the services for security risks, unauthorised access, breach of law, or fees unpaid 30 days after the due date — and may suspend or terminate at once where an authority requires it, or where there is suspected fraud, AML, KYC or sanctions breach, or serious reputational or regulatory risk.</li>
            <li>On termination, amounts due are paid, licences end, and held amounts are dealt with as described above. Your record-keeping, indemnity and confidentiality obligations continue.</li>
          </ul>`],
        ['Records and changes', () => `
          <ul>
            <li>Keep your transaction records for at least 5 years, or longer if the law requires. Nexwik’s system logs and statements are conclusive evidence of transactions and balances, save for manifest error.</li>
            <li>We may change these Terms, and the terms of the Agreement, by notice to your registered contact details. Continuing to use the services after a change takes effect means you accept it. The “Last updated” date above shows when these Terms last changed.</li>
          </ul>`],
        ['Complaints and escalation', (site) => `<p>Raise any query or complaint about the portal or the services through the escalation matrix below. Each level gives you a reply within the time shown; if you are not satisfied, move to the next level.</p>${escalation(site)}`],
        ['Governing law and disputes', () => `<p>These Terms and the Agreement are governed by the laws of India. Disputes are first to be settled amicably. If not settled within 30 days, they are finally resolved by arbitration before a sole arbitrator under the Arbitration and Conciliation Act, 1996, seated in <b>New Delhi</b>, in English. Subject to this, the courts at New Delhi have exclusive jurisdiction, including for interim relief.</p>`],
        ['Contact', (site) => `<p>Questions about these Terms can be sent to:</p>${contactBlock(site, 'Nexwik Private Limited')}`],
      ],
    },

    'refund-policy': {
      title: 'Refund Policy',
      intro: () => `<p>This Refund Policy explains when fees and money are refunded or returned for services provided through the Nexwik platform. It follows the Master Services Agreement that every merchant signs with Nexwik (“<b>Agreement</b>”), which prevails if anything here differs.</p>
        <p>Nexwik is a technology provider and does not hold funds in its own name; balances and payouts are held and moved by our Banking Partners (banks and other regulated entities). Returns of money therefore happen through the Banking Partner concerned.</p>`,
      sections: [
        ['Fees', () => `
          <ul>
            <li>Fees are as set out in Schedule A of your Agreement, plus applicable taxes.</li>
            <li><b>No refund</b> of fees if you end the Agreement for convenience or stop using the services during its term.</li>
            <li>If <b>Nexwik</b> ends the Agreement for convenience, we refund the pro-rata part of any fee you paid in advance for the current period.</li>
            <li>Ending the Agreement does not cancel fees already payable for the period before it ended.</li>
            <li>Fees charged twice, charged on a transaction that failed, or charged by mistake are refunded in full, or adjusted against your next invoice.</li>
          </ul>`],
        ['Failed payouts', () => `
          <ul>
            <li>If a payout fails or is returned by the beneficiary’s bank, the amount is credited back to your balance once the Banking Partner confirms it — usually within <b>5 to 7 working days</b>, sometimes longer if the bank needs more time.</li>
            <li>A payout showing as <b>pending</b> will either complete or be credited back; please wait for its final status before raising a request.</li>
          </ul>`],
        ['Successful payouts', () => `<p>A payout successfully credited to the beneficiary cannot be reversed by Nexwik. If money went to a wrong beneficiary because of details you entered, we will help you with a recovery request to the bank, but recovery depends on the bank and the beneficiary and is not guaranteed.</p>`],
        ['Money from other sources (Third-Party Funds)', () => `<p>Your balance can be funded only from your Registered Bank Account. Money received from any other account, UPI ID, card or wallet is not added to your balance or refunded to you; it may be held while its source is checked, and is reversed to the account it came from after deducting bank charges, or dealt with as an authority directs.</p>`],
        ['Held amounts', () => `<p>Amounts held for a compliance reason, or kept as a reserve, under the Agreement are held, not forfeited. Once the issue is resolved they are released to you, reversed to their source, or dealt with as an authority directs. They may be held as long as reasonably needed to cover chargebacks, reversals, fraud losses or directions of an authority.</p>`],
        ['Mistaken credits', () => `<p>If an amount is credited to you by mistake, it must be repaid on demand, and may be recovered from your balance or from amounts due to you.</p>`],
        ['How to raise a request', (site) => `
          <ol>
            <li>Email ${mail(site.supportEmail || CO.email)} from your registered email address, within <b>30 days</b> of the transaction or invoice.</li>
            <li>Include your application or merchant ID, the transaction reference or invoice number, date, amount, and what went wrong.</li>
            <li>We acknowledge your request within 2 working days and tell you the outcome, normally within 7 working days. Approved refunds are paid to your Registered Bank Account or credited to your balance.</li>
          </ol>`],
        ['Not satisfied? Escalation matrix', (site) => `<p>If your refund request is not resolved in time, or you are not satisfied with the outcome, escalate it as shown below. Disputes under the Agreement are resolved as set out in it.</p>${escalation(site)}`],
      ],
    },

    security: {
      title: 'Security',
      intro: () => `<p>Merchants trust us with sensitive business and identity documents. This page describes how Nexwik protects them and how you can help keep your account safe.</p>`,
      sections: [
        ['Secure connection', () => `<ul>
          <li>The website and portal are available only over encrypted HTTPS connections, with certificates renewed automatically. Browsers are told to always use HTTPS for nexwik.in.</li>
          <li>Merchant and staff sessions use secure, HttpOnly cookies that are sent only over HTTPS and cannot be read by scripts or by other websites.</li></ul>`],
        ['Signing in without passwords', () => `<ul>
          <li>Merchants sign in with a one-time 6-digit code sent to their registered email address. There is no password that could be guessed or reused elsewhere.</li>
          <li>Each code is valid for 10 minutes and works only once. We store codes only in a protected (hashed) form.</li>
          <li>After 5 wrong attempts a code stops working, and the number of codes that can be requested is limited, to stop guessing.</li></ul>`],
        ['Your documents and data', () => `<ul>
          <li>Documents and data are stored on servers located in India. Documents are read on our own servers and are not sent to outside text-recognition services.</li>
          <li>We accept only <b>masked</b> Aadhaar copies and reject unmasked ones at upload, so full Aadhaar numbers are not stored.</li>
          <li>Uploads are limited to PDF documents and JPG/PNG photographs of up to 10 MB, and files are checked before they are accepted.</li>
          <li>Only authorised Nexwik staff can open applications, through a password-protected admin console. Every review decision, agreement and signature step is recorded in an activity log.</li></ul>`],
        ['Servers', () => `<ul>
          <li>The servers accept only web traffic and administrator access; everything else is blocked by a firewall.</li>
          <li>Security updates are installed automatically, and repeated failed administrator logins are blocked.</li>
          <li>Data is backed up every day.</li></ul>`],
        ['Agreements signed with Aadhaar eSign', () => `<ul>
          <li>Agreements are signed with Aadhaar eSign through our electronic-signature provider. The signatory authenticates with an OTP sent by UIDAI to their Aadhaar-linked mobile; Nexwik never sees that OTP.</li>
          <li>The signer’s Aadhaar eSign certificate is checked against the signatory details on record — name, year of birth, gender and the last 4 digits of Aadhaar — and a signature that does not match is not accepted.</li>
          <li>Each signed agreement comes with an audit trail.</li></ul>`],
        ['Payments', () => `<p>Funds, payments and settlements are held and processed by our Banking Partners (banks and other regulated entities), not by Nexwik. Nexwik does not ask for or store card numbers, CVVs, UPI PINs or net-banking passwords.</p>`],
        ['Protect yourself from fraud', (site) => `<ul>
          <li><b>Nexwik will never ask you</b> for a sign-in code, OTP, UPI PIN, card details or password by phone, SMS, WhatsApp or email. Never share them with anyone.</li>
          <li>Our sign-in codes come only from our official email address and only when you request one on nexwik.in. Check that the website address is <b>https://nexwik.in</b> before you enter your details.</li>
          <li>Keep the email account you use with Nexwik secure, with a strong password and two-step verification, because sign-in codes are sent there.</li>
          <li>If you receive a suspicious call or message in Nexwik’s name, or think someone has accessed your application, write to our Risk Team at ${mail(ESC.risk)} straight away.</li></ul>`],
        ['Report a security issue', () => `<p>If you believe you have found a security weakness in our website or portal, please email our Risk Team at ${mail(ESC.risk)} with the subject “Security” and the details. Please do not access, change or delete data that is not yours, and give us reasonable time to fix the issue before sharing it publicly. We will acknowledge your report and keep you informed.</p>`],
        ['Escalation matrix', (site) => `<p>Fraud and security issues go straight to the Risk Team (Level 2). For anything else, start at Level 1.</p>${escalation(site)}`],
      ],
    },
  };

  window.NEXWIK_LEGAL = { CO, ESC, PAGES, paths: { '/privacy-policy': 'privacy-policy', '/terms-and-conditions': 'terms-and-conditions', '/refund-policy': 'refund-policy', '/security': 'security' } };
})();
