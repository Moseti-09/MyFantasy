// Global variable for the currently dragged element
var chooseElement;

// Dragging function for elements with class "element"
const move = function() {
    const elements = document.querySelectorAll(".element");

    elements.forEach((element) => {
        // Load initial position from localStorage if available
        const storedPosition = JSON.parse(localStorage.getItem(element.id));
        if (storedPosition) {
            element.style.position = "absolute";
            element.style.left = storedPosition.left + "px";
            element.style.top = storedPosition.top + "px";
        }

        element.addEventListener("mousedown", (e) => {
            // Ignore clicks on inputs to allow typing
            if (e.target.tagName === "INPUT") return;

            element.style.position = "absolute";
            chooseElement = element;

            // Calculate offset from click point
            const rect = element.getBoundingClientRect();
            const offsetX = e.clientX - rect.left;
            const offsetY = e.clientY - rect.top;

            document.onmousemove = (moveEvent) => {
                var x = moveEvent.pageX - offsetX;
                var y = moveEvent.pageY - offsetY;

                chooseElement.style.left = x + "px";
                chooseElement.style.top = y + "px";

                // Save position to localStorage
                const currentPosition = { left: x, top: y };
                localStorage.setItem(chooseElement.id, JSON.stringify(currentPosition));
                console.log("Dragging:", chooseElement.id, "to", x, y);
            };
        });
    });

    document.onmouseup = function(e) {
        chooseElement = null;
        document.onmousemove = null; // Clear movement handler
    };
};

// Form handling for login form in index.html
let loginForm = document.getElementById("login");
if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault(); // Prevent default submission if type="submit" is used
    });
}

// Adjusted for index.html's login button (class "submit-btn" instead of id="send")
let loginBtn = loginForm ? loginForm.querySelector(".submit-btn") : null;
if (loginBtn) {
    loginBtn.addEventListener("click", (e) => {
        let usernameInput = document.getElementById("loginUsername");
        let username = usernameInput.value;
        localStorage.setItem("username", username); // Store username
        console.log("Username saved to localStorage:", username);
        // Trigger authenticate() from index.html
        authenticate();
    });
}

// Local Storage support check
if (typeof(Storage) !== "undefined") {
    console.log("LocalStorage is supported");
    // Example: Load username on page load
    let storedUsername = localStorage.getItem("username");
    if (storedUsername && document.getElementById("loginUsername")) {
        document.getElementById("loginUsername").value = storedUsername;
    }
} else {
    console.log("No Web Storage support");
}

// Touch event handling for multiple elements
window.onload = function() {
    // Call move function to initialize dragging
    move();

    // Touch support for all elements with class "pic"
    const pics = document.querySelectorAll(".pic");
    pics.forEach((pic) => {
        pic.addEventListener("touchmove", function(ev) {
            ev.preventDefault(); // Prevent scrolling
            var touchLocation = ev.targetTouches[0];

            pic.parentElement.style.position = "absolute"; // Move parent element
            pic.parentElement.style.left = (touchLocation.pageX - 50) + "px"; // Offset for demo
            pic.parentElement.style.top = (touchLocation.pageY - 50) + "px";

            // Save position
            const currentPosition = {
                left: touchLocation.pageX - 50,
                top: touchLocation.pageY - 50
            };
            localStorage.setItem(pic.parentElement.id, JSON.stringify(currentPosition));
            console.log("Touch moved:", pic.parentElement.id);
        }, { passive: false });
    });
};