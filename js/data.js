
const eventsContainer = document.getElementById('events')
eventsContainer.classList.add('events')

const eventsStore = [
  {
    title: "All Nations - Manhattan Missions Church Bible Study",
    description: "Manhattan Bible Study Meetup Group",
    date: new Date(2024, 2, 14, 11),
    image: "//plus.unsplash.com/premium_photo-1679488248784-65a638a3d3fc?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    type: "offline",
    category: "Health and Wellbeing",
    distance: 15,
  },
  {
    title: "INFJ Personality Type – Coffee Shop Meet & Greet",
    description: "Being an INFJ",
    date: new Date(2024, 2, 23, 15),
    image: "//images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1037&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D%201037w", 
    type: "offline",
    attendees: 99,
    category: "Hobbies and Passions",
    distance: 50,
  },

  {
    title:
      "NYC AI Users – AI Tech Talks, Demo & Social: RAG Search and Customer Experience",
    description: "New York AI Users",
    date: new Date(2024, 2, 23, 11, 30),
    image: "//images.unsplash.com/photo-1696258686454-60082b2c33e2?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    type: "offline",
    attendees: 43,
    category: "Technology",
    distance: 25,
  },

  {
    title: "Book 40+ Appointments Per Month Using AI and Automation",
    description: "New Jersey Business Network",
    date: new Date(2024, 2, 16, 14),
    image: "//images.unsplash.com/photo-1674027444485-cec3da58eef4?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    type: "online",
    category: "Technology",
    distance: 10,
  },

  {
    title: "Dump writing group weekly meetup",
    description: "Dump writing group",
    date: new Date(2024, 2, 13, 11),
    image: "//plus.unsplash.com/premium_photo-1678453146992-b80d66df9152?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    type: "online",
    attendees: 77,
    category: "Business",
    distance: 100,
  },

  {
    title: "Over 40s, 50s, & 60s Senior Singles Chat, Meet & Dating Community",
    description: "Over 40s, 50s, 60s Singles Chat, Meet & Dating Community",
    date: new Date(2024, 2, 14, 11),
    image: "//plus.unsplash.com/premium_photo-1706005542509-a460d6efecb0?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    type: "online",
    attendees: 140,
    category: "Social Activities",
    distance: 75,
  }
];

const options = {
  weekday: 'short',
  month: 'short',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
  timeZone: 'UTC',
  timeZoneName: 'short'
}

function renderEvents(events) {
  eventsContainer.innerHTML = ""; 

 events.forEach(event => {
  const eventCard = document.createElement('div')
  eventCard.classList.add('event-card')

  const eventData = document.createElement('div')
  eventData.classList.add('event-data')

  const eventImage = document.createElement('img')
  eventImage.classList.add('event-image')
  eventImage.src = event.image

  const eventDate = document.createElement('p')
  eventDate.classList.add('event-date')
  eventDate.textContent = event.date.toLocaleString('en-US',options)

  const eventTittle = document.createElement('h3')
  eventTittle.classList.add('event-tittle')
  eventTittle.textContent = event.title

  const eventCategory = document.createElement('p')
  eventCategory.classList.add('event-category')
  eventCategory.textContent = `${event.category} (${event.distance} km)`

  eventCard.append(eventImage, eventData)
  eventData.append(eventDate, eventTittle, eventCategory)
  eventsContainer.append(eventCard)

  if (event.attendees != null) {
  const eventAttendees = document.createElement('p')
  eventAttendees.classList.add('event-attendees')
  eventAttendees.textContent = `${event.attendees} attendees`
  eventData.append(eventAttendees)
  }

  eventsContainer.append(eventCard)
})
}

renderEvents(eventsStore)

  

