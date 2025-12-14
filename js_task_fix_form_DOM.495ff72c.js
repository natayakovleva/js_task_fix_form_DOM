"use strict";var inputs=document.querySelectorAll("form input");inputs.forEach(function(e){var t=e.name,n=e.id,l=document.createElement("label");l.classList.add("field-label"),l.setAttribute("for",n),l.textContent=t.charAt(0).toUpperCase()+t.slice(1),e.placeholder=l.textContent,e.parentElement.appendChild(l)});
//# sourceMappingURL=js_task_fix_form_DOM.495ff72c.js.map
