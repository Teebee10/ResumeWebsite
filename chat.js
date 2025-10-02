// Adds a div containing a username, comment and functional delete button
function BoxAdd() {
  
    const username = document.getElementById("submitUsername").value;
    const comment = document.getElementById("submitComment").value;
    const parent = document.getElementById("messageSection");

    // Reject submit if either Username or Comments is not filled
    if (username == "" || comment == "") {
        alert("Error: Fill both Username and Comment");
        return;
    }

    var tag = document.createElement("div");
    tag.classList.add("messageBoxes")

    tag.addEventListener("click", () => {
        BoxSelect(tag);
    });

    const time = new Date().toLocaleTimeString();

    
    tag.innerHTML = "<h3>" + username + "</h3>" + "<h4>" + time + "</h4>" +
        "<p class='messageComments'>" + comment + "</p>" + 
        "<div class='deleteButtons hidden' onClick='BoxDelete(this.parentNode)'>Delete</div>" +
        "<div class='editButtons hidden' onClick='EditStart(this.parentNode)'>Edit</div>";

        
    parent.appendChild(tag);
  }

function BoxDelete(box) {
    box.remove();
}

function BoxSelect(box) {
    // Do not do anything if currentSelected equals to box
    if (currentSelected != box) {
        // Close the previous box if it was on edit
        if (isEditing) {
            EditClose(currentSelected, originalmessage);
        }
            box.classList.add("selected");

            // Remove the selected class from previous box
            if (currentSelected) {
                const oldDeleteButton = currentSelected.querySelector(".deleteButtons");
                const oldEditButton = currentSelected.querySelector(".editButtons");

                oldDeleteButton.classList.add("hidden");
                oldEditButton.classList.add("hidden");

                currentSelected.classList.remove("selected");
            }

            const newDeletebutton = box.querySelector(".deleteButtons");
            const newEditbutton = box.querySelector(".editButtons");

            console.log(newDeletebutton, newEditbutton);

            newDeletebutton.classList.remove("hidden");
            newEditbutton.classList.remove("hidden");

            currentSelected = box;
    }
}

function EditStart(box) {
    const comment = box.querySelector(".messageComments");

    const inputField = document.createElement("textarea");
    inputField.classList.add("messageComments");
    inputField.maxLength="200";
    inputField.value = comment.textContent;

    comment.replaceWith(inputField);
    inputField.focus();

    originalmessage = inputField.value;

    // Replace Edit and Delete buttons with Save and Cancel
    const editButton = box.querySelector(".editButtons");
    const deleteButton = box.querySelector(".deleteButtons");

    const saveButton = document.createElement("div");
    const cancelButton = document.createElement("div");
    saveButton.classList.add("editButtons");
    cancelButton.classList.add("deleteButtons");

    saveButton.addEventListener("click", () => {
        EditSave(box);
    });

    cancelButton.addEventListener("click", () => {
        EditCancel(box);
    });

    saveButton.textContent = "Save";
    cancelButton.textContent = "Cancel";

    editButton.replaceWith(saveButton);
    deleteButton.replaceWith(cancelButton);

    isEditing = true;
}

function EditSave(box) {

    EditClose(box, box.querySelector(".messageComments").value);
    console.log("Here!");
}

function EditCancel(box) {
    EditClose(box, originalmessage);
}

// Restore the Edit and Delete buttons, as well as reverting textarea back to text
function EditClose(box, messageValue) {
    // Replace textarea with paragraph
    const comment = box.querySelector(".messageComments");

    const replacement = document.createElement("p");
    replacement.classList.add("messageComments");
    replacement.textContent = messageValue;

    comment.replaceWith(replacement);

    // Replace Save and Cancel with Edit and Delete
    const saveButton = box.querySelector(".editButtons");
    const cancelButton = box.querySelector(".deleteButtons");

    const editButton = document.createElement("div");
    const deleteButton = document.createElement("div");
    editButton.classList.add("editButtons");
    deleteButton.classList.add("deleteButtons");

    editButton.addEventListener("click", () => {
        EditStart(box);
    });

    deleteButton.addEventListener("click", () => {
        BoxDelete(box);
    });

    editButton.textContent = "Edit";
    deleteButton.textContent = "Delete";

    saveButton.replaceWith(editButton);
    cancelButton.replaceWith(deleteButton);

    isEditing = false;
}

// Modifies the imgHeight variable to match the height of the image elements
function UpdateGridHeight() {
    const imageHeight = document.querySelector('.images').getBoundingClientRect().height;
    document.documentElement.style.setProperty('--img_Height', imageHeight);
}

var currentSelected;
var isEditing;
var originalmessage;

window.addEventListener('resize', UpdateGridHeight);
window.load(UpdateGridHeight);