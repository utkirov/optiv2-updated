<template>
  <div class="home-content" :class="{ still: paused }">
    <home-hero
      :items="heroAds"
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
      <div v-if="p" class="quick-price">{{ money(monthPrice) }} {{ unit }} · {{ speed(p) }} {{ mb }}</div>
      <button v-if="!plans.length" class="link" @click="loadPlans">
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
              :disabled="!interactive"
              @click="choose(i)"
              @keydown.left.prevent="arrow(i, -1)"
              @keydown.right.prevent="arrow(i, 1)"
              :style="{ '--y': arc(i).y + '%' }"
            >
              <i></i><strong>{{ speed(item) }}</strong
              ><small>{{ item.fulltime ? mb : t('до / после 18:00', '18:00 gacha / keyin') }}</small>
            </button>
          </div>
        </div>
        <div v-if="!p.fulltime" class="quote-line" aria-live="polite">
          <span>{{
            p.night_speed +
            ' ' +
            mb +
            ' · ' +
            p.nighttime +
            ' / ' +
            p.daytime_speed +
            ' ' +
            mb +
            ' · ' +
            p.daytime
          }}</span>
        </div>
        <div class="duration-picker" role="group" :aria-label="t('Период оплаты', 'To‘lov muddati')">
          <button
            type="button"
            v-for="(n, i) in periods"
            :key="n"
            :disabled="!interactive"
            :aria-pressed="period === i"
            @click="period = i"
          >
            {{ n }} {{ t('мес.', 'oy') }} <small v-if="i">−{{ discounts[i] }}%</small>
          </button>
        </div>
        <article class="offer glass" aria-live="polite">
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
              <SiteIcon name="check" />
              {{ t('Безлимитный интернет', 'Cheksiz internet') }} · GPON / FTTx
            </li>
            <li>
              <SiteIcon name="check" />
              <SiteLink class="pack-link" :to="'/tv?plan=' + sel + '#packages'">{{ tv }} ↗</SiteLink>
            </li>
            <li>
              <SiteIcon name="check" />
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
              <small class="upfront" v-if="period"
                >{{ t('За весь срок', 'Jami') }} · {{ money(total) }} {{ t('сум', 'so‘m') }}</small
              >
            </div>
            <button class="btn" :disabled="!interactive" @click="open('plan')">
              {{ t('Подключить', 'Ulanish') }}
              <SiteIcon name="arrow-right" />
            </button>
          </div>
        </article>
        <div class="bottom row">
          <button class="link" @click="open('quiz')">
            <SiteIcon name="sliders-horizontal" />
            {{ t('Помочь с выбором?', 'Tarif tanlashda yordam') }}</button
          ><button class="link compare" @click="open('compare')">
            {{ t('Сравнить тарифы', 'Tariflarni solishtirish') }}</button
          ><button class="link" @click="open('terms')">
            {{ t('Условия подписки', 'Obuna shartlari') }}
            <SiteIcon name="arrow-up-right" />
          </button>
        </div>
      </template>
    </section>

    <template v-if="!plansOnly"
      ><section class="twos wrap block">
        <article v-if="!coverageOnly" class="quiz panel rise">
          <div class="bubbles" aria-hidden="true">
            <i> <SiteIcon name="wifi" /> </i><i> <SiteIcon name="gamepad-2" /> </i
            ><i>
              <SiteIcon name="tv" />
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
            <SiteIcon name="arrow-right" />
          </button>
        </article>
        <article class="panel geo rise" id="coverage" :class="{ 'coverage-only': coverageOnly }">
          <DistrictAtlas
            v-if="coverageOnly"
            :districts="districts"
            :selected="district"
            @pick="pickDistrict"
          />
          <div class="geo-fields">
            <component :is="coverageOnly ? 'h1' : 'h2'">{{
              coverageOnly
                ? t('Зона покрытия Optikom в Ташкенте', 'Toshkentda Optikom qamrov hududi')
                : t('Зона покрытия', 'Qamrov hududi')
            }}</component>
            <div v-if="coverageOnly" class="address-picker">
              <p class="place-note">
                {{
                  t(
                    'Ташкент · Оператор проверит возможность подключения и свяжется с вами.',
                    'Toshkent · Operator ulanish imkoniyatini tekshiradi va siz bilan bog‘lanadi.',
                  )
                }}
              </p>
              <label
                >{{ t('Район', 'Tuman') }}
                <select v-model="district" @change="loadStreets">
                  <option disabled value="">{{ t('Выберите район', 'Tumanni tanlang') }}</option>
                  <option v-for="d in districts" :key="d.id" :value="d.id">{{ t(d.name, d.uz) }}</option>
                </select>
              </label>
              <label
                >{{ t('Улица или массив', 'Ko‘cha yoki mavze') }}
                <select v-model="street" :disabled="!streets.length" @change="open('address')">
                  <option disabled value="">{{ t('Выберите улицу', 'Ko‘chani tanlang') }}</option>
                  <option v-for="s in streets" :key="s" :value="s">{{ s }}</option>
                </select>
              </label>
            </div>
            <p v-else>{{ t('Выберите свой район', 'Tumaningizni tanlang') }}</p>
            <p v-if="coverageOnly && loadingStreets" role="status">
              {{ t('Загружаем улицы…', 'Ko‘chalar yuklanmoqda…') }}
            </p>
            <a v-if="coverageOnly" class="address-help" href="tel:+998787770001"
              >{{ t('Нет района или улицы? Позвоните', 'Tuman yoki ko‘cha yo‘qmi? Qo‘ng‘iroq qiling') }} +998
              78 777 00 01</a
            >
            <div v-if="!coverageOnly" class="districts">
              <button v-for="(d, i) in districts" :key="d.id" @click="openAddress(d.id)" :class="'area' + i">
                {{ t(d.name, d.uz) }}
              </button>
            </div>
            <button
              class="link"
              @click="coverageOnly && street ? open('address') : openAddress(coverageOnly ? district : '')"
            >
              {{ t('Проверить адрес', 'Manzilni tekshirish') }}
              <SiteIcon name="arrow-right" />
            </button>
            <ul v-if="!coverageOnly && coverageNews.length" class="coverage-news">
              <li v-for="ad in coverageNews" :key="ad.name">{{ (uz && ad.uzName) || ad.name }}</li>
            </ul>
          </div>
        </article>
      </section>
      <template v-if="!coverageOnly"
        ><HomeCinema :films="films" :paused="paused" />
        <HomeServices @details="showService" />
        <section class="wrap block">
          <h2>{{ t('Что входит в тариф', 'Tarifga nimalar kiradi') }}</h2>
          <div class="stats rise">
            <div v-for="s in stats" :key="s[0]">
              <b>{{ s[0] }}</b>{{ s[1] }}
            </div>
          </div>
        </section>
        <HomeFaq />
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
            <SiteIcon name="phone" />
            +998 78 777 00 01</a
          ><button class="btn" @click="open('help')">
            {{ t('Написать нам', 'Bizga yozing') }}
            <SiteIcon name="arrow-up-right" />
          </button>
        </section> </template></template
    ><button v-if="p && !modal && !offerVisible && pastPlans" class="fixed btn" @click="open('plan')">
      {{ t('Подключить', 'Ulanish') }} {{ p.fullName }}
      <SiteIcon name="arrow-right" />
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
          <SiteIcon name="x" />
        </button>
        <h2 id="modalTitle">{{ modalTitle }}</h2>
        <TariffCompare v-show="modal === 'compare'" :plans="plans" :selected="sel" @select="selectPlan" />
        <div v-if="modal === 'compare'"></div>
        <div v-else-if="modal === 'service'" class="serviceInfo">
          <ServiceIcon :name="services[service].icon" />
          <p>{{ services[service].text }}</p>
          <SiteLink
            class="btn"
            :to="service === 0 ? '/internet#plans' : services[service].link"
            @click="$refs.dialog.close()"
            >{{
              service === 0
                ? t('Выбрать тариф', 'Tarif tanlash')
                : service === 5
                  ? t('Открыть Optimedia', 'Optimedia’ni ochish')
                  : t('Подробнее на сайте', 'Saytda batafsil')
            }}
            →</SiteLink
          >
          <button class="link" @click="askAboutService">
            {{ t('Задать вопрос', 'Savol berish') }}
          </button>
        </div>
        <TariffQuiz v-else-if="modal === 'quiz'" :plans="plans" @pick="pick" />
        <template v-else-if="modal === 'terms'"
          ><p>{{ termsText }}</p>
          <a class="link" :href="localPath('/documents')"
            >{{ t('Публичная оферта', 'Ommaviy oferta') }} <SiteIcon name="arrow-up-right" /> </a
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
          <a v-if="modal === 'plan'" href="https://optikom.uz/" target="_blank" rel="noopener" class="link"
            >{{ t('Заявка на сайте Optikom', 'Optikom saytida ariza') }} ↗</a
          >
          <a :href="localPath('/contact')" target="_blank" rel="noopener" class="link"
            >{{ t('Контакты Optikom', 'Optikom kontaktlari') }} ↗</a
          >
          <a href="tel:+998787770001" class="link">+998 78 777 00 01</a>
          <button class="link" @click="editDraft">
            {{ t('Изменить', 'Tahrirlash') }}
          </button>
        </div>
        <form v-else @submit.prevent="submit">
          <template v-if="modal === 'plan'"
            ><p>{{ p.fullName }} · {{ speed(p) }} {{ mb }}</p>
            <div class="periods">
              <button
                type="button"
                v-for="(n, i) in periods"
                :key="n"
                @click="period = i"
                :aria-pressed="String(period === i)"
              >
                {{ n }} {{ t('мес.', 'oy') }}<small v-if="i">−{{ discounts[i] }}%</small>
              </button>
            </div>
            <h3 :key="period" class="step">{{ money(monthPrice) }} {{ unit }}</h3>
            <div v-if="period" class="totals">
              <b
                >{{ t('Экономия', 'Tejaladi') }} {{ money(p.price * periods[period] - total) }}
                {{ t('сум', 'so‘m') }}</b
              ><br />
              {{ t('За весь срок', 'Jami') }} · {{ money(total) }} {{ t('сум', 'so‘m') }}
            </div>
            <button type="button" class="link" @click="conditions = !conditions">
              {{ t('Условия подписки', 'Obuna shartlari') }}
              <SiteIcon name="chevron-down" />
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
                <option disabled value="">{{ t('Выберите улицу', 'Ko‘chani tanlang') }}</option>
                <option v-for="s in streets" :key="s" :value="s">{{ s }}</option>
              </select></label
            >
            <button
              v-if="district && !loadingStreets && !streets.length"
              type="button"
              class="link"
              @click="loadStreets"
            >
              {{ t('Повторить загрузку улиц', 'Ko‘chalarni qayta yuklash') }}
            </button>
            <small role="status" v-if="loadingStreets">{{
              t('Загружаем улицы…', 'Ko‘chalar yuklanmoqda…')
            }}</small>
            <div class="fields">
              <label>{{ t('Дом', 'Uy') }}<input v-model="house" required maxlength="15" /></label
              ><label>{{ t('Квартира', 'Xonadon') }}<input v-model="flat" required maxlength="15" /></label>
            </div>
            <a class="address-help" href="tel:+998787770001"
              >{{
                t('Частный дом или нет улицы в списке? Позвоните', 'Xususiy uy yoki ko‘cha ro‘yxatda yo‘qmi?')
              }}
              +998 78 777 00 01</a
            ></template
          >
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
              type="tel"
              autocomplete="tel"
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
          <FormGuard v-model="trap" />
          <small class="notice" v-if="live">{{
            t('После отправки данные поступят в Optikom.', 'Yuborilgach, ma’lumotlar Optikomga uzatiladi.')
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
            <SiteIcon name="arrow-right" />
          </button>
        </form>
      </div>
    </dialog>
  </div>
</template>
<script>
import ServiceIcon from './ServiceIcon.vue'
import HomeHero from './HomeHero.vue'
import HomeCinema from './home/HomeCinema.vue'
import HomeServices from './home/HomeServices.vue'
import HomeFaq from './home/HomeFaq.vue'
import TariffCompare from './home/TariffCompare.vue'
import TariffQuiz from './home/TariffQuiz.vue'

import { periods, discounts, tariffName, tariffPrice, tariffSpeed } from '#shared/tariffs.js'
const formatPlans = (plans) => plans.map((plan) => ({ ...plan, fullName: tariffName(plan) }))
const clamp = (value, min, max) => Math.max(min, Math.min(value, max))
export default defineComponent({
  name: 'HomeLanding',
  components: { HomeHero, HomeCinema, HomeServices, HomeFaq, TariffCompare, TariffQuiz, ServiceIcon },
  setup() {
    const { locale, live, t, localPath } = useSite()
    const services = useHomeServices()
    return { locale, live, localPath, t, periods, discounts, services }
  },
  props: { catalog: { type: Object, required: true }, plansOnly: Boolean, coverageOnly: Boolean },
  data() {
    return {
      plans: formatPlans(this.catalog.plans),
      films: this.catalog.films,
      districts: this.catalog.districts,
      streets: [],
      loadingStreets: false,
      confirmation: '',
      interactive: false,
      planChosen: false,
      sel: 0,
      period: 0,
      paused: false,
      service: 0,
      draft: '',
      copied: false,
      modal: '',
      conditions: false,
      district: '',
      street: '',
      house: '',
      flat: '',
      person: '',
      phone: '',
      message: '',
      trap: '',
      sending: false,
      done: false,
      error: '',
      pastPlans: false,
      offerVisible: true,
    }
  },
  computed: {
    // Новости о районах показываем рядом с картой, чтобы не перегружать карусель.
    coverageNews() {
      return this.catalog.ads.filter((ad) => ad.url === '#coverage')
    },
    heroAds() {
      return this.catalog.ads.filter((ad) => ad.url !== '#coverage').slice(0, 4)
    },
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
      return tariffPrice(this.p.price, periods[this.period])
    },
    total() {
      return tariffPrice(this.p.price, periods[this.period], true)
    },
    stats() {
      return [
        ['24/7', this.t('поддержка абонентов', 'abonentlar uchun yordam')],
        ['10 000+', this.t('видео в Optimedia', 'Optimedia videosi')],
        [String(this.p.tv || '').match(/[0-9]+[+]?/)?.[0] || 'TV', this.t('телеканалов', 'telekanal')],
        ['∞', this.t('интернет без лимита', 'cheksiz internet')],
      ]
    },
    termsText() {
      return this.t(
        'При оплате сразу за 3 месяца скидка составляет 5%, за 6 месяцев — 15%, за 12 месяцев — 30%. Подписка действует весь выбранный срок. На годовом плане обслуживание «Сервис плюс» включено, расходные материалы оплачиваются отдельно.',
        '3 oyga oldindan to‘lov uchun 5%, 6 oyga 15%, 12 oyga 30% chegirma beriladi. Obuna butun muddatga amal qiladi. Yillik obunaga «Servis plyus» kiradi. Sarf materiallari alohida to‘lanadi.',
      )
    },
    modalTitle() {
      return {
        service: this.services[this.service].name,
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
    sel() {
      this.saveChoice()
    },
    period() {
      this.planChosen = true
      this.saveChoice()
      this.$nextTick(() => this.updateAmount(true))
    },
    catalog(next) {
      this.films = next.films
      if (this.modal !== 'address') this.districts = next.districts
      if (!['plan', 'quiz', 'compare'].includes(this.modal)) this.syncPlans()
    },
  },
  mounted() {
    try {
      const choice = JSON.parse(sessionStorage.getItem('opti-choice'))
      if (choice) {
        const selected = this.plans.findIndex((p) => p.fullName === choice.name)
        if (selected >= 0 && Number.isInteger(choice.period) && periods[choice.period]) {
          this.sel = selected
          this.period = choice.period
          this.planChosen = true
        }
      }
    } catch {}
    this.interactive = true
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
        e.target.classList.toggle('active', e.isIntersecting)
      }),
    )
    const quiz = this.$el.querySelector('.quiz')
    if (quiz) this.motionObserver.observe(quiz)
    this.observe()
  },
  updated() {
    this.observe()
  },
  beforeUnmount() {
    this.observer.disconnect()
    this.motionObserver.disconnect()
    cancelAnimationFrame(this.priceFrame)
    if (this.$refs.dialog.open) this.$refs.dialog.close()
  },
  methods: {
    showService(index) {
      this.service = index
      this.open('service')
    },
    askAboutService() {
      this.open('help')
      this.message = this.services[this.service].name + '. '
    },
    selectPlan(index) {
      this.choose(index)
      this.$refs.dialog.close()
      this.$el.querySelector('#plans').scrollIntoView()
    },
    editDraft() {
      this.done = false
      this.copied = false
    },
    money(n) {
      return formatMoney(n)
    },
    speed(p) {
      return tariffSpeed(p, '/')
    },
    observe() {
      if (!this.observer) return
      this.$el.querySelectorAll('.rise:not(.in), .offer').forEach((node) => this.observer.observe(node))
    },
    saveChoice() {
      if (!this.planChosen || !this.p) return
      try {
        sessionStorage.setItem('opti-choice', JSON.stringify({ name: this.p.fullName, period: this.period }))
      } catch {}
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
      this.plans = formatPlans(this.catalog.plans)
      this.$nextTick(() => this.updateAmount(true))
    },
    arc(i) {
      const a = this.plans.length > 1 ? i / (this.plans.length - 1) : 0
      return { x: 24 + 272 * a, y: 74 - 228 * a * (1 - a) }
    },
    choose(i) {
      this.planChosen = true
      if (!this.plans[i]) return
      if (i === this.sel) return this.saveChoice()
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
      if (kind === 'plan') {
        this.planChosen = true
        this.saveChoice()
      }
      if ((kind === 'plan' || kind === 'quiz') && !this.p) return
      this.copied = false
      this.draft = ''
      this.modal = kind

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
    pick(index) {
      this.choose(index)
      this.$refs.dialog.close()
      document.getElementById('plans').scrollIntoView()
    },
    mask(e) {
      this.phone = formatPhone(e.target.value)
      e.target.value = this.phone
    },
    async pickDistrict(id) {
      if (this.district !== id) {
        this.district = id
        await this.loadStreets()
      }
      await this.$nextTick()
      if (this.district === id) this.$el.querySelector('.address-picker label:last-child select')?.focus()
    },
    openAddress(id) {
      if (this.district === id && this.street && this.streets.includes(this.street))
        return this.open('address')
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
    async copyText() {
      this.error = ''
      try {
        await navigator.clipboard.writeText(this.draft)
        this.copied = true
      } catch {
        this.$refs.draft.select()
        this.copied = document.execCommand('copy')
        if (!this.copied) this.error = this.t('Скопируйте выделенный текст.', 'Belgilangan matnni nusxalang.')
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
          periods[this.period] +
          t(' мес.', ' oy') +
          ' · ' +
          this.money(this.total) +
          t(' сум', ' so‘m')
      if (this.modal === 'address') {
        const d = this.districts.find((x) => x.id === this.district)
        body =
          t('Проверьте возможность подключения. Ташкент, ', 'Ulanish imkoniyatini tekshiring. Toshkent, ') +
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
        const input = { name: this.person.trim(), phone: this.phone, contact_topic: this.trap }
        if (this.modal === 'plan')
          Object.assign(input, {
            tariff_name: this.p.fullName,
            daytime_speed: tariffSpeed(this.p),
            period: periods[this.period],
            price: this.monthPrice,
          })
        else if (this.modal === 'address')
          Object.assign(input, {
            district: this.districts.find((d) => d.id === this.district).name,
            street: this.street,
            house: this.house,
            flat: this.flat,
            ...(this.planChosen && this.p
              ? { tariff_name: this.p.fullName, period: periods[this.period] }
              : {}),
          })
        else input.message = this.message.trim()
        this.sending = true
        try {
          const response = await sendInquiry(this.modal, this.locale, input)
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
          this.error =
            err.response?.status === 429
              ? tooManyRequests(t)
              : err.response?.status === 422
                ? t('Проверьте поля формы.', 'Maydonlarni tekshiring.')
                : t(
                    'Подтверждение не получено. Перед повторной отправкой уточните статус по телефону +998 78 777 00 01.',
                    'Tasdiq olinmadi. Qayta yuborishdan oldin +998 78 777 00 01 orqali holatni tekshiring.',
                  )
        } finally {
          this.sending = false
        }
        return
      }
      this.draft = [t('Здравствуйте!', 'Assalomu alaykum!'), body, this.person.trim(), this.phone].join('\n')
      this.done = true
      this.$refs.dialog.scrollTop = 0
    },
  },
})
</script>
