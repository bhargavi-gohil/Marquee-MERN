// 1. getElementById() -> Selects a single element that matches the given unique id. Returns null if not found.
const heading = document.getElementById("heading");


console.log(heading);
console.log(typeof heading); // Prints "object" because DOM elements are JavaScript objects (null is also "object")


// 2. getElementsByClassName() -> Selects all elements with the given class name and returns a live HTMLCollection (array-like list).
const paragraph = document.getElementsByClassName("text");
console.log(paragraph);


console.log(paragraph[0]); // Accesses the first matching element using index 0


// 3. getElementsByTagName() -> Selects all elements with the given HTML tag name (like "h3" or "p") and returns a live HTMLCollection.
const headings = document.getElementsByTagName("h3");
console.log(headings);


// 4. querySelector() -> Uses any CSS selector (#id, .class, tag, etc.) and returns only the FIRST matching element (or null if none).
const firstParagraph = document.querySelector(".text");


console.log(firstParagraph);


// 5. querySelectorAll() -> Uses any CSS selector and returns ALL matching elements as a static NodeList.
const allParagraphs = document.querySelectorAll("p");


console.log(allParagraphs);


// 6. innerText -> Gets or sets only the visible, rendered text inside an element (ignores hidden text and HTML tags).
const element = document.getElementById("content");


console.log(element); // Logs the full HTML element
console.log(element.innerText); // Logs only the visible text inside that element


//7. innerHtml


document.getElementById("contentBtn").addEventListener("click", function(){
    document.getElementById("content").innerHTML ="<b>Welcome to java Script DOM!</b>";
});


//8. textContent
console.log(element.textContent);




//9.value
 document.getElementById("username").addEventListener("input", function(){
    console.log(this.value);
 });


//10. style
document.getElementById("styleBtn").addEventListener("click", function(){
    const box = document.getElementById("box");
    box.style.backgroundColor = "orange";
    box.style.color = "white";
    box.style.fontSize = "25px";
});


// 11. classList.add()
document.getElementById("addClass").addEventListener("click", function() {
    const box = document.getElementById("box");
    box.classList.add("highlight");
});
// classList.remove()
document.getElementById("removeClass").addEventListener("click", function(){
    document.getElementById("box").classList.remove("highlight");
});


//classList.toggle()
document.getElementById("toggleClass").addEventListener("click", function(){
    document.getElementById("box").classList.toggle("active");
});
//classList.contains()
document.getElementById("checkClass").addEventListener("click", function(){
   const result = document.getElementById("box").classList.contains("highlight");
   console.log(result);
})
//15. createElement()
document.getElementById("createBtn").addEventListener("click", function(){
    const newpara = document.createElement("p");
    newpara.textContent = "New Paragaraph Created!";
    document.getElementById("container").appendChild(newpara);
});


//16. appendChild()
document.getElementById("appendBtn").addEventListener("click", function(){
    const container = document.getElementById("container");
    const newElement = document.createElement("h3");
    newElement.textContent = "Added Using Appendchild";
    container.appendChild(newElement);
});
//17. remove an element
document.getElementById("removeChildBtn").addEventListener("click", function(){
  const container = document.getElementById("container");
  const lastElement= countainer.lastElementChild;

  if(lastElement){
    lastElement.remove();
    console.log("Element remove successfully");
  }else{
    console.log("Element not found");
  }
});

//18. message reflection 
document.getElementById("createBtn").addEventListener("click", function(){
  const para =document.getElementById("para");
  const newElement =document.createElement("p");
  newElement.textContent = "created";
  para.appendChild(newElement);
  console.log("created");
});

// addEventListener
const eventBtn = document.getElementById("eventBtn");
 
function showMessage(){
    document.getElementById("eventResult").textContent = "Clicked";
}

eventBtn.addEventListener("click", showMessage);

// removeEventListener
const removeBtn = document.getElementById("removeEvent");

removeBtn.addEventListener("click", function(){
    eventBtn.removeEventListener("click", showMessage);
    document.getElementById("eventResult").textContent = "Waiting for event...";
});

const modeToggle = document.getElementById("modeToggle");

modeToggle.addEventListener("click", function(){
    const isDarkMode = document.body.classList.toggle("dark-mode");
    modeToggle.textContent = isDarkMode ? "Mode: Dark" : "Mode: Light";
    modeToggle.setAttribute("aria-pressed", String(isDarkMode));
});

// ParentElement
const childElement = document.getElementById("child-3");
const parentElement = childElement.parentElement;
console.log(parentElement);

// children
const parent = document.getElementById("parent");
const children = parent.children;
console.log(children);

// firstElementChild
const firstChild = parent.firstElementChild;
console.log(firstChild);

// lastElementChild
const lastChild = parent.lastElementChild;
console.log(lastChild);

// previousElementSibling
const secondChild = document.getElementById("child2");
const previousSibling = secondChild.previousElementSibling;
console.log(previousSibling);

// 