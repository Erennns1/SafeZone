import { Link } from 'react-router'
import EmergencyNumbers from '../components/EmergencyNumbers.jsx'

// About page: the problem, what SafeZone does about it and why the offender data is fictional. Owner: Eren.
// The DEMO banner's "Learn more" link points here.
function AboutPage() {
  return (
    <div className="page">
      <h2>About SafeZone</h2>

      <h3>The problem</h3>
      <div className="facts">
        <p>
          <strong>Only 62%</strong>
          of women in Bosnia and Herzegovina feel safe walking alone at night where they live.
          <a href="https://giwps.georgetown.edu/?p=1976">Georgetown WPS Index 2025, Gallup data</a>
        </p>
        <p>
          <strong>3 in 4</strong>
          of 213 women asked in Sarajevo Canton do not feel safe on public transport or on the way
          to the stop. Bad lighting is one of the main reasons.
          <a href="https://bankwatch.org/wp-content/uploads/2023/12/2023_12_05_Gender-related-issues-in-the-urban-mobility-sector-in-the-Canton-of-Sarajevo-1.pdf">
            Sarajevo Open Centre, 2023
          </a>
        </p>
      </div>
      <p>
        When you look for a home, the ad shows the rooms and the price. It does not say if the
        street is dark, loud or dirty. The people who live there know, but someone who wants to
        stay, rent or buy there usually does not.
      </p>

      <h3>What SafeZone does about it</h3>
      <ul>
        <li>You can check and compare streets before you choose where to live.</li>
        <li>Residents rate safety, lighting, quietness and cleanliness, and safety after dark on its own.</li>
        <li>Short reports say what the numbers cannot, like "the lights are broken near the park".</li>
        <li>"Plan a walk" shows a way through a better rated street, not only the shortest one.</li>
        <li>It is free, and you can read everything without an account.</li>
      </ul>
      <p>
        Ratings are opinions. A good score is not a promise that a street is safe, and a low score
        says nothing about the people who live there.
      </p>
      <EmergencyNumbers />

      <h3>The offender records are fictional</h3>
      <p>
        This is a student project. Every registered offender record on this site is made up for the
        demo. The records have no names, photos or house numbers, and they do not refer to real
        people. They show different crimes, for example robbery, assault and child sexual abuse.
      </p>

      <h3>The ratings are sample data for now</h3>
      <p>
        The streets are real, but our team entered most of the ratings to show how the site works.
        Do not use them to judge a street. In real use, the scores would come from the people who
        live there.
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
        offender records, and reports are about places, not about people.
      </p>
      <p>
        You can report any spot in Sarajevo, but the map only shows a circle 300 m wide with a rough
        center. It never marks a single house.
      </p>

      <p>
        <Link to="/">Back to the map</Link>
      </p>
    </div>
  )
}

export default AboutPage
