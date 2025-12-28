const filters = {
    type: 'any',
    distance: 'any',
    category: 'any',
    day: 'any'
}

function formatDateToYMD(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); 
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`
}

function filterEvents() {
    const filtredEvents = eventsStore.filter(event => {

        const typeMatchesFilter = filters.type === 'any' || event.type === filters.type;

        const categoryMatchesFilter = filters.category === 'any' || event.category === filters.category;

        const distanceMatchesFilter = filters.distance === 'any' || 
        (event.type === 'offline' && event.distance === parseInt(filters.distance));

        const dayMatchFilter = filters.day === 'any' || formatDateToYMD(event.date) === filters.day;

        return typeMatchesFilter && categoryMatchesFilter && distanceMatchesFilter && dayMatchFilter
    })

    renderEvents(filtredEvents)
}

const typeFilter = document.getElementById('typeFilter')
typeFilter.addEventListener('change', (e) => {
    filters.type = e.target.value
    filterEvents()
})

const categoryFilter =document.getElementById('categoryFilter')
categoryFilter.addEventListener('change', (e) => {
    filters.category = e.target.value
    filterEvents()
})

const distanceFilter = document.getElementById('distanceFilter')
distanceFilter.addEventListener('change', (e) => {
    filters.distance = e.target.value
    filterEvents()
})

const dayFilter = document.getElementById('dayFilter')
dayFilter.addEventListener('change', (e) => {
    filters.day = e.target.value
    filterEvents()
})

renderEvents(eventsStore)