export interface TestimonialItem {
  id: string
  quote: string
  name: string
  role: string
  rating: number
  avatarSrc: string
}

export interface TestimonialsConfig {
  sectionNumber?: string
  sectionTitle: string
  subtitle?: string
  testimonials: TestimonialItem[]
}

export const testimonialsConfig: TestimonialsConfig = {
  sectionNumber: "05",
  sectionTitle: "CLIENT TESTIMONIALS",
  subtitle: "Kind words",
  testimonials: [
    {
      id: "rosemarie-guirre",
      quote:
        "Exceptional professionalism and technical depth. Sir Abel took our manual requirements and automated them seamlessly into an efficient, reliable institutional platform. Highly recommended.",
      name: "Dr. Rosemarie Guirre",
      role: "Vice Chairwoman",
      rating: 5,
      avatarSrc: "/images/testimonials/rosemarie-guirre-v2.jpg",
    },
    {
      id: "roseanne-dela-cruz",
      quote:
        "Working with Sir Abel was an amazing experience. His intuitive web applications made tracking classes, attendance, and student performance effortless for our teaching staff.",
      name: "Rose Anne Dela Cruz",
      role: "Teacher",
      rating: 5,
      avatarSrc: "/images/testimonials/roseanne-dela-cruz-v2.jpg",
    },
    {
      id: "michelle-del-rosario",
      quote:
        "Sir Abel demonstrates outstanding technical excellence and dedication. He built dependable digital solutions that simplified complex institutional workflows and greatly improved our operational efficiency.",
      name: "Michelle Del Rosario",
      role: "Teacher",
      rating: 5,
      avatarSrc: "/images/testimonials/michelle-del-rosario-v2.jpg",
    },
  ],
}
