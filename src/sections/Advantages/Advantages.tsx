import './Advantages.scss'
import advantagesData from "./advantagesData.ts";

const Advantages = () => {

  return (
    <section
      className='advantages'
    >
      <div className="advantages__inner container">
        <p className="advantages__title">Что вы получите после курса</p>

        <ul className="advantages__list">
          {advantagesData.map(advantage => (
            <li className='advantages__item' key={advantage.title}>
              <div className='advantages__item-header'>
                <span className='advantages__item-title'>
                  {advantage.title}

                  {advantage.haveBadge && (
                    <span className="advantages__badge">
                    i
                    </span>
                  )}
                </span>
              </div>

              <p
                className='advantages__item-description'
              >{advantage.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Advantages