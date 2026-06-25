import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-3xl mx-auto text-forest min-h-[70vh]">
      <h1 className="font-serif text-4xl font-bold mb-8">Terms of Service</h1>
      <div className="prose prose-forest">
        <p>Last updated: June 2024</p>
        <p>Please read these Terms of Service carefully before using the Terra & Bloom Landscapes website.</p>
        
        <h3>Acceptance of Terms</h3>
        <p>By accessing or using our website, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the service.</p>

        <h3>Intellectual Property</h3>
        <p>The Service and its original content, features, and functionality are and will remain the exclusive property of Terra & Bloom Landscapes and its licensors. The Service is protected by copyright, trademark, and other laws.</p>

        <h3>Links To Other Web Sites</h3>
        <p>Our Service may contain links to third-party web sites or services that are not owned or controlled by Terra & Bloom Landscapes. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third party web sites or services.</p>

        <h3>Changes</h3>
        <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. What constitutes a material change will be determined at our sole discretion.</p>

        <p className="mt-8">
          <Link href="/" className="text-moss hover:text-gold transition-colors font-medium">&larr; Back to Home</Link>
        </p>
      </div>
    </div>
  );
}
