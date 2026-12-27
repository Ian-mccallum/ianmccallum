import timmyMiller from '../assets/images/photos/timmy-miller.jpg';
import nickEvans from '../assets/images/photos/Nick-Evans-1.jpg';
import imanolVillagomez from '../assets/images/photos/imanol-villagomez.jpg';

// `project` ties a quote to its case study; `excerpt` must be Ian's client's own words, cut only with ellipses.
export const testimonials = [
  {
    project: 'fortivus-academy', excerpt: '…none of them works as effectively as Ian.',
    name: 'Nick Evans', role: 'Founder & CEO', company: 'Fortivus Academy', href: 'https://fortivusrugby.com', image: nickEvans, initials: 'NE',
    quote: 'I have worked with lots of agencies and produced lots of websites over the years, but none of them works as effectively as Ian. Ian took on a base understanding of the project and produced a website that is well above its class. His attention to detail, creativity, knowledge of the way we needed to target users were second to none. Thank you Ian and we would recommend Ian to any and all requiring state of the art websites.',
  },
  {
    project: 'imanol-villagomez', excerpt: 'I’ve had multiple people compliment how clean and professional the site looks…',
    name: 'Imanol VillaGomez', role: 'Concert Photographer & Videographer', company: 'imanolvillagomez.com', href: 'https://imanolvillagomez.com', image: imanolVillagomez, initials: 'IV',
    quote: 'I’m incredibly grateful to Ian for building my website and creating a professional platform to showcase my concert photography. I regularly use it when networking with artists, managers, and media teams, especially when asking for press passes, and it has made a great impression in professional settings. I’ve had multiple people compliment how clean and professional the site looks, which has really helped me present my work more seriously. Ian did an amazing job bringing my vision to life, and I couldn’t be happier with the result.',
  },
  {
    project: 'tmm-photography', excerpt: 'The layout and attention to detail makes my brand look very professional.',
    name: 'Timmy Miller', role: 'Photographer', company: 'TMM Photography', href: 'https://tmm-blue.vercel.app', image: timmyMiller, initials: 'TM',
    quote: 'Working with Ian to build my photography website was a great experience. He took the time to understand my vision and translated it into a website that looks great and is easy to navigate. The layout and attention to detail makes my brand look very professional. I highly recommend Ian to anyone looking for a high quality and custom website.',
  },
  {
    project: 'nics-marketing', excerpt: 'Ian delivered a website that looks incredible and functions flawlessly.',
    name: 'Nicolas Villalobos', role: 'Digital Marketing Expert & Founder', company: 'Nics Marketing', href: 'https://nicsmarketing1-v42f.vercel.app', initials: 'NV',
    quote: 'Working with Ian was a fantastic and smooth experience from start to finish. He took the time to understand exactly what I wanted, brought great ideas to the table, and made a huge impact on my business. Ian delivered a website that looks incredible and functions flawlessly. I’ve received so many compliments on the site, and I genuinely couldn’t be happier—I’d personally recommend Ian to anyone looking for a talented, reliable web designer.',
  },
] as const;
