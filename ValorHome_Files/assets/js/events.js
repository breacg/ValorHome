const eventsData = {
    "January": [
        {
            name: "Memorial Day Ride & Cookout",
            description: "Join us for our Memorial Day Ride and cookout!",
            date: "2025-01-15",
            time: "5:30 PM",
            image: "../assets/images/pictures/DayRide_Cookout.jpg"
        },
        {
            name: "Event Name 2",
            description: "Event Description 1",
            date: "2025-01-20",
            time: "5:30 PM",
            image: "../assets/images/pictures/aboutusimage.jpg"
        },
        {
            name: "Event Name 3",
            description: "Event Description 2",
            date: "2025-01-22",
            time: "5:30 PM",
            image: "../assets/images/pictures/VA.png"
        },
        {
            name: "Event Name 4",
            description: "Event Description 2",
            date: "2025-01-30",
            image: "../assets/images/pictures/VA.png"
        },
        {
            name: "Event Name 5",
            description: "Event Description 2",
            date: "2025-01-30",
            time: "5:30 PM",
            image: "../assets/images/pictures/VA.png"
        },
        {
            name: "Event Name 6",
            description: "Event Description 2",
            date: "2025-01-30",
            time: "5:30 PM",
            image: "../assets/images/pictures/VA.png"
        }
    ],
    "February": [
        {
            name: "Event Name 3",
            description: "Event Description 3",
            date: "2025-02-10",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (3).png"
        },
        {
            name: "Event Name 4",
            description: "Event Description 4",
            date: "2025-02-18",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (4).png"
        }
    ],
    "March": [
        {
            name: "Event Name 3",
            description: "Event Description 3",
            date: "2025-03-10",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (3).png"
        },
        {
            name: "Event Name 4",
            description: "Event Description 4",
            date: "2025-03-18",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (4).png"
        }
    ],
    "April": [
        {
            name: "Event Name 3",
            description: "Event Description 3",
            date: "2025-04-10",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (3).png"
        },
        {
            name: "Event Name 4",
            description: "Event Description 4",
            date: "2025-05-18",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (4).png"
        }
    ],
    "May": [
        {
            name: "Lorain cookout with our Vets",
            description: "Come join us for a lovely cookout we will be throwing at the lorain county community college",
            date: "2025-05-15",
            time: "5:30 PM",
            image: "../assets/images/pictures/DayRide_Cookout.jpg"
        },
        {
            name: "Cleveland Orchestra Event",
            description: "Come join us at the Cleveland Orchestra to support our veterans",
            date: "2025-05-14",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (4).png"
        },
        {
            name: "Event testing",
            description: "Come join us for a lovely event that I'm making up to add some length to the description",
            date: "2025-05-18",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (4).png"
        },
        {
            name: "Event Name 4",
            description: "Come join us for a lovely event that I'm making up to add some length to the description",
            date: "2025-05-18",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (4).png"
        },
        {
            name: "Event Name 4",
            description: "Event Description 4",
            date: "2025-05-18",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (4).png"
        },
        {
            name: "Event Name 4",
            description: "Event Description 4",
            date: "2025-05-18",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (4).png"
        }
    ],
    "June": [
        {
            name: "Event Name 3",
            description: "Event Description 3",
            date: "2025-06-10",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (3).png"
        },
        {
            name: "Event Name 4",
            description: "Event Description 4",
            date: "2025-06-18",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (4).png"
        }
    ],
    "July": [
        {
            name: "Event Name 3",
            description: "Event Description 3",
            date: "2025-07-10",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (3).png"
        },
        {
            name: "Event Name 4",
            description: "Event Description 4",
            date: "2025-07-18",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (4).png"
        }
    ],
    "August": [
        {
            name: "Event Name 3",
            description: "Event Description 3",
            date: "2025-08-10",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (3).png"
        },
        {
            name: "Event Name 4",
            description: "Event Description 4",
            date: "2025-08-18",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (4).png"
        }
    ],
    "September": [
        {
            name: "Event Name 3",
            description: "Event Description 3",
            date: "2025-09-10",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (3).png"
        },
        {
            name: "Event Name 4",
            description: "Event Description 4",
            date: "2025-09-18",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (4).png"
        }
    ],
    "October": [

    ],
    "November": [
        {
            name: "Event Name 3",
            description: "Event Description 3",
            date: "2025-11-10",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (3).png"
        },
        {
            name: "Event Name 4",
            description: "Event Description 4",
            date: "2025-11-18",
            time: "5:30 PM",
            image: "../assets/images/pictures/Image (4).png"
        }
    ],
    "December": [

    ],
};

// Function to populate the dropdown with months and set the current month
function populateMonthDropdown() {
    const select = document.getElementById("monthSelect");
    const months = Object.keys(eventsData);

    months.forEach(month => {
        const option = document.createElement("option");
        option.value = month;
        option.textContent = month;

        // Disable months with no events
        if (eventsData[month].length === 0) {
            option.disabled = true;
            option.textContent = `${month} (No events available)`;
        }

        select.appendChild(option);
    });

    const currentMonth = new Date().toLocaleString('default', { month: 'long' });
    select.value = currentMonth; // Pre-select the current month

    // Call displayEvents with the selected month
    displayEvents(currentMonth);
}

// Function to create event cards
function createEventCard(event) {
    return `
      <div class="eventCard">
        <div class="eventImage">
          <img src="${event.image}" alt="${event.name}" draggable="false">
        </div>
        <div class="eventDetails">
          <div class="eventName">
            <h3>${event.name}</h3>
          </div>
          <div class="eventDescrip">
            <p>${event.description}</p>
          </div>
          <div class="eventDate">
            <time datetime="${event.date}">${event.date}</time>
            <time datetime="${event.time}">${event.time}</time>
          </div>
        </div>
      </div>
    `;
}

// 1) return the next up-to-3 upcoming events, sorted
function getNextThreeEvents(data) {
    const today = new Date();
    return Object.values(data)
        .flat()
        .filter(evt => new Date(evt.date) >= today)
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 3);
}

function makeSlideHTML(evt) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const [year, month, day] = evt.date.split('-').map(Number);
    const localDate = new Date(year, month - 1, day);
    const prettyDate = localDate.toLocaleDateString('en-US', options);

    return `
      <div class="eventsSlides fade">
        <div class="slideContent">
          <div class="leftCarousel">
            <img src="${evt.image}" draggable="false">
          </div>
          <div class="rightCarousel">
            <div class="eventTitle"><strong>${evt.name}</strong></div>
            <div class=""> ${prettyDate}${evt.time ? `, ${evt.time}` : ''}</div>
            <div class="eventDescrip">${evt.description}</div>
            <div class="moreInfoButton">
              <a class="blackButton" href="/events/" draggable="false">Learn More</a>
            </div>
          </div>
        </div>
      </div>`;
}


// 3) inject slides + dots, then kick off showSlides
function populateIndexCarousel() {
    const carousel = document.querySelector('.eventsCarouselContainer');
    const dotsWrapper = document.getElementById('dynamicDots');

    // clear old
    carousel.querySelectorAll('.eventsSlides').forEach(el => el.remove());
    dotsWrapper.innerHTML = '';

    const events = getNextThreeEvents(eventsData);

    if (events.length === 0) {
        // fallback if no events
        carousel.insertAdjacentHTML('afterbegin',
            `<p style="padding:2rem; text-align:center;">No upcoming events.</p>`);
        return;
    }

    // insert each slide _before_ the prev/next arrows
    const arrowPrev = carousel.querySelector('.prev');
    events.reverse().forEach(evt => {
        const html = makeSlideHTML(evt);
        arrowPrev.insertAdjacentHTML('afterend', html);
    });

    // build dots (1 per slide)
    events.forEach((_, idx) => {
        dotsWrapper.insertAdjacentHTML('beforeend',
            `<span class="dot" onclick="currentSlide(${idx + 1})"></span>`);
    });

    // reset to first slide
    slideIndex = 1;
    showSlides(slideIndex);
}

// 4) run on page load
document.addEventListener('DOMContentLoaded', populateIndexCarousel);


// Function to display events for the selected month
function displayEvents(month) {
    const container = document.getElementById('eventsContainer');
    container.innerHTML = "";

    const selectedMonthEvents = eventsData[month];

    if (selectedMonthEvents && selectedMonthEvents.length > 0) {
        selectedMonthEvents.forEach(event => {
            container.innerHTML += createEventCard(event);
        });
    } else {
        container.innerHTML = `<p>No events available for ${month}.</p>`;
    }
}

// Event listener for month selection change
document.getElementById("monthSelect").addEventListener("change", function () {
    const selectedMonth = this.value;
    displayEvents(selectedMonth);
});

// Populate dropdown on page load
document.addEventListener("DOMContentLoaded", function () {
    populateMonthDropdown(); // Populate dropdown and display current month's events
});