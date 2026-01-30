import { Card } from "./components/Card"


function App() {

  const data = 
    [
  {
    "id": 1,
    "name": "Wade Willson",
    "role": "UI/UX Designer",
    "team": "Epic Coders",
    "skills": ["UI", "UX", "Photoshop", "Full"],
    "status": "available",
    "rate": "$55/hr",
    "description": "Creative UI/UX designer specializing in modern web interfaces and user experiences."
  },
  {
    "id": 2,
    "name": "Emma Brown",
    "role": "Front-End Developer",
    "team": "Pixel Masters",
    "skills": ["HTML", "CSS", "JavaScript", "React"],
    "status": "available",
    "rate": "$48/hr",
    "description": "Passionate front-end developer with expertise in building responsive and interactive websites."
  },
  {
    "id": 3,
    "name": "Liam Johnson",
    "role": "Back-End Developer",
    "team": "Code Ninjas",
    "skills": ["Node.js", "Express", "MongoDB", "API"],
    "status": "Not available",
    "rate": "$60/hr",
    "description": "Experienced backend developer with a focus on building secure and scalable server-side systems."
  },
  {
    "id": 4,
    "name": "Sophia Carter",
    "role": "Full Stack Developer",
    "team": "Dev Solutions",
    "skills": ["React", "Node.js", "MongoDB", "Tailwind"],
    "status": "available",
    "rate": "$65/hr",
    "description": "Full stack developer with expertise in MERN stack and modern web app architecture."
  },
  {
    "id": 5,
    "name": "James Parker",
    "role": "UI Designer",
    "team": "Creative Studio",
    "skills": ["Figma", "Illustrator", "Prototyping", "UX"],
    "status": "Not available",
    "rate": "$50/hr",
    "description": "Innovative designer focused on crafting user-friendly and aesthetic interfaces."
  },
  {
    "id": 6,
    "name": "Ava Thompson",
    "role": "Product Designer",
    "team": "Design Factory",
    "skills": ["UI", "UX", "Wireframe", "Adobe XD"],
    "status": "available",
    "rate": "$58/hr",
    "description": "Product designer passionate about user-centric designs and interactive experiences."
  }
]

  

  return (
    <>
      <div className="flex flex-wrap p-5 gap-8 justify-center items-center">
        {data.map(function(value , index){
          console.log(index)
          return(
            <div key={index}>
              <Card status={value.status} name={value.name}   role={value.role} team={value.team } skills={value.skills} description={value.description} rate={value.rate}/>
            </div>
            
            
          )
        })}
      </div>
      
    </>
  )
}

export default App
