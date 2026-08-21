export const siteConfig = {
  name: "Luca",
  fullName: "Luca Pulga",
  role: "Software Engineer",
  location: "Italy · always available (at night for the best experience)",
  email: "lucapulgaa@gmail.com",
  bio: "Nothing interesting here, but you can read a timeless article and write me something you like or you are actually thinking.",
  availability: "At night",
  profileImage: "/profile.jpg",
  socials: {
    github: "https://github.com/PulgaLuca",
    linkedin: "https://linkedin.com/in/lucapulga",
  },
} as const;

export const projects = [
  { title: "k3s Kubernetes Cluster", description: "A high-availability Kubernetes cluster built on six Raspberry Pi 4 boards.", tags: ["Kubernetes", "k3s", "Raspberry Pi"], href: "https://github.com/PulgaLuca/Kubernetes-Cluster-High-Availability", accent: "blue" },
  { title: "LogisticsEngine", description: "A logistics system designed with Domain-Driven Design and Clean Architecture on .NET 10.", tags: ["DDD", "Clean Architecture", ".NET 10"], href: "https://github.com/PulgaLuca/ddd-logistics-engine", accent: "yellow" },
  { title: "IdeaApp", description: "An Android collaboration platform connecting ideators and manufacturers.", tags: ["Kotlin", "Jetpack Compose", "Firebase"], href: "https://github.com/PulgaLuca/IdeaApp", accent: "red" },
] as const;
