import './Header.scss'
import roboSchoolIcon from '../../assets/icons/robo-school.svg';
import phoneIcon from '../../assets/icons/call.svg'
import buttonBurgerIcon from '../../assets/icons/burgerButton.svg'
import closeButtonIcon from '../../assets/icons/closeButton.svg'
import menuNavItems from "./menuNavItems.ts";
import {useState} from "react";
import classNames from "classnames";

const Header = () => {
  const [openNav, setOpenNav] = useState(false)
  const [openPhone, setOpenPhone] = useState(false)

  function handleChangeNav() {
    if(openPhone){
      setOpenPhone(false)
      return
    }
    setOpenNav((current) => !current)
  }

  function handleChangePhone() {
    setOpenPhone(true)
  }

  return (
    <header className='header'>
      <div className='header__inner'>
        <img className='header__logo' src={roboSchoolIcon} alt="ROBO-SCHOOL"/>

        <nav className={`header__nav ${classNames({'header__nav--open': openNav})}`}>
          <ul className='header__nav-list'>
            {menuNavItems.map((navItem, index) => (
              <li className="header__nav-item" key={index}>
                <a href={navItem.href}>{navItem.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className={`header__phone ${classNames({'header__phone--open': openPhone})}`}
        >
          <p>+7 800 000 11 22</p>
        </div>

        <div className='header__buttons'>
          <button className='header__button' onClick={handleChangePhone}>
            <img src={phoneIcon} alt="phone number"/>
          </button>

          <button className='header__button header__button-burger' onClick={handleChangeNav}>
            <img src={(openNav || openPhone) ? closeButtonIcon : buttonBurgerIcon} alt="burger button"/>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header