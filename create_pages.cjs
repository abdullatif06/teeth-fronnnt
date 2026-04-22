const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'src', 'pages');

const pages = {
  admin: [
    'AdminUsers',
    'DoctorVerifications',
    'MerchantVerifications',
    'AdminOrders',
    'AdminAppointments',
    'AdminReviews',
    'AdminPayments',
    'AdminStore',
    'AdminNotifications'
  ],
  doctor: [
    'DoctorAppointments',
    'DoctorPatients',
    'PatientDentalRecord',
    'DoctorVerification'
  ],
  merchant: [
    'MerchantProducts',
    'MerchantOrders',
    'MerchantProfile',
    'MerchantVerification'
  ],
  settings: [
    'NotificationSettings'
  ]
};

const createComponent = (name, role) => `import React from 'react';

export const ${name} = () => {
  return (
    <div>
      <h1 className="text-lg font-semibold mb-6">${name.replace(/([A-Z])/g, ' $1').trim()}</h1>
      <div className="login-card w-full max-w-full">
        <p className="text-muted">This page is under construction. It will contain ${role} specific functionality.</p>
      </div>
    </div>
  );
};
`;

for (const [folder, components] of Object.entries(pages)) {
  const dirPath = path.join(baseDir, folder);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  
  for (const component of components) {
    const filePath = path.join(dirPath, `${component}.jsx`);
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, createComponent(component, folder));
      console.log(`Created ${filePath}`);
    }
  }
}
