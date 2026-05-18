const authModal = document.getElementById('authModal');

const loginForm = document.getElementById('loginForm');

const signupForm = document.getElementById('signupForm');

const loginTab = document.getElementById('loginTab');

const signupTab = document.getElementById('signupTab');


// OPEN MODAL

document.querySelectorAll('.primary').forEach(btn => {

  btn.addEventListener('click', function(e){

    e.preventDefault();

    authModal.style.display = 'flex';

  });

});


// CLOSE MODAL

function closeModal(){

  authModal.style.display = 'none';

}


// SHOW LOGIN

function showLogin(){

  loginForm.classList.remove('hidden');

  signupForm.classList.add('hidden');

  loginTab.classList.add('active');

  signupTab.classList.remove('active');

}


// SHOW SIGNUP

function showSignup(){

  signupForm.classList.remove('hidden');

  loginForm.classList.add('hidden');

  signupTab.classList.add('active');

  loginTab.classList.remove('active');

}


// LOGIN

loginForm.addEventListener('submit', function(e){

  e.preventDefault();

  alert('Login Successful!');

  closeModal();

});


// SIGNUP

signupForm.addEventListener('submit', function(e){

  e.preventDefault();

  alert('Account Created Successfully!');

  closeModal();

});


// CLOSE OUTSIDE

window.onclick = function(e){

  if(e.target === authModal){

    closeModal();

  }

}
// SHOW DIFFERENT SECTIONS

function showSection(sectionId){

  // hide all sections

  document.querySelectorAll('.page-section')
  .forEach(section => {

    section.style.display = 'none';

  });

  // show selected section

  document.getElementById(sectionId)
  .style.display = 'block';

}