function calculateAge() {
    const birthDateValue = document.getElementById("dateInput").value;
    const resultElement = document.getElementById("result");

    if (!birthDateValue) {
        resultElement.innerHTML = "Please select a valid date.";
        return;
    }

    const birthDate = new Date(birthDateValue);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    // Modern multi-line result
    resultElement.innerHTML = `
        You have been alive for:<br>
        <span>${years} Years</span>
        <span>${months} Months</span>
        <span>${days} Days</span>
    `;
}