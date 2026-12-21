<script setup lang="ts">
useHead({
  title: '쉐어밸류 | 여행 비즈니스 통합 운영 플랫폼',

  meta: [
    {
      name: 'description',
      content: '항공·숙박·골프·투어 예약부터 고객, 상품, 공급사, 결제와 정산까지 여행 비즈니스 운영을 하나의 플랫폼으로 연결합니다. 부킹엔진부터 백오피스, 업무 자동화까지 쉐어밸류에서 만나보세요.'
    },

    {
      property: 'og:title',
      content: '쉐어밸류 | 여행 비즈니스 통합 운영 플랫폼'
    },
    {
      property: 'og:type',
      content: 'website'
    },
    {
      property: 'og:url',
      content: 'https://www.sharevaluecorp.com/'
    },
    {
      property: 'og:image',
      content: 'https://www.sharevaluecorp.com/image/logo/logo-og.png'
    },
    {
      property: 'og:description',
      content: '예약부터 운영, 결제와 정산까지 여행 비즈니스를 하나의 플랫폼으로 연결합니다.'
    },

    {
      name: 'twitter:card',
      content: 'summary_large_image'
    },
    {
      name: 'twitter:title',
      content: '쉐어밸류 | 여행 비즈니스 통합 운영 플랫폼'
    },
    {
      name: 'twitter:url',
      content: 'https://www.sharevaluecorp.com/'
    },
    {
      name: 'twitter:image',
      content: 'https://www.sharevaluecorp.com/image/logo/logo-og.png'
    },
    {
      name: 'twitter:description',
      content: '예약부터 운영, 결제와 정산까지 여행 비즈니스를 하나의 플랫폼으로 연결합니다.'
    }
  ],

  link: [
    {
      rel: 'canonical',
      href: 'https://www.sharevaluecorp.com/'
    },
    {
      rel: 'alternate',
      hreflang: 'ko',
      href: 'https://www.sharevaluecorp.com/'
    },
    {
      rel: 'alternate',
      hreflang: 'en',
      href: 'https://www.sharevaluecorp.com/en'
    },
    {
      rel: 'alternate',
      hreflang: 'x-default',
      href: 'https://www.sharevaluecorp.com/'
    }
  ]
})
</script>

<template>
  <!--ONLY VISIBLE ABOVE 768px-->
  <div class="section-1 use-full-bg-image hidden md:block">
    <div class="px-5 default-container">
        <div class="text-3xl md:text-5xl title">
            여행 비즈니스를 위한<br>
            통합 운영 플랫폼<br>

            <b style="color:#22B8E6;">
                예약 · 운영 · 정산
            </b><br>

            고객관리까지 한 번에!
        </div>

        <div class="description">
            복잡한 여행 업무를 하나의 플랫폼으로 연결합니다.
        </div>
    </div>
</div>
  <!--ONLY VISIBLE UNDER 768px-->
  <div class="section-1 mobile use-full-bg-image md:hidden">
    <div class="px-5 default-container">
        <div class="text-3xl md:text-5xl title">
            여행 비즈니스를 위한<br>
            통합 운영 플랫폼<br>

            <b style="color:#22B8E6;">
                예약 · 운영 · 정산
            </b><br>

            고객관리까지 한 번에!
        </div>

        <div class="description">
            복잡한 여행 업무를<br>
            하나의 플랫폼으로 연결합니다.
        </div>
    </div>
</div>
 <div class="py-25 md:py-50 section-2">
  <div class="px-5 default-container">
    <div class="text-2xl md:text-5xl title">
      <div class="title-eng md:inline-block">쉐어밸류 플랫폼&nbsp;=&nbsp;</div>
      <div class="md:inline-block">여행 업무 통합 운영</div>
    </div>

    <div class="text-lg md:text-xl description">
      <div>
        30년 여행 산업 경험과 SaaS 기술로<br>
        예약·운영·정산 업무를 하나의 플랫폼으로 연결합니다.
      </div>
    </div>

    <div class="mt-12 md:mt-20 px-0 md:px-24 content flex flex-col text-xs lg:flex-row lg:text-sm xl:text-base justify-evenly items-center">
      <div class="w-full lg:w-auto flex flex-row items-center justify-between">
        <div class="p-5 lg:p-7.5 icon-block bg-primary-500 c-white">
          <div class="mb-4 lg:mb-5 xl:mb-6">
            <img
              src="/image/icon/ico_index_reserve.webp"
              width="60"
              height="60"
              alt="예약플랫폼"
            >
          </div>
          <div class="icon-title">예약 플랫폼</div>
          <div class="icon-description">항공· 숙박· 상품</div>
        </div>

        <div class="plus-icon lg-mx-6 xl-mx-12">+</div>

        <div class="p-5 lg:p-7.5 icon-block bg-primary-500 c-white">
          <div class="mb-4 lg:mb-5 xl:mb-6">
            <img
              src="/image/icon/ico_index_admin.webp"
              width="60"
              height="60"
              alt="운영자동화"
            >
          </div>
          <div class="icon-title">운영 자동화</div>
          <div class="icon-description">예약· 공급· 정산</div>
        </div>
      </div>

      <div class="w-full lg:w-auto flex flex-row-reverse items-center justify-between">
        <div class="plus-icon mr-16 my-5 lg:my-0 lg-mx-6 xl-mx-12">+</div>
      </div>

      <div class="w-full lg:w-auto flex flex-row-reverse lg:flex-row items-center justify-between">
        <div class="p-5 lg:p-7.5 icon-block bg-primary-500 c-white">
          <div class="mb-4 lg:mb-5 xl:mb-6">
            <img
              src="/image/icon/ico_index_ai.webp"
              width="60"
              height="60"
              alt="AI지원"
            >
          </div>
          <div class="icon-title">AI 업무지원</div>
          <div class="icon-description">업무 자동화</div>
        </div>

        <div class="at-icon c-secondary-500 lg-mx-6 xl-mx-12">@</div>

        <div class="p-5 lg:p-7.5 icon-block bg-secondary-500 c-white">
          <div class="mb-4 lg:mb-5 xl:mb-6">
            <img
              src="/image/icon/ico_index_growth.webp"
              width="60"
              height="60"
              alt="성장지원"
            >
          </div>
          <div class="icon-title">성장지원</div>
          <div class="icon-description">운영 혁신</div>
        </div>
      </div>
    </div>
  </div>
</div>
  <div class="section-3 py-25 md:py-50">
  <div class="px-5 default-container">
    <div class="text-2xl md:text-4xl title">
      <div>하나의 플랫폼으로 연결되는</div>
      <div>여행 비즈니스 운영 생태계</div>
    </div>

    <div class="content flex justify-center md:justify-between items-center">
      <div class="text-center text-xl mb-10 md:mb-0 md:text-left md:text-4xl slogans">
        <div>ONE PLATFORM</div>
        <div>ANY CHANNEL</div>
        <div>ANY PRODUCT</div>
        <div>ANY SUPPLIER</div>
        <div>ANY OPERATION</div>
        <div>ANY AUTOMATION</div>
        <div>AI POWERED</div>
      </div>

      <div class="w-100% h-100% text-xs px-5 py-5 sm:text-sm md:w-800px md:h-800px md:text-2xl roadmap-circle-area flex justify-center items-center">
        <div class="w-75vw h-75vw md:w-600px md:h-600px roadmap-circle"></div>

        <div class="w-8em h-8em roadmap-stage oclock-12">
          SV-HUB<br>Platform
        </div>

        <div class="w-8em h-8em roadmap-stage oclock-1-5">
          Air<br>Platform
        </div>

        <div class="w-8em h-8em roadmap-stage oclock-3">
          Travel<br>Inventory
        </div>

        <div class="w-8em h-8em roadmap-stage oclock-4-5">
          Booking<br>Operation
        </div>

        <div class="w-8em h-8em roadmap-stage oclock-6">
          <div>Payment</div>
          <div class="stage-description">Settlement</div>
        </div>

        <div class="w-8em h-8em roadmap-stage oclock-7-5">
          <div>Supplier</div>
          <div class="stage-description">Management</div>
        </div>

        <div class="w-8em h-8em roadmap-stage oclock-9">
          Customer<br>Management
        </div>

        <div class="w-8em h-8em roadmap-stage oclock-10-5">
          AI<br>Assistant
        </div>
      </div>
    </div>
  </div>
</div>
</template>

<style scoped>
.section-1,
.section-2,
.section-3 {
  scroll-snap-align: start; /* 자식 적용 */
}

.section-1 {
  background-color: #16B6DD;
  background-image: url(/image/common/index.webp);
  position: relative;
  text-align: left;
}

.section-1.mobile {
  background-image: url(/image/common/index_mobile.webp);
  text-align: center;
}

.section-1.mobile .title {
  top: calc(35.1% - 5em);
 left: 0;
    width: 100%;
    text-align: center; 
}

.section-1.mobile .description {
  top: calc(47.7% - 5em);
  left: 0;
    width: 100%;
    text-align: center;
}

.section-1 .title {
  position: absolute;
  top: 30%;
  color: #fefefe;
  font-weight: 700;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.18;
  letter-spacing: -1.13px;

  animation: fadein 1s;
  -moz-animation: fadein 1s; /* Firefox */
  -webkit-animation: fadein 1s; /* Safari and Chrome */
  -o-animation: fadein 1s; /* Opera */
}

.section-1 .description {
  position: absolute;
  top: 66%;
  font-size: 18px;
  font-weight: 400;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.5;
  letter-spacing: -0.45px;
  color: #ffffff;
  word-break: keep-all;

  animation: fadein 2.5s;
  -moz-animation: fadein 2.5s; /* Firefox */
  -webkit-animation: fadein 2.5s; /* Safari and Chrome */
  -o-animation: fadein 2.5s; /* Opera */
}

.section-2 {
  background-color: #ffffff;
  box-shadow: 5.4px 8.4px 10px 0 rgba(0, 0, 0, 0.07);
  font-stretch: normal;
  font-style: normal;
  color: #152038;
  text-align: center;
  line-height: 36px;
  scroll-snap-align: start; /* 자식 적용 */
}

.section-2 .title {
  font-weight: 700;
  letter-spacing: -1.13px;
  margin-bottom: 40px;
}

.section-2 .title .title-eng {
  font-family: Raleway;
}

.section-2 .description {
  text-align: center;
  font-weight: 300;
  font-stretch: normal;
  font-style: normal;
  letter-spacing: -0.53px;
  word-break: keep-all;
  margin-bottom: 70px;
}

.section-2 .content {
  color: #152038;
   margin-top: 60px;
}

.section-2 .content .plus-icon {
  font-size: 36px;
  font-weight: 400;
}

.section-2 .content .at-icon {
  font-size: 3em;
  letter-spacing: -1.8px;
  font-weight: 400;
}

.section-2 .icon-block {
  border-radius: 29.4%;
  text-align: center;
  width: 12.5em;
  height: 11.5em;
}

.section-2 .icon-block img {
  display: inline-block;
}

.section-2 .icon-block .icon-title {
  font-size: 1.3125em;
  font-weight: 700;
  line-height: 1.57;
  letter-spacing: -0.53px;
}

.section-2 .icon-block .icon-description {
  font-family: Raleway;
  font-weight: 400;
}

.section-2 .bg-primary-500 {
  background: linear-gradient(
    135deg,
    #006DFF 0%,
    #00B8FF 100%
  );
}
/* Section 2 모바일 - 아이콘과 텍스트 간격 조정 */
@media (max-width: 767px) {
  .section-2 .icon-block .icon-title {
    margin-top: -18px;
  }

  .section-2 .icon-block .icon-description {
    margin-top: -4px;
  }
}
.section-3 .title {
  font-weight: bold;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.67;
  letter-spacing: -0.9px;
  color: #152038;
  margin-bottom: 55px;
  word-break: keep-all;
}

.section-3 .content {
  flex-wrap: wrap;
}

.section-3 .content .slogans {
  @apply c-secondary-500;

  font-family: Raleway;
  font-weight: 200;
  font-stretch: normal;
  font-style: italic;
  line-height: 2;
  letter-spacing: 0.36px;
}

.section-3 .content .roadmap-circle-area {
  position: relative;
  line-height: 1.43;
}

.section-3 .content .roadmap-circle {
  border: 4.5px dashed #ffffff;
  border-radius: 50%;
  background-image: linear-gradient(#fff, #fff), linear-gradient(to top, #063c83, #1eb6ff);
  background-origin: border-box;
  background-clip: content-box, border-box;
}

.section-3 .content .roadmap-stage {
  @apply flex flex-col justify-center items-center;

  font-family: Raleway;
  border-radius: 50%;
  position: absolute;
  box-shadow: 0 0 9px 1px rgba(0, 0, 0, 0.1);
  background-color: #fff;
  color: #2e2d33;
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  display: flex;
  z-index: 1;
}
.section-3 .content .roadmap-stage .stage-description {
  font-size: 0.8em;
}

.section-3 .content .oclock-12 {
  top: 0;
  left: calc(50% - 4em);
  font-weight: bold;
  background-color: #eff3f7;
}

.section-3 .content .oclock-1-5 {
  top: calc(25% - 5em);
  right: calc(25% - 5em);
}

.section-3 .content .oclock-3 {
  top: calc(50% - 4em);
  right: 0;
}

.section-3 .content .oclock-4-5 {
  bottom: calc(25% - 5em);
  right: calc(25% - 5em);
}

.section-3 .content .oclock-6 {
  bottom: 0;
  left: calc(50% - 4em);
}

.section-3 .content .oclock-7-5 {
  bottom: calc(25% - 5em);
  left: calc(25% - 5em);
}

.section-3 .content .oclock-9 {
  top: calc(50% - 4em);
  left: 0;
}

.section-3 .content .oclock-10-5 {
  top: calc(25% - 5em);
  left: calc(25% - 5em);
  background-image: linear-gradient(to top, #063c83, #1eb6ff);
  color: #ffffff;
  font-weight: 300;
}
</style>
