import { initializeApp }  from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js';
import { getAuth, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js';


const firebaseApp = initializeApp({
 apiKey: "AIzaSyD_rUqRn5nCfuRjfEdkooNlDEBFDY1U1pc",
    authDomain: "tutorial-firebase-a6ccc.firebaseapp.com",
    projectId: "tutorial-firebase-a6ccc",
    storageBucket: "tutorial-firebase-a6ccc.firebasestorage.app",
    messagingSenderId: "739522206390",
    appId: "1:739522206390:web:45615a7ca07c70c798a417"

});
const auth = getAuth(firebaseApp);
onAuthStateChanged(auth, user => {
 if(user !== null){
  console.log('logged in!');
 }else {
  console.log('No user');
 }
});