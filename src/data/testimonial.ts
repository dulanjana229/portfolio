export type Testimonial = {
  quote: string;
  name: string;
  
  source: "Fiverr" | "Direct";
  project: string;
  rating: number; // 1 to 5
};

// Optional trust strip under the heading. Delete it in Testimonials.astro if you don't want it.
export const fiverr = {
  rating: "4.9", 
  reviews: "38",
  url: "https://www.fiverr.com/s/vb8de0N",
};

export const testimonials: Testimonial[] = [
  {
    quote: "Very nice Ui design, really good help and fast delivery, thank you again.",
    name: "mecsympa490",
     
    source: "Fiverr",
    project: "Landing page design", 
    rating: 5,
  },
  {
    quote: "Fantastic! He was super fast and responsive, even gave me an extra “cinematic” version of my photo as an extra. Really appreciate and highly recommend!",
    name: "nismail8", 
    
    source: "Fiverr",
    project: "Background blur", 
    rating: 5,
  },
  {
    quote: "exceptionnal and fast work for ui design website. thank you so much",
    name: "mecsympa490",
    
    source: "Fiverr",
    project: "UI/UX design",
    rating: 5,
  },
];