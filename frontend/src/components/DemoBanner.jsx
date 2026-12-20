import { Link } from 'react-router'

// Thin yellow strip at the very top of every page. It cannot be closed. Owner: Eren.
// Team plan, section 0: every offender record on the site is made up.
function DemoBanner() {
  return (
    <div className="demo-banner" role="note">
      <strong>DEMO</strong> — All registered offender records on this site are fictional. They do
      not refer to real people. <Link to="/about">Learn more</Link>
    </div>
  )
}

export default DemoBanner
