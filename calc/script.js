// Function to calculate SIP return
function calculateSIP() {
    let monthlyInvestment = parseFloat(document.getElementById('sip-investment').value);
    let rateOfReturn = parseFloat(document.getElementById('sip-rate').value) / 100 / 12; // Monthly rate
    let duration = parseInt(document.getElementById('sip-duration').value) * 12; // Convert years to months

    if (isNaN(monthlyInvestment) || isNaN(rateOfReturn) || isNaN(duration) || monthlyInvestment <= 0 || rateOfReturn <= 0 || duration <= 0) {
        alert('Please enter valid inputs!');
        return;
    }

    let futureValue = 0;
    let totalInvestment = 0;
    for (let month = 1; month <= duration; month++) {
        futureValue = futureValue + monthlyInvestment * Math.pow(1 + rateOfReturn, month);
    }

    totalInvestment = monthlyInvestment * duration;
    let returns = futureValue - totalInvestment;

    document.getElementById('sip-result').innerHTML = `
        <p>Total Investment: ₹${totalInvestment.toFixed(2)}</p>
        <p>Estimated Value: ₹${futureValue.toFixed(2)}</p>
        <p>Total Returns: ₹${returns.toFixed(2)}</p>
    `;
}
