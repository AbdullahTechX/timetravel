document.addEventListener("DOMContentLoaded", () => {
  const addEventForm = document.getElementById("add-event-form");
  const timelineContainer = document.getElementById("timeline-container");

  // Load Events from Local Storage and display them
  function loadEvents() {
    const events = JSON.parse(localStorage.getItem("events")) || [];
    timelineContainer.innerHTML = ""; // Clear the container

    events.forEach((event, index) => {
      const eventCard = `
        <div class="col-md-4 event-card" data-title="${event.title}" data-date="${event.date}">
          <div class="card mb-3">
            <img src="${event.image || 'https://via.placeholder.com/150'}" class="card-img-top" alt="Event Image">
            <div class="card-body">
              <h5 class="card-title">${event.title}</h5>
              <p class="card-text">${event.description}</p>
              <p class="text-muted">${event.date}</p>
            </div>
          </div>
        </div>`;
      timelineContainer.innerHTML += eventCard;
    });
  }

  // Add Event Functionality
  if (addEventForm) {
    addEventForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const title = document.getElementById("event-title").value;
      const date = document.getElementById("event-date").value;
      const description = document.getElementById("event-description").value;
      const image = document.getElementById("event-image").files[0] ? URL.createObjectURL(document.getElementById("event-image").files[0]) : "";

      const events = JSON.parse(localStorage.getItem("events")) || [];
      events.push({ title, date, description, image });
      localStorage.setItem("events", JSON.stringify(events));

      alert("Event added successfully!");
      addEventForm.reset();
      loadEvents(); // Reload the events
    });
  }

  loadEvents(); // Initially load events
});

// Search Events
function searchEvents() {
  let searchValue = document.getElementById('searchBar').value.toLowerCase();
  let eventCards = document.getElementsByClassName('event-card');

  for (let card of eventCards) {
    let title = card.getAttribute('data-title').toLowerCase();
    if (title.includes(searchValue)) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  }
}

// Filter Events by Date
function filterEvents() {
  let filterDate = document.getElementById('filterDate').value;
  let eventCards = document.getElementsByClassName('event-card');

  for (let card of eventCards) {
    let eventDate = card.getAttribute('data-date');
    if (filterDate && eventDate !== filterDate) {
      card.style.display = 'none';
    } else {
      card.style.display = '';
    }
  }
}
