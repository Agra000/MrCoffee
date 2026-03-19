const addOnCheckboxes = document.querySelectorAll('.add-on-option input[type="checkbox"]');
const maxAddOns = 3;
const addonsError = document.getElementById('addonsError');

addOnCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        const checkedCount = document.querySelectorAll('.add-on-option input[type="checkbox"]:checked').length;
        
        if (checkedCount > maxAddOns) {
            this.checked = false;
            alert(`You can only select up to ${maxAddOns} add-ons.`);
        }
        
        updateTotalPrice();
    });
});



function updateTotalPrice() {
    let total = 0;
    
    const coffeeType = document.getElementById('coffeeType');
    if (coffeeType.value) {
        const coffeePrice = coffeeType.options[coffeeType.selectedIndex].text.split(' - $')[1];
        total += parseFloat(coffeePrice);
    }
    
    document.querySelectorAll('.add-on-option input[type="checkbox"]:checked').forEach(checkbox => {
        const priceTag = checkbox.nextElementSibling.querySelector('.price-tag').textContent;
        const price = parseFloat(priceTag.replace('+$', ''));
        total += price;
    });
    
    document.getElementById('totalAmount').textContent = `$${total.toFixed(2)}`;
}
document.getElementById('coffeeType').addEventListener('change', updateTotalPrice);



function validation() {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;
    const coffeeType = document.getElementById('coffeeType').value;

    if(name == "" || email == "" || address == ""){
        alert("Please fill the column first !!");
        return false;
    }else if(name.length < 3){
        alert("Name must be at least 3 characters long !!");
        return false;
    }else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
        alert("Please enter a valid email address !!");
        return false;
    }else if(address.length < 10){
        alert("Address must be at least 10 characters long !!");
        return false;
    }else if(!coffeeType){
       alert("Please select a menu type !!");
       return false;
    }else{
        let confirmation = confirm("Are you sure want to coninue ?");

        if(confirmation == true){
            const popUpCuy = document.getElementById('elPopUp');
            const closeBtnReward = document.getElementById('BackButton');
                
            popUpCuy.classList.toggle('active');

            closeBtnReward.addEventListener("click", () => {
                popUpCuy.classList.remove('active');
            });
        }
    }
}