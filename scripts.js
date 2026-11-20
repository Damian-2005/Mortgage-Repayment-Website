const mortgageForm = document.getElementById("input-form"); 
const mortgageAmount = document.getElementById("mortgage-amount");
const mortgageTerm = document.getElementById("mortgage-term");
const interestRate = document.getElementById("interest-rate");

const monthlyOutput = document.querySelector(".calc-value");
const totalOutput = document.querySelector(".calc-total");

function formatPounds(amount){
    return amount.toLocaleString("en-GB", {style: "currency", currency: "GBP" });
}
mortgageForm.addEventListener("submit", (event)=>{
    event.preventDefault();
    const numberInputs = mortgageForm.querySelectorAll('input[type="number"]');
    let isEmpty = false;

    const empty = document.querySelector(".empty-state");
    const results = document.querySelector(".display-results");
    

    numberInputs.forEach((input)=>{ 
        const fieldEmpty = input.value.trim() == "";
        const field = input.closest('.field');
        const container = field.querySelector(".inputting"); 
        const message = field.querySelector(".error-message");
        container.classList.toggle("invalid", fieldEmpty);
        message.classList.toggle("display-message", fieldEmpty);
        
        if(fieldEmpty){
            isEmpty = true;
        }
    });
    const checkedRadio = mortgageForm.querySelector('input[type="radio"]:checked');
    const radioEmpty = checkedRadio === null;

    const radioField = mortgageForm.querySelector('input[type="radio"]').closest(".field");
    radioField.querySelector(".error-message").classList.toggle("display-message", radioEmpty);

    if(radioEmpty){
        isEmpty = true;
    }

    if(isEmpty) return;

    const amount = Number(mortgageAmount.value);
    const years = Number(mortgageTerm.value);
    const rate = Number(interestRate.value);

    const monthlyRate = rate/100/12;
    const numberOfPayments = years * 12;

    let monthly;
    let total;

    if(checkedRadio.value === "repayment"){
        monthly = 
        monthlyRate === 0
        ?amount / numberOfPayments 
        : (amount * monthlyRate *(1 + monthlyRate)** numberOfPayments)/
        ((1 + monthlyRate) ** numberOfPayments - 1);

        total = monthly * numberOfPayments;
    } else {
        monthly = amount * monthlyRate;
        total = monthly * numberOfPayments + amount;
    }

    monthlyOutput.textContent = formatPounds(monthly);
    totalOutput.textContent = formatPounds(total);

    empty.hidden = true;
    results.classList.add('show');
})

