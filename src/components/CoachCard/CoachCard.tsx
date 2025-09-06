import './CoachCard.scss'
import type {CoachesDataType} from "../../sections/Coaches/types.ts";
import {useState} from "react";
import Modal from "../Modal";

const CoachCard = (props: CoachesDataType) => {
  const [isOpen, setIsOpen] = useState<boolean>(false)

  const {
    img,
    // experience,
    // awards,
    //   courses,
    //   education,
    name,
    direction,
  } = props

  return (
    <article
      className='coach-card'
    >
      <img src={img} alt={name} className='coach-card__img'/>
      <h4 className='coach-card__name'>{name}</h4>
      <h5 className='coach-card__direction'>{direction}</h5>
      <button
        className='coach-card__button'
        onClick={() => setIsOpen(true)}
      >Подробнее
      </button>

      {/*//модалка*/}
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <p>ffdfdf</p>
      </Modal>
    </article>
  )
}

export default CoachCard