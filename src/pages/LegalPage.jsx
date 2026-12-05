import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './PageTheme.css';
import './LegalPage.css';

const LegalPage = () => {
  const { pathname } = useLocation();
  const isPrivacy = pathname === '/privacy-policy';

  useEffect(() => {
    document.title = `${isPrivacy ? 'Privacy Policy' : 'Terms of Use'} | Vincie Studios`;
    document.querySelector('meta[name="description"]')?.setAttribute(
      'content',
      isPrivacy ? 'How Vincie Studios collects, uses, and protects information.' : 'Terms for using the Vincie Studios website and engaging our software development services.'
    );
  }, [isPrivacy]);

  return (
    <main className="page-container legal-page">
      <header className="legal-hero">
        <p className="legal-eyebrow">VINCIE STUDIOS · EFFECTIVE 5 DECEMBER 2026</p>
        <h1>{isPrivacy ? 'Privacy Policy' : 'Terms of Use'}</h1>
        <p>{isPrivacy
          ? 'A clear explanation of the information we handle when you visit our website or contact our studio.'
          : 'The terms that apply when you use this website and work with Vincie Studios.'}</p>
      </header>

      {isPrivacy ? <div className="legal-content">
        <section><h2>Information you provide</h2><p>When you contact us or submit a project inquiry, we may receive your name, email address, phone number, organization, project details, and any other information you choose to include.</p></section>
        <section><h2>Information collected through the site</h2><p>Our hosting and security systems may process basic technical information such as IP address, browser and device details, pages requested, and access times to deliver the site, prevent abuse, and diagnose errors.</p></section>
        <section><h2>How we use information</h2><p>We use information to respond to inquiries, discuss and deliver services, maintain the website, protect our systems, and meet legal obligations. We do not sell personal information.</p></section>
        <section><h2>Service providers and sharing</h2><p>We may share relevant information with trusted providers that help us host the website, communicate with you, or deliver an agreed project. They may process it only to provide their services. We may also disclose information where required by law or necessary to protect rights and security.</p></section>
        <section><h2>Retention and security</h2><p>We retain information only as long as reasonably needed for the purposes above, project records, or legal requirements. We use reasonable safeguards, but no online service can guarantee absolute security.</p></section>
        <section><h2>Your choices and contact</h2><p>You may ask to access, correct, or delete personal information you have provided, subject to legal and contractual limits. Contact <a href="mailto:hello@vinciestudios.com">hello@vinciestudios.com</a> with privacy requests or questions.</p></section>
        <section><h2>Updates</h2><p>We may revise this policy as our practices or legal requirements change. The effective date above shows when it was last updated.</p></section>
      </div> : <div className="legal-content">
        <section><h2>Using this website</h2><p>You may use this website for lawful purposes and in a way that does not interfere with its operation, compromise its security, or infringe another person’s rights. Site content is provided for general information and may be updated or withdrawn.</p></section>
        <section><h2>Project work and separate agreements</h2><p>These website terms do not replace a proposal, statement of work, or services agreement. The scope, fees, schedule, acceptance criteria, support, and project-specific intellectual property terms are those agreed in writing for each engagement.</p></section>
        <section><h2>Intellectual property</h2><p>Unless a separate written agreement says otherwise, the website’s text, visual design, branding, and code are owned by or licensed to Vincie Studios. You may not reproduce or commercially exploit them without permission. A client’s project rights are governed by that project’s written agreement.</p></section>
        <section><h2>Third-party services and links</h2><p>This website may link to third-party websites or describe integrations. Those services are controlled by their respective providers, and their own terms and privacy policies apply. We are not responsible for third-party content or availability.</p></section>
        <section><h2>Disclaimers</h2><p>The website is provided on an “as available” basis. To the extent permitted by applicable law, Vincie Studios disclaims implied warranties relating to the website and does not guarantee uninterrupted or error-free availability. Nothing here limits liability that cannot legally be limited.</p></section>
        <section><h2>Limitation of liability</h2><p>To the extent permitted by applicable law, Vincie Studios is not liable for indirect, incidental, special, or consequential loss arising from use of this website. Liability relating to paid development services is governed by the applicable written project agreement.</p></section>
        <section><h2>Changes and contact</h2><p>We may update these terms by publishing a revised version here. Continued use after an update means you accept the revised terms. Questions can be sent to <a href="mailto:hello@vinciestudios.com">hello@vinciestudios.com</a>.</p></section>
      </div>}
    </main>
  );
};

export default LegalPage;
