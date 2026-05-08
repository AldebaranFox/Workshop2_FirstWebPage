
const itemList = document.querySelector('#ItemList');
const submitBtn = document.querySelector('#SubmitInput');
const data = sessionStorage.getItem('data');

var itemArray = data ? data.split(',-,') : [];
updateList();

function addItem(){
   let item = document.querySelector('#InputField').value;
   itemArray.push(item);
   updateList();
}

function updateList(){
   itemList.innerHTML = "";

   itemArray.forEach((item,i) => {
      let li = document.createElement('li');
      li.textContent = item;
      itemList.appendChild(li);

      li.addEventListener('click', () => {
         itemArray.splice(i,1);updateList();})
      });

   saveInfo();
}

function saveInfo(){
   sessionStorage.setItem('data',itemArray.join(',-,'))
}

submitBtn.addEventListener("click", addItem)

document.querySelector('#InputField').addEventListener("keydown", (e) => {
   if (e.key === "Enter"){addItem()};
});


