import './Achievements.scss'
import achievementsData from "./achievementsData.ts";

const Achievements = () => {

  return (
    <section
      className='info container'
      id='info'
    >
      <h2 className="info__description">
        <span className='info__logo'>Robo School </span>
        – учреждение для формирования кадрового педагогического резерва в сфере робототехники и программирования
      </h2>

      <ul className='info__list'>
        {achievementsData.map(achiev => (
          <li className='info__item' key={achiev.description}>
            <div className='info__item-title'>{achiev.number}</div>
            <div className='info__item-desc'>{achiev.description}</div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Achievements