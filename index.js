const counter = document.getElementById('counter');
const plus = document.getElementById('plus');
const minus = document.getElementById('minus');
const reset = document.getElementById('reset');


document.body.style.backgroundColor = 'gray';
counter.style.color = 'black';


plus.addEventListener('click', () => {
  document.body.style.backgroundColor = 'lightgreen';
  counter.style.color = 'lightcoral'; 
});


minus.addEventListener('click', () => {
  document.body.style.backgroundColor = 'lightcoral';
  counter.style.color = 'lightgreen'; 
});


reset.addEventListener('click', () => {
  document.body.style.backgroundColor = 'gray';
  counter.style.color = 'black';
});
