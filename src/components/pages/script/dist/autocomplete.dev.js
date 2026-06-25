"use strict";

document.addEventListener("DOMContentLoaded", function () {
  var availableKeywords = ['Apple', 'iPhones', 'Smartphones', 'Samsung', 'Oppo', 'Xiaomi Redmi', 'Xiaomi', 'Xiaomi Smartphones', 'TVs', 'Sound Bars'];
  var resultBox = document.querySelector(".result-box");
  var inputBox = document.getElementById("input-box");
  /* inputBox.onkeyup = function(){
      let result = [];
      let input = inputBox.value;
      if(input.length){
          result = availableKeywords.filter((keyword)=>{
              return keyword.toLowerCase().includes(input.toLowerCase());
          });
          console.log(result);
      }
      
      display(result);
      if(!result.length){
          resultBox.innerHTML = '';
      }
  }
   */

  function display(result) {
    var content = result.map(function (list) {
      return "<li onclick=selectInput(this)>" + list + "</li>";
    });
    resultBox.innerHTML = "<ul>" + content.join('') + "</ul>";
  }

  function selectInput(list) {
    inputBox.value = list.innerHTML;
    resultBox.innerHTML = '';
  }
});