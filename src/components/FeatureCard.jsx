import './FeatureCard.css'

export default function FeatureCard({ title, description, image }) {
  return (
    <div className="feature-card">
      <div className="card-image-container">
        <img src={image} alt={title} className="card-image" />
        <div className="card-overlay"></div>
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
      </div>
    </div>
  )
}
