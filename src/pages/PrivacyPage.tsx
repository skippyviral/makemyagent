import { Link } from 'react-router-dom';
import { LegalPage } from './LegalPage';
import { site } from '../data/site';

export function PrivacyPage() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy policy" updated="January 1, 2027">
      <p>
        MakeMyAgent is a tradename of {site.parent} (&ldquo;MakeMyAgent&rdquo;, &ldquo;we&rdquo;,
        &ldquo;us&rdquo;, or &ldquo;our&rdquo;). This policy explains how we handle information when
        you visit this website, contact us, or use our brief builder.
      </p>

      <h2>1. Who we are</h2>
      <p>
        Our registered office is at {site.offices[0].lines.join(', ')}, India. For any privacy
        question or request, email us at{' '}
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
      </p>

      <h2>2. Information we collect</h2>
      <ul>
        <li>
          <strong>Details you choose to share.</strong> When you prepare a brief or contact us, you
          may provide your name, work email, company name, phone or WhatsApp number, and details
          about your workflows and tools.
        </li>
        <li>
          <strong>Communications you send us.</strong> If you email, call, or message us on
          WhatsApp, we receive the content of those communications and your contact details.
        </li>
        <li>
          <strong>Basic technical information.</strong> Our hosting provider may process standard
          server logs—such as IP address, browser type, device information, and pages visited—to
          keep the site secure and reliable.
        </li>
      </ul>

      <h2>3. How the brief builder works</h2>
      <p>
        The brief builder on our contact page runs entirely in your browser. It prepares a summary
        of what you enter so that you can send it to us through WhatsApp or your own email app. The
        brief is not automatically stored on or transmitted by this website. When you choose to
        send it, WhatsApp or your email provider handles the message under its own terms, and we
        receive it once you send it.
      </p>

      <h2>4. How we use information</h2>
      <ul>
        <li>To respond to your enquiry and understand whether our services are a good fit.</li>
        <li>To prepare proposals, deliver services, and manage our relationship with you.</li>
        <li>To maintain, secure, and improve this website.</li>
        <li>To comply with applicable law and enforce our rights.</li>
      </ul>
      <p>We do not sell your personal information, and we do not use it for third-party advertising.</p>

      <h2>5. When we share information</h2>
      <p>We may share information only as needed with:</p>
      <ul>
        <li>Service providers that help us operate, such as hosting, email, and messaging providers.</li>
        <li>Professional advisers, including lawyers and accountants, under appropriate confidentiality.</li>
        <li>Authorities or other parties where required by law or necessary to protect rights and safety.</li>
      </ul>

      <h2>6. Cookies and analytics</h2>
      <p>
        This website does not use advertising cookies or third-party analytics tools by default. Our
        hosting provider may process strictly necessary technical data to serve and protect the
        site. If we add analytics in the future, we will update this policy and, where required, ask
        for your consent.
      </p>

      <h2>7. Retention and security</h2>
      <p>
        We keep information only for as long as needed for the purposes described above, including
        any legal or accounting requirements. We use reasonable technical and organisational
        safeguards and limit access to people who need it to do their work. No method of transmission
        over the internet is completely secure, so please avoid sharing sensitive information such as
        passwords or financial account details through the brief builder.
      </p>

      <h2>8. Your choices and rights</h2>
      <p>
        You can ask us to access, correct, or delete the personal information you have shared with
        us, or to withdraw consent where we rely on it. To make a request, email{' '}
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>. We may need to verify your
        identity before acting on a request. You may also have rights under applicable data
        protection laws, including the Digital Personal Data Protection Act, 2023.
      </p>

      <h2>9. Third-party links</h2>
      <p>
        This website may link to third-party websites or services, such as WhatsApp or Zenblox. We
        are not responsible for their privacy practices, and we encourage you to read their policies.
      </p>

      <h2>10. Changes to this policy</h2>
      <p>
        We may update this policy as our website or services change. The &ldquo;last updated&rdquo;
        date above shows when it was last revised. Please check back from time to time.
      </p>

      <div className="legal__callout">
        <p>
          Questions about this policy? <Link to="/contact">Talk to us</Link> or email{' '}
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
        </p>
      </div>
    </LegalPage>
  );
}
