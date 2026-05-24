import FeatureCard from '../components/FeatureCard'
import './Initiatives.css'

export default function Initiatives() {
  const initiatives = [
    {
      id: 1,
      title: 'ASMP',
      description:
        'The Alumni Student Mentorship Program is a year-long initiative that connects current students with accomplished alumni across various industries. Mentees gain invaluable guidance on career development, professional networking, and personal growth through one-on-one mentorship sessions.',
      image: 'https://i.ytimg.com/vi/yamy5ZPOhc0/hqdefault.jpg',
    },
    {
      id: 2,
      title: 'Alumination',
      description:
        "Alumination is IIT Bombay's flagship annual student-alumni networking festival organized by the Student Alumni Relations Cell (SARC). The event bridges the gap between past and present students by hosting interactive segments like one-on-one mentorship sessions, mock interviews, panel discussions, and an innovation expo. Ultimately, it provides a dynamic platform for alumni to share industry insights, celebrate their shared legacy, and guide current students through diverse career decisions",
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYLKJJIqCDzmY94FUN242uBvOjdHVadat2hw&s',
    },
    {
      id: 3,
      title: 'SARCathon',
      description:
        'SARCathon is an intellectual competition held across multiple IITs where students compete in various domains including case studies, business challenges, and innovation pitches. This prestigious event challenges minds, encourages collaboration, and celebrates excellence in problem-solving.',
      image: 'https://d8it4huxumps7.cloudfront.net/uploads/images/festival/banner/670416dab338b_1920.jpg',
    },
  ]

  return (
    <div className="initiatives-page">
      <section className="initiatives-hero">
        <div className="initiatives-hero-content">
          <h1>Our Initiatives</h1>
          <p>Empowering students through mentorship, experience, and excellence</p>
        </div>
      </section>

      <section className="initiatives-section">
        <div className="initiatives-container">
          <div className="initiatives-grid">
            {initiatives.map((initiative) => (
              <FeatureCard
                key={initiative.id}
                title={initiative.title}
                description={initiative.description}
                image={initiative.image}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="initiatives-cta">
        <div className="cta-container">
          <h2>Join Our Community</h2>
          <p>
            Whether you're a student looking for mentorship or an alumnus wanting to guide the next generation,
            there's a place for you in SARC.
          </p>
          <button className="cta-button">Get Involved</button>
        </div>
      </section>
    </div>
  )
}
