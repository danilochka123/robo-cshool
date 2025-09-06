type PackagesDataType = {
  level: string;
  cost: string;
  description: string;
}

const packagesData: PackagesDataType[] = [
  {
    level: '– PRO –',
    cost: '20.000 ₽',
    description: 'УМК по робототехнике и программированию'
  },
  {
    level: '– ROBO –',
    cost: '15.000 ₽',
    description: 'УМК по робототехнике'
  },
  {
    level: '– PROG –',
    cost: '10.000 ₽',
    description: 'УМК по программированию'
  },
]

export default packagesData