import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AFM Driver App - Privacy Policy | Asti Infotech",
  description: "Privacy Policy for AFM Driver mobile application by Asti Infotech. Learn about our data collection, location permissions, and photo permissions.",
};

const AFMDriverPrivacyPolicy = () => {
  return (
    <main className="bg-white pt-28 pb-16 lg:pt-36 lg:pb-24">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <p className="text-sm text-gray-500 mb-2">Home / Privacy Policy</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            AFM Driver App - Privacy Policy
          </h1>
          <p className="text-gray-500">Last updated: December 2024</p>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
          <p>
            Your privacy is important to us. It is Asti Infotech&apos;s policy to respect your privacy regarding
            any information we may collect from you through our AFM Driver fleet management application. 
            This privacy policy explains how we collect, use, and protect your personal information when you 
            use our mobile application.
          </p>

          {/* App Permissions Section */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 my-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">App Permissions</h2>
            <p className="text-gray-700 mb-4">
              The AFM Driver app requires certain permissions to provide its core fleet management and driver tracking functionality. 
              Below is a detailed explanation of each permission and why it is necessary.
            </p>
          </div>

          {/* Location Permissions */}
          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">Location Permissions (ACCESS_FINE_LOCATION & ACCESS_BACKGROUND_LOCATION)</h2>
          
          <h3 className="text-xl font-medium text-gray-800 mb-3">Why We Need Precise Location</h3>
          <p>
            AFM Driver is a fleet management application that requires <strong>ACCESS_FINE_LOCATION</strong> (precise location) 
            permission to provide accurate, real-time tracking of vehicles and drivers. This permission is essential for the 
            following core functionalities:
          </p>
          
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>
              <strong>Live Vehicle Tracking:</strong> Fleet managers can track vehicles in real-time on a map, 
              requiring precise GPS coordinates to show the exact location of each vehicle.
            </li>
            <li>
              <strong>Accurate ETA Calculations:</strong> We calculate estimated arrival times based on the vehicle&apos;s 
              precise location relative to pickup/drop-off points. Coarse location would result in inaccurate ETAs.
            </li>
            <li>
              <strong>Geofencing for Notifications:</strong> Managers receive notifications when vehicles enter or exit 
              designated areas. This requires precise location to trigger alerts at the correct boundaries.
            </li>
            <li>
              <strong>Route Optimization:</strong> The app tracks actual routes taken and suggests optimized routes 
              based on real-time traffic and location data.
            </li>
            <li>
              <strong>Trip Verification:</strong> The app records precise pickup and drop-off locations 
              to verify that employees are picked up and dropped off at authorized locations.
            </li>
            <li>
              <strong>Emergency Location Sharing:</strong> In case of emergencies or breakdowns, the precise location 
              can be shared with fleet managers and emergency services.
            </li>
            <li>
              <strong>Mileage and Distance Tracking:</strong> Accurate distance calculations for reimbursement and 
              reporting require precise location data throughout the journey.
            </li>
          </ul>

          <h3 className="text-xl font-medium text-gray-800 mb-3">Why Coarse Location Is Not Sufficient</h3>
          <p>
            ACCESS_COARSE_LOCATION provides location accuracy of approximately 1-2 kilometers, which is inadequate 
            for our use case because:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>Pickup points are often 100-500 meters apart in office complexes; coarse location cannot distinguish between them</li>
            <li>Employees need to know when to come down for pickup, requiring accuracy within 100 meters</li>
            <li>Route verification requires tracking along specific roads, not just general areas</li>
            <li>Geofencing for office/residential areas would be inaccurate with 1-2km accuracy</li>
            <li>Distance and mileage calculations would be significantly inaccurate</li>
          </ul>

          <h3 className="text-xl font-medium text-gray-800 mb-3">Why Location Button Is Not Sufficient</h3>
          <p>
            The Android location button provides one-time or session-based location access, which does not support 
            our continuous tracking requirements:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>Fleet tracking requires continuous location updates throughout trips (often 1-2 hours)</li>
            <li>Drivers cannot repeatedly tap a location button while driving safely</li>
            <li>Fleet managers expect automatic, real-time updates without requiring driver action</li>
            <li>Geofencing and ETA features require persistent location access to function properly</li>
            <li>Trip logging requires continuous location recording for accurate distance calculations</li>
          </ul>

          <h3 className="text-xl font-medium text-gray-800 mb-3">User-Facing Location Features</h3>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li><strong>Live Tracking:</strong> Real-time vehicle location displayed on map for fleet managers</li>
            <li><strong>Geofencing:</strong> Automatic notifications when vehicles enter/exit designated areas</li>
            <li><strong>Navigation:</strong> Turn-by-turn navigation for drivers to pickup points</li>
            <li><strong>Trip History:</strong> Complete route history with timestamps and locations</li>
          </ul>

          {/* Background Location Permission */}
          <h3 className="text-xl font-medium text-gray-800 mb-3">Background Location Permission (ACCESS_BACKGROUND_LOCATION)</h3>
          <p>
            The AFM Driver app requires <strong>ACCESS_BACKGROUND_LOCATION</strong> permission to continue tracking 
            the vehicle location even when the app is not actively on screen. This is essential because:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>
              <strong>Continuous Trip Tracking:</strong> Drivers often minimize the app or switch to other apps 
              (navigation, calls) during trips. Background location ensures uninterrupted tracking of the entire journey.
            </li>
            <li>
              <strong>Accurate Trip Logs:</strong> Complete route recording requires location updates even when 
              the screen is off or the app is in background, ensuring no gaps in trip data.
            </li>
            <li>
              <strong>Real-time Fleet Visibility:</strong> Fleet managers need continuous visibility of all vehicles. 
              If tracking stops when drivers switch apps, managers lose critical operational data.
            </li>
            <li>
              <strong>Geofencing Alerts:</strong> Entry/exit notifications for pickup points, offices, and restricted 
              areas must trigger regardless of whether the app is in foreground.
            </li>
            <li>
              <strong>Employee Safety:</strong> Continuous tracking ensures driver safety can be monitored throughout 
              the trip, enabling quick response in emergencies.
            </li>
            <li>
              <strong>Distance and Mileage Accuracy:</strong> Accurate distance calculations for reimbursement and 
              reporting require continuous location recording without interruption.
            </li>
          </ul>
          
          <h3 className="text-xl font-medium text-gray-800 mb-3">When Background Location Is Used</h3>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>Only during active trips when the driver is on duty</li>
            <li>When the driver has started a trip in the app</li>
            <li>Tracking automatically stops when the trip is completed or the driver goes off-duty</li>
            <li>Users can disable background location in device settings at any time (note: this will affect tracking accuracy)</li>
          </ul>

          {/* Photo and Video Permissions */}
          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">Photo and Video Permissions (READ_MEDIA_IMAGES)</h2>
          
          <h3 className="text-xl font-medium text-gray-800 mb-3">Why We Need Photo Access</h3>
          <p>
            The AFM Driver app requires <strong>READ_MEDIA_IMAGES</strong> permission to allow users to upload photos 
            from their device gallery. This is essential for the following features:
          </p>
          
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>
              <strong>Driver Profile Photos:</strong> Drivers upload their profile photos for identification 
              purposes. This helps employees and fleet managers verify driver identity.
            </li>
            <li>
              <strong>Document Uploads:</strong> Drivers upload their driving license, vehicle registration (RC), 
              insurance papers, and other required documents for compliance verification.
            </li>
            <li>
              <strong>Vehicle Photos:</strong> Photos of vehicles are uploaded for fleet documentation and 
              condition verification before/after trips.
            </li>
            <li>
              <strong>Incident Documentation:</strong> In case of accidents or incidents, photos can be uploaded 
              as documentation for insurance and company records.
            </li>
          </ul>

          <h3 className="text-xl font-medium text-gray-800 mb-3">Why Android Photo Picker Is Not Sufficient</h3>
          <p>
            The Android photo picker does not fully support our use case because:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>Drivers need to upload multiple documents (license, RC, insurance, photos) stored in different folders</li>
            <li>The photo picker&apos;s limited view does not allow easy navigation through document folders</li>
            <li>Compliance requires specific documents that drivers have saved in organized folders</li>
            <li>Batch uploads of vehicle inspection photos require broader gallery access</li>
          </ul>

          {/* Data Collection */}
          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">Information We Collect</h2>
          
          <h3 className="text-xl font-medium text-gray-800 mb-3">Personal Information</h3>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>Driver name, email, and phone number</li>
            <li>Driving license details and validity</li>
            <li>Vehicle registration and insurance information</li>
            <li>Profile photographs</li>
            <li>Emergency contact information</li>
          </ul>

          <h3 className="text-xl font-medium text-gray-800 mb-3">Location Data</h3>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>Real-time GPS location of vehicles during active trips</li>
            <li>Historical route data for analysis and optimization</li>
            <li>Pickup and drop-off location records</li>
            <li>Geofence entry/exit timestamps</li>
            <li>Distance traveled and trip duration</li>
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
            <li>To provide real-time fleet tracking services</li>
            <li>To send notifications about trip assignments, route changes, and updates</li>
            <li>To verify driver identity and document compliance</li>
            <li>To maintain trip records and history</li>
            <li>To optimize routes and improve service efficiency</li>
            <li>To calculate accurate ETAs for employees</li>
            <li>To ensure safety through geofencing and alerts</li>
            <li>To generate reports for fleet managers</li>
          </ul>

          {/* Data Sharing */}
          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">Information Sharing</h2>
          <p>We share your information only with:</p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li><strong>Fleet Operators:</strong> Your employer/fleet operator who manages the transportation service</li>
            <li><strong>Employees:</strong> Limited information (driver name, photo, vehicle details) is shared with employees for identification</li>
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
            Location data and trip history are retained as per your employer&apos;s data retention policy, 
            typically for 1-3 years. Upon request or account deletion, we will delete your 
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
            <p className="text-gray-600">Address: Ground Floor, Sri Varu Plaza, Hustle Hub 1905, 1779, 19th Main Rd, 1st Sector, HSR Layout, Bengaluru, Karnataka 560102</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AFMDriverPrivacyPolicy;
