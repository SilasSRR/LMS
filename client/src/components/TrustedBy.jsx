import React from 'react';

const companies = [
  { name: 'Microsoft', src: '/logos/microsoft.png' },
  { name: 'Walmart', src: '/logos/walmart.png' },
  { name: 'Accenture', src: '/logos/accenture.png' },
  { name: 'Adobe', src: '/logos/adobe.png' },
  { name: 'PayPal', src: '/logos/paypal.png' }
];

const TrustedBy = () => {
  return (
    <div className="py-12 "><br />
      <h3 className="text-gray-600 text-sm mb-8 flex flex-wrap justify-center items-center">Trusted by learners from</h3>
      <div className="max-w-4xl mx-auto flex flex-wrap justify-center items-center gap-6 px-4">
        {companies.map((company) => (
          <img
            key={company.name}
            src={company.src}
            alt={company.name}
            className="h-10 w-24 object-contain grayscale hover:grayscale-0 transition duration-300"
          />
        ))}
      </div>
    </div>
  );
};

export default TrustedBy;
