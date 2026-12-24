import { Link } from 'react-router'

// About page: what SafeZone is for and why the offender data is fictional. Owner: Eren.
// The DEMO banner's "Learn more" link points here.
function AboutPage() {
  return (
    <div className="page">
      <h2>About SafeZone</h2>

      <h3>What it is for</h3>
      <p>
        SafeZone helps families in Sarajevo choose safe streets to live on or walk through. Local
        residents rate each street for safety, lighting, quietness and cleanliness, and can write
        short reports about it.
      </p>

      <h3>The offender records are fictional</h3>
      <p>
        This is a student project. Every registered offender record on this site is made up for the
        demo. The records have no names, photos or house numbers, and they do not refer to real
        people.
      </p>

      <h3>What we send to other services</h3>
      <p>
        When you press "Summarize with AI", the scores and report texts of that street are sent to
        Google Gemini. "Ask the guide" sends your messages, the street scores and the reports.
        Names and accounts are not sent. The AI can be wrong, so read the ratings and reports too.
      </p>
      <p>
        "Plan a walk" sends the positions of the streets you pick to a free OpenStreetMap route
        service. It never asks for your own location.
      </p>

      <h3>A real version</h3>
      <p>
        A real version would only be possible with an official data agreement with the government
        and a legal review. Without both, it will not be built.
      </p>

      <h3>Not for targeting anyone</h3>
      <p>
        SafeZone must never be used to find, harass or point at any person. Users cannot add
        offender records, and reports are about streets, not about people.
      </p>

      <p>
        <Link to="/">Back to the map</Link>
      </p>
    </div>
  )
}

export default AboutPage
