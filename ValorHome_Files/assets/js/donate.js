const oneTimeBtn = document.getElementById('one-time');
const monthlyBtn = document.getElementById('monthly');
const submitBtn = document.getElementById('submit');
const messageContent = document.getElementById('message');
const firstNameEntered = document.getElementById('firstName');
const lastNameEntered = document.getElementById('lastName');
const emailEntered = document.getElementById('email');
const designationSelected = document.getElementById('designation-select');
const otherButton = document.querySelector('.other-button');
const otherAmountField = document.getElementById('OtherAmount');
const amountButtons = document.querySelectorAll('.amount-toggle input[type="button"]');
const otherGroup = document.getElementById('other-group');

let frequencySelected = "";
let donationAmount = "";

// Frequency buttons
oneTimeBtn.addEventListener('click', () => {
    oneTimeBtn.classList.add('active');
    monthlyBtn.classList.remove('active');
    frequencySelected = "One-time Donation";
});

monthlyBtn.addEventListener('click', () => {
    monthlyBtn.classList.add('active');
    oneTimeBtn.classList.remove('active');
    frequencySelected = "Monthly Donation";
});

// Handle amount selection
amountButtons.forEach(button => {
    button.addEventListener('click', () => {
        amountButtons.forEach(btn => btn.classList.remove('active'));
        otherButton.classList.remove('active');
        button.classList.add('active');
        otherGroup.classList.remove('show');
        otherGroup.classList.add('hidden');
        otherAmountField.value = "";
        donationAmount = button.value;
    });
});

// Handle "Other Amount" toggle
otherButton.addEventListener('click', () => {
    amountButtons.forEach(btn => btn.classList.remove('active'));
    otherButton.classList.add('active');
    otherGroup.classList.add('show');
    otherGroup.classList.remove('hidden');
    otherAmountField.focus();
});

// Handle form submission
document.querySelector('.donate-form').addEventListener('submit', (e) => {
    e.preventDefault(); // prevent page reload

    // If no predefined amount is selected, use the "Other" value
    if (!donationAmount) {
        donationAmount = otherAmountField.value.trim();
    }

    if (!donationAmount || isNaN(donationAmount) || Number(donationAmount) <= 0) {
        alert("Please enter a valid donation amount.");
        return;
    }
    if (!frequencySelected || !donationAmount || !firstNameEntered.value || !lastNameEntered.value || !emailEntered.value || designationSelected.selectedIndex === 0) {
        alert("Please complete all required fields.");
        return;
    }

    document.querySelector('.donate-form').reset();
    amountButtons.forEach(btn => btn.classList.remove('active'));
    otherButton.classList.remove('active');
    otherGroup.classList.remove('show');
    otherGroup.classList.add('hidden');
    donationAmount = "";
    frequencySelected = "";
    oneTimeBtn.classList.remove('active');
    monthlyBtn.classList.remove('active');

    const formData = {
        frequency: frequencySelected,
        amount: donationAmount.trim(),
        firstName: firstNameEntered.value.trim(),
        lastName: lastNameEntered.value.trim(),
        email: emailEntered.value.trim(),
        designation: designationSelected.value,
        message: messageContent.value.trim()
    };

    // Replace this with actual backend request logic as needed
    console.log("Donation Submitted:", formData);
    alert("Thank you for your donation, " + formData.firstName + "!");
});