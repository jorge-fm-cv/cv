import profileImg from '../assets/profile.jpeg'
import { intro } from '../data/cv.js'

export default function ProfileIntro() {
  return (
    <div className="profile-intro-container">
      <div className="profile">
        <img src={profileImg} alt="Jorge Francisco Miguel" />
      </div>

      <section className="intro" aria-labelledby="profile-title">
        <h1 id="profile-title">
          Jorge Francisco Miguel, <span>Senior Fullstack Engineer</span>
        </h1>
        <p>{intro}</p>
      </section>
    </div>
  )
}