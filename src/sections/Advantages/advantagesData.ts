type advantagesProps = {
  title: string
  description: string
  haveBadge?: boolean
  badgeText?: string
}

const advantagesData: advantagesProps[] = [
  {
    title: 'Удостоверение',
    description: 'Дающее право преподавать робототехнику для детей 6-12 лет в образовательных учреждениях'
  },
  {
    title: 'Знания',
    description: 'По основам разработки учебно-методических комплексов по робототехнике и программированию'
  },
  {
    title: 'Практику',
    description: 'Возможность пройти практику по преподаванию робототехники на базе R:ED LAB (в оффлайн или онлайн формате)',
    haveBadge: true,
    badgeText: 'При наличии свободных мест'
  }
]

export default advantagesData