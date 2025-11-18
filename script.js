const basket = [];

function addFruit() {
  const fruitInput = prompt('Enter a fruit:');
  if (fruitInput === null) {
    return;
  }

  const fruit = fruitInput.trim();
  if (fruit === '') {
    alert('Please enter a fruit!');
  } else {
    basket.push(fruit);
    alert(`${fruit} added to basket`);
  }
}

function viewBasket() {
  if (basket.length === 0) {
    alert('Your basket is empty');
    return;
  }

  let basketList = 'Your basket contains:\n';
  for (const fruit of basket) {
    basketList += `- ${fruit}`;
  }
  alert(basketList);
}
