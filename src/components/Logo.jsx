import blognestLogo from '../assets/BLOGNEST logo.png'

function Logo({ width = '150px' }) {
  return (
    <img
      src={blognestLogo}
      alt="BlogNest"
      style={{ width }}
      className="h-auto max-w-full object-contain"
    />
  )
}

export default Logo