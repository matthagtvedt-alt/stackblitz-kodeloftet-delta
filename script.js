
const submitButton = document.querySelector("#submitButton")
console.log(submitButton)

const todoList = document.querySelector("#todoList")
console.log(todoList)

submitButton.addEventListener("click", function(){
  const todoInput = document.querySelector("#todoInput").value
  console.log(todoInput,todoList)
  // hvis input feltet er tomt skjer ingenting
  

  if (todoInput == "") {}

  else if (todoInput == " ") {}

  else {
  const newItemLi = document.createElement("li")
  newItemLi.style.margin = "0.8rem"

  const newItemSpan = document.createElement("span")
  newItemSpan.textContent = todoInput
  newItemSpan.style.marginRight = "0.8rem"

  const newItemButtonA = document.createElement("button")
  newItemButtonA.style.marginRight = "0.4rem"

  const newItemButtonB = document.createElement("button")


  newItemButtonA.textContent = ("Ferdig")
  newItemButtonB.textContent = ("Slett")

  //Ferdig knappen
  newItemButtonA.addEventListener("click", function(){
    if (newItemSpan.style.color == "gray") {
      newItemSpan.style.textDecoration = "none"
      newItemSpan.style.color = "black"
      newItemSpan.style.fontStyle = "normal"
      newItemButtonA.textContent = "Ferdig"
    } 
    else {
      newItemSpan.style.textDecoration = "line-through"
      newItemSpan.style.color = "gray"
      newItemSpan.style.fontStyle = "italic"
      newItemButtonA.textContent = "Angre"
    }
    
  })

  newItemButtonB.addEventListener("click", function(){
    newItemLi.remove()
  })

  todoList.appendChild(newItemLi)
  newItemLi.appendChild(newItemSpan)
  newItemLi.appendChild(newItemButtonA)
  newItemLi.appendChild(newItemButtonB)}


})




