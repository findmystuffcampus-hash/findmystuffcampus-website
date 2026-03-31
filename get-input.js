// Database of lost items
const lostItemsDatabase = {
  studentCards: [
    { studentNumber: '225232367', name: 'B RAPHIRI', location: '@Safe Keeping UJ' },
    { studentNumber: '225123456', name: 'JOHN SMITH', location: '@Safe Keeping UJ' },
    { studentNumber: '225654789', name: 'AMARA OKONKWO', location: '@Safe Keeping UJ' },
    { studentNumber: '225987321', name: 'LEBO MTHEMBU', location: '@Safe Keeping UJ' },
    { studentNumber: '225456789', name: 'GRACE PARK', location: '@Safe Keeping UJ' }
  ],
  idCards: [
    { idNumber: '8505015013089', name: 'ANDREW JOHNSON', location: '@Safe Keeping UJ' },
    { idNumber: '9201011234567', name: 'THANDI DLAMINI', location: '@Safe Keeping UJ' },
    { idNumber: '8808125678901', name: 'CARLOS MENDEZ', location: '@Safe Keeping UJ' },
    { idNumber: '7905019876543', name: 'PRIYA PATEL', location: '@Safe Keeping UJ' }
  ],
  bankCards: [
    { cardNumber: '4309123456784321', bankName: 'Discovery', holderName: 'DAVID BROWN', location: '@Safe Keeping UJ' },
    { cardNumber: '5425233010063042', bankName: 'FNB', holderName: 'SUSAN WILLIAMS', location: '@Safe Keeping UJ' },
    { cardNumber: '3782822463100005', bankName: 'Standard Bank', holderName: 'MICHAEL CHEN', location: '@Safe Keeping UJ' },
    { cardNumber: '6011111111111117', bankName: 'Capitec', holderName: 'NTOMBIFUTHI KHUMALO', location: '@Safe Keeping UJ' }
  ],
  otherItems: [
    { description: 'CD 27', location: '@Safe Keeping UJ APK' },
    { description: 'Samsung Galaxy S22', location: '@Safe Keeping UJ' },
    { description: 'Apple AirPods Pro', location: '@Safe Keeping UJ' },
    { description: 'Sony WH-1000XM5 Headphones', location: '@Safe Keeping UJ' },
    { description: 'Car Keys Hyundai', location: '@Safe Keeping UJ APK' },
    { description: 'House Keys Set', location: '@Safe Keeping UJ' },
    { description: 'Prescription Glasses', location: '@Safe Keeping UJ' },
    { description: 'Blue Backpack', location: '@Safe Keeping UJ' },
    { description: 'Black Wallet', location: '@Safe Keeping UJ' }
  ]
};

// Display result message
function displayResult(found, message) {
  const resultDiv = document.getElementById('search-result');
  if (!resultDiv) {
    console.error('search-result element not found');
    alert(message);
    return;
  }
  
  resultDiv.textContent = message;
  
  if (found) {
    resultDiv.className = 'result-message result-found';
  } else {
    resultDiv.className = 'result-message result-not-found';
  }
  
  resultDiv.style.display = 'block';
  resultDiv.style.marginTop = '10px';
  resultDiv.style.marginBottom = '20px';
  resultDiv.style.padding = '15px';
  resultDiv.style.borderRadius = '8px';
  resultDiv.style.textAlign = 'center';
  resultDiv.style.fontWeight = '500';
  resultDiv.style.maxWidth = '600px';
  resultDiv.style.margin = '10px auto 20px auto';
  
  // Auto-hide after 6 seconds
  setTimeout(() => {
    resultDiv.style.display = 'none';
  }, 6000);
}

// Search for student card
function searchStudentCard() {
  const studentNumber = document.getElementById('searchstdNo.').value.trim();
  
  if (!studentNumber) {
    alert('Please enter a student number');
    return;
  }
  
  const db = loadDatabase();
  const found = db.studentCards.find(card => card.studentNumber === studentNumber);
  
  if (found) {
    displayResult(true, `✓ Student Card Found! Name: ${found.name} | Location: ${found.location}`);
  } else {
    displayResult(false, `✗ Student Card Not Found. No card found for student number: ${studentNumber}`);
  }
}

// Search for ID card
function searchidCard() {
  const idNumber = document.getElementById('searchidNo.').value.trim();
  
  if (!idNumber) {
    alert('Please enter an ID number');
    return;
  }
  
  const db = loadDatabase();
  const found = db.idCards.find(card => card.idNumber === idNumber);
  
  if (found) {
    displayResult(true, `✓ ID Card Found! Name: ${found.name} | Location: ${found.location}`);
  } else {
    displayResult(false, `✗ ID Card Not Found. No card found for ID number: ${idNumber}`);
  }
}

// Search for bank card
function searchBankCard() {
  const cardNumber = document.getElementById('searchCardNo.').value.trim();
  const bankName = document.getElementById('searchBankName').value.trim();
  
  if (!cardNumber && !bankName) {
    alert('Please enter a card number or bank name');
    return;
  }
  
  const db = loadDatabase();
  let found;
  
  if (cardNumber && bankName) {
    // Search by both
    found = db.bankCards.find(card => 
      card.cardNumber === cardNumber && card.bankName.toLowerCase() === bankName.toLowerCase()
    );
  } else if (cardNumber) {
    // Search by card number only
    found = db.bankCards.find(card => card.cardNumber === cardNumber);
  } else {
    // Search by bank name only
    found = db.bankCards.find(card => 
      card.bankName.toLowerCase() === bankName.toLowerCase()
    );
  }
  
  if (found) {
    displayResult(true, `✓ Bank Card Found! Bank: ${found.bankName} | Card: ${found.cardNumber.slice(-4).padStart(found.cardNumber.length, '*')} | Location: ${found.location}`);
  } else {
    displayResult(false, `✗ Bank Card Not Found. No card found matching your search criteria.`);
  }
}

// Search for other items
function searchotherItems() {
  const itemDescription = document.getElementById('searchInput').value.trim().toLowerCase();
  
  if (!itemDescription) {
    alert('Please enter an item description');
    return;
  }
  
  const db = loadDatabase();
  const found = db.otherItems.find(item => 
    item.description.toLowerCase().includes(itemDescription) || 
    itemDescription.includes(item.description.toLowerCase())
  );
  
  if (found) {
    displayResult(true, `✓ Item Found! Item: ${found.description} | Location: ${found.location}`);
  } else {
    displayResult(false, `✗ Item Not Found. No item found matching: "${itemDescription}"`);
  }
}

// Allow Enter key to trigger search
document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('searchstdNo.').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') searchStudentCard();
  });
  
  document.getElementById('searchidNo.').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') searchidCard();
  });
  
  document.getElementById('searchCardNo.').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') searchBankCard();
  });
  
  document.getElementById('searchBankName').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') searchBankCard();
  });
  
  document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') searchotherItems();
  });
});

// ============================================
// Functions to LIST/ADD new items to database
// ============================================

// Load database from localStorage or use default
function loadDatabase() {
  const stored = localStorage.getItem('lostItemsDatabase');
  if (stored) {
    return JSON.parse(stored);
  }
  return lostItemsDatabase;
}

// Save database to localStorage
function saveDatabase(db) {
  localStorage.setItem('lostItemsDatabase', JSON.stringify(db));
  // Also update the global variable
  Object.assign(lostItemsDatabase, db);
}

// List/Add new Student Card
function listStudentCard() {
  const studentNumber = document.getElementById('searchstdNo.').value.trim();
  
  if (!studentNumber) {
    showListMessage(false, 'Please enter a student number');
    return;
  }
  
  const db = loadDatabase();
  
  // Check if already exists BEFORE asking for name
  if (db.studentCards.find(card => card.studentNumber === studentNumber)) {
    showListMessage(false, `Student card #${studentNumber} already exists in the database`);
    return;
  }
  
  // Get student name from a name input (if available)
  const studentName = prompt('Enter Student Name:');
  if (!studentName) {
    showListMessage(false, 'Student name is required');
    return;
  }
  
  // Ask for location
  const location = prompt('Where is this item located?');
  if (!location) {
    showListMessage(false, 'Location is required');
    return;
  }
  
  // Add new student card
  db.studentCards.push({
    studentNumber: studentNumber,
    name: studentName.toUpperCase(),
    location: location
  });
  
  saveDatabase(db);
  document.getElementById('searchstdNo.').value = '';
  showListMessage(true, `✓ Student Card Added! Student: ${studentName} | Number: ${studentNumber}`);
}

// List/Add new ID Card
function listIDCard() {
  const idNumber = document.getElementById('searchidNo.').value.trim();
  
  if (!idNumber) {
    showListMessage(false, 'Please enter an ID number');
    return;
  }
  
  const db = loadDatabase();
  
  if (db.idCards.find(card => card.idNumber === idNumber)) {
    showListMessage(false, `ID #${idNumber} already exists in the database`);
    return;
  }
  
  const idHolderName = prompt('Enter ID Holder Name:');
  if (!idHolderName) {
    showListMessage(false, 'ID holder name is required');
    return;
  }
  
  // Ask for location
  const location = prompt('Where is this item located?');
  if (!location) {
    showListMessage(false, 'Location is required');
    return;
  }
  
  db.idCards.push({
    idNumber: idNumber,
    name: idHolderName.toUpperCase(),
    location: location
  });
  
  saveDatabase(db);
  document.getElementById('searchidNo.').value = '';
  showListMessage(true, `✓ ID Card Added! ID Holder: ${idHolderName} | ID: ${idNumber}`);
}

// List/Add new Bank Card
function listBankCard() {
  let cardNumber = document.getElementById('searchCardNo.').value.trim();
  let bankName = document.getElementById('searchBankName').value.trim();
  
  if (!cardNumber && !bankName) {
    showListMessage(false, 'Please enter a card number and/or bank name');
    return;
  }
  
  const db = loadDatabase();
  
  // If card number is provided, check if it already exists
  if (cardNumber && db.bankCards.find(card => card.cardNumber === cardNumber)) {
    showListMessage(false, `Bank card ${cardNumber.slice(-4)} already exists in the database`);
    return;
  }
  
  // If card number is missing, ask for it
  if (!cardNumber) {
    cardNumber = prompt('Enter Card Number:');
    if (!cardNumber) {
      showListMessage(false, 'Card number is required');
      return;
    }
    // Check again after user entered it
    if (db.bankCards.find(card => card.cardNumber === cardNumber)) {
      showListMessage(false, `Bank card ${cardNumber.slice(-4)} already exists in the database`);
      return;
    }
  }
  
  // If bank name is missing, ask for it
  if (!bankName) {
    bankName = prompt('Enter Bank Name:');
    if (!bankName) {
      showListMessage(false, 'Bank name is required');
      return;
    }
  }
  
  const holderName = prompt('Enter Card Holder Name:');
  if (!holderName) {
    showListMessage(false, 'Card holder name is required');
    return;
  }
  
  // Ask for location
  const location = prompt('Where is this item located?');
  if (!location) {
    showListMessage(false, 'Location is required');
    return;
  }
  
  db.bankCards.push({
    cardNumber: cardNumber,
    bankName: bankName,
    holderName: holderName.toUpperCase(),
    location: location
  });
  
  saveDatabase(db);
  document.getElementById('searchCardNo.').value = '';
  document.getElementById('searchBankName').value = '';
  showListMessage(true, `✓ Bank Card Added! Bank: ${bankName} | Card: ****${cardNumber.slice(-4)} | Holder: ${holderName}`);
}

// List/Add new Other Item
function listOtherItem() {
  const itemDescription = document.getElementById('searchInput').value.trim();
  
  if (!itemDescription) {
    showListMessage(false, 'Please enter an item description');
    return;
  }
  
  const db = loadDatabase();
  
  if (db.otherItems.find(item => item.description.toLowerCase() === itemDescription.toLowerCase())) {
    showListMessage(false, `Item "${itemDescription}" already exists in the database`);
    return;
  }
  
  // Ask for location
  const location = prompt('Where is this item located?');
  if (!location) {
    showListMessage(false, 'Location is required');
    return;
  }
  
  db.otherItems.push({
    description: itemDescription,
    location: location
  });
  
  saveDatabase(db);
  document.getElementById('searchInput').value = '';
  showListMessage(true, `✓ Item Added! Item: ${itemDescription} | Location: @Safe Keeping UJ`);
}

// Display list confirmation message
function showListMessage(success, message) {
  const resultDiv = document.getElementById('search-result');
  if (!resultDiv) {
    alert(message);
    return;
  }
  
  resultDiv.textContent = message;
  
  if (success) {
    resultDiv.className = 'result-message result-found';
  } else {
    resultDiv.className = 'result-message result-not-found';
  }
  
  resultDiv.style.display = 'block';
  resultDiv.style.marginTop = '10px';
  resultDiv.style.marginBottom = '20px';
  resultDiv.style.padding = '15px';
  resultDiv.style.borderRadius = '8px';
  resultDiv.style.textAlign = 'center';
  resultDiv.style.fontWeight = '500';
  resultDiv.style.maxWidth = '600px';
  resultDiv.style.margin = '10px auto 20px auto';
  
  // Auto-hide after 6 seconds
  setTimeout(() => {
    resultDiv.style.display = 'none';
  }, 6000);
}













