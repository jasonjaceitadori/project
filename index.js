// index.js

// Fetching standard DOM nodes to monitor clicks and read active inputs
var idInput = document.getElementById('national-id');
var verifyBtn = document.getElementById('btn-verify');
var idError = document.getElementById('id-error');
var idSection = document.getElementById('id-verification');
var ballotSection = document.getElementById('ballot-box');
var voterWelcome = document.getElementById('voter-welcome');
var submitVoteBtn = document.getElementById('btn-submit-vote');
var ballotSuccess = document.getElementById('ballot-success');

// Event handler determining user access to the voting UI
verifyBtn.addEventListener('click', function() {
  var idValue = idInput.value;
  
  // Strict condition requiring data inputs to be numeric and exactly 8 in length
  if (isNaN(idValue) || idValue.length !== 8) {
    idError.textContent = "Error: Please enter a valid 8-digit ID number.";
    return;
  }

  idError.textContent = "";
  
  verifyBtn.textContent = "Checking ID with IEBC...";
  verifyBtn.disabled = true;

  // Emulating state delay to replicate a server handshake
  setTimeout(function() {
    idSection.style.display = "none";
    ballotSection.style.display = "block";
    
    voterWelcome.innerHTML = "Welcome! ID " + idValue + " is authenticated. Vote for your candidates below:";
    
    // Async execution triggers network retrieval after identity clears
    fetchKenyaData();
      
  }, 1500);
});

// Asynchronous call pulling remote datasets using standardized promises
async function fetchKenyaData() {
  try {
    var response = await fetch('https://vercel.app');
    var data = await response.json();
    
    // Extracts keys from key-value pairs inside the raw JSON payload
    var countyNamesArray = Object.keys(data);
    
    // Manually slicing array indexes to fit design constraints
    var firstCounty = countyNamesArray;
    var secondCounty = countyNamesArray;
    var thirdCounty = countyNamesArray;
    
    // Constructing physical DOM nodes purely from background string outputs
    var myApiParagraph = document.createElement('p');
    myApiParagraph.innerHTML = "<b>Live Data Connected:</b> Voting systems ready for " + firstCounty + ", " + secondCounty + ", and " + thirdCounty + ".";
    myApiParagraph.style.color = "green";
    myApiParagraph.style.marginTop = "10px";
    
    voterWelcome.parentNode.insertBefore(myApiParagraph, voterWelcome.nextSibling);
  } catch (error) {
    console.log("Something went wrong with the API website.");
  }
}

// Handler concluding the voting flow and outputting the submission trace
submitVoteBtn.addEventListener('click', function() {
  
  submitVoteBtn.textContent = "Submitting your votes...";
  submitVoteBtn.disabled = true;

  setTimeout(function() {
    submitVoteBtn.style.display = "none";
    
    ballotSuccess.style.display = "block";
    // Displays custom message before transitioning back to the main view
    ballotSuccess.textContent = "Kura yako haki yako! 🗳️🇰🇪 Returning to main page...";
    
    // Timer fires after 3 seconds to push the voter back to the starting lock screen
    setTimeout(function() {
      // Clear inputs and resets the state machines back to default
      idInput.value = "";
      verifyBtn.textContent = "Verify Identity";
      verifyBtn.disabled = false;
      submitVoteBtn.textContent = "Submit All Votes";
      submitVoteBtn.style.display = "block";
      
      // Clears the checked radio bubbles
      var radios = document.querySelectorAll('input[type="radio"]');
      for (var i = 0; i < radios.length; i++) {
        radios[i].checked = false;
      }
      
      // Hides the active ballot grid and restores the ID screen
      ballotSuccess.style.display = "none";
      ballotSuccess.classList.add('hidden');
      ballotSection.style.display = "none";
      ballotSection.classList.add('hidden');
      
      idSection.style.display = "block";
      idSection.classList.remove('hidden');
    }, 3000);
    
  }, 2000);
});
