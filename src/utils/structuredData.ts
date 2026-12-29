import { COMPANY_ADDRESS, COMPANY_ADDRESS_EN, COMPANY_PHONE } from './const/company'

const origin = 'https://www.sharevaluecorp.com'
const organization = { '@id': origin + '/#organization' }
const services = {
  engine: {
    ko: '항공·여행상품 통합 부킹엔진',
    en: 'Integrated Flight & Travel Booking Engine',
  },
  'back-office': {
    ko: '여행사 ERP 및 백오피스',
    en: 'Travel Agency ERP & Back Office',
  },
}

type Page = 'home' | keyof typeof services | 'support'

export function pageSchema(page: Page, lang: 'ko' | 'en', description: string) {
  const english = lang === 'en'
  const base = english ? origin + '/en' : origin
  const home = english ? base : origin + '/'
  const website = { '@id': home + '#website' }
  const url = page === 'home' ? home : base + '/' + page
  const name = english ? 'ShareValue' : '쉐어밸류'

  function schema(data: object) {
    const script = {
      type: 'application/ld+json',
      children: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c'),
    }
    return { url, script }
  }

  if (page === 'home') {
    const company = {
      ...organization,
      '@type': 'Organization',
      name,
      alternateName: english ? '쉐어밸류' : 'ShareValue',
      url: origin + '/',
      logo: origin + '/image/logo/ci.png',
      telephone: COMPANY_PHONE,
      address: english ? COMPANY_ADDRESS_EN : COMPANY_ADDRESS,
      description: english
        ? 'ShareValue provides travel technology platforms and SaaS solutions for travel agencies, OTAs and enterprises. Services include booking engines, B2B2C distribution, travel agency ERP and back-office automation. AI-powered operations automation is planned for future expansion.'
        : '쉐어밸류는 여행사, OTA 및 기업을 위한 여행 IT 플랫폼 및 SaaS 솔루션 전문기업입니다. 부킹엔진, B2B2C 여행상품 유통, 여행사 ERP 및 백오피스 업무 자동화를 제공하며 향후 AI 기반 운영 업무 자동화로 확장할 계획입니다.',
    }
    const site = { ...website, '@type': 'WebSite', name, url, inLanguage: lang, publisher: organization }
    return schema({ '@graph': [company, site] })
  }

  if (page === 'support') {
    return schema({
      '@type': 'ContactPage',
      '@id': url + '#contact',
      name: english ? 'Travel Technology Solutions · Contact & Support' : '여행 IT 솔루션 도입 상담 및 고객 지원',
      url,
      description,
      inLanguage: lang,
      isPartOf: website,
      about: organization,
    })
  }

  return schema({
    '@type': 'Service',
    '@id': origin + '/' + page + '#service',
    name: services[page][lang],
    url,
    description: page === 'engine' ? description : english
      ? 'Manage bookings, travel inventory, suppliers, charter and group flights, payments and BSP settlement. The platform automates routine workflows, with AI-powered operations automation planned for the future.'
      : '여행상품 인벤토리와 공급사, 전세기·단체항공 예약 및 판매, 결제·BSP 정산을 관리하고 반복 업무를 자동화합니다. 향후 AI 기반 운영 업무 자동화로 확장할 계획입니다.',
    provider: organization,
    audience: {
      '@type': 'BusinessAudience',
      audienceType: english ? 'Travel agencies, OTAs and enterprises' : '여행사, OTA 및 기업',
    },
  })
}
