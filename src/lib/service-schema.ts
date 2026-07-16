export function serviceJsonLd(opts: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    serviceType: opts.name,
    areaServed: { "@type": "City", name: "Melbourne" },
    provider: {
      "@type": "LocalBusiness",
      name: "Crystal Facilities Group",
      telephone: "0433 984 088",
      email: "info@crystalfacilitiesgroup.com.au",
      url: "https://www.crystalfacilitiesgroup.com.au/",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Melbourne",
        addressRegion: "VIC",
        addressCountry: "AU",
      },
    },
    url: opts.path,
  };
}
