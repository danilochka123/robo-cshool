import './Button.scss'
import type {ButtonProps} from "./types.ts";

const Button = (props: ButtonProps) => {
  const {
    title,
    href,
    className = ''
  } = props

  return (
    <a
      className={`button ${className}`}
      href={href}
    >
      {title}
    </a>
  )
}

export default Button