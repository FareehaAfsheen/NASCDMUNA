const toggleBtn = document.querySelector('.chatbot-toggle');
const chatWindow = document.querySelector('.chatbot-window');
toggleBtn.addEventListener('click', function() {
  if (chatWindow.style.display === "block"){
    chatWindow.style.display = "none"
  }
  else{
    chatWindow.style.display = "block"
  }
});
const questions = document.querySelectorAll('.faq-item button');

questions.forEach(function(button) {
  button.addEventListener('click', function() {
    if (button.nextElementSibling.style.display === "block"){
        button.nextElementSibling.style.display = "none"
    }
    else{
        button.nextElementSibling.style.display = "block"
    }
  });
});
const closeBtn = document.querySelector('.chatbot-close');
    closeBtn.addEventListener('click', function() {
    chatWindow.style.display = "none"

})