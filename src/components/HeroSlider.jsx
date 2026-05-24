import { useState, useEffect } from 'react'
import './HeroSlider.css'

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      id: 1,
      image: 'https://team26.sarc-iitb.org/static/gallery/3.jpeg',
      title: 'Connecting Students with Alumni',
      description: 'Building meaningful relationships between current students and our esteemed alumni network',
    },
    {
      id: 2,
      image: 'https://team26.sarc-iitb.org/static/gallery/1.jpg',
      title: 'Excelling Together',
      description: 'Sharing experiences, knowledge, and opportunities for professional growth',
    },
    {
      id: 3,
      image: 'https://acr.iitbombay.org/wp-content/uploads/2023/07/1903x789_MB-1.jpg    ',
      title: 'Our Community',
      description: 'A vibrant network of mentors, mentees, and industry leaders',
    },
    {
      id: 4,
      image: 'https://cf-images.assettype.com/thequint%2F2019-09%2Ff3560d6c-ee0a-4e47-b9fa-8e4f3382c81b%2Fhero_image_2.jpg?rect=0%2C0%2C2000%2C1125&auto=format%2Ccompress&fmt=webp&width=720',
      title: 'Future Leaders',
      description: 'Empowering the next generation through guidance and support',
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="hero-slider">
      <div className="slider-container">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="slide-overlay"></div>
            <div className="slide-content">
              <h1 className="slide-title">{slide.title}</h1>
              <p className="slide-description">{slide.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button className="slider-arrow prev" onClick={prevSlide} aria-label="Previous slide">
        &#10094;
      </button>
      <button className="slider-arrow next" onClick={nextSlide} aria-label="Next slide">
        &#10095;
      </button>

      {/* Dot Indicators */}
      <div className="slider-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
