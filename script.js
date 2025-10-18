// proof of life: make sure script is connected
console.log("Hello World!"); //open devtools to confirm

// Global state object
const state = {}; // will hold owner + pet info

// proof of life: view state now (should be empty)
console.log("initial state (should be empty):");
console.table(state); // breakpoint here if you want to inspect (proof of life 2)

// Simple factory for pet owner (bonus)
// returns an object with a status() method that logs the owner's info
function createOwner({ name, email, phone, city, zip, pet }) {
  return {
    name: name || "",
    email: email || "",
    phone: phone || "",
    city: city || "",
    zip: zip || "",
    pet: pet || {},
    status() {
      console.log("--- Owner status ---");
      console.log(`Name: ${this.name}`);
      console.log(`Email: ${this.email}`);
      console.log(`Phone: ${this.phone}`);
      console.log(`City: ${this.city}`);
      console.log(`Zip: ${this.zip}`);
      console.log("Pet:");
      console.table(this.pet);
    }
  };
}

// Optional: simple factory for pet
function createPet({ name, type } = {}) {
  return {
    name: name || "",
    type: type || "",
    // a simple status method for pet
    status() {
      console.log(`Pet Name: ${this.name} (Type: ${this.type})`);
    }
  };
}

// Grab form elements
const ownerNameInput = document.getElementById("ownerName");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const cityInput = document.getElementById("city");
const zipInput = document.getElementById("zip");
const petNameInput = document.getElementById("petName");
const petTypeSelect = document.getElementById("petType");
const saveBtn = document.getElementById("saveBtn");

// proof of life: make sure button is found
if (!saveBtn) {
  console.error("Save button not found - check your HTML!");
} else {
  console.log("Save button found. Ready to hook event listener.");
}

// saveForm will read values and populate the global state object
function saveForm() {
  console.log("button clicked! (proof of life)"); // proof of life

  // read each value and log as we go (proof of life 1)
  const ownerName = ownerNameInput.value.trim();
  console.log("ownerName:", ownerName);

  const email = emailInput.value.trim();
  console.log("email:", email);

  const phone = phoneInput.value.trim();
  console.log("phone:", phone);

  const city = cityInput.value.trim();
  console.log("city:", city);

  const zip = zipInput.value.trim();
  console.log("zip:", zip);

  const petName = petNameInput.value.trim();
  console.log("petName:", petName);

  const petType = petTypeSelect.value;
  console.log("petType:", petType);

  // create pet and owner objects via factories (clear structure)
  const pet = createPet({ name: petName, type: petType });
  const owner = createOwner({
    name: ownerName,
    email,
    phone,
    city,
    zip,
    pet
  });

  // store into global state
  state.owner = owner;
  state.pet = pet;

  // proof of life: breakpoint opportunity here to inspect state
  // (place a breakpoint on the next console.table line if you want)
  console.log("state after saving:");
  console.table({
    name: state.owner.name,
    email: state.owner.email,
    phone: state.owner.phone,
    city: state.owner.city,
    zip: state.owner.zip,
    petName: state.pet.name,
    petType: state.pet.type
  });

  // show the full objects for deeper inspection
  console.log("full state object:");
  console.log(state);

  // Use the status method from the factory
  state.owner.status();
  state.pet.status();
}

// attach event listener to the button (do not use form submit)
saveBtn.addEventListener("click", saveForm);

// Extra tip: if you want to debug, put a manual breakpoint here
// debugger;
console.log("script end"); // should be the last thing logged
