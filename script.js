 function newItem() {
        let value = document.getElementById("screen").value;

        let li = document.createElement("li");

        let textSpan = document.createElement("span");
        textSpan.textContent = value;

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.style.marginLeft = "10px";
        editBtn.onclick = function () {
            let newText = prompt("  Edit Your Task:", textSpan.textContent);
            if (newText !== null && newText.trim() !== "") {
                textSpan.textContent = newText;
            }
        };

 
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.style.marginLeft = "10px";
        deleteBtn.onclick = function () {
            li.remove();
        };

   
        li.appendChild(textSpan);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

    
        document.getElementById("list").appendChild(li);

    
        document.getElementById("screen").value = "";
    }