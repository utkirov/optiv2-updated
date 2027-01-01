<script setup>
const { t } = useSite()
const faq = computed(() =>
  t(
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
      ['Optimedia’ni qanday tomosha qilaman?', 'Optikom tarmog‘iga ulanib, Resurslar bo‘limini oching.'],
    ],
  ),
)
</script>
<template>
  <section class="wrap block faq">
    <h2>{{ t('Частые вопросы', 'Ko‘p so‘raladigan savollar') }}</h2>
    <div>
      <details name="home-faq" v-for="(q, i) in faq" :key="i">
        <summary>
          {{ q[0] }}
          <SiteIcon name="plus" />
        </summary>
        <p>{{ q[1] }}</p>
      </details>
    </div>
  </section>
</template>
