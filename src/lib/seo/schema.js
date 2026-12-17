// Centralized JSON-LD structured data for SEO / rich results.
// These describe the business to Google, Bing, and AI search engines.

export const SITE_URL = 'https://kwantumtech.com';
const areaServed = ['Miami', 'South Florida', 'Miami-Dade County', 'Broward County', 'Palm Beach County'];
const description = 'A Miami digital studio building custom software, AI Employees and interactive websites for real estate teams and South Florida wellness businesses.';

/** Core business identity — reused across pages via @id references. */
export const organizationSchema = {
	'@context': 'https://schema.org',
	'@type': 'Organization',
	'@id': `${SITE_URL}/#organization`,
	name: 'Kwantum Tech',
	legalName: 'Kwantum Consulting LLC',
	url: SITE_URL,
	logo: `${SITE_URL}/kwantum-mark.png`,
	contactPoint: { '@type': 'ContactPoint', contactType: 'Customer service', url: `${SITE_URL}/contact` },
	sameAs: ['https://calendly.com/kwantumconsulting'],
	areaServed,
	image: `${SITE_URL}/assets/og/og-home.png`,
	description,
	knowsAbout: [
		'AI Employees',
		'AI Audits',
		'Software Engineering',
		'IT Consulting',
		'Business Automation',
		'Web Development',
		'Mobile App Development'
	]
};

export const websiteSchema = {
	'@context': 'https://schema.org',
	'@type': 'WebSite',
	'@id': `${SITE_URL}/#website`,
	url: SITE_URL,
	name: 'Kwantum Tech',
	description,
	publisher: { '@id': `${SITE_URL}/#organization` },
	inLanguage: 'en-US'
};

/** Professional services offering — good for the home/services page. */
export const professionalServiceSchema = {
	...organizationSchema,
	'@type': 'ProfessionalService',
	'@id': `${SITE_URL}/#service`,
	address: { '@type': 'PostalAddress', addressLocality: 'Miami', addressRegion: 'FL' }
};

export function industrySchema(path, name, description, faqs) {
	return [
		professionalServiceSchema,
		{
			'@context': 'https://schema.org',
			'@type': 'Service',
			'@id': `${SITE_URL}${path}#service`,
			url: `${SITE_URL}${path}`,
			name: `AI Employees for ${name}`,
			description,
			areaServed,
			provider: { '@id': professionalServiceSchema['@id'] }
		},
		breadcrumbSchema([{ name: 'Home', path: '/' }, { name, path }]),
		faqSchema(faqs)
	];
}

/**
 * Build a Service schema for the AI Employees offering.
 * @param {{name:string, description:string}[]} offerings
 */
export function aiEmployeesServiceSchema(offerings) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Service',
		'@id': `${SITE_URL}/ai-agents/#service`,
		serviceType: 'AI Employees',
		name: 'AI Employees by Kwantum Tech',
		url: `${SITE_URL}/ai-agents`,
		image: `${SITE_URL}/assets/og/og-ai-employees.png`,
		provider: { '@id': `${SITE_URL}/#organization` },
		areaServed,
		audience: {
			'@type': 'Audience',
			audienceType: 'Miami real estate teams and South Florida wellness businesses'
		},
		description:
			'AI Employees that qualify leads, follow up, book calls and support clients.',
		hasOfferCatalog: {
			'@type': 'OfferCatalog',
			name: 'AI Employees',
			itemListElement: offerings.map((o) => ({
				'@type': 'Offer',
				itemOffered: {
					'@type': 'Service',
					name: o.name,
					description: o.description
				}
			}))
		}
	};
}

/**
 * Build a Service schema for the AI Audit offering.
 */
export function aiAuditServiceSchema() {
	return {
		'@context': 'https://schema.org',
		'@type': 'Service',
		'@id': `${SITE_URL}/audit/#service`,
		serviceType: 'AI Audit',
		name: 'AI Audit by Kwantum Tech',
		url: `${SITE_URL}/audit`,
		image: `${SITE_URL}/assets/og/og-ai-audit.png`,
		provider: { '@id': `${SITE_URL}/#organization` },
		areaServed,
		audience: {
			'@type': 'Audience',
			audienceType: 'Miami real estate teams and South Florida wellness businesses'
		},
		description:
			'A 45-minute founding AI Audit with an engineer and a one-page Efficiency Scorecard.',
		offers: {
			'@type': 'Offer',
			url: `${SITE_URL}/audit#book`,
			description: 'If we don\'t find at least five hours a week to save, you don\'t pay.'
		}
	};
}

/**
 * Build a Service schema for the Web Apps offering.
 */
export function webAppsServiceSchema() {
	return {
		'@context': 'https://schema.org',
		'@type': 'Service',
		'@id': `${SITE_URL}/apps/#service`,
		serviceType: 'Custom App & Software Development',
		name: 'Custom Apps & Software by Kwantum Tech',
		url: `${SITE_URL}/apps`,
		image: `${SITE_URL}/assets/og/og-home.png`,
		provider: { '@id': `${SITE_URL}/#organization` },
		areaServed,
		audience: {
			'@type': 'Audience',
			audienceType:
				'Owner-run businesses replacing spreadsheets and disconnected tools with custom software'
		},
		description:
			'Web apps, mobile apps, custom software, and automations engineered around how your business runs — a written scope, a fixed price, and a working Release 1 in 21 days. You own 100% of the code.'
	};
}

/**
 * Build a BreadcrumbList schema.
 * @param {{name:string, path:string}[]} items
 */
export function breadcrumbSchema(items) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: item.name,
			item: `${SITE_URL}${item.path}`
		}))
	};
}

/**
 * Build an FAQPage schema.
 * @param {{question:string, answer:string}[]} faqs
 */
export function faqSchema(faqs) {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqs.map((f) => ({
			'@type': 'Question',
			name: f.question,
			acceptedAnswer: { '@type': 'Answer', text: f.answer }
		}))
	};
}
