const fullName = "Shakeef Ahmed Rakin";
const title = "Senior Full Stack Engineer";
const birthPlace = "Bangladesh";
export const yearsOfExperience = "2";
export const projectDepthYears = "4+";

const SiteConfig = {
  // Site Meta Data
  title: title,
  fullName: fullName,
  nationality: "Bangladeshi",
  gallery: {
    mainHeroImage: {
      name: `${fullName} | Hero Image`,
      src: "/images/branding/hero-main.webp",
      blurURL:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAsTAAALEwEAmpwYAAABd0lEQVR4nB3PzU4TUQBA4bvXBCMR7Fhoh9b57fTeKSFYSudHRmI71QQUcaSIgNZAAgtpXBATFj6BiTuXLkx8Al/MhddkjsHlSb7NEYZRLU2zgW05BK02sq3wvBae5+PYHq7jY913tKjVzDKUiixNSeIE6bWI19aI+33Wuz06KiRsh1oYxr3y8uKc6dkJT/Oc6fMBV+/HjPIRR3sFP759pXi2pYVjO+X2k5z9Ypej12OuDnf4cnnOyWTC548X/Pr5nfGLHS18PyiTKCbbyAhailRKBnHMflHwafqByZsDRsOhFp7rlxtJSkd1mL09h12pU52v/h85ffeW44NrmGthW26ZxikyUNydN1ismiwuLGE1bR5nm7zafUkcJVo0m1YZrcf4bsDMzCx+0yLrrqJkiAwkw0HOysqqFqbZKLsPeri2x42bt1h2HaZ7W6i2IokS+r0I1/W1MOtLf6QM9XXM3aloo7Kg67WGfhglejN7pEO1/Ney7N//ABp5qgB0T7TQAAAAAElFTkSuQmCC",
    },
    aboutHeroImage: {
      name: `${fullName} | About Image`,
      src: `/images/branding/hero-about-2.webp`,
      blurURL:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAALCAYAAABCm8wlAAABVklEQVR4ARzOyypEcQCA8W/+c5rDjBlz5oJEUYiSWIiNB7BjoTyDBS9AouwsFMkleQGUhY1moZQa5TbGJbdpEoc5xtzMGc3tb7L5ll8/sbW0IIN7s/JoZ06eBjbkyuKknJ+dkONjw7K3u1MKZ40N7A3YymlS+iM2RUVzu/F5NTTNhfDVe7B7Gsnh5+DogcvgNeWyBYezBpezFmHG3zEzKaqdXjpdDo5Prvn8SlROCvYqFaFiYlUs2FUJHj897R34lB8olbAIEFZHHcXfHGouTGuTSkOzi74WQZc/T75UQEzNLLO6vs1r1EDmPhkdcHMW0gnfRlDMJKJ/cJCRoTby+QLvHwY3YZ3z+zcCV3FuIjFEOBSCWIzAhUEsWaTKq3L5lMJq/QcgopEoxkuC3cN7NvefmV4LotkE8e8E6Z8sIl7J1l2WZDrL24eOkUhxEdHJZLKY5i9/AAAA//8wjKkWAAAABklEQVQDANNsko0TMFhYAAAAAElFTkSuQmCC",
    },
    // ADD MORE IMAGES HERE IF NEEDED, MAKE SURE TO ADD BLUR DATA URL FROM HERE ( https://blur-data-url.com/ )
    // ALSO UPDATE THE BLUR URLS IF YOU UPDATE ANY IMAGES
  },
  birthPlace: birthPlace,
  location: "Dhaka, Bangladesh",
  gender: "male",
  heroDescription: `${title} based in Dhaka, with ${yearsOfExperience}+ years of professional experience and ${projectDepthYears} years of project depth. I specialize in backend systems, scalable architecture, and modular SaaS development across web and mobile, including production AI/ML pipelines.`,
  // Short SEO description (<=155 chars) used for meta description / OG / Twitter.
  seoDescription:
    "Full Stack Engineer building modular backend systems, scalable SaaS, and AI-powered products.",
  footerDescription:
    "Full Stack Engineer building modular backend systems, scalable SaaS, and AI-powered products.",
  languages: ["English", "Bengali"],
  // Contact
  email: "shakeef.rakin321@gmail.com",
  resumeLink:
    "https://drive.google.com/file/d/1KEX5j0xOPu2IFVyMyHDRlAR04qb7Pauz/view",
  // Used for Twitter/X Card metadata (og:card creator/site handles), including the "@"
  twitterHandle: "@shakeefahmed",
  // Toggle whole home-page sections on/off — e.g. set `research: false` if you
  // have no published papers. Does not remove the underlying /achievements,
  // /research routes, only their section on the home page.
  sections: {
    achievements: true,
    research: true,
    blogs: true,
  },
};

export default SiteConfig;
