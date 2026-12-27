type LogoProps = {
  className?: string
}

function Logo({ className }: LogoProps) {
  return <img src='/alien.svg' alt='' width={599} height={834} className={className} />
}

export default Logo
