// *******SELECT ITEMS*******
const alert = document.querySelector('.alert');
const form = document.querySelector('.grocery-form');
const grocery = document.getElementById('grocery');
const submitBtn = document.querySelector('.submit-btn');
const groceryContainer = document.querySelector('.grocery-container');
const list = document.querySelector('.grocery-list');
const clearBtn = document.querySelector('.clear-btn');

// Edit option
let editElement;
let editId = "";
let editFlag = false;
//***************** */ EVENT LISTENER **************
// form submit event
form.addEventListener('submit', additem)
// clear button click event..
clearBtn.addEventListener('click', clearItems)
// load items..
window.addEventListener('DOMContentLoaded',setupItems)


// *********** FUNCTION ****************
function additem(e) {
  // to prevent the submitting of the form to he browser..
  e.preventDefault();
  const value = grocery.value;
  const id = new Date().getTime().toString();
  // *** important note ****
  // ! operator has been used instead of typing true and false...

  // if(!value)
  // {
  //   console.log("yes their is some value in input form")
  // }
  if (value && !editFlag) {
    // console.log("some kind of value you typed")
    // ******* now make an element article ******
    createListItems(id,value)
    // now display it by invoking the function ..
    displayAlert("item added to the list", "success")
    // now we have to display it..
    groceryContainer.classList.add("show-container")
    // add to the local storage..
    addToLocalStorage(id, value);
    // set back to default..
    setBackToDefault();

  }
  else if (value && editFlag) {
    editElement.innerHTML = value;
    displayAlert("value changed","success");
    setBackToDefault();
  }
  else {
    // i have to use the alerts on many different ways so i have to make a function so i can use it whenever i wants..
    console.log("Empty value")
    displayAlert("Please! Enter the value", "danger");
  }
}

// ************ Alert Function ******
function displayAlert(text, action) {
  alert.textContent = text;
  alert.classList.add(`alert-${action}`)

  // now i also have to remove the alert after some time so i can add the settimeout..
  setTimeout(function () {
    alert.textContent = "";
    alert.classList.remove(`alert-${action}`)
  }, 1000)
}
// ***********clearButton function*********
function clearItems() {
  const items = document.querySelectorAll(".grocery-item")
  if (items.length > 0) {
    items.forEach(function (item) {
      list.removeChild(item);
    })
  }
  groceryContainer.classList.remove("show-container");
  // also you can display alert on it
  displayAlert("empty list", 'danger')
  setBackToDefault();
  localStorage.removeItem('list')
}

// delete button function
function deleteItem(e) {
  const element = e.currentTarget.parentElement.parentElement;
  const id = element.dataset.id;
  list.removeChild(element)
  if(list.children.length == 0)
  {
    groceryContainer.classList.remove('show-container')
  }
  displayAlert("item deleted",'danger')
  // edit local storage...
  // editLocalStorage(editId,value)
  setBackToDefault();
  removeFromLocalStorage(id);

}

// edit button function..
function editBtn(e) {
  const element  = e.currentTarget.parentElement.parentElement;

  // now edit item..
  editElement = e.currentTarget.parentElement.previousElementSibling;
  grocery.value = editElement.innerHTML;
  editFlag = true;
  editId = editElement.dataset.id;
  submitBtn.textContent = 'Edit';
}
// ************ set back to default ******
function setBackToDefault() {
  // console.log("set back to default");
  grocery.value = "";
  editFlag = false;
  editId = '';
  submitBtn.textContent = "submited";

}
// ************ LOCAL STORAGE *********
function addToLocalStorage(id, value) {
  const Grocery = {id,value};
  let items = getLocalStorage();
  // console.log(items)
  items.push(Grocery);
  localStorage.setItem("list",JSON.stringify(items))

}

function removeFromLocalStorage(id)
{
  let items = getLocalStorage();
  items = items.filter(function(item)
{
  if(item.id!== id)
    {
      return item;
    } 
})
localStorage.setItem("list",JSON.stringify(items))
}

function editLocalStorage(id,value)
{
  let items = getLocalStorage();
  items = items.map(function(item){
    if(item.id === id)
    {
      item.value = value;
    }
    return item;
  })
  localStorage.setItem("list",JSON.stringify(items))
}

function getLocalStorage()
{
  return localStorage.getItem("list")?JSON.parse(localStorage.getItem("list"))
:[];
}

// localstorageApi

// set item
// get item
// remove item
// save as strings
// localStorage.setItem("Apple",JSON.stringify(["APPLE","SAMSUNG","Huawei","Xiomi"]))
// const items = JSON.parse(localStorage.getItem("Apple"));
// console.log(items)
// localStorage.removeItem("Apple")
// ************ SETUP ITEMS ***********

function setupItems()
{
  let items = getLocalStorage();
  if(items.length>0)
  {
    items.forEach(function(item)
  {
    createListItems(item.id,item.value)
  })
  groceryContainer.classList.add("show-container")
  }
}

function createListItems(id,value)
{
  const element = document.createElement('article');
    // **** add the class called grocery-item ******
    element.classList.add('grocery-item');
    // *** add id ******
    const attribute = document.createAttribute('data-id');
    attribute.value = id;

    // now add this attribute to the attribute nodes..
    element.setAttributeNode(attribute);

    // ***put inside the template string********
    element.innerHTML = `<p class="title">${value}</p>
          <div class="btn-container">
            <button type="button" class="edit-btn">
              <i class="fas fa-edit"></i>
            </button>
            <button type="button" class="delete-btn">
              <i class="fas fa-trash"></i>
            </button>`

    // delete and edit buttin event
    const delBtn = element.querySelector('.delete-btn');
    const EditBtn = element.querySelector('.edit-btn');
    delBtn.addEventListener('click', deleteItem);
    EditBtn.addEventListener('click', editBtn);
    // append child  
    list.appendChild(element);
}
