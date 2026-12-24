
<script setup lang="ts">
import { pageSchema } from '~/utils/structuredData'
import {IProductSpec} from "~/types";

const pageTitle = '항공·여행상품 예약 부킹엔진 · B2B2C | 쉐어밸류'

const pageDescription = '실시간 항공 예약·자동발권, 전세기·단체항공 판매, 호텔·골프·투어 예약을 지원하는 여행상품 부킹엔진입니다. B2C·B2B·B2B2C 여행상품 유통과 다양한 판매 채널 및 시스템 연동을 지원합니다.'

const schema = pageSchema('engine', 'ko', pageDescription)

useHead({
  script: [schema.script],
  title: pageTitle,

  meta: [
    {
      name: 'description',
      content: pageDescription
    },
    {
      property: 'og:title',
      content: pageTitle
    },
    {
      property: 'og:type',
      content: 'website'
    },
    {
      property: 'og:url',
      content: 'https://www.sharevaluecorp.com/engine'
    },
    {
      property: 'og:image',
      content: 'https://www.sharevaluecorp.com/image/logo/logo-og.png'
    },
    {
      property: 'og:description',
      content: pageDescription
    },
    {
      name: 'twitter:card',
      content: 'summary_large_image'
    },
    {
      name: 'twitter:title',
      content: pageTitle
    },
    {
      name: 'twitter:url',
      content: 'https://www.sharevaluecorp.com/engine'
    },
    {
      name: 'twitter:image',
      content: 'https://www.sharevaluecorp.com/image/logo/logo-og.png'
    },
    {
      name: 'twitter:description',
      content: pageDescription
    }
  ],

  link: [
    {
      rel: 'canonical',
      href: schema.url
    },
    {
      rel: 'alternate',
      hreflang: 'ko',
      href: 'https://www.sharevaluecorp.com/engine'
    },
    {
      rel: 'alternate',
      hreflang: 'en',
      href: 'https://www.sharevaluecorp.com/en/engine'
    },
    {
      rel: 'alternate',
      hreflang: 'x-default',
      href: 'https://www.sharevaluecorp.com/engine'
    }
  ]
});
const engineSpecList: Array<IProductSpec> = [
  {
    icon: 'ico_engine_airbooking.webp',
    title: '항공 예약 · 발권',
    specList: [
      '해외 실시간 항공',
      'Multi-GDS 연동',
      '전세기 · 단체항공',
      '항공권 자동발권',
    ],
  },
  {
    icon: 'ico_engine_hotel.webp',
    title: '숙박 · 골프 · 투어',
    specList: [
      '숙박 예약',
      '골프 상품',
      '투어 · 액티비티',
      '실시간 예약 · 예약 요청',
    ],
  },
  {
    icon: 'ico_engine_package.webp',
    title: '패키지 · 맞춤여행',
    specList: [
      '패키지 여행상품',
      '맞춤여행 상품 구성',
      '항공 · 숙박 · 투어 조합',
      '일정 · 옵션 구성',
    ],
  },
  {
    icon: 'ico_engine_business.webp',
    title: 'B2C · B2B · 기업출장',
    specList: [
      '일반 고객 B2C 서비스',
      '여행사 B2B 서비스',
      '기업출장 예약 서비스',
      '고객별 전용 판매 채널',
    ],
  },
  {
    icon: 'ico_engine_channel.webp',
    title: '판매 · 공급 채널',
    specList: [
      'PC 웹 · 모바일 전용 화면',
      '거래처별 판매 채널 구성',
      '공급사 요청 · 업무 연계',
      '판매부터 공급 업무까지 연결',
    ],
  },
  {
    icon: 'ico_engine_payment.webp',
    title: '결제 · 자동발권',
    specList: [
      '카드 · 현금 · 포인트 결제',
      '다양한 PG 결제 연동',
      '항공권 자동발권',
      '취소 · 환불 처리',
    ],
  },
  {
    icon: 'ico_engine_integration.webp',
    title: '서비스 · 시스템 연동',
    specList: [
      '기존 홈페이지 서비스 연동',
      '회원 로그인 연동',
      '카카오 알림톡 연동',
      '외부 시스템 · API 연동',
    ],
  },
  {
    icon: 'ico_engine_ai.webp',
    title: 'AI · 업무 자동화',
    specList: [
      '고객 요청 분석 · 업무 연결',
      '예약 업무 자동화',
      '반복 업무 자동화',
      'AI 기반 운영 자동화 확장',
    ],
  },
];
  

const engineProcessStages = [
  '도입 상담',
  '계약 · 연동 협의',
  '서비스 환경 설정',
  '백오피스 설정',
  '연동 · 오픈 테스트',
  '관리자 교육',
  '서비스 오픈',
];

</script>


<template>
<div class="section-1 use-full-bg-image">
  <div class="px-5 default-container">
    <h1 class="title">
      <span class="block">항공·여행상품</span>
      <span class="block">통합 부킹엔진</span>
    </h1>

    <div class="description hidden md:block">
      <div>
        항공 · 숙박 · 골프 · 투어 · 패키지 · 맞춤여행까지
      </div>
      <div>
        검색부터 예약, 결제까지 하나의 부킹엔진으로 연결합니다.
      </div>
    </div>
    <div class="description md:hidden">
      <div>
        항공 · 숙박 · 골프 · 투어
      </div>
      <div>
        패키지 · 맞춤여행까지
      </div>

      <div class="sub-description">
        검색부터 예약, 결제까지<br>
        하나의 부킹엔진으로 연결합니다.
      </div>
    </div>
  </div>
</div>
  <!-- Section 2 -->
<div class="py-11 bg-secondary-500 c-white md:py-8 section-2">
  <div class="px-5 text-center md:px-25 lg:px-15 default-container">
    <h2 class="title">
      <span class="inline-block">
        B2C · B2B · B2B2C&nbsp;&nbsp;·&nbsp;&nbsp;기업출장&nbsp;&nbsp;·&nbsp;&nbsp;맞춤여행&nbsp;&nbsp;·&nbsp;&nbsp;다양한 판매 채널을 하나로
      </span>
    </h2>
  </div>
</div>
  <div class="bg-white py-16.5 md:px-10 lg:px-5 lg:py-37.5">
    <div class="default-container engine-spec-list">
      <ProductSpec v-for="(engineSpec, index) in engineSpecList"
             :key="`engine_spec_${index}`"
             :icon="engineSpec.icon">
  <template v-slot:title>{{ engineSpec.title }}</template>
  <template v-slot:list>
    <li v-for="(spec, specIndex) in engineSpec.specList"
        :key="`engine_spec_${index}_${specIndex}`">{{ spec }}</li>
  </template>
</ProductSpec>
    </div>
  </div>
  <!-- Section 4: Price Table 숨김 시작
  <div class="section-4">
    <div class="md:px-5 default-container">
      <div class="mb-8.5 md:mb-17.5 price-table-title">사용료</div>
      <table class="price-table">
        <thead>
        <tr>
          <th colspan="3"></th>
          <th colspan="2">홈페이지 미연동</th>
          <th colspan="2">홈페이지 연동</th>
          <th colspan="2">타 판매<br class="md:hidden"/>채널 연동</th>
        </tr>
        </thead>
        <tbody>
        <tr>
          <th colspan="3">유지 관리</th>
          <td colspan="2"><div class="icon-checked"/></td>
          <td rowspan="7"
              colspan="2">문의</td>
          <td rowspan="7"
              colspan="2">문의</td>
        </tr>
        <tr>
          <th colspan="3">카카오 알림톡</th>
          <td colspan="2"><div class="icon-checked"/></td>
        </tr>
        <tr>
          <th colspan="3">웹 호스팅</th>
          <td colspan="2">문의</td>
        </tr>
        <tr>
          <th colspan="3">PG 카드결제 연동</th>
          <td colspan="2">문의</td>
        </tr>
        <tr>
          <th colspan="3">PG 가상계좌 연동</th>
          <td colspan="2">문의</td>
        </tr>
        <tr>
          <th colspan="3">고객용 다국어 지원</th>
          <td colspan="2">문의</td>
        </tr>
        <tr>
          <th colspan="3">월 사용 수수료</th>
          <td colspan="2">문의</td>
        </tr>
        </tbody>
      </table>
    </div>
  </div>
Section 4: Price Table 숨김 끝 --> 
 <!-- Service Process -->
<div id="engine_process"
     class="engine-process">
  <div class="px-5 default-container">
    <h2 class="mb-8 md:mb-17.5 engine-process-title">
      서비스 계약 및 진행 절차
    </h2>

    <div id="engine_process_content"
         class="engine-process-content">
      <div class="flex flex-col justify-center lg:flex-row lg:justify-evenly">
        <div v-for="(stage, index) in engineProcessStages"
             :key="`engine_process_${index}`"
             class="flex flex-row my-10 lg:block lg:my-0">

          <div class="engine-process-stage">
            {{ `0${index + 1}` }}
          </div>

          <div class="rotate-270 -scale-x-100 engine-process-stage-bar">
            <span class="dot"/>
          </div>

          <h3 class="engine-process-stage-title"
               v-html="stage"/>
        </div>
      </div>

      <div class="hidden lg:block engine-process-vertical-line"/>
      <div class="lg:hidden engine-process-horizontal-line"/>
    </div>
  </div>
</div>
<div class="engine-faq">
  <div class="default-container">
    <h2 class="support-title mb-8 md:mb-17.5">자주하는 질문</h2>
    <Faq faq-type="SBP"/>
  </div>
</div>
 
</template>

<style scoped>

.section-1 {
  @apply c-white;

  background-color: #154999;
  position: relative;
  text-align: left;
}

.section-1 {
  height: calc(100vh - 90px - 100px);
  background-image: url(/image/common/engine.webp);
}

.section-1 .title {
  font-family: Raleway;
  position: absolute;
  font-weight: 800;
  letter-spacing: normal;
  animation: fadein 1s;
  -moz-animation: fadein 1s; /* Firefox */
  -webkit-animation: fadein 1s; /* Safari and Chrome */
  -o-animation: fadein 1s; /* Opera */
}

.section-1 .description {
  position: absolute;
  letter-spacing: -0.45px;
  text-align: left;

  animation: fadein 2.5s;
  -moz-animation: fadein 2.5s; /* Firefox */
  -webkit-animation: fadein 2.5s; /* Safari and Chrome */
  -o-animation: fadein 2.5s; /* Opera */
}
.section-1 .description .sub-description {
}

.section-1 .description b {
  font-weight: 800;
}

.section-1 .title {
  top: calc(55.9% - 240px);
  font-size: 80px;
  line-height: 85px;
}

.section-1 .description {
  top: calc(73.6% - 84px);
  font-size: 18px;
  line-height: 33px;
}

.section-1 .description .sub-description {
  font-size: 16px;
  letter-spacing: -0.4px;
}

@media (max-width: 767.98px) {
  .section-1 .title,
  .section-1 .description {
    left: 0;
    width: 100%;
    text-align: center;
  }

  .section-1 {
    height: calc(100vh - 65px);
    background-image: url(/image/common/engine_mobile.webp);
  }

  .section-1 .title {
    font-size: min(48px, 13vw);
    line-height: 1;
    top: calc(30.3% - 144px);
  }

  .section-1 .description {
   top: calc(39% - 65px);
    font-size: 16px;
    line-height: 24px;
  }

  .section-1 .description .sub-description {
    @apply mt-1;

    font-size: 12px;
    line-height: 18px;
  }
}

.section-2 .title {
  @apply text-sm inline md:text-lg md:block lg:text-xl;
  line-height: 1.66;
  letter-spacing: -0.53px;
  word-break: keep-all;
}

.section-4 {
  @apply py-25 md:py-50;
  background-color: #f8f9fb;
}

.section-4 .price-table tbody th {
  @apply text-xs md:text-lg;

  word-break: keep-all;
}

.engine-spec-list {
  display: flex;
  flex-direction: row;
  justify-content: space-evenly;
  flex-wrap: wrap;
}

.engine-spec-list > div {
  @apply w-49/100 lg:w-24/100;
}


.engine-faq {
  @apply py-16 md:px-5 md:py-37.5;
  background-color: #ffffff;
}
</style>
<style scoped>
@import '/src/styles/engine.css';
</style>
