/**
 * ChapterSkies Book Library Application
 * A simple web application for managing a book library with add and delete functionality
 */

// ============================================
// DOM Element References
// ============================================
const modalOverlay = document.getElementById("modal-overlay");
const modalBox = document.getElementById("modal-box");
const addPopupButton = document.getElementById("add-popup-button");
const cancelButton = document.getElementById("cancel-btn");
const bookForm = document.getElementById("book-form");
const container = document.querySelector(".container");

// ============================================
// Input Field References
// ============================================
const bookTitleInput = document.getElementById("book-title-input");
const bookAuthorInput = document.getElementById("book-author-input");
const bookDescriptionInput = document.getElementById("book-description-input");

// ============================================
// Event Listeners
// ============================================

/**
 * Opens the add book modal when the floating action button is clicked
 */
addPopupButton.addEventListener("click", function() {
    openModal();
});

/**
 * Closes the modal when the cancel button is clicked
 */
cancelButton.addEventListener("click", function(event) {
    event.preventDefault();
    closeModal();
});

/**
 * Closes the modal when clicking on the overlay
 */
modalOverlay.addEventListener("click", function() {
    closeModal();
});

/**
 * Handles the book form submission
 */
bookForm.addEventListener("submit", function(event) {
    event.preventDefault();
    addBook();
});

// ============================================
// Function Definitions
// ============================================

/**
 * Opens the modal for adding a new book
 */
function openModal() {
    modalOverlay.style.display = "block";
    modalBox.style.display = "block";
}

/**
 * Closes the modal and clears form inputs
 */
function closeModal() {
    modalOverlay.style.display = "none";
    modalBox.style.display = "none";
    clearFormInputs();
}

/**
 * Clears all form input fields
 */
function clearFormInputs() {
    bookTitleInput.value = "";
    bookAuthorInput.value = "";
    bookDescriptionInput.value = "";
}

/**
 * Validates form inputs
 * @returns {boolean} - True if all inputs are valid, false otherwise
 */
function validateFormInputs() {
    if (!bookTitleInput.value.trim()) {
        alert("Please enter a book title.");
        return false;
    }
    if (!bookAuthorInput.value.trim()) {
        alert("Please enter the author name.");
        return false;
    }
    if (!bookDescriptionInput.value.trim()) {
        alert("Please enter a description.");
        return false;
    }
    return true;
}

/**
 * Creates a new book card element
 * @param {string} title - Book title
 * @param {string} author - Author name
 * @param {string} description - Book description
 * @returns {HTMLElement} - The created book card element
 */
function createBookCard(title, author, description) {
    const bookCard = document.createElement("article");
    bookCard.setAttribute("class", "book-card");
    bookCard.innerHTML = `
        <h2 class="book-title">${escapeHTML(title)}</h2>
        <h5 class="book-author">${escapeHTML(author)}</h5>
        <p class="book-description">${escapeHTML(description)}</p>
        <button class="delete-btn" onclick="deleteBook(event)">Delete</button>
    `;
    return bookCard;
}

/**
 * Escapes HTML special characters to prevent XSS attacks
 * @param {string} text - Text to escape
 * @returns {string} - Escaped text
 */
function escapeHTML(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

/**
 * Adds a new book to the library
 */
function addBook() {
    // Validate form inputs
    if (!validateFormInputs()) {
        return;
    }

    // Get form values
    const title = bookTitleInput.value.trim();
    const author = bookAuthorInput.value.trim();
    const description = bookDescriptionInput.value.trim();

    // Create and append the book card
    const bookCard = createBookCard(title, author, description);
    container.appendChild(bookCard);

    // Close modal and clear inputs
    closeModal();
}

/**
 * Deletes a book card from the library
 * @param {Event} event - Click event from the delete button
 */
function deleteBook(event) {
    // Prevent default button action
    event.preventDefault();
    
    // Find and remove the parent book card element
    const bookCard = event.target.closest(".book-card");
    if (bookCard) {
        bookCard.remove();
    } else {
        console.error("Could not find book card element.");
    }
}