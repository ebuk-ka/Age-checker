function checkAge () {
  let age = document.getElementById('ageInput').value
  
//  age = Number(age);

  let message = "";
  if (!age) { 
    message = 'Please enter a valid age';
   } else if (age >= 18) {
      message = 'You are an adult';
    } else if (age >= 13) {
      message = 'You are a teenager';
    }
    else {
      message = 'You are a child';
    }
    document.getElementById('result').innerText = message;
}