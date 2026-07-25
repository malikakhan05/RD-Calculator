function Calculator(){
        let month = Number(document.getElementById("month").value);
        let rate = Number(document.getElementById("rate").value);
        let years = Number(document.getElementById("years").value);

        let months = years * 12;
        let invested = month * months;

        let quarterlyRate = rate / 100 / 4;
        let maturity = 0;

     for (let i = 0; i < months; i++) {
        let quarters = (months - i) / 3;
         maturity += month * Math.pow(1 + quarterlyRate, quarters);
     }

        let interest = maturity - invested;

        document.getElementById("investment").value = "₹ " +invested.toFixed(2);
        document.getElementById("interest").value =  "₹ " +interest.toFixed(2);
        document.getElementById("total").value = "₹ " +maturity.toFixed(2);
    }
        
    
