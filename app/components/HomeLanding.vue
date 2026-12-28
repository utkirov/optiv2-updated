<template>
  <div class="home-content" :class="{ still: paused }">
    <home-hero
      :items="catalog.ads"
      v-if="!plansOnly && !coverageOnly"
      :plan-index="sel"
      :blocked="!!modal"
      @pause-change="paused = $event"
    />
    <p v-if="catalog.backup && live" class="wrap" role="status" style="text-align: center">
      {{
        t(
          'Часть данных загружена из резервной копии. Уточните условия у оператора.',
          'Ma’lumotlarning bir qismi zaxiradan olindi. Shartlarni operatordan aniqlang.',
        )
      }}
    </p>
    <section v-if="!coverageOnly" class="plans wrap" id="plans">
      <h2>{{ t('Выберите скорость', 'Tezlikni tanlang') }}</h2>
      <div v-if="p" class="quick-price">{{money(monthPrice)}} {{unit}} · {{speed(p)}} {{mb}}</div>
      <p v-if="loading">{{ t('Загрузка тарифов…', 'Tariflar yuklanmoqda…') }}</p>
      <button v-else-if="!plans.length" class="link" @click="loadPlans">
        {{ t('Тарифы недоступны. Повторить', 'Tariflar mavjud emas. Qayta urinish') }}</button><template
        v-if="p"
        ><div
          class="gauge"
          :class="{ many: plans.length !== 5 }"
          @pointerdown="beginDrag"
          @pointermove="drag"
          @pointerup="endDrag"
          @pointercancel="endDrag"
        >
          <div class="track">
            <b :style="{ transform: 'scaleX(' + fraction + ')' }"></b
            ><i :style="{ transform: 'translateX(' + fraction * 100 + '%)' }"></i>
          </div>
          <svg class="arc" viewBox="0 0 320 90" aria-hidden="true">
            <defs>
              <linearGradient id="arcColor">
                <stop stop-color="#369aff" />
                <stop offset="1" stop-color="#6356ff" />
              </linearGradient>
            </defs>
            <path id="curve" d="M24 74 Q160 -40 296 74" pathLength="100" />
            <use href="#curve" stroke="url(#arcColor)" :stroke-dasharray="fraction * 100 + ' 110'" />
            <circle
              v-for="j in plans.length"
              :key="j"
              :cx="arc(j - 1).x"
              :cy="arc(j - 1).y"
              :r="sel === j - 1 ? 8 : 4"
              :class="{ lit: j - 1 <= sel }"
            />
          </svg>
          <div class="choices" role="group" :aria-label="t('Выбор тарифа', 'Tarif tanlash')">
            <button
              v-for="(item, i) in plans"
              :key="i"
              :aria-pressed="String(i === sel)"
              :disabled="!interactive" @click="choose(i)"
              @keydown.left.prevent="arrow(i, -1)"
              @keydown.right.prevent="arrow(i, 1)"
              :style="{ '--y': arc(i).y + '%' }"
            >
              <i></i><strong>{{ speed(item) }}</strong
              ><small>{{ mb }}</small>
            </button>
          </div>
        </div>
        <div v-if="!p.fulltime" class="quote-line" aria-live="polite"><span>{{p.fulltime ? (speed(p)+' '+mb) : p.night_speed+' '+mb+' · '+p.nighttime+' / '+p.daytime_speed+' '+mb+' · '+p.daytime}}</span></div>
        <div class="duration-picker"  role="group" :aria-label="t('Период оплаты','To‘lov muddati')">
          <button type="button" v-for="(n,i) in [1,3,6,12]" :key="n" :disabled="!interactive" :aria-pressed="period===i" @click="period=i">
            {{ n }} {{ t('мес.', 'oy') }} <small v-if="i">−{{ [0,5,15,30][i] }}%</small>
          </button>
        </div>
        <article class="offer glass"  aria-live="polite">
          <div class="product-name">
            <h3>{{ p.fullName }}</h3>
            <span v-if="p.fulltime"
              >{{ speed(p) }} {{ mb }} · {{ t('круглосуточно', 'kecha-yu kunduz') }}</span
            >
            <div v-else>
              {{ p.nighttime }} · {{ p.night_speed }} {{ mb }}<br />{{ p.daytime }} ·
              {{ p.daytime_speed }}
              {{ mb }}
            </div>
          </div>
          <ul :key="sel">
            <li>
              <svg
                aria-hidden="true"
                focusable="false"
                class="lucide lucide-check"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {{ t('Безлимитный интернет', 'Cheksiz internet') }} · GPON / FTTx
            </li>
            <li>
              <svg
                aria-hidden="true"
                focusable="false"
                class="lucide lucide-check"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <SiteLink class="pack-link" :to="'/tv?plan='+sel+'#packages'" >{{ tv }} ↗</SiteLink>
            </li>
            <li>
              <svg
                aria-hidden="true"
                focusable="false"
                class="lucide lucide-check"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              TAS-IX · {{ p.tasix_speed }} {{ mb }}
            </li>
          </ul>
          <div class="order">
            <div class="pricebox">
              <strong aria-hidden="true" ref="amount">{{ money(monthPrice) }}</strong><span
                class="read-price"
                >{{ money(monthPrice) }}</span
              >
              <small>{{ unit }}</small>
              <small class="upfront" v-if="period">{{ t('За весь срок','Jami') }} · {{ money(total) }} {{t('сум','so‘m')}}</small>
            </div>
            <button class="btn" :disabled="!interactive" @click="open('plan')">
              {{ t('Подключить', 'Ulanish') }}
              <svg
                aria-hidden="true"
                focusable="false"
                class="lucide lucide-arrow-right"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </article>
        <div class="bottom row">
          <button class="link" @click="open('quiz')">
            <svg
              aria-hidden="true"
              focusable="false"
              class="lucide lucide-sliders-horizontal"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M10 5H3" />
              <path d="M12 19H3" />
              <path d="M14 3v4" />
              <path d="M16 17v4" />
              <path d="M21 12h-9" />
              <path d="M21 19h-5" />
              <path d="M21 5h-7" />
              <path d="M8 10v4" />
              <path d="M8 12H3" />
            </svg>
            {{ t('Помочь с выбором?', 'Tarif tanlashda yordam') }}</button
          ><button class="link compare" @click="open('compare')">
            {{ t('Сравнить тарифы', 'Tariflarni solishtirish') }}</button
          ><button class="link" @click="open('terms')">
            {{ t('Условия подписки', 'Obuna shartlari') }}
            <svg
              aria-hidden="true"
              focusable="false"
              class="lucide lucide-arrow-up-right"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </button>
        </div>
      </template>
    </section>

    <template v-if="!plansOnly"
      ><section class="twos wrap block">
        <article v-if="!coverageOnly" class="quiz panel rise">
          <div class="bubbles" aria-hidden="true">
            <i>
              <svg
                aria-hidden="true"
                focusable="false"
                class="lucide lucide-wifi"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 20h.01" />
                <path d="M2 8.82a15 15 0 0 1 20 0" />
                <path d="M5 12.859a10 10 0 0 1 14 0" />
                <path d="M8.5 16.429a5 5 0 0 1 7 0" />
              </svg> </i
            ><i>
              <svg
                aria-hidden="true"
                focusable="false"
                class="lucide lucide-gamepad-2"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <line x1="6" x2="10" y1="11" y2="11" />
                <line x1="8" x2="8" y1="9" y2="13" />
                <line x1="15" x2="15.01" y1="12" y2="12" />
                <line x1="18" x2="18.01" y1="10" y2="10" />
                <path
                  d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5"
                />
              </svg> </i
            ><i>
              <svg
                aria-hidden="true"
                focusable="false"
                class="lucide lucide-tv"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="m17 2-5 5-5-5" />
                <rect width="20" height="15" x="2" y="7" rx="2" />
              </svg>
            </i>
          </div>
          <h2>{{ t('Какой тариф вам подойдёт?', 'Qaysi tarif sizga mos?') }}</h2>
          <p>
            {{
              t(
                'Ответьте на три вопроса о том, как у вас дома пользуются интернетом.',
                'Uyingizda internetdan qanday foydalanishingiz haqida uchta savolga javob bering.',
              )
            }}
          </p>
          <button class="btn alt" @click="open('quiz')">
            {{ t('Подобрать тариф', 'Tarif tanlash') }}
            <svg
              aria-hidden="true"
              focusable="false"
              class="lucide lucide-arrow-right"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </article>
        <article class="panel geo rise" id="coverage" :class="{ 'coverage-only': coverageOnly }">
          <DistrictAtlas v-if="coverageOnly" :districts="districts" :selected="district" @pick="pickDistrict"/>
          <div class="geo-fields">
          <component :is="coverageOnly?'h1':'h2'">{{ t('Зона покрытия', 'Qamrov hududi') }}</component>
          <div v-if="coverageOnly" class="address-picker">
            <p class="place-note">{{t('Ташкент · Оператор проверит возможность подключения и свяжется с вами.','Toshkent · Operator ulanish imkoniyatini tekshiradi va siz bilan bog‘lanadi.')}}</p>
            <label>{{ t('Район', 'Tuman') }}
              <select v-model="district" @change="loadStreets">
                <option disabled value="">{{ t('Выберите район','Tumanni tanlang') }}</option>
                <option v-for="d in districts" :key="d.id" :value="d.id">{{ t(d.name,d.uz) }}</option>
              </select>
            </label>
            <label>{{ t('Улица или массив', 'Ko‘cha yoki mavze') }}
              <select v-model="street" :disabled="!streets.length" @change="open('address')">
                <option disabled value="">{{ t('Выберите улицу','Ko‘chani tanlang') }}</option>
                <option v-for="s in streets" :key="s" :value="s">{{ s }}</option>
              </select>
            </label>
          </div>
          <p v-else>{{ t('Ташкент · Выберите район на схеме', 'Toshkent · Sxemada tumanni tanlang') }}</p>
          <p v-if="coverageOnly && loadingStreets" role="status">{{ t('Загружаем улицы…','Ko‘chalar yuklanmoqda…') }}</p>
          <a v-if="coverageOnly" class="address-help" href="tel:+998787770001">{{t('Нет района или улицы? Позвоните','Tuman yoki ko‘cha yo‘qmi? Qo‘ng‘iroq qiling')}} +998 78 777 00 01</a>
          <button v-if="districtError"  class="link" @click="loadDistricts">
            {{ t('Повторить загрузку районов', 'Tumanlarni qayta yuklash') }}
          </button>
          <div v-if="!coverageOnly" class="districts">
            <button
              v-for="(d, i) in districts"
              :key="d.id"
              @click="openAddress(d.id)"
              :class="'area' + i"
            >
              {{ t(d.name, d.uz) }}
            </button>
          </div>
          <button class="link" @click="coverageOnly && street ? open('address') : openAddress(coverageOnly ? district : '')">
            {{ t('Проверить адрес', 'Manzilni tekshirish') }}
            <svg
              aria-hidden="true"
              focusable="false"
              class="lucide lucide-arrow-right"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
          </div>
        </article>
      </section>
      <template v-if="!coverageOnly"
        ><section id="cinema" class="cinema block" ref="movie">
          <div class="wrap">
            <div class="cinecopy rise">
              <button v-if="accessError" class="link" role="alert" @click="access()">
                {{ t('Не удалось проверить доступ. Повторить', 'Kirish tekshirilmadi. Qayta urinish') }}
              </button>
              <img src="/media/optimedia.svg" alt="Optimedia" />
              <h2>{{ t('Вечер у экрана', 'Kino oqshomi') }}</h2>
              <p>
                {{
                  t(
                    'Более 10 000 видео и телеканалы в подписке OptiPrime.',
                    'OptiPrime obunasida 10 000 dan ortiq video va telekanallar.',
                  )
                }}
              </p>
              <button class="btn" @click="access()">
                {{ t('Открыть Optimedia', 'Optimedia’ni ochish') }}
                <svg
                  aria-hidden="true"
                  focusable="false"
                  class="lucide lucide-play"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"
                  />
                </svg></button
              ><a class="link" :href="localPath('/tv')"
                >{{ t('Список каналов', 'Kanallar ro‘yxati') }}
                <svg
                  aria-hidden="true"
                  focusable="false"
                  class="lucide lucide-arrow-up-right"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </a>
            </div>
            <div class="wall" ref="posters">
              <button v-for="(film, i) in films" :key="i" :aria-label="film.name" @click="access(film)">
                <img :src="secure(film.poster)" :alt="film.name" loading="lazy" /><span>
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    class="lucide lucide-play"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path
                      d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"
                    />
                  </svg>
                  {{ film.name }}</span
                >
              </button>
            </div>
          </div>
        </section>
        <section id="services" class="wrap block">
          <h2>{{ t('Услуги Optikom', 'Optikom xizmatlari') }}</h2>
          <div class="services">
            <a
              v-for="(s, i) in services"
              :key="i"
              class="glass rise"
              :href="localPath(serviceLinks[i])"
              @click.prevent="
                service = i;
                open('service')
              "
              ><img :src="s" alt="" loading="lazy" /><strong>{{ names[i] }}</strong>
              <svg
                aria-hidden="true"
                focusable="false"
                class="lucide lucide-arrow-up-right"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </div>
        </section>
        <section class="wrap block">
          <h2>{{ t('Что входит в тариф', 'Tarifga nimalar kiradi') }}</h2>
          <div class="stats rise">
            <div v-for="s in stats" :key="s[0]">
              <b>{{ s[0] }}</b>{{ s[1] }}
            </div>
          </div>
        </section>
        <section class="wrap block faq">
          <h2>{{ t('Частые вопросы', 'Ko‘p so‘raladigan savollar') }}</h2>
          <div>
            <details name="home-faq" v-for="(q, i) in faq" :key="i">
              <summary>
                {{ q[0] }}
                <svg
                  aria-hidden="true"
                  focusable="false"
                  class="lucide lucide-plus"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
              </summary>
              <p>{{ q[1] }}</p>
            </details>
          </div>
        </section>
        <section class="wrap block help panel rise">
          <div>
            <h2>{{ t('Остались вопросы?', 'Savollaringiz bormi?') }}</h2>
            <p>
              {{
                t(
                  'Позвоните в поддержку или оставьте сообщение.',
                  'Yordam xizmatiga qo‘ng‘iroq qiling yoki xabar qoldiring.',
                )
              }}
            </p>
          </div>
          <a class="link" href="tel:+998787770001">
            <svg
              aria-hidden="true"
              focusable="false"
              class="lucide lucide-phone"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"
              />
            </svg>
            +998 78 777 00 01</a
          ><button class="btn" @click="open('help')">
            {{ t('Написать нам', 'Bizga yozing') }}
            <svg
              aria-hidden="true"
              focusable="false"
              class="lucide lucide-arrow-up-right"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </button>
        </section> </template></template
    ><button v-if="p && !modal && !offerVisible && pastPlans" class="fixed btn" @click="open('plan')">
      {{ t('Подключить', 'Ulanish') }} {{ p.fullName }}
      <svg
        aria-hidden="true"
        focusable="false"
        class="lucide lucide-arrow-right"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    </button>
    <dialog
      ref="dialog"
      @close="closed"
      @cancel="sending && $event.preventDefault()"
      @click.self="!sending && $refs.dialog.close()"
      aria-labelledby="modalTitle"
    >
      <div class="dialoginner">
        <button
          class="icon close"
          :disabled="sending"
          :aria-label="t('Закрыть', 'Yopish')"
          @click="$refs.dialog.close()"
        >
          <svg
            aria-hidden="true"
            focusable="false"
            class="lucide lucide-x"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
        <h2 id="modalTitle">{{ modalTitle }}</h2>
        <div v-if="modal === 'service'" class="serviceInfo">
          <img :src="services[service]" alt="" />
          <p>{{ serviceText }}</p>
          <a class="btn" :href="localPath(serviceLinks[service])" @click="$refs.dialog.close()"
            >{{
              service === 0
                ? t('Выбрать тариф', 'Tarif tanlash')
                : service === 5
                  ? t('Открыть Optimedia', 'Optimedia’ni ochish')
                  : t('Подробнее на сайте', 'Saytda batafsil')
            }}
            ↗</a
          >
          <button
            class="link"
            @click="
              open('help');
              message = names[service] + '. '
            "
          >
            {{ t('Задать вопрос', 'Savol berish') }}
          </button>
        </div>
        <div v-else-if="modal === 'compare'" class="comparison">
          <p>{{ t('Скорость днём и вечером, Мбит/с', 'Kunduzgi va kechki tezlik, Mbit/s') }}</p>
          <div class="coltitles">
            <span>{{ t('Тариф', 'Tarif') }}</span><span>00–18</span><span>18–24</span
            ><span>{{ unit }}</span>
          </div>
          <button
            v-for="(item, i) in plans"
            :key="i"
            :aria-pressed="String(i === sel)"
            @click="
              choose(i);
              $refs.dialog.close();
              $el.querySelector('#plans').scrollIntoView()
            "
          >
            <span>{{ item.fullName }}</span><span>{{ item.speed || item.night_speed }}</span
            ><span>{{ item.speed || item.daytime_speed }}</span
            ><b>{{ money(item.price) }}</b>
          </button>
          <p>
            {{ t('Выберите строку, чтобы открыть тариф.', 'Tarifni ko‘rish uchun qatorni tanlang.') }}
          </p>
        </div>
        <template v-else-if="modal === 'quiz'"
          ><div v-if="answers.length < 3" :key="answers.length" class="step">
            <progress :value="answers.length + 1" max="3"></progress>
            <p>{{ answers.length + 1 }} / 3</p>
            <h3>{{ questions[answers.length][0] }}</h3>
            <button
              class="option"
              v-for="(v, i) in questions[answers.length][1]"
              :key="i"
              @click="answers.push(i)"
            >
              {{ v }}
              <svg
                aria-hidden="true"
                focusable="false"
                class="lucide lucide-chevron-right"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
          <div v-else-if="rec" class="step">
            <p>{{ t('Рекомендуем', 'Tavsiya qilamiz') }}</p>
            <h3>{{ rec.fullName }} · {{ speed(rec) }} {{ mb }}</h3>
            <p>{{ reason }}</p>
            <p>{{ money(rec.price) }} {{ unit }}</p>
            <button class="btn" @click="pick">
              {{ t('Показать тариф', 'Tarifni ko‘rish') }}
              <svg
                aria-hidden="true"
                focusable="false"
                class="lucide lucide-arrow-right"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
          <p v-if="answers.length === 3 && !rec">
            {{ t('Выберите тариф вручную', 'Tarifni qo‘lda tanlang') }}
          </p>
          <button v-if="answers.length" class="link back" @click="answers.pop()">
            <svg
              aria-hidden="true"
              focusable="false"
              class="lucide lucide-arrow-left"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
            {{ t('Назад', 'Orqaga') }}
          </button></template
        >
        <template v-else-if="modal === 'terms'"
          ><p>{{ termsText }}</p>
          <a class="link" :href="localPath('/documents')"
            >{{ t('Публичная оферта', 'Ommaviy oferta') }}
            <svg
              aria-hidden="true"
              focusable="false"
              class="lucide lucide-arrow-up-right"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg> </a
        ></template>

        <p v-else-if="done && live" role="status">
          {{ confirmation || t('Обращение отправлено.', 'Murojaat yuborildi.') }}
        </p>
        <div v-else-if="done" class="result">
          <p role="status">
            {{
              t(
                'Текст готов. Скопируйте его и отправьте оператору Optikom.',
                'Matn tayyor. Nusxa oling va Optikom operatoriga yuboring.',
              )
            }}
          </p>
          <textarea
            readonly
            ref="draft"
            :aria-label="t('Текст обращения', 'Murojaat matni')"
            :value="draft"
            rows="5"
          ></textarea>
          <button class="btn" @click="copyText">
            {{ copied ? t('Скопировано', 'Nusxa olindi') : t('Скопировать текст', 'Nusxa olish') }}
          </button>
          <span v-if="error" role="alert">{{ error }}</span>
          <a
            v-if="modal === 'plan'"
            href="https://optikom.uz/"
            target="_blank"
            rel="noopener"
            class="link"
            >{{ t('Заявка на сайте Optikom', 'Optikom saytida ariza') }} ↗</a
          >
          <a :href="localPath('/contact')" target="_blank" rel="noopener" class="link"
            >{{ t('Контакты Optikom', 'Optikom kontaktlari') }} ↗</a
          >
          <a href="tel:+998787770001" class="link">+998 78 777 00 01</a>
          <button
            class="link"
            @click="
              done = false;
              copied = false
            "
          >
            {{ t('Изменить', 'Tahrirlash') }}
          </button>
        </div>
        <form v-else @submit.prevent="submit">
          <template v-if="modal === 'plan'"
            ><p>{{ p.fullName }} · {{ speed(p) }} {{ mb }}</p>
            <div class="periods">
              <button
                type="button"
                v-for="(n, i) in [1, 3, 6, 12]"
                :key="n"
                @click="period = i"
                :aria-pressed="String(period === i)"
              >
                {{ n }} {{ t('мес.', 'oy') }}<small v-if="i">−{{ [0, 5, 15, 30][i] }}%</small>
              </button>
            </div>
            <h3 :key="period" class="step">{{ money(monthPrice) }} {{ unit }}</h3>
            <div v-if="period" class="totals">
              <b
                >{{ t('Экономия', 'Tejaladi') }} {{ money(p.price * [1, 3, 6, 12][period] - total) }}
                {{ t('сум', 'so‘m') }}</b
              ><br />
              {{ t('За весь срок', 'Jami') }} · {{ money(total) }} {{ t('сум', 'so‘m') }}
            </div>
            <button type="button" class="link" @click="conditions = !conditions">
              {{ t('Условия подписки', 'Obuna shartlari') }}
              <svg
                aria-hidden="true"
                focusable="false"
                class="lucide lucide-chevron-down"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <p v-if="conditions">{{ termsText }}</p></template
          >
          <template v-if="modal === 'address'"
            ><p>
              {{
                t(
                  'Ташкент · Возможность подключения уточнит оператор.',
                  'Toshkent · Ulanish imkoniyatini operator aniqlaydi.',
                )
              }}
            </p>
            <label
              >{{ t('Район', 'Tuman')
              }}<select v-model="district" @change="loadStreets" required>
                <option value="" disabled>—</option>
                <option v-for="d in districts" :key="d.id" :value="d.id">{{ t(d.name, d.uz) }}</option>
              </select></label
            >
            <label
              >{{ t('Улица или массив', 'Ko‘cha yoki mavze')
              }}<select v-model="street" required :disabled="!streets.length">
                <option disabled value="">{{ t('Выберите улицу','Ko‘chani tanlang') }}</option>
                <option v-for="s in streets" :key="s" :value="s">{{ s }}</option>
              </select></label>
            <button v-if="district && !loadingStreets && !streets.length" type="button" class="link" @click="loadStreets">{{t('Повторить загрузку улиц','Ko‘chalarni qayta yuklash')}}</button>
            <small role="status" v-if="loadingStreets">{{t('Загружаем улицы…','Ko‘chalar yuklanmoqda…')}}</small>
            <div class="fields">
              <label>{{ t('Дом', 'Uy') }}<input v-model="house" required maxlength="15" /></label
              ><label>{{ t('Квартира', 'Xonadon') }}<input v-model="flat" required maxlength="15" /></label></div
          ><a class="address-help" href="tel:+998787770001">{{t('Частный дом или нет улицы в списке? Позвоните','Xususiy uy yoki ko‘cha ro‘yxatda yo‘qmi?')}} +998 78 777 00 01</a></template>
          <label
            >{{ t('Имя', 'Ism')
            }}<input
              name="person"
              v-model="person"
              required
              minlength="2"
              pattern=".*\S.*\S.*"
              autocomplete="name"
              maxlength="60"
          /></label>
          <label
            >{{ t('Телефон', 'Telefon')
            }}<input
              required
              type="tel" autocomplete="tel"
              inputmode="tel"
              placeholder="+998 90 123 45 67"
              :value="phone"
              @input="mask"
              pattern="[+]998 [0-9]{2} [0-9]{3} [0-9]{2} [0-9]{2}"
          /></label>
          <label v-if="modal === 'help'"
            >{{ t('Ваш вопрос', 'Savolingiz')
            }}<textarea v-model="message" required maxlength="1500"></textarea>
          </label>
          <small class="notice" v-if="live">{{
            t(
              'После отправки данные поступят в Optikom.',
              'Yuborilgach, ma’lumotlar Optikomga uzatiladi.',
            )
          }}</small>
          <small class="notice" v-else>{{
            t(
              'Данные останутся на устройстве. На следующем шаге вы сможете скопировать обращение и связаться с оператором.',
              'Maʼlumotlar qurilmada qoladi. Keyin matnni nusxalab operatorga murojaat qilishingiz mumkin.',
            )
          }}</small>
          <p v-if="error" role="alert">{{ error }}</p>
          <button class="btn" :disabled="sending || (modal === 'address' && !streets.includes(street))">
            {{
              sending
                ? t('Отправка…', 'Yuborilmoqda…')
                : live
                  ? t('Отправить заявку', 'Arizani yuborish')
                  : t('Подготовить текст', 'Matn tayyorlash')
            }}
            <svg
              aria-hidden="true"
              focusable="false"
              class="lucide lucide-arrow-right"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </form>
      </div>
    </dialog>
  </div>
</template>
<script>
import HomeHero from './HomeHero.vue'

const months = [1, 3, 6, 12]
const discounts = [0, 0.05, 0.15, 0.3]
const format = new Intl.NumberFormat('ru')
const clamp = (value, min, max) => Math.max(min, Math.min(value, max))
export default defineComponent({
  name: 'HomeLanding',
  components: { HomeHero },
  setup() {
    const { locale, live } = useSite()
    const { access: checkAccess } = useAccess()
    return { locale, live, checkAccess, localPath:useSite().localPath }
  },
  props: { catalog: { type: Object, required: true }, plansOnly: Boolean, coverageOnly: Boolean },
  data() {
    return {
      plans: this.catalog.plans.map((p) => ({ ...p, fullName: 'OptiPrime ' + p.name })),
      films: this.catalog.films,
      districts: this.catalog.districts,
      streets: [],
      loadingStreets: false,
      confirmation: '',
      interactive:false,
      planChosen:false,
      sel: 0,
      period: 0,
      loading: false,
      paused: false,
      service: 0,
      draft: '',
      copied: false,
      modal: '',
      answers: [],
      conditions: false,
      district: '',
      street: '',
      house: '',
      flat: '',
      person: '',
      phone: '',
      message: '',
      sending: false,
      done: false,
      error: '',
      pastPlans: false,
      offerVisible: true,
      accessError: false,
      districtError: false,
      services: [
        '/media/service-1.webp',
        '/media/service-2.webp',
        '/media/service-3.webp',
        '/media/service-4.webp',
        '/media/service-5.webp',
        '/media/service-6.webp',
        '/media/service-7.png',
        '/media/service-8.webp',
      ],
      serviceLinks: [
        '#plans',
        '/home',
        '/article/show/51-tapo',
        '/tv',
        '/services',
        'https://optimedia.uz',
        '/corporate',
        '/services',
      ],
    }
  },
  computed: {
    uz() {
      return this.locale === 'uz'
    },
    p() {
      return this.plans[this.sel]
    },
    fraction() {
      return this.plans.length > 1 ? this.sel / (this.plans.length - 1) : 0
    },
    mb() {
      return this.t('Мбит/с', 'Mbit/s')
    },
    unit() {
      return this.t('сум/мес.', 'so‘m/oy')
    },
    tv() {
      const value = String(this.p.tv || '')
      const count = value.match(/[0-9]+[+]?/)
      return this.uz && count ? count[0] + ' kanal + videoklub' : value
    },
    monthPrice() {
      return Math.round(this.p.price * (1 - discounts[this.period]))
    },
    total() {
      return Math.round(this.p.price * months[this.period] * (1 - discounts[this.period]))
    },
    names() {
      return this.t(
        [
          'Интернет',
          'Умный дом',
          'Безопасность',
          'IP-телевидение',
          'IP-телефония',
          'Медиапортал',
          'Co-location',
          'Монтаж',
        ],
        [
          'Internet',
          'Aqlli uy',
          'Xavfsizlik',
          'IP televideniye',
          'IP telefoniya',
          'Mediaportal',
          'Co-location',
          'Montaj',
        ],
      )
    },
    serviceText() {
      return this.t(
        [
          'Пять безлимитных тарифов OptiPrime от 100 до 1 000 Мбит/с. Сравните дневную и вечернюю скорость и рассчитайте цену подписки.',
          'Управляйте устройствами дома со смартфона. Уточните у оператора, какие устройства совместимы и что понадобится для установки.',
          'Камеры TP-Link Tapo позволяют наблюдать за домом со смартфона. Сравните варианты с ночным видением и уведомлениями о движении.',
          'В каталоге показана часть каналов. Количество указано в выбранном тарифе. Точный список и способ просмотра уточните у оператора.',
          'Узнайте, как подключить телефон через интернет. Сообщите оператору, сколько линий нужно и какие аппараты вы используете.',
          'Видеоклуб Optimedia входит в OptiPrime. Для просмотра может потребоваться подключение к сети провайдера.',
          'Обсудите размещение серверного оборудования с отделом для бизнеса. Для расчёта подготовьте размеры, мощность и требования к каналу.',
          'Опишите задачу оператору. Укажите адрес, число комнат и места для роутера и сетевых розеток. Стоимость зависит от объёма работ.',
        ],
        [
          '100 dan 1 000 Mbit/s gacha beshta cheksiz OptiPrime tarifi. Kunduzgi va kechki tezlikni solishtiring va obuna narxini hisoblang.',
          'Uy jihozlarini smartfon orqali boshqaring. Mos qurilmalar va o‘rnatish talablarini operatordan aniqlang.',
          'TP-Link Tapo kameralari uyingizni smartfon orqali kuzatish imkonini beradi. Tungi ko‘rish va harakat xabarnomasi funksiyalarini solishtiring.',
          'Katalogda kanallarning bir qismi ko‘rsatilgan. Kanallar soni tanlangan tarifda yozilgan. To‘liq ro‘yxatni operatordan so‘rang.',
          'Internet orqali telefon ulash uchun operatorga liniyalar soni va telefoningiz modelini ayting.',
          'Optimedia videoklubi OptiPrime tarifiga kiritilgan. Tomosha qilish uchun provayder tarmog‘iga ulanish talab qilinishi mumkin.',
          'Server joylashtirish uchun biznes bo‘limiga murojaat qiling. O‘lchami, quvvati va kanal talablarini tayyorlang.',
          'Operatorga manzil, xonalar soni, router va tarmoq rozetkalari joyini ayting. Narx ish hajmiga bog‘liq.',
        ],
      )[this.service]
    },
    stats() {
      return [
        ['24/7', this.t('поддержка абонентов', 'abonentlar uchun yordam')],
        ['10 000+', this.t('видео в Optimedia', 'Optimedia videosi')],
        [String(this.p.tv||'').match(/[0-9]+[+]?/)?.[0]||'TV', this.t('телеканалов', 'telekanal')],
        ['∞', this.t('интернет без лимита', 'cheksiz internet')],
      ]
    },
    faq() {
      return this.t(
        [
          [
            'Как подключиться к Optikom?',
            'Выберите тариф и срок. Заполните форму и отправьте заявку оператору. Можно также позвонить по номеру +998 78 777 00 01.',
          ],
          [
            'Почему у OptiPrime 2 две скорости?',
            'С 00:00 до 18:00 доступно 200 Мбит/с, а с 18:00 до полуночи — 100 Мбит/с. Для постоянных 200 Мбит/с выберите OptiPrime 3.',
          ],
          [
            'Как работает скидка за подписку?',
            '3 месяца — 5%, 6 месяцев — 15%, 12 месяцев — 30%. Оплата за весь срок.',
          ],
          ['Как смотреть Optimedia?', 'Подключитесь к сети Optikom и откройте раздел «Ресурсы».'],
        ],
        [
          [
            'Optikom’ga qanday ulanish mumkin?',
            'Tarif va muddatni tanlang. Arizani tayyorlab, operatorga yuboring yoki +998 78 777 00 01 raqamiga qo‘ng‘iroq qiling.',
          ],
          [
            'Nega OptiPrime 2 da ikkita tezlik bor?',
            '00:00 dan 18:00 gacha 200 Mbit/s, 18:00 dan 00:00 gacha 100 Mbit/s. Doimiy 200 Mbit/s uchun OptiPrime 3 ni tanlang.',
          ],
          ['Obuna chegirmasi qanday ishlaydi?', '3 oyga 5%, 6 oyga 15%, 12 oyga 30% chegirma.'],
          [
            'Optimedia’ni qanday tomosha qilaman?',
            'Optikom tarmog‘iga ulanib, Resurslar bo‘limini oching.',
          ],
        ],
      )
    },
    questions() {
      return this.t(
        [
          [
            'Сколько человек обычно в сети одновременно?',
            ['Один или двое', 'Трое или четверо', 'Пять и больше'],
          ],
          [
            'Чем чаще всего занимаетесь онлайн?',
            [
              'Переписка, музыка и сайты',
              'Видеозвонки, фильмы и игры',
              'Несколько трансляций 4К и большие файлы',
            ],
          ],
          [
            'Сколько устройств активно одновременно?',
            ['До трёх', 'От четырёх до семи', 'Восемь и больше'],
          ],
        ],
        [
          ['Bir vaqtda necha kishi internetda bo‘ladi?', ['1–2', '3–4', '5 va undan ko‘p']],
          [
            'Internetdan nima uchun foydalanasiz?',
            [
              'Xabarlar, musiqa, saytlar',
              'Videoaloqa, filmlar va o‘yinlar',
              'Bir nechta 4K video va katta fayllar',
            ],
          ],
          ['Bir vaqtda qancha qurilma ishlaydi?', ['3 tagacha', '4–7 ta', '8 ta va undan ko‘p']],
        ],
      )
    },
    recIndex() {
      const score = this.answers.reduce((r, n, i) => r + n * (i === 1 ? 2 : 1), 0)
      const target = [1, 1, 2, 3, 3, 4, 4, 4, 5][score]
      return Math.max(
        0,
        this.plans.findIndex((p) => p.fullName === 'OptiPrime ' + target),
      )
    },
    rec() {
      return this.plans[this.recIndex]
    },
    termsText() {
      return this.t(
        'При оплате сразу за 3 месяца скидка составляет 5%, за 6 месяцев — 15%, за 12 месяцев — 30%. Подписка действует весь выбранный срок. На годовом плане обслуживание «Сервис плюс» включено, расходные материалы оплачиваются отдельно.',
        '3 oyga oldindan to‘lov uchun 5%, 6 oyga 15%, 12 oyga 30% chegirma beriladi. Obuna butun muddatga amal qiladi. Yillik obunaga «Servis plyus» kiradi. Sarf materiallari alohida to‘lanadi.',
      )
    },
    reason() {
      return this.t(
        [
          'Для переписки и повседневных задач можно начать со 100 Мбит/с.',
          'Днём скорость достигает 200 Мбит/с. После 18:00 она снижается до 100 Мбит/с.',
          'Для одновременных звонков и просмотра кино подойдут 200 Мбит/с без вечернего снижения.',
          'Для нескольких активных устройств и крупных загрузок стоит рассмотреть 500 Мбит/с.',
          'Для одновременной загрузки больших файлов и просмотра 4K рассмотрите 1 Гбит/с. Проверьте, поддерживает ли роутер эту скорость.',
        ],
        [
          'Xabarlar va kundalik ishlar uchun 100 Mbit/s dan boshlash mumkin.',
          'Kunduzi 200 Mbit/s, soat 18:00 dan keyin 100 Mbit/s.',
          'Videoqo‘ng‘iroqlar va filmlar uchun doimiy 200 Mbit/s.',
          'Bir nechta qurilma va katta fayllar uchun 500 Mbit/s ni ko‘rib chiqing.',
          '4K video va katta fayllar uchun 1 Gbit/s. Router tezligini tekshiring.',
        ],
      )[this.recIndex]
    },
    modalTitle() {
      return {
        service: this.names[this.service],
        compare: this.t('Сравнение тарифов', 'Tariflarni solishtirish'),
        quiz: this.t('Подбор тарифа', 'Tarif tanlash'),
        plan: this.t('Подключение', 'Ulanish'),
        terms: this.t('Условия подписки', 'Obuna shartlari'),
        help: this.t('Поддержка', 'Yordam'),
        address: this.t('Проверка адреса', 'Manzilni tekshirish'),
      }[this.modal]
    },
  },
  watch: {
    sel() { this.saveChoice() },
    period() { this.planChosen=true; this.saveChoice(); this.$nextTick(() => this.updateAmount(true)) },
    catalog(next) {
      this.films = next.films
      if (this.modal !== 'address') this.districts = next.districts
      if (!['plan', 'quiz', 'compare'].includes(this.modal)) this.syncPlans()
    },
    paused(value) {
      if (value && this.$refs.posters) this.$refs.posters.style.removeProperty('transform')
    },
  },
  mounted() {
    try{
      const choice=JSON.parse(sessionStorage.getItem('opti-choice'))
      if(choice){
        const selected=this.plans.findIndex(p=>p.fullName===choice.name)
        if(selected>=0 && [0,1,2,3].includes(choice.period)){
          this.sel=selected
          this.period=choice.period
          this.planChosen=true
        }
      }
    }catch{}
    this.interactive=true
    this.updateAmount(true)
    this.observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.target.classList.contains('offer')) {
            this.offerVisible = e.isIntersecting
            this.pastPlans = e.boundingClientRect.bottom < 100
          } else if (e.isIntersecting) {
            e.target.classList.add('in')
            this.observer.unobserve(e.target)
          }
        }),
      { threshold: 0.06 },
    )
    this.motionObserver = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.target === this.$refs.movie) {
          this.movieVisible = e.isIntersecting
          this.queueDrift()
        } else e.target.classList.toggle('active', e.isIntersecting)
      }),
    )
    if (this.$refs.movie) this.motionObserver.observe(this.$refs.movie)
    const quiz = this.$el.querySelector('.quiz')
    if (quiz) this.motionObserver.observe(quiz)
    window.addEventListener('scroll', this.queueDrift, { passive: true })
    this.observe()
  },
  updated() {
    this.observe()
  },
  beforeUnmount() {
    this.observer.disconnect()
    this.motionObserver.disconnect()
    cancelAnimationFrame(this.priceFrame)
    cancelAnimationFrame(this.driftFrame)
    window.removeEventListener('scroll', this.queueDrift)
    if (this.$refs.dialog.open) this.$refs.dialog.close()
  },
  methods: {
    queueDrift() {
      if (
        this.driftFrame ||
        !this.movieVisible ||
        !this.$refs.posters ||
        innerWidth <= 740 ||
        this.paused ||
        matchMedia('(prefers-reduced-motion: reduce)').matches
      )
        return
      this.driftFrame = requestAnimationFrame(() => {
        this.driftFrame = 0
        if (this.$refs.movie && this.$refs.posters) {
          const y = clamp(
            (this.$refs.movie.getBoundingClientRect().top - innerHeight * 0.25) * 0.12,
            -70,
            70,
          )
          this.$refs.posters.style.transform = 'translate3d(0,calc(-50% + ' + y + 'px),0) rotate(10deg)'
        }
      })
    },
    t(ru, uz) {
      return this.uz ? uz : ru
    },
    money(n) {
      return format.format(Math.round(n))
    },
    speed(p) {
      return p.fulltime ? p.speed : p.night_speed + '/' + p.daytime_speed
    },
    secure(url) {
      return (url || '').replace(/^http:\/\/admin\.optikom\.uz\//, 'https://admin.optikom.uz/')
    },
    observe() {
      if (!this.observer) return
      this.$el.querySelectorAll('.rise:not(.in), .offer').forEach((node) => this.observer.observe(node))
    },
    saveChoice(){
      if(!this.planChosen||!this.p)return
      try{sessionStorage.setItem('opti-choice',JSON.stringify({name:this.p.fullName,period:this.period}))}catch{}
    },
    syncPlans() {
      const selected = this.p?.fullName
      this.loadPlans()
      this.sel = Math.max(
        0,
        this.plans.findIndex((plan) => plan.fullName === selected),
      )
    },
    loadPlans() {
      this.plans = this.catalog.plans.map((p) => ({ ...p, fullName: 'OptiPrime ' + p.name }))
      this.loading = false
      this.$nextTick(() => this.updateAmount(true))
    },
    arc(i) {
      const a = this.plans.length > 1 ? i / (this.plans.length - 1) : 0
      return { x: 24 + 272 * a, y: 74 - 228 * a * (1 - a) }
    },
    choose(i) {
      this.planChosen = true
      if(i===this.sel)this.saveChoice()
      if (i === this.sel || !this.plans[i]) return
      this.sel = i
      this.$nextTick(() => this.updateAmount())
    },
    arrow(i, d) {
      const j = clamp(i + d, 0, this.plans.length - 1)
      this.choose(j)
      this.$el.querySelectorAll('.choices button')[j].focus()
    },
    updateAmount(immediate = false) {
      cancelAnimationFrame(this.priceFrame)
      if (!this.p || !this.$refs.amount) return
      const dest = this.monthPrice,
        start = this.currentAmount == null ? dest : this.currentAmount,
        then = performance.now()
      const reduced = this.paused || matchMedia('(prefers-reduced-motion: reduce)').matches
      const tick = (now) => {
        if (!this.$refs.amount) return
        const k = immediate || reduced ? 1 : clamp((now - then) / 340, 0, 1)
        this.currentAmount = Math.round(dest + (start - dest) * (1 - k) ** 3)
        this.$refs.amount.textContent = this.money(this.currentAmount)
        if (k < 1) this.priceFrame = requestAnimationFrame(tick)
      }
      this.priceFrame = requestAnimationFrame(tick)
    },
    beginDrag(e) {
      if (e.button === 0 && this.plans.length === 5) {
        this.dragStart = e.clientX
        this.dragging = false
      }
    },
    drag(e) {
      if (this.dragStart == null || Math.abs(e.clientX - this.dragStart) < 10) return
      this.dragging = true
      e.currentTarget.setPointerCapture(e.pointerId)
      const box = e.currentTarget.getBoundingClientRect(),
        start = innerWidth <= 740 ? 0.075 : 0.1
      this.choose(
        clamp(Math.round((((e.clientX - box.left) / box.width - start) * 4) / (1 - 2 * start)), 0, 4),
      )
    },
    endDrag() {
      this.dragStart = null
    },
    open(kind) {
      if(kind==='plan'){ this.planChosen=true;this.saveChoice() }
      if ((kind === 'plan' || kind === 'quiz') && !this.p) return
      this.copied = false
      this.draft = ''
      this.modal = kind

      this.answers = []
      this.done = false
      this.error = ''
      this.conditions = false
      this.person = ''
      this.phone = ''
      this.message = ''
      this.house = ''
      this.flat = ''
      this.$nextTick(() => {
        if (!this.$refs.dialog.open) this.$refs.dialog.showModal()
        this.$refs.dialog.scrollTop = 0
        this.$refs.dialog.querySelector('.close').focus({ preventScroll: true })
      })
    },
    closed() {
      this.syncPlans()
      this.districts = this.catalog.districts
      this.modal = ''
      this.draft = this.message = this.person = this.phone = this.house = this.flat = ''
      this.done = false
    },
    pick() {
      if (this.rec) this.choose(this.recIndex)
      this.$refs.dialog.close()
      document.getElementById('plans').scrollIntoView()
    },
    mask(e) {
      let s = e.target.value.replace(/\D/g, '').replace(/^998/, '').slice(0, 9)
      this.phone = s
        ? '+998 ' + [s.slice(0, 2), s.slice(2, 5), s.slice(5, 7), s.slice(7)].filter(Boolean).join(' ')
        : ''
      e.target.value = this.phone
    },
    loadDistricts() {
      this.districts = this.catalog.districts
    },
    async pickDistrict(id){
      if(this.district!==id){
        this.district=id
        await this.loadStreets()
      }
      await this.$nextTick()
      if(this.district===id)this.$el.querySelector('.address-picker label:last-child select')?.focus()
    },
    openAddress(id) {
      if(this.district===id && this.street && this.streets.includes(this.street)) return this.open('address')
      this.district = id
      this.open('address')
      this.loadStreets()
    },
    async loadStreets() {
      this.street = ''
      this.streets = []
      this.loadingStreets = true
      const d = this.district
      if (d)
        try {
          const streets = await $fetch('/api/catalog', {
            query: { kind: 'street' + d, lang: this.locale },
          })
          if (this.district === d) this.streets = streets
        } catch {
          if (this.district === d) this.streets = []
        }
      if (this.district === d) this.loadingStreets = false
    },
    access(film) {
      return this.checkAccess(false, film)
    },
    async copyText() {
      this.error = ''
      try {
        await navigator.clipboard.writeText(this.draft)
        this.copied = true
      } catch {
        this.$refs.draft.select()
        this.copied = document.execCommand('copy')
        if (!this.copied)
          this.error = this.t('Скопируйте выделенный текст.', 'Belgilangan matnni nusxalang.')
      }
    },
    async submit() {
      const t = this.t
      if (
        !this.person.trim() ||
        (this.modal === 'help' && !this.message.trim()) ||
        (this.modal === 'address' && (!this.street.trim() || !this.house.trim() || !this.flat.trim()))
      ) {
        this.error = t('Проверьте заполнение полей.', 'Maydonlarni tekshiring.')
        return
      }
      let body = this.message.trim()
      if (this.modal === 'plan')
        body =
          t('Хочу подключить ', 'Ulanmoqchiman: ') +
          this.p.fullName +
          ' · ' +
          months[this.period] +
          t(' мес.', ' oy') +
          ' · ' +
          this.money(this.total) +
          t(' сум', ' so‘m')
      if (this.modal === 'address') {
        const d = this.districts.find((x) => x.id === this.district)
        body =
          t(
            'Проверьте возможность подключения. Ташкент, ',
            'Ulanish imkoniyatini tekshiring. Toshkent, ',
          ) +
          t(d.name, d.uz) +
          ', ' +
          this.street.trim() +
          ', ' +
          this.house.trim() +
          (this.flat.trim() ? t(', кв. ', ', xonadon ') + this.flat.trim() : '')
      }
      this.error = ''
      if (this.live) {
        if (this.sending) return
        if (
          this.modal === 'plan' &&
          this.catalog.plans.find((item) => item.name === this.p.name)?.price !== this.p.price
        ) {
          this.error = t(
            'Тариф изменился. Закройте окно и выберите тариф ещё раз.',
            'Tarif o‘zgardi. Oynani yoping va tarifni qayta tanlang.',
          )
          return
        }
        const input = { name: this.person.trim(), phone: this.phone }
        if (this.modal === 'plan')
          Object.assign(input, {
            tariff_name: this.p.fullName,
            daytime_speed: this.p.fulltime
              ? this.p.speed
              : this.p.night_speed + ' / ' + this.p.daytime_speed,
            period: months[this.period],
            price: this.monthPrice,
          })
        else if (this.modal === 'address')
          Object.assign(input, {
            district: this.districts.find((d) => d.id === this.district).name,
            street: this.street,
            house: this.house,
            flat: this.flat,
            ...(this.planChosen && this.p ? {tariff_name:this.p.fullName, period:months[this.period]} : {}),
          })
        else input.message = this.message.trim()
        this.sending = true
        try {
          const response = await $fetch('/api/request', {
            method: 'POST',
            query: { kind: this.modal, lang: this.locale },
            body: input,
          })
          this.confirmation = response.message
          this.done = true
        } catch (err) {
          if (err.statusCode === 409 || err.response?.status === 409) {
            this.error = t(
              'Тариф изменился. Обновите страницу и проверьте условия.',
              'Tarif o‘zgardi. Sahifani yangilab, shartlarni tekshiring.',
            )
            return
          }
          this.error = err.response?.status===422 ? t('Проверьте поля формы.', 'Maydonlarni tekshiring.') : t('Подтверждение не получено. Перед повторной отправкой уточните статус по телефону +998 78 777 00 01.', 'Tasdiq olinmadi. Qayta yuborishdan oldin +998 78 777 00 01 orqali holatni tekshiring.')
        } finally {
          this.sending = false
        }
        return
      }
      this.draft = [t('Здравствуйте!', 'Assalomu alaykum!'), body, this.person.trim(), this.phone].join(
        '\n',
      )
      this.done = true
      this.$refs.dialog.scrollTop = 0
    },
  },
})
</script>

