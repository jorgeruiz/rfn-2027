export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'AccountingService',
  name: 'Respaldo Fiscal de Negocios',
  url: 'https://rfn.mx',
  logo: 'https://rfn.mx/media/img/logo-rfn-gris.png',
  description:
    'Despacho contable y fiscal para empresas en Monterrey. Contabilidad mensual, planeación fiscal, nómina, auditoría y formalización empresarial desde la prevención.',
  telephone: '+52-81-7770-8414',
  email: 'info@rfn.mx',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+52-81-7770-8414',
    email: 'info@rfn.mx',
    contactType: 'customer service',
    availableLanguage: 'Spanish',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Monterrey',
    addressRegion: 'Nuevo León',
    addressCountry: 'MX',
  },
  areaServed: {
    '@type': 'State',
    name: 'Nuevo León',
  },
  founder: {
    '@type': 'Person',
    name: 'Patricia Leal',
    jobTitle: 'Directora Fundadora',
  },
}
