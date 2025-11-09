// FLAMES Game Logic with Enhanced UI Effects
function calculateFlames() {
  console.log('calculateFlames function called');
  
  // Get input values and validate
  const name1Input = document.getElementById("name1");
  const name2Input = document.getElementById("name2");
  const resultContainer = document.getElementById("result-container");
  const resultText = document.getElementById("result");
  const resultEmoji = document.getElementById("result-emoji");
  
  console.log('Elements found:', { name1Input, name2Input, resultContainer, resultText, resultEmoji });
  
  if (!name1Input || !name2Input) {
    console.error('Input elements not found');
    return;
  }
  
  let name1 = name1Input.value.trim().toLowerCase().replace(/\s/g,'');
  let name2 = name2Input.value.trim().toLowerCase().replace(/\s/g,'');
  
  console.log('Input values:', { name1, name2 });
  
  // Validation
  if (!name1 || !name2) {
    showError("Please enter both names! 💕");
    return;
  }
  
  if (name1.length < 2 || name2.length < 2) {
    showError("Names should be at least 2 characters long! 🤗");
    return;
  }
  
  // Add loading animation
  showLoading();
  
  // Delay calculation for dramatic effect
  setTimeout(() => {
    // FLAMES Algorithm
    const originalName1 = name1;
    const originalName2 = name2;
    
    // Remove common characters
    for (let i = 0; i < originalName1.length; i++) {
      let ch = originalName1[i];
      if (name2.includes(ch)) {
        name1 = name1.replace(ch, '');
        name2 = name2.replace(ch, '');
      }
    }
    
    let count = name1.length + name2.length;
    let flames = ['F', 'L', 'A', 'M', 'E', 'S'];
    let index = 0;
    
    // FLAMES elimination process
    while (flames.length > 1) {
      index = (index + count - 1) % flames.length;
      flames.splice(index, 1);
      if (index >= flames.length) {
        index = 0;
      }
    }
    
    // Result mapping with detailed descriptions
    const resultMap = {
      'F': {
        title: 'Friends Forever! 👫',
        description: 'You two are meant to be best friends! Your bond is strong and trustworthy.',
        emoji: '🤝',
        color: '#4CAF50'
      },
      'L': {
        title: 'True Love! 💕',
        description: 'Congratulations! You are destined for a romantic love story.',
        emoji: '💖',
        color: '#E91E63'
      },
      'A': {
        title: 'Deep Affection! 🥰',
        description: 'There\'s a special affection between you two that could bloom into something beautiful.',
        emoji: '💝',
        color: '#FF5722'
      },
      'M': {
        title: 'Marriage Bound! 💍',
        description: 'Wedding bells are in your future! You are perfect marriage partners.',
        emoji: '👰‍♀️',
        color: '#9C27B0'
      },
      'E': {
        title: 'Friendly Enemies! 😤',
        description: 'You might clash sometimes, but there\'s underlying respect and attraction.',
        emoji: '⚔️',
        color: '#FF9800'
      },
      'S': {
        title: 'Like Siblings! 👨‍👩‍👧‍👦',
        description: 'You have a protective, family-like bond that\'s special and caring.',
        emoji: '👫',
        color: '#00BCD4'
      }
    };
    
    const result = resultMap[flames[0]];
    showResult(result);
    
    // Add celebration effect for positive results
    if (['L', 'M', 'A'].includes(flames[0])) {
      createCelebrationEffect();
    }
    
  }, 1500);
}

// Show loading animation
function showLoading() {
  const resultContainer = document.getElementById("result-container");
  const resultText = document.getElementById("result");
  const resultEmoji = document.getElementById("result-emoji");
  
  resultContainer.classList.add("show");
  resultText.innerHTML = "✨ Calculating your destiny... ✨";
  resultText.style.background = "linear-gradient(45deg, #667eea, #764ba2)";
  resultEmoji.innerHTML = "🔮";
  
  // Add pulse animation
  resultText.style.animation = "pulse 1s ease-in-out infinite";
}

// Show error message
function showError(message) {
  const resultContainer = document.getElementById("result-container");
  const resultText = document.getElementById("result");
  const resultEmoji = document.getElementById("result-emoji");
  
  resultContainer.classList.add("show");
  resultText.innerHTML = message;
  resultText.style.background = "linear-gradient(45deg, #ff7b7b, #ff6b6b)";
  resultEmoji.innerHTML = "😅";
  
  // Shake animation for errors
  resultText.style.animation = "shake 0.5s ease-in-out";
  
  // Auto hide after 3 seconds
  setTimeout(() => {
    resultContainer.classList.remove("show");
  }, 3000);
}

// Show final result with enhanced styling
function showResult(result) {
  const resultContainer = document.getElementById("result-container");
  const resultText = document.getElementById("result");
  const resultEmoji = document.getElementById("result-emoji");
  
  resultText.innerHTML = `
    <div style="font-size: 1.5rem; margin-bottom: 10px;">${result.title}</div>
    <div style="font-size: 1rem; font-weight: 400; opacity: 0.9;">${result.description}</div>
  `;
  
  resultText.style.background = `linear-gradient(45deg, ${result.color}, ${result.color}aa)`;
  resultText.style.animation = "glow 2s ease-in-out infinite alternate";
  resultEmoji.innerHTML = result.emoji;
  
  // Trigger confetti or sparkles
  setTimeout(() => {
    addSparkleEffect();
  }, 500);
}

// Create celebration effect for love/marriage results
function createCelebrationEffect() {
  // Create floating hearts
  for (let i = 0; i < 10; i++) {
    setTimeout(() => {
      createFloatingHeart();
    }, i * 200);
  }
}

// Create individual floating heart
function createFloatingHeart() {
  const heart = document.createElement('div');
  heart.innerHTML = '💖';
  heart.style.cssText = `
    position: fixed;
    left: ${Math.random() * window.innerWidth}px;
    top: ${window.innerHeight + 50}px;
    font-size: ${Math.random() * 20 + 15}px;
    animation: floatUp 3s linear forwards;
    pointer-events: none;
    z-index: 1000;
  `;
  
  document.body.appendChild(heart);
  
  // Remove heart after animation
  setTimeout(() => {
    if (heart.parentNode) {
      heart.parentNode.removeChild(heart);
    }
  }, 3000);
}

// Add sparkle effect around result
function addSparkleEffect() {
  const resultContainer = document.getElementById("result-container");
  const sparkles = ['✨', '🌟', '💫', '⭐'];
  
  for (let i = 0; i < 8; i++) {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = sparkles[Math.floor(Math.random() * sparkles.length)];
    sparkle.style.cssText = `
      position: absolute;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      font-size: 1.5rem;
      animation: sparkle 1.5s ease-out forwards;
      pointer-events: none;
    `;
    
    resultContainer.style.position = 'relative';
    resultContainer.appendChild(sparkle);
    
    // Remove sparkle after animation
    setTimeout(() => {
      if (sparkle.parentNode) {
        sparkle.parentNode.removeChild(sparkle);
      }
    }, 1500);
  }
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }
  
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-10px); }
    75% { transform: translateX(10px); }
  }
  
  @keyframes floatUp {
    0% {
      transform: translateY(0) rotate(0deg);
      opacity: 1;
    }
    100% {
      transform: translateY(-100vh) rotate(360deg);
      opacity: 0;
    }
  }
  
  @keyframes sparkle {
    0% {
      transform: scale(0) rotate(0deg);
      opacity: 1;
    }
    50% {
      transform: scale(1.5) rotate(180deg);
      opacity: 1;
    }
    100% {
      transform: scale(0) rotate(360deg);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Add enter key functionality
document.addEventListener('DOMContentLoaded', function() {
  const name1Input = document.getElementById('name1');
  const name2Input = document.getElementById('name2');
  
  name1Input.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      name2Input.focus();
    }
  });
  
  name2Input.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      calculateFlames();
    }
  });
  
  // Clear result when typing
  name1Input.addEventListener('input', clearResult);
  name2Input.addEventListener('input', clearResult);
});

// Clear previous result
function clearResult() {
  const resultContainer = document.getElementById("result-container");
  resultContainer.classList.remove("show");
}

// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC0_tLyLjRZ8jKJNfNAuQUF7MRKMlyca4E",
  authDomain: "eesha-690f3.firebaseapp.com",
  projectId: "eesha-690f3",
  storageBucket: "eesha-690f3.firebasestorage.app",
  messagingSenderId: "46152517761",
  appId: "1:46152517761:web:9efd52459a6de9a6f6e580",
  measurementId: "G-064JS4SLDT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

// Log successful Firebase initialization
console.log('🔥 Firebase initialized successfully with SDK v12.5.0');
console.log('📊 Analytics enabled');
console.log('🔐 Authentication ready');

// Authentication State Management
let currentUser = null;

// Check auth state on page load
document.addEventListener('DOMContentLoaded', function() {
  // Set up Firebase auth state listener
  onAuthStateChanged(auth, (user) => {
    if (user) {
      currentUser = user;
      showGamePage();
      document.getElementById('user-email').textContent = user.email;
    } else {
      currentUser = null;
      showLandingPage();
    }
  });
  
  // Set up form listeners
  setupAuthForms();
  
  // Set up game form listeners
  setupGameListeners();
  
  console.log('Firebase Authentication system initialized');
});

function setupAuthForms() {
  // Login form
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;
      
      // Basic validation
      if (!email || !password) {
        showMessage('Please fill in all fields!', 'error');
        return;
      }
      
      // Firebase login
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        showMessage('Login successful! 💖', 'success');
        // onAuthStateChanged will handle the page transition
      } catch (error) {
        console.error('Login error:', error);
        let errorMessage = 'Login failed. Please try again.';
        
        // Handle specific Firebase auth errors
        switch (error.code) {
          case 'auth/user-not-found':
            errorMessage = 'No account found with this email.';
            break;
          case 'auth/wrong-password':
            errorMessage = 'Incorrect password.';
            break;
          case 'auth/invalid-email':
            errorMessage = 'Invalid email address.';
            break;
          case 'auth/too-many-requests':
            errorMessage = 'Too many failed attempts. Please try again later.';
            break;
          default:
            errorMessage = error.message;
        }
        
        showMessage(errorMessage, 'error');
      }
    });
  }
  
  // Signup form
  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('signup-email').value;
      const password = document.getElementById('signup-password').value;
      const confirmPassword = document.getElementById('confirm-password').value;
      
      // Validation
      if (!email || !password || !confirmPassword) {
        showMessage('Please fill in all fields!', 'error');
        return;
      }
      
      if (password !== confirmPassword) {
        showMessage('Passwords do not match!', 'error');
        return;
      }
      
      if (password.length < 6) {
        showMessage('Password should be at least 6 characters long!', 'error');
        return;
      }
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showMessage('Please enter a valid email address!', 'error');
        return;
      }
      
      // Firebase signup
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        showMessage('Account created successfully! 💖', 'success');
        // onAuthStateChanged will handle the page transition
      } catch (error) {
        console.error('Signup error:', error);
        let errorMessage = 'Signup failed. Please try again.';
        
        // Handle specific Firebase auth errors
        switch (error.code) {
          case 'auth/email-already-in-use':
            errorMessage = 'An account with this email already exists.';
            break;
          case 'auth/invalid-email':
            errorMessage = 'Invalid email address.';
            break;
          case 'auth/weak-password':
            errorMessage = 'Password is too weak. Please choose a stronger password.';
            break;
          default:
            errorMessage = error.message;
        }
        
        showMessage(errorMessage, 'error');
      }
    });
  }
}

function setupGameListeners() {
  // Add event listener to the check relationship button as backup
  const checkBtn = document.querySelector('.check-btn');
  if (checkBtn) {
    checkBtn.addEventListener('click', function(e) {
      e.preventDefault();
      calculateFlames();
    });
  }
  
  // Add enter key functionality for name inputs
  const name1Input = document.getElementById('name1');
  const name2Input = document.getElementById('name2');
  
  if (name1Input) {
    name1Input.addEventListener('keypress', function(e) {
      if (e.key === 'Enter' && name2Input) {
        name2Input.focus();
      }
    });
  }
  
  if (name2Input) {
    name2Input.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        calculateFlames();
      }
    });
  }
  
  // Clear result when typing
  if (name1Input) name1Input.addEventListener('input', clearResult);
  if (name2Input) name2Input.addEventListener('input', clearResult);
}

// Tab switching function
function switchTab(tab) {
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const tabBtns = document.querySelectorAll('.tab-btn');
  
  // Clear any previous messages
  const messageEl = document.getElementById('auth-message');
  if (messageEl) {
    messageEl.style.display = 'none';
  }
  
  // Remove active class from all tabs and forms
  tabBtns.forEach(btn => btn.classList.remove('active'));
  loginForm.classList.remove('active');
  signupForm.classList.remove('active');
  
  // Add active class to selected tab
  if (tab === 'login') {
    tabBtns[0].classList.add('active');
    loginForm.classList.add('active');
    // Clear login form
    document.getElementById('login-email').value = '';
    document.getElementById('login-password').value = '';
  } else if (tab === 'signup') {
    tabBtns[1].classList.add('active');
    signupForm.classList.add('active');
    // Clear signup form
    document.getElementById('signup-email').value = '';
    document.getElementById('signup-password').value = '';
    document.getElementById('confirm-password').value = '';
  }
}

// Logout function
async function logout() {
  try {
    await signOut(auth);
    clearResult();
    document.getElementById('name1').value = '';
    document.getElementById('name2').value = '';
    
    // Clear auth forms
    document.getElementById('login-email').value = '';
    document.getElementById('login-password').value = '';
    document.getElementById('signup-email').value = '';
    document.getElementById('signup-password').value = '';
    document.getElementById('confirm-password').value = '';
    
    // Switch back to login tab
    switchTab('login');
    
    showMessage('Logged out successfully!', 'success');
    // onAuthStateChanged will handle the page transition
  } catch (error) {
    console.error('Logout error:', error);
    showMessage('Logout failed: ' + error.message, 'error');
  }
}

// Show message function
function showMessage(message, type) {
  const messageEl = document.getElementById('auth-message');
  if (messageEl) {
    messageEl.textContent = message;
    messageEl.className = `auth-message ${type}`;
    messageEl.style.display = 'block';
    
    setTimeout(() => {
      messageEl.style.display = 'none';
    }, 4000);
  }
}

// Page Navigation Functions
function showGamePage() {
  const landingPage = document.getElementById('landing-page');
  const gamePage = document.getElementById('game-page');
  
  landingPage.classList.add('hidden');
  gamePage.classList.remove('hidden');
}

function showLandingPage() {
  const landingPage = document.getElementById('landing-page');
  const gamePage = document.getElementById('game-page');
  
  gamePage.classList.add('hidden');
  landingPage.classList.remove('hidden');
}

// Make functions available globally
window.switchTab = switchTab;
window.logout = logout;
window.calculateFlames = calculateFlames;

// Add some fun random facts about FLAMES
const funFacts = [
  "FLAMES originated as a playground game in schools! 🏫",
  "The game has been entertaining people for decades! ⏰",
  "Some say FLAMES can predict real compatibility! 🔮",
  "Each letter represents a different type of relationship! 💕",
  "The algorithm is based on name letter elimination! 🔤"
];

// Enhanced page load animations
window.addEventListener('load', function() {
  console.log(`Fun Fact: ${funFacts[Math.floor(Math.random() * funFacts.length)]}`);
  
  // Add staggered animations to landing page elements
  setTimeout(() => {
    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach((item, index) => {
      item.style.animationDelay = `${0.4 + index * 0.2}s`;
    });
  }, 100);
});

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
  // ESC key to go back to home
  if (e.key === 'Escape') {
    const gamePage = document.getElementById('game-page');
    if (!gamePage.classList.contains('hidden')) {
      goHome();
    }
  }
  
  // Enter key to start game from landing page
  if (e.key === 'Enter') {
    const landingPage = document.getElementById('landing-page');
    if (!landingPage.classList.contains('hidden')) {
      startGame();
    }
  }
});
