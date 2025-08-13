
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
  import { getAuth ,GoogleAuthProvider ,signInWithPopup } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDzlDgZpVZ9mxPsH2Jou_ULpmN48sR8vBE",
    authDomain: "login-c97a5.firebaseapp.com",
    projectId: "login-c97a5",
    storageBucket: "login-c97a5.firebasestorage.app",
    messagingSenderId: "605807176421",
    appId: "1:605807176421:web:f06c89a5f6cbc94b8c820c",
    measurementId: "G-WVF8DBFTEH"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  auth.languageCode = 'en';


  const provider = new GoogleAuthProvider();

  const googleLogin = document.getElementById("google-login-btn");
  googleLogin.addEventListener("click", function(){

   signInWithPopup(auth, provider)
  .then((result) => {
    const user = result.user;
    localStorage.setItem("userName", user.displayName);
    localStorage.setItem("userEmail", user.email);
    localStorage.setItem("userPhoto", user.photoURL);

    window.location.href = "logged.html";
  }).catch((error) => {
 
    const errorCode = error.code;
    const errorMessage = error.message;
  
    
  });
  })

  function updateUserProfile(user){
    const userName=user.displayName;
    const userEmail=user.email;
    const userProfilePicture=user.photoURL;

    document.getElementById("userName").textContent=userName;
    document.getElementById("userEmail").textContent=userEmail;
    document.getElementById("userProfilePicture").src=userProfilePicture
  }
  
  

