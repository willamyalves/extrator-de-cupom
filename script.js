document.addEventListener('DOMContentLoaded', () => {
    const messageInput = document.getElementById('messageInput');
    const extractButton = document.getElementById('extractButton');
    const couponOutput = document.getElementById('couponOutput');

    extractButton.addEventListener('click', () => {
        const message = messageInput.value;
        // The regex looks for a sequence of 6 characters that are either uppercase letters (A-Z) or digits (0-9).
        const couponRegex = /[A-Z0-9]{6}/;
        const match = message.match(couponRegex);

        if (match) {
            // If a match is found, display the first one in the output field.
            couponOutput.value = match[0];
        } else {
            // If no coupon is found, clear the output field.
            couponOutput.value = '';
            couponOutput.placeholder = 'Nenhum cupom encontrado';
        }
    });

    // Optional: Allow pressing Enter in the input field to trigger the button click
    messageInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault(); // Prevents form submission if it's inside a form
            extractButton.click();
        }
    });
});

