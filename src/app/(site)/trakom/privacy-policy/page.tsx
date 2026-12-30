import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trakom App - Privacy Policy | Asti Infotech",
  description: "Privacy Policy for Trakom School Bus Tracking mobile application by Asti Infotech. Learn about our data collection, location permissions, and photo permissions.",
};

const TrakomPrivacyPolicy = () => {
  return (
    <main className="bg-white pt-28 pb-16 lg:pt-36 lg:pb-24">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <p className="text-sm text-gray-500 mb-2">Home / Privacy Policy</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Trakom App - Privacy Policy
          </h1>
          <p className="text-gray-500">Last updated: December 2024</p>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
          <p>
            Your privacy is important to us. It is Asti Infotech&apos;s policy to respect your privacy regarding
            any information we may collect from you through our Trakom school bus tracking application. 
            This privacy policy explains how we collect, use, and protect your personal information when you 
            use our mobile application.
          </p>

          {/* App Permissions Section */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 my-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">App Permissions</h2>
            <p className="text-gray-700 mb-4">
              The Trakom app requires certain permissions to provide its core school bus tracking functionality. 
              Below is a detailed explanation of each permission and why it is necessary.
            </p>
          </div>

          {/* Location Permissions */}
          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">Location Permissions (ACCESS_FINE_LOCATION)</h2>
          
          <h3 className="text-xl font-medium text-gray-800 mb-3">Why We Need Precise Location</h3>
          <p>
            Trakom is a school bus tracking application that requires <strong>ACCESS_FINE_LOCATION</strong> (precise location) 
            permission to provide accurate, real-time tracking of school buses. This permission is essential for the 
            following core functionalities:
          </p>
          
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>
              <strong>Live Bus Tracking:</strong> Parents can track their child&apos;s school bus in real-time on a map, 
              requiring precise GPS coordinates to show the exact location of the bus.
            </li>
            <li>
              <strong>Accurate ETA Calculations:</strong> We calculate estimated arrival times based on the bus&apos;s 
              precise location relative to each stop. Coarse location would result in inaccurate ETAs that could 
              cause parents and children to miss the bus.
            </li>
            <li>
              <strong>Geofencing for Stop Notifications:</strong> Parents receive notifications when the bus is 
              approaching their child&apos;s stop. This requires precise location to trigger alerts at the correct 
              distance (typically 500 meters to 1 km), which is not possible with coarse location accuracy.
            </li>
            <li>
              <strong>Route Deviation Alerts:</strong> Schools and administrators are alerted if a bus deviates 
              from its designated route, ensuring child safety. Precise location is required to detect small 
              deviations that could indicate a problem.
            </li>
            <li>
              <strong>Pickup/Drop-off Verification:</strong> The app records precise pickup and drop-off locations 
              to verify that children are picked up and dropped off at authorized locations only.
            </li>
            <li>
              <strong>Emergency Location Sharing:</strong> In case of emergencies, the precise location of the 
              bus can be shared with emergency services and school authorities.
            </li>
          </ul>

          <h3 className="text-xl font-medium text-gray-800 mb-3">Why Coarse Location Is Not Sufficient</h3>
          <p>
            ACCESS_COARSE_LOCATION provides location accuracy of approximately 1-2 kilometers, which is inadequate 
            for our use case because:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>Bus stops are typically 100-500 meters apart in urban areas; coarse location cannot distinguish between adjacent stops</li>
            <li>Parents need to know when to send their child to the bus stop, requiring accuracy within 100 meters</li>
            <li>Route verification requires tracking the bus along specific roads, not just general areas</li>
            <li>Safety features like geofencing alerts would trigger too early or too late with coarse location</li>
          </ul>

          <h3 className="text-xl font-medium text-gray-800 mb-3">Why Location Button Is Not Sufficient</h3>
          <p>
            The Android location button provides one-time or session-based location access, which does not support 
            our continuous tracking requirements:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>School bus tracking requires continuous location updates throughout the journey (typically 30-60 minutes)</li>
            <li>Drivers cannot repeatedly tap a location button while driving safely</li>
            <li>Parents expect automatic, real-time updates without requiring manual action from the driver</li>
            <li>Geofencing and ETA features require persistent background location access to function properly</li>
          </ul>

          <h3 className="text-xl font-medium text-gray-800 mb-3">User-Facing Location Features</h3>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li><strong>Live Tracking:</strong> Real-time bus location displayed on map for parents</li>
            <li><strong>Geofencing:</strong> Automatic notifications when bus approaches designated stops</li>
            <li><strong>Navigation:</strong> Turn-by-turn navigation for bus drivers</li>
            <li><strong>Nearby Devices:</strong> Detection of RFID/Bluetooth attendance devices at bus stops</li>
          </ul>

          {/* Photo and Video Permissions */}
          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">Photo and Video Permissions (READ_MEDIA_IMAGES)</h2>
          
          <h3 className="text-xl font-medium text-gray-800 mb-3">Why We Need Photo Access</h3>
          <p>
            The Trakom app requires <strong>READ_MEDIA_IMAGES</strong> permission to allow users to upload photos 
            from their device gallery. This is essential for the following features:
          </p>
          
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>
              <strong>Student Profile Photos:</strong> Parents and administrators upload student photos for 
              identification purposes. This helps drivers verify student identity during pickup and drop-off.
            </li>
            <li>
              <strong>ID Document Uploads:</strong> Schools may require parents to upload student ID cards, 
              birth certificates, or other identification documents for verification.
            </li>
            <li>
              <strong>Guardian Verification:</strong> Photos of authorized guardians are uploaded to ensure 
              only authorized persons can pick up students.
            </li>
            <li>
              <strong>Incident Documentation:</strong> In case of incidents, photos can be uploaded as documentation 
              for school records and insurance purposes.
            </li>
          </ul>

          <h3 className="text-xl font-medium text-gray-800 mb-3">Why Android Photo Picker Is Not Sufficient</h3>
          <p>
            The Android photo picker does not fully support our use case because:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>Users need to upload multiple documents (ID cards, photos, certificates) stored in different folders</li>
            <li>The photo picker&apos;s limited view does not allow easy navigation through document folders</li>
            <li>Schools often require specific document formats that users have saved in organized folders</li>
            <li>Batch uploads of multiple student photos require broader gallery access</li>
          </ul>

          {/* Data Collection */}
          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">Information We Collect</h2>
          
          <h3 className="text-xl font-medium text-gray-800 mb-3">Personal Information</h3>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>Parent/Guardian name, email, and phone number</li>
            <li>Student name, grade, and school information</li>
            <li>Home address and bus stop location</li>
            <li>Profile photographs of students and authorized guardians</li>
            <li>Emergency contact information</li>
          </ul>

          <h3 className="text-xl font-medium text-gray-800 mb-3">Location Data</h3>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>Real-time GPS location of school buses during operation</li>
            <li>Historical route data for analysis and optimization</li>
            <li>Pickup and drop-off location records</li>
            <li>Geofence entry/exit timestamps</li>
          </ul>

          <h3 className="text-xl font-medium text-gray-800 mb-3">Device Information</h3>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>Device type and operating system version</li>
            <li>Unique device identifiers for push notifications</li>
            <li>App version and usage statistics</li>
          </ul>

          {/* How We Use Information */}
          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>To provide real-time school bus tracking services</li>
            <li>To send notifications about bus arrivals, delays, and route changes</li>
            <li>To verify student and guardian identity for safety purposes</li>
            <li>To maintain attendance records and trip history</li>
            <li>To optimize routes and improve service efficiency</li>
            <li>To ensure child safety through geofencing and alerts</li>
            <li>To communicate with parents about service updates</li>
            <li>To comply with school and regulatory requirements</li>
          </ul>

          {/* Data Sharing */}
          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">Information Sharing</h2>
          <p>We share your information only with:</p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li><strong>Schools:</strong> Student information, attendance records, and trip data are shared with the school that operates the bus service</li>
            <li><strong>Bus Operators:</strong> Driver information and route details necessary for service operation</li>
            <li><strong>Emergency Services:</strong> Location data may be shared in emergency situations</li>
            <li><strong>Service Providers:</strong> Cloud hosting and infrastructure providers who process data on our behalf</li>
          </ul>
          <p>We do not sell your personal information to third parties.</p>

          {/* Data Security */}
          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">Data Security</h2>
          <p>We implement industry-standard security measures to protect your data:</p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>All data is encrypted in transit using TLS/SSL</li>
            <li>Data at rest is encrypted using AES-256 encryption</li>
            <li>Access controls limit who can view sensitive information</li>
            <li>Regular security audits and vulnerability assessments</li>
            <li>Secure cloud infrastructure with ISO 27001 certification</li>
          </ul>

          {/* Data Retention */}
          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">Data Retention</h2>
          <p>
            We retain your data for as long as your account is active or as needed to provide services. 
            Location data and trip history are retained for the current academic year plus one additional 
            year for record-keeping purposes. Upon request or account deletion, we will delete your 
            personal data within 30 days, except where retention is required by law.
          </p>

          {/* User Rights */}
          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li><strong>Access:</strong> Request a copy of your personal data</li>
            <li><strong>Correction:</strong> Request correction of inaccurate information</li>
            <li><strong>Deletion:</strong> Request deletion of your personal data</li>
            <li><strong>Portability:</strong> Request your data in a machine-readable format</li>
            <li><strong>Withdraw Consent:</strong> Disable location permissions in device settings (note: this will limit app functionality)</li>
          </ul>

          {/* Children's Privacy */}
          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">Children&apos;s Privacy</h2>
          <p>
            Trakom collects information about children only as necessary to provide school bus tracking 
            services and only with the consent of parents/guardians or schools acting in loco parentis. 
            We comply with applicable children&apos;s privacy laws including COPPA. Parents can review, 
            delete, or refuse further collection of their child&apos;s information by contacting their school 
            or our support team.
          </p>

          {/* Changes to Policy */}
          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of any changes by 
            posting the new Privacy Policy in the app and updating the &quot;Last updated&quot; date. 
            Continued use of the app after changes constitutes acceptance of the updated policy.
          </p>

          {/* Contact */}
          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">Contact Us</h2>
          <p>If you have questions about this Privacy Policy or our data practices, please contact us:</p>
          <div className="bg-gray-50 p-6 rounded-lg mt-4">
            <p className="text-gray-800 font-semibold mb-2">Asti Infotech Private Limited</p>
            <p className="text-gray-600">Email: info@astiinfotech.com</p>
            <p className="text-gray-600">Phone: +91 789 991 9082</p>
            <p className="text-gray-600">Website: www.astiinfotech.com</p>
            <p className="text-gray-600">Ground Floor, Sri Varu Plaza,
Hustle Hub 1905, 1779,
19th Main Rd, 1st Sector,
HSR Layout, Bengaluru,
Karnataka 560102</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default TrakomPrivacyPolicy;
