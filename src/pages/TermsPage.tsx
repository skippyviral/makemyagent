import { Link } from 'react-router-dom';
import { LegalPage } from './LegalPage';
import { site } from '../data/site';

export function TermsPage() {
  return (
    <LegalPage eyebrow="Legal" title="Terms of use" updated="January 1, 2027">
      <p>
        These terms govern your use of the MakeMyAgent website. MakeMyAgent is a tradename of{' '}
        {site.parent} (&ldquo;MakeMyAgent&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or
        &ldquo;our&rdquo;). By using this website, you agree to these terms. If you do not agree,
        please do not use the site.
      </p>

      <h2>1. Information on this website</h2>
      <p>
        We describe our services, examples, engagement models, and pricing on this site for general
        information. Examples, agent workflows, and performance descriptions are illustrative. The
        site is not an offer capable of acceptance, and nothing on it creates a binding contract
        between you and MakeMyAgent.
      </p>

      <h2>2. Pricing and scope</h2>
      <p>
        Our standard offer is a flat fee of ₹15,000 per agent, as described on our pricing page. The
        exact deliverables, scope, timeline, and any additional work are confirmed in a written
        proposal or statement of work before an engagement begins. If a written agreement conflicts
        with this website, the written agreement will govern for that engagement.
      </p>

      <h2>3. Engagements and services</h2>
      <p>
        Any services we provide are governed by a separate written agreement. Nothing on this website
        should be relied on as legal, financial, tax, or professional advice. Timelines and outcomes
        depend on your systems, data, availability, and decisions, and cannot be guaranteed in
        advance.
      </p>

      <h2>4. Acceptable use</h2>
      <p>When using this website, you agree not to:</p>
      <ul>
        <li>Use it for any unlawful, fraudulent, or harmful purpose.</li>
        <li>Attempt to gain unauthorised access to the site, its servers, or any connected systems.</li>
        <li>Introduce malware, interfere with the site&apos;s operation, or scrape it at scale.</li>
        <li>Impersonate another person or misrepresent your affiliation with any organisation.</li>
      </ul>

      <h2>5. Intellectual property</h2>
      <p>
        Unless stated otherwise, the content on this website—including text, design, graphics,
        illustrations, and logos—is owned by or licensed to {site.parent} and is protected by
        applicable intellectual property laws. You may view and share links to the site for personal
        or internal business purposes. You may not copy, modify, republish, or use our content or
        brand marks for commercial purposes without our prior written permission.
      </p>

      <h2>6. Third-party services and links</h2>
      <p>
        This website may link to or work with third-party services, such as WhatsApp, email
        providers, or Zenblox websites. We do not control those services and are not responsible for
        their content, availability, or practices. Your use of a third-party service is governed by
        its own terms and policies.
      </p>

      <h2>7. Availability and disclaimers</h2>
      <p>
        We try to keep this website accurate, current, and available, but we provide it on an
        &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. To the extent permitted by law, we
        disclaim warranties of any kind, whether express or implied, including accuracy, fitness for
        a particular purpose, and uninterrupted availability. AI systems can make mistakes, which is
        why our engagements include human oversight and agreed guardrails.
      </p>

      <h2>8. Limitation of liability</h2>
      <p>
        To the extent permitted by law, {site.parent} and its directors, employees, and partners will
        not be liable for any indirect, incidental, special, or consequential loss arising from your
        use of this website. Nothing in these terms limits liability that cannot be limited under
        applicable law.
      </p>

      <h2>9. Governing law</h2>
      <p>
        These terms are governed by the laws of India. Subject to applicable law, the courts at
        Anand, Gujarat, India will have exclusive jurisdiction over any dispute arising from these
        terms or your use of this website.
      </p>

      <h2>10. Changes and contact</h2>
      <p>
        We may update these terms from time to time. The &ldquo;last updated&rdquo; date above shows
        when they were last revised. If you have questions, contact us at{' '}
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
      </p>

      <div className="legal__callout">
        <p>
          Need to discuss an engagement? <Link to="/contact">Start a conversation</Link> or email{' '}
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
        </p>
      </div>
    </LegalPage>
  );
}
