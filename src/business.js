export const business = {
  name: 'خرید آسان',
  nameLatin: 'Kharid Asan',
  slogan: 'خرید آسان، تحویل درب منزل',
  language: 'دری',
  direction: 'rtl',
  currency: 'AFN',
  currencyName: 'افغانی',
  serviceArea: 'ناحیهٔ دوازدهم، هرات',
  services: ['فروشگاه مواد خوراکی', 'نانوایی', 'شیرینی‌فروشی'],
  delivery: 'تحویل درب منزل',
  payment: 'نقدی هنگام تحویل',
  hours: 'هر روز، ساعت ۷ صبح تا ۷ شب',
  whatsapp: {
    local: '0749225252',
    international: '93749225252',
  },
  minimumOrder: 150,
  deliveryZones: [
    { id: 'near', name: 'نزدیک', fee: 20 },
    { id: 'middle', name: 'متوسط', fee: 30 },
    { id: 'far', name: 'دورتر', fee: 50 },
  ],
}

export const formatAFN = (amount) => `${new Intl.NumberFormat('fa-AF').format(amount)} ${business.currencyName}`
