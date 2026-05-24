import HeroSlider from '../components/HeroSlider'
import './Home.css'

export default function Home() {
  return (
    <div className="home-page">
      <HeroSlider />

      <section className="about-section">
        <div className="about-container">
          <h1>Student Alumni Relations Cell</h1>
          <div className="about-content">
            <div className="about-text">
              <h2>About Us</h2>
              <p>
                The Student Alumni Relations Cell (SARC) is a vibrant community dedicated to fostering
                meaningful connections between current students and our accomplished alumni network.
                Our mission is to bridge the gap between academia and industry, creating opportunities
                for mentorship, professional growth, and lifelong relationships.
              </p>
              <p>
                Through innovative programs and initiatives, SARC empowers students with real-world
                insights and practical knowledge from experienced professionals. We believe in the power
                of collaboration and are committed to building a strong, inclusive community where every
                member can thrive and contribute to each other's success.
              </p>
              <p>
                Whether you're a student seeking guidance or an alumnus wanting to give back,
                SARC provides the perfect platform to make a meaningful impact and grow together.
              </p>
            </div>

            <div className="about-highlights">
              <div className="highlight-card">
                <div className="highlight-icon"></div>
                <h3>Our Mission</h3>
                <p>Connect students with mentors and create pathways to career excellence</p>
              </div>
              <div className="highlight-card">
                <div className="highlight-icon"></div>
                <h3>Our Vision</h3>
                <p>Build a thriving community of learners and leaders</p>
              </div>
              <div className="highlight-card">
                <div className="highlight-icon"></div>
                <h3>Our Values</h3>
                <p>Integrity, collaboration, and continuous growth</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
