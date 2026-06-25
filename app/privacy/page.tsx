import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-3xl mx-auto text-forest min-h-[70vh]">
      <h1 className="font-serif text-4xl font-bold mb-8">Privacy Policy</h1>
      <div className="prose prose-forest">
        <p>Last updated: June 2024</p>
        <p>At Terra & Bloom Landscapes, we respect your privacy and are committed to protecting your personal data. This privacy policy informs you how we look after your personal data when you visit our website.</p>
        
        <h3>Information We Collect</h3>
        <p>We may collect, use, store and transfer different kinds of personal data about you, including:</p>
        <ul>
          <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
          <li><strong>Contact Data</strong> includes billing address, delivery address, email address and telephone numbers.</li>
          <li><strong>Technical Data</strong> includes internet protocol (IP) address, browser type and version, time zone setting and location.</li>
        </ul>

        <h3>How We Use Your Data</h3>
        <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
        <ul>
          <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
          <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
          <li>Where we need to comply with a legal or regulatory obligation.</li>
        </ul>

        <p className="mt-8">
          <Link href="/" className="text-moss hover:text-gold transition-colors font-medium">&larr; Back to Home</Link>
        </p>
      </div>
    </div>
  );
}
