
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import './NdorsButton.css'

function NdorsButton({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  showArrow = false,
  className = '',
  type = 'button',
  ...props
}) {
  const buttonClass = `ndors-button ${variant} ${className}`.trim()

  const content = (
    <>
      <span>{children}</span>
      {showArrow && <ArrowRight className="ndors-button-arrow" size={18} />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={buttonClass} onClick={onClick} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={buttonClass} onClick={onClick} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={onClick}
      {...props}
    >
      {content}
    </button>
  )
}

export default NdorsButton
