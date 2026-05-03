let maxWeight = 15;

let check = () => {
  let weight = parseInt(document.getElementById('weight').value);

  if (isNaN(weight)) {
    alert("Enter a valid number");
    return;
  }

  if (weight > maxWeight) {
    document.getElementById('extra').style.display = 'block';
    document.getElementById('message').innerText = "Overweight! Remove some baggage.";
  } else {
    document.getElementById('message').innerText = "✅ Baggage OK!";
  }
};

let remove = () => {
  let weight = parseInt(document.getElementById('weight').value);
  let removed = parseInt(document.getElementById('removed').value);

  if (isNaN(removed)) {
    alert("Enter amount to remove");
    return;
  }

  let newWeight = weight - removed;
  document.getElementById('weight').value = newWeight;

  if (newWeight <= maxWeight) {
    document.getElementById('message').innerText = "✅ Now OK to proceed!";
    document.getElementById('extra').style.display = 'none';
  } else {
    document.getElementById('message').innerText = "Still overweight!";
  }
};