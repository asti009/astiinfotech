import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AFM Driver App - Privacy Policy | Asti Infotech",
  description: "Privacy Policy for AFM Driver mobile application. Learn how we collect, use, and protect your personal information.",
};

const AFMDriverPrivacyPolicy = () => {
  return (
    <main className="bg-white pt-28 pb-16 lg:pt-36 lg:pb-24">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            AFM Driver App - Privacy Policy
          </h1>
          <p className="text-gray-500">Last updated: December 2024</p>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Introduction</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Asti Infotech Private Limited (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting 
              the privacy of users of our AFM Driver mobile application (&quot;App&quot;). This Privacy Policy 
              explains how we collect, use, disclose, and safeguard your information when you use our App.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Please read this Privacy Policy carefully. By using the AFM Driver App, you agree to the 
              collection and use of information in accordance with this policy.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Information We Collect</h2>
            
            <h3 className="text-xl font-medium text-gray-800 mb-3">2.1 Personal Information</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              When you register and use the AFM Driver App, we may collect the following personal information:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Full name</li>
              <li>Mobile phone number</li>
              <li>Email address</li>
              <li>Driver&apos;s license information</li>
              <li>Vehicle registration details</li>
              <li>Profile photograph</li>
              <li>Emergency contact information</li>
            </ul>

            <h3 className="text-xl font-medium text-gray-800 mb-3">2.2 Location Data</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              The App collects real-time location data to enable:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Live tracking of vehicle location during trips</li>
              <li>Route optimization and navigation</li>
              <li>Pickup and drop-off verification</li>
              <li>Trip history and reporting</li>
              <li>Safety and emergency assistance</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mb-4">
              <strong>Important:</strong> Location tracking is active only when you are logged into the App 
              and during active duty hours. You can disable location services through your device settings, 
              but this may limit the App&apos;s functionality.
            </p>

            <h3 className="text-xl font-medium text-gray-800 mb-3">2.3 Device Information</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              We automatically collect certain device information, including:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Device type and model</li>
              <li>Operating system version</li>
              <li>Unique device identifiers</li>
              <li>Mobile network information</li>
              <li>App version and usage statistics</li>
            </ul>

            <h3 className="text-xl font-medium text-gray-800 mb-3">2.4 Trip and Activity Data</h3>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Trip start and end times</li>
              <li>Routes taken</li>
              <li>Distance traveled</li>
              <li>Passenger pickup and drop-off records</li>
              <li>Duty status and attendance records</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. How We Use Your Information</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We use the collected information for the following purposes:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>To provide and maintain the AFM Driver App services</li>
              <li>To enable real-time vehicle tracking and fleet management</li>
              <li>To optimize routes and improve service efficiency</li>
              <li>To verify trip completion and passenger safety</li>
              <li>To generate reports for fleet administrators</li>
              <li>To communicate important updates and notifications</li>
              <li>To ensure driver and passenger safety</li>
              <li>To comply with legal obligations</li>
              <li>To improve our services and user experience</li>
              <li>To provide customer support</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Information Sharing and Disclosure</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We may share your information in the following circumstances:
            </p>
            
            <h3 className="text-xl font-medium text-gray-800 mb-3">4.1 With Your Employer/Fleet Operator</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Your location data, trip information, and activity logs are shared with the organization 
              that employs you or manages the fleet you drive for, as this is essential for fleet 
              management operations.
            </p>

            <h3 className="text-xl font-medium text-gray-800 mb-3">4.2 Service Providers</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              We may share information with third-party service providers who assist us in operating 
              the App, such as cloud hosting providers, analytics services, and communication platforms.
            </p>

            <h3 className="text-xl font-medium text-gray-800 mb-3">4.3 Legal Requirements</h3>
            <p className="text-gray-600 leading-relaxed">
              We may disclose your information if required by law, court order, or government regulation, 
              or if we believe such action is necessary to protect our rights, your safety, or the 
              safety of others.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Data Security</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We implement appropriate technical and organizational security measures to protect your 
              personal information, including:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Encryption of data in transit and at rest</li>
              <li>Secure authentication mechanisms</li>
              <li>Regular security audits and assessments</li>
              <li>Access controls and authorization protocols</li>
              <li>Secure cloud infrastructure with industry-standard certifications</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Data Retention</h2>
            <p className="text-gray-600 leading-relaxed">
              We retain your personal information for as long as your account is active or as needed 
              to provide services. Trip and location data may be retained for a period required by 
              your employer&apos;s policies or legal requirements. Upon account termination, we will 
              delete or anonymize your data within a reasonable timeframe, unless retention is 
              required by law.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Your Rights</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Depending on your jurisdiction, you may have the following rights:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li><strong>Access:</strong> Request access to your personal data</li>
              <li><strong>Correction:</strong> Request correction of inaccurate data</li>
              <li><strong>Deletion:</strong> Request deletion of your personal data</li>
              <li><strong>Portability:</strong> Request a copy of your data in a portable format</li>
              <li><strong>Objection:</strong> Object to certain processing of your data</li>
              <li><strong>Withdraw Consent:</strong> Withdraw consent for data processing</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mt-4">
              To exercise these rights, please contact your fleet administrator or reach out to us 
              directly using the contact information provided below.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Children&apos;s Privacy</h2>
            <p className="text-gray-600 leading-relaxed">
              The AFM Driver App is not intended for use by individuals under the age of 18. We do 
              not knowingly collect personal information from children. If you believe we have 
              inadvertently collected information from a minor, please contact us immediately.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Changes to This Privacy Policy</h2>
            <p className="text-gray-600 leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any changes 
              by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date. 
              You are advised to review this Privacy Policy periodically for any changes.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Contact Us</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              If you have any questions about this Privacy Policy or our data practices, please 
              contact us at:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-800 font-semibold mb-2">Asti Infotech Private Limited</p>
              <p className="text-gray-600">Email: privacy@astiinfotech.com</p>
              <p className="text-gray-600">Phone: +91-120-4567890</p>
              <p className="text-gray-600">Address: Noida, Uttar Pradesh, India</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default AFMDriverPrivacyPolicy;
