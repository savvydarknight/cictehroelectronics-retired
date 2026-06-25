"use strict";

document.addEventListener("DOMContentLoaded", function () {
  // Main product image, gallery, and color selection functionality
  var mainProductImage = document.querySelector(".image__slider__section img");
  var colorButtons = document.querySelectorAll(".color__options__buttons button");
  var galleryImages = document.querySelectorAll(".image__galley ol img");

  var setActiveByIndex = function setActiveByIndex(index) {
    colorButtons.forEach(function (btn) {
      return btn.classList.remove("active");
    });
    galleryImages.forEach(function (img) {
      return img.classList.remove("active");
    });
    colorButtons[index].classList.add("active");
    galleryImages[index].classList.add("active");
    mainProductImage.src = galleryImages[index].src;
  };

  setActiveByIndex(0); // Initial setup

  colorButtons.forEach(function (button, index) {
    button.addEventListener("click", function () {
      return setActiveByIndex(index);
    });
  });
  galleryImages.forEach(function (image, index) {
    image.addEventListener("click", function () {
      return setActiveByIndex(index);
    });
    image.addEventListener("mouseover", function () {
      return setActiveByIndex(index);
    });
  }); // Storage and color selection displays

  var storageChosenElement = document.querySelector('.storage-option-chosen');
  var colorChosenElement = document.querySelector('.color-option-chosen');
  var memoryCapacityElement = document.querySelector('.memory-capacity');

  var updateChosenDisplay = function updateChosenDisplay() {
    var activeStorageButton = document.querySelector('.storage__options__buttons button.active');
    var activeColorButton = document.querySelector('.color__options__buttons button.active');

    if (activeStorageButton && storageChosenElement) {
      var storageText = activeStorageButton.textContent.trim();
      var storageCapacity = storageText.split('/')[1];
      storageChosenElement.textContent = "".concat(storageText, "GB");
      memoryCapacityElement.textContent = storageCapacity + 'GB';
    }

    if (activeColorButton && colorChosenElement) {
      colorChosenElement.textContent = activeColorButton.textContent.trim();
    }
  };

  colorButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      colorButtons.forEach(function (btn) {
        return btn.classList.remove('active');
      });
      button.classList.add('active');
      updateChosenDisplay();
    });
  });
  document.querySelectorAll('.storage__options__buttons button').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('.storage__options__buttons button').forEach(function (btn) {
        return btn.classList.remove('active');
      });
      button.classList.add('active');
      updateChosenDisplay();
    });
  });
  updateChosenDisplay();
});