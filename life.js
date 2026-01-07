const input = document.getElementById('inputText');
const output = document.getElementById('hexOutput');
const error = document.getElementById('errorMessage');

input.addEventListener('input', () => {
    const text = input.value;
    let hexResult = [];
    let hasError = false;

    for (let i = 0; i < text.length; i++) {
        const charCode = text.charCodeAt(i);

        // ASCII standard is 0-127
        if (charCode > 127) {
            hasError = true;
            break;
        }

        // Convert decimal code to hex and pad with a leading zero if needed
        let hex = charCode.toString(16).toUpperCase();
        hexResult.push(hex.padStart(2, '0'));
    }

    if (hasError) {
        output.textContent = "";
        error.classList.remove('hidden');
    } else {
        error.classList.add('hidden');
        output.textContent = hexResult.join(' ');
    }
});