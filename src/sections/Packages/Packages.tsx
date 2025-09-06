import Button from '../../components/Button/Button.tsx';
import './Packages.scss'
import packagesData from "./packagesData.ts";

const Packages = () => {

  return (
    <section
      className='packages container'
      id='packages'
    >
      <h2 className='packages__title'>Выберите нужный пакет</h2>

      <ul className="packages__list">
        {packagesData.map(pack => (
          <li
            key={pack.level}
            className='packages__item'
          >
            <article
              className='packages__item-inner'
            >
              <h4 className='packages__item-title'>{pack.level}</h4>

              <div className='packages__item-info'>
                <p className='packages__item-cost'>{pack.cost}</p>
                <p className='packages__item-description'>{pack.description}</p>
              </div>

              <Button
                title='Оставить заявку'
                href='#forms'
                className='packages__item-button'
              />
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Packages