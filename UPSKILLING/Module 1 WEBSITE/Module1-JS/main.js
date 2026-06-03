
/* TASK 23 */
console.log("Welcome to Community Portal");

// TASK 41
console.log("main.js loaded successfully");

/* TASK 24 */

const eventName = "Community Portal";
const eventDate = "2025-12-15";

let availableSeats = 150;

// TASK 24
console.log(`Welcome to ${eventName}! Next big event on ${eventDate}`);
console.log(`Currently ${availableSeats} seats available`);

/* TASK 30 */
class Event {
    
    constructor(name, date, location, category, seats, image) {
        this.name = name;
        this.date = date;
        this.location = location;
        this.category = category;
        this.seats = seats;
        this.image = image;
    }
    
    checkAvailability() {
        return this.seats > 0;
    }
}

/* TASK 24, TASK 30 */
const events = [
     new Event(
         "Music Festival",
         "2025-12-20",
         "Central Park",
         "music",
         120,
         "../images/event1.jpg"
     ),
     new Event(
         "Sports Meet",
         "2025-12-22",
         "City Stadium",
         "sports",
         200,
         "../images/event2.jpg"
     ),
     new Event(
         "Workshop",
         "2025-12-25",
         "Community Hall",
         "education",
         50,
         "../images/event3.jpg"
     ),
     new Event(
         "Food Carnival",
         "2025-12-28",
         "Town Square",
         "food",
         300,
         "../images/event4.jpg"
     ),
     new Event(
         "Book Fair",
         "2026-01-05",
         "Public Library",
         "literature",
         150,
         "../images/event5.jpg"
     )
];

// TASK 41
console.log("Events loaded:", events);

/* TASK 29 */
function createRegistrationCounter() {

    let count = 0;

    return function() {
        count++;
        console.log(`Total registrations so far: ${count}`); // TASK 41
        return count;
    };
}

const registrationCounter = createRegistrationCounter();

/* TASK 25 */

function shouldDisplayEvent(event) {
    const today = new Date();
    const eventDateObj = new Date(event.date);

    // TASK 25
    if (eventDateObj >= today && event.checkAvailability()) {

        console.log(`✅ Displaying: ${event.name}`); // TASK 41
        return true;
    } else {

        console.warn(`⚠️ Skipping: ${event.name} (past or no seats)`); // TASK 41
        return false;
    }
}

/* TASK 28 */

function addEvent(name, date, location, category, seats, image) {
    // TASK 31
    const newEvent = new Event(name, date, location, category, seats, image);
    events.push(newEvent);
    console.log(`Event added: ${name}`); // TASK 41
    renderEventCards(events);
}

function registerUser(eventNameParam) {
    // TASK 31
    const event = events.find(e => e.name === eventNameParam);

    // TASK 25
    if (event && event.checkAvailability()) {
        event.seats--;
        const totalRegs = registrationCounter(); // TASK 29

        // TASK 35
        localStorage.setItem('preferredEventType', event.category);
        updatePrefDisplay();

        // TASK 24
        console.log(`✅ Registered for ${event.name}. Seats left: ${event.seats}`);
        alert(`✅ Successfully registered for ${event.name}!\nSeats remaining: ${event.seats}\nTotal registrations: ${totalRegs}`);

        renderEventCards(events);
    } else {
        console.error(`❌ Cannot register: ${eventNameParam}`); // TASK 41
        alert("Sorry, this event is fully booked!");
    }
}

function filterEventsByCategory(category) {
    console.log(`Filtering events by category: ${category}`); // TASK 41

    if (category === "all") {
        renderEventCards(events);
    } else {
        // TASK 31
        const filtered = events.filter(event => event.category === category);
        renderEventCards(filtered);
    }
}

/* TASK 26, TASK 31, TASK 32 */

function renderEventCards(eventArray) {
    // TASK 32
    const container = document.querySelector('#eventCardsContainer');
    container.innerHTML = '';

    // TASK 31
    const displayableEvents = eventArray.filter(shouldDisplayEvent);

    // TASK 31
    const hasEvents = displayableEvents.some(event => event.checkAvailability());

    if (!hasEvents) {
        container.innerHTML = '<p style="text-align:center;color:#aaa;">No events match your criteria.</p>';
        return;
    }

    // TASK 26
    displayableEvents.forEach(function(event, index) {
        // TASK 32
        const card = document.createElement('div');
        card.classList.add('eventCard');
        card.setAttribute('data-category', event.category);

        const seatsClass = event.seats < 20 ? 'seats low' : 'seats';

        // TASK 31
        // TASK 24
        card.innerHTML = `
            <img src="${event.image}" alt="${event.name} event photo"
                 onerror="this.src='https://via.placeholder.com/400x200/667eea/ffffff?text=${encodeURIComponent(event.name)}'">
            <div class="card-content">
                <h3>${event.name}</h3>
                <p>📅 Date: ${event.date}</p>
                <p>📍 Location: ${event.location}</p>
                <p class="${seatsClass}">💺 Available Seats: ${event.seats}</p>
            </div>
            <button class="card-register-btn"
                    onclick="registerUser('${event.name}')">
                Register Now
            </button>
        `;

        // TASK 32
        container.appendChild(card);

        // TASK 42

        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in');
    });

    console.log(`Rendered ${displayableEvents.length} event cards`); // TASK 41
}

/* TASK 33 */
function searchEvents(e) {

    const query = document.querySelector('#eventSearch').value.toLowerCase();

    // TASK 31
    const filtered = events.filter(event =>
        event.name.toLowerCase().includes(query)
    );

    renderEventCards(filtered);
    console.log(`Search query: "${query}" – Found ${filtered.length} events`); // TASK 41
}

/* TASK 33, TASK 5 */
function enlargeImage(imgElement) {
    console.log("Image double-clicked, enlarging:", imgElement.alt); // TASK 41

    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');

    modalImg.src = imgElement.src;
    modalImg.alt = imgElement.alt;

    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('imageModal');
    modal.classList.remove('active');
    console.log("Image modal closed"); // TASK 41
}

/* TASK 34 */

function validateForm() {
    let isValid = true;

    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const date = document.getElementById('regDate').value;
    const eventType = document.getElementById('regEventType').value;

    document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');

    if (name.length < 2) {
        document.getElementById('nameError').textContent = '❌ Name must be at least 2 characters';
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById('emailError').textContent = '❌ Please enter a valid email address';
        isValid = false;
    }

    const phonePattern = /^\d{10}$/;
    if (!phonePattern.test(phone)) {
        document.getElementById('phoneError').textContent = '❌ Phone number must be exactly 10 digits';
        isValid = false;
    }

    if (!date) {
        document.getElementById('dateError').textContent = '❌ Please select a date';
        isValid = false;
    }

    if (!eventType) {
        document.getElementById('eventTypeError').textContent = '❌ Please select an event type';
        isValid = false;
    }

    console.log(`Form validation result: ${isValid ? '✅ PASSED' : '❌ FAILED'}`); // TASK 41
    return isValid;
}

/* TASK 33 */
function validatePhone(inputElement) {
    const phone = inputElement.value.trim();
    const phonePattern = /^\d{10}$/;

    const errorSpan = inputElement.nextElementSibling;

    if (phone && !phonePattern.test(phone)) {
        if (errorSpan) {
            errorSpan.textContent = '❌ Phone must be exactly 10 digits';
        }
        console.warn("Phone validation failed:", phone); // TASK 41
    } else {
        if (errorSpan) {
            errorSpan.textContent = '';
        }
    }
}

/* TASK 27, TASK 34, TASK 40 */

function handleRegistration(e) {
    // TASK 34
    e.preventDefault();

    const output = document.getElementById('registrationOutput');
    const spinner = document.getElementById('loadingSpinner');

    // TASK 27
    try {
        console.log("Attempting registration..."); // TASK 41

        // TASK 34
        if (!validateForm()) {
            throw new Error("Form validation failed. Please fix the errors above.");
        }

        const formData = {
            name: document.getElementById('regName').value.trim(),
            email: document.getElementById('regEmail').value.trim(),
            phone: document.getElementById('regPhone').value.trim(),
            date: document.getElementById('regDate').value,
            eventType: document.getElementById('regEventType').value,
            message: document.getElementById('regMessage').value.trim()
        };

        console.log("Form data collected:", formData); // TASK 41

        // TASK 35
        localStorage.setItem('preferredEventType', formData.eventType);
        sessionStorage.setItem('lastRegistration', JSON.stringify(formData));
        updatePrefDisplay();

        // TASK 39
        spinner.style.display = 'block';
        output.textContent = '';
        output.className = 'form-output';

        // TASK 40
        setTimeout(function() {

            spinner.style.display = 'none';

            // TASK 40
            output.textContent = '✅ Registration Successful! We will contact you shortly.';
            output.className = 'form-output success';

            // TASK 29
            registrationCounter();

            // TASK 42
            $('#registrationOutput').hide().fadeIn(800);

            console.log("✅ Registration completed successfully"); // TASK 41

            document.getElementById('registrationForm').reset();
        }, 2000);

    } catch (error) {
        // TASK 27
        console.error("❌ Registration error:", error.message); // TASK 41

        spinner.style.display = 'none';
        output.textContent = `❌ Registration Failed: ${error.message}`;
        output.className = 'form-output error';
    } finally {
        // TASK 27
        console.log("Registration attempt completed (finally block)"); // TASK 41
    }

    return false;
}

/* TASK 33, TASK 7 */
function updateCharCount() {

    const text = document.getElementById('fbText').value;
    const count = text.length;

    document.getElementById('charCount').textContent = count;
}

function handleFeedback(e) {
    e.preventDefault(); // TASK 34

    const output = document.getElementById('feedbackOutput');
    const feedbackText = document.getElementById('fbText').value.trim();

    if (feedbackText.length < 5) {
        output.textContent = '❌ Please provide at least 5 characters of feedback.';
        output.className = 'form-output error';
        return false;
    }

    output.textContent = '✅ Thank you for your feedback!';
    output.className = 'form-output success';

    // TASK 42
    $('#feedbackOutput').hide().fadeIn(800);

    console.log("Feedback submitted:", feedbackText); // TASK 41
    document.getElementById('feedbackForm').reset();
    document.getElementById('charCount').textContent = '0';

    return false;
}

/* TASK 37 */
function videoReady() {
    const statusEl = document.getElementById('videoStatus');
    statusEl.textContent = '✅ Video Ready To Play';
    statusEl.classList.add('ready');
    console.log("Video is ready to play"); // TASK 41
}

/* TASK 36, TASK 9 */
function findNearbyEvents() {
    const resultsDiv = document.getElementById('geoResults');
    const errorP = document.getElementById('geoError');

    errorP.textContent = '';
    resultsDiv.style.display = 'none';

    if (!navigator.geolocation) {
        errorP.textContent = '❌ Geolocation is not supported by your browser.';
        console.error("Geolocation not supported"); // TASK 41
        return;
    }

    console.log("Requesting geolocation..."); // TASK 41

    // TASK 36
    const geoOptions = {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
    };

    // TASK 36
    navigator.geolocation.getCurrentPosition(

        function(position) {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            const acc = position.coords.accuracy;

            document.getElementById('geoLat').textContent = lat.toFixed(6);
            document.getElementById('geoLng').textContent = lng.toFixed(6);
            document.getElementById('geoAcc').textContent = acc.toFixed(2);
            resultsDiv.style.display = 'block';

            console.log(`📍 Location: ${lat}, ${lng} (±${acc}m)`); // TASK 41
        },

        // TASK 36
        function(error) {
            switch (error.code) {
                case error.PERMISSION_DENIED:
                    errorP.textContent = '❌ Permission Denied: You have blocked location access.';
                    console.error("Geolocation: Permission denied"); // TASK 41
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorP.textContent = '❌ Position Unavailable: Location information is unavailable.';
                    console.error("Geolocation: Position unavailable"); // TASK 41
                    break;
                case error.TIMEOUT:
                    errorP.textContent = '❌ Timeout: The request to get your location timed out.';
                    console.error("Geolocation: Timeout"); // TASK 41
                    break;
                default:
                    errorP.textContent = '❌ An unknown error occurred.';
                    console.error("Geolocation: Unknown error"); // TASK 41
                    break;
            }
        },

        geoOptions
    );
}

/* TASK 35 */

function updatePrefDisplay() {
    const prefDisplay = document.getElementById('prefDisplay');

    const storedPref = localStorage.getItem('preferredEventType');

    if (storedPref) {

        prefDisplay.textContent = storedPref.charAt(0).toUpperCase() + storedPref.slice(1);
        console.log(`Preference loaded from localStorage: ${storedPref}`); // TASK 41
    } else {
        prefDisplay.textContent = 'Not set';
    }
}

function clearPreferences() {
    // TASK 35
    localStorage.clear();
    sessionStorage.clear();
    updatePrefDisplay();
    alert('✅ All preferences have been cleared!');
    console.log("Preferences cleared (localStorage + sessionStorage)"); // TASK 41
}

/* TASK 38 */

function fetchEventsWithThen() {
    console.log("Fetching events with .then()/.catch()..."); // TASK 41

    // TASK 38
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=6')
        .then(function(response) {

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then(function(data) {
            console.log("Fetched data (.then):", data); // TASK 41

        })
        .catch(function(error) {
            console.error("Fetch error (.then):", error); // TASK 41
        });
}

// TASK 38
fetchEventsWithThen();

/* TASK 39 */

async function fetchEventsAsync() {
    const spinner = document.getElementById('fetchSpinner');
    const container = document.getElementById('fetchedEventsContainer');

    // TASK 39
    spinner.style.display = 'block';
    console.log("Fetching events with async/await..."); // TASK 41

    try {
        // TASK 39
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log("Fetched data (async/await):", data); // TASK 41

        spinner.style.display = 'none';

        // TASK 31
        const cardsHTML = data.map(function(post) {
            return `
                <div class="fetched-card">
                    <h4>${post.title}</h4>
                    <p>${post.body}</p>
                </div>
            `;
        }).join('');

        container.innerHTML = cardsHTML;

    } catch (error) {

        spinner.style.display = 'none';
        container.innerHTML = `<p style="color:#f87171;">❌ Failed to load announcements: ${error.message}</p>`;
        console.error("Async fetch error:", error); // TASK 41
    }
}

/* TASK 42 */

/* TASK 23 */
window.onload = function() {
    // TASK 23
    console.log("Page fully loaded – initializing..."); // TASK 41

    // TASK 26, TASK 32
    renderEventCards(events);

    // TASK 35
    updatePrefDisplay();

    // TASK 35
    const storedPref = localStorage.getItem('preferredEventType');
    if (storedPref) {
        const regDropdown = document.getElementById('regEventType');
        if (regDropdown) {
            regDropdown.value = storedPref;
        }
    }

    // TASK 39
    fetchEventsAsync();

    // TASK 42

    $('#registerBtn').click(function() {
        console.log("Register button clicked (jQuery)"); // TASK 41
    });

    $('#navToggle').click(function() {
        $('#navLinks').toggleClass('active');
    });

    $('.nav-links a').click(function() {
        $('#navLinks').removeClass('active');
    });

    // TASK 42

    $(window).on('scroll', function() {
        $('.eventCard').each(function() {
            const cardTop = $(this).offset().top;
            const windowBottom = $(window).scrollTop() + $(window).height();

            if (cardTop < windowBottom - 50) {
                $(this).fadeIn(600);
            }
        });
    });

    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('regDate');
    if (dateInput) {
        dateInput.setAttribute('min', today);
    }

    console.log("✅ All initialization complete"); // TASK 41
};

/* TASK 41 */

console.log("📋 Debug summary:");
console.log("   - console.log() used for general info and flow tracking");
console.warn("   - console.warn() used for skipped events and potential issues");
console.error("   - console.error() used for validation failures and API errors (demo)");
