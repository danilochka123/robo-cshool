import './Hero.scss'
import womanWithBook from "../../assets/images/womanWithBook.png"
import Button from "../../components/Button";

const Hero = () => {

  return (
    <section
      className='hero'
    >
      <div className='hero__content'>

        <div className='hero__left'>
          <h1 className='hero__title'>ROBO SCHOOL</h1>

          <h4 className='hero__description'>Курсы повышения квалификации по робототехнике для педагогов начальной школы</h4>

          <Button title='Записаться на курс' href='#forms' className='hero__button'/>
        </div>

        <div className="hero__right">
          <img src={womanWithBook} alt="" className='hero__img' />
        </div>

      </div>
    </section>
  )
}

export default Hero