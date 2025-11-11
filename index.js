/*
 * Write your client-side JS code in this file. Don't forget to include your
 * name and @oregonstate.edu email address below.
 *
 * Name: Meet PramodBhai Solanki
 * Email: solankim@oregonstate.edu
 */

// Global array to store all post DOM elements for re-filtering
let allPosts = [];

window.addEventListener('DOMContentLoaded', function () {

  const initialPosts = document.querySelectorAll('.post');
  initialPosts.forEach(post => allPosts.push(post));

  const sellButton = document.getElementById('sell-something-button');
  const modalClose = document.getElementById('modal-close');
  const modalCancel = document.getElementById('modal-cancel');
  const modalAccept = document.getElementById('modal-accept');
  const filterUpdate = document.getElementById('filter-update-button');

  sellButton.addEventListener('click', showModal);
  modalClose.addEventListener('click', hideAndClearModal);
  modalCancel.addEventListener('click', hideAndClearModal);
  modalAccept.addEventListener('click', handleModalAccept);
  filterUpdate.addEventListener('click', applyFilters);
});

function showModal() {
  document.getElementById('modal-backdrop').classList.remove('hidden');
  document.getElementById('sell-something-modal').classList.remove('hidden');
}

function clearModalInput() {
  document.getElementById('post-text-input').value = '';
  document.getElementById('post-photo-input').value = '';
  document.getElementById('post-price-input').value = '';
  document.getElementById('post-city-input').value = '';
  document.getElementById('post-condition-new').checked = true;
}

function hideAndClearModal() {
  document.getElementById('modal-backdrop').classList.add('hidden');
  document.getElementById('sell-something-modal').classList.add('hidden');
  clearModalInput();
}

function createNewPostElement(text, price, city, condition, photoURL) {

  const postDiv = document.createElement('div');
  postDiv.classList.add('post');
  postDiv.setAttribute('data-price', price);
  postDiv.setAttribute('data-city', city);
  postDiv.setAttribute('data-condition', condition);

  const postContents = document.createElement('div');
  postContents.classList.add('post-contents');

  const imageContainer = document.createElement('div');
  imageContainer.classList.add('post-image-container');
  const image = document.createElement('img');
  image.src = photoURL;
  image.alt = text;
  imageContainer.appendChild(image);

  const infoContainer = document.createElement('div');
  infoContainer.classList.add('post-info-container');

  const titleLink = document.createElement('a');
  titleLink.href = "#";
  titleLink.classList.add('post-title');
  titleLink.textContent = text;

  const priceSpan = document.createElement('span');
  priceSpan.classList.add('post-price');
  priceSpan.textContent = '$' + price;

  const citySpan = document.createElement('span');
  citySpan.classList.add('post-city');
  citySpan.textContent = `(${city})`;

  infoContainer.appendChild(titleLink);
  infoContainer.appendChild(priceSpan);
  infoContainer.appendChild(citySpan);

  postContents.appendChild(imageContainer);
  postContents.appendChild(infoContainer);
  postDiv.appendChild(postContents);

  return postDiv;
}

function handleModalAccept() {

  const text = document.getElementById('post-text-input').value.trim();
  const photoURL = document.getElementById('post-photo-input').value.trim();
  const price = document.getElementById('post-price-input').value.trim();
  const city = document.getElementById('post-city-input').value.trim();
  const conditionInput = document.querySelector('input[name="post-condition"]:checked');

  if (!text || !photoURL || !price || !city || !conditionInput) {
    alert("You must specify a value for all of the fields.");
    return;
  }

  addNewCityToFilter(city);

  const newPost = createNewPostElement(text, price, city, conditionInput.value, photoURL);
  document.getElementById('posts').appendChild(newPost);
  allPosts.push(newPost);

  hideAndClearModal();
}

function getFilterValues() {
  return {
    text: document.getElementById('filter-text').value.trim().toLowerCase(),
    minPrice: parseFloat(document.getElementById('filter-min-price').value),
    maxPrice: parseFloat(document.getElementById('filter-max-price').value),
    city: document.getElementById('filter-city').value.toLowerCase(),
    conditions: Array.from(document.querySelectorAll('input[name="filter-condition"]:checked'))
      .map(cb => cb.value.toLowerCase())
  };
}

function clearPostsFromDOM() {
  const container = document.getElementById('posts');
  while (container.firstChild) {
    container.removeChild(container.firstChild);
  }
}

function applyFilters() {

  const filters = getFilterValues();
  clearPostsFromDOM();

  const matchingPosts = allPosts.filter(post => {

    const postTitle = post.querySelector('.post-title').textContent.toLowerCase();
    const postPrice = parseFloat(post.getAttribute('data-price'));
    const postCity = post.getAttribute('data-city').toLowerCase();
    const postCondition = post.getAttribute('data-condition').toLowerCase();

    if (filters.text && !postTitle.includes(filters.text)) return false;
    if (!isNaN(filters.minPrice) && postPrice < filters.minPrice) return false;
    if (!isNaN(filters.maxPrice) && postPrice > filters.maxPrice) return false;
    if (filters.city && postCity !== filters.city) return false;
    if (filters.conditions.length > 0 && !filters.conditions.includes(postCondition)) return false;

    return true;
  });

  const container = document.getElementById('posts');
  matchingPosts.forEach(post => container.appendChild(post));
}

function addNewCityToFilter(city) {

  const cityLower = city.toLowerCase();
  const dropdown = document.getElementById('filter-city');

  let exists = false;
  Array.from(dropdown.options).forEach(opt => {
    if (opt.value.toLowerCase() === cityLower) exists = true;
  });

  if (!exists) {
    const newOption = document.createElement('option');
    newOption.value = cityLower;
    newOption.textContent = city;
    dropdown.appendChild(newOption);
  }
}
