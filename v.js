// // DOM Elements
// const hamburgerBtn = document.querySelector('.hamburger-btn');
// const hamburgerContent = document.querySelector('.hamburger-content');
// const generatorLink = document.getElementById('generator-link');
// const generatorSection = document.getElementById('generator-section');
// const verifyBtn = document.querySelector('.verify-btn');
// const verificationInput = document.querySelector('.verification-input');
// const generateBtn = document.querySelector('.generate-btn');
// const generatedCode = document.querySelector('.generated-code');
// const generatedCodeValue = document.getElementById('generated-code-value');
// const copyCodeBtn = document.querySelector('.copy-code-btn');
// const cameraModal = document.querySelector('.camera-modal');
// const closeCamera = document.querySelector('.close-camera');
// const cancelCamera = document.querySelector('.cancel-btn');
// const captureBtn = document.querySelector('.capture-btn');
// const copyBtns = document.querySelectorAll('.copy-btn');
// const successAlert = document.querySelector('.alert-success');
// const errorAlert = document.querySelector('.alert-error');

// // Toggle hamburger menu
// hamburgerBtn.addEventListener('click', () => {
//     hamburgerContent.classList.toggle('show');
// });

// // Show code generator section
// generatorLink.addEventListener('click', (e) => {
//     e.preventDefault();
//     generatorSection.style.display = 'block';
//     generatorSection.scrollIntoView({ behavior: 'smooth' });
//     hamburgerContent.classList.remove('show');
// });

// // Close hamburger menu when clicking outside
// document.addEventListener('click', (e) => {
//     if (!hamburgerBtn.contains(e.target) && !hamburgerContent.contains(e.target)) {
//         hamburgerContent.classList.remove('show');
//     }
// });

// // Update date and time
// function updateDateTime() {
//     const now = new Date();
//     const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
//     const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
    
//     document.getElementById('current-date').textContent = now.toLocaleDateString('en-US', dateOptions);
//     document.getElementById('current-time').textContent = now.toLocaleTimeString('en-US', timeOptions);
// }

// // Get user location
// function getUserLocation() {
//     if (navigator.geolocation) {
//         navigator.geolocation.getCurrentPosition(
//             position => {
//                 const lat = position.coords.latitude;
//                 const lng = position.coords.longitude;
                
//                 // Using OpenStreetMap Nominatim API for reverse geocoding
//                 fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`)
//                     .then(response => response.json())
//                     .then(data => {
//                         const address = data.display_name || 'Location detected';
//                         document.getElementById('user-location').textContent = address;
//                     })
//                     .catch(error => {
//                         document.getElementById('user-location').textContent = `Coordinates: ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
//                     });
//             },
//             error => {
//                 document.getElementById('user-location').textContent = 'Location access denied';
//             }
//         );
//     } else {
//         document.getElementById('user-location').textContent = 'Geolocation not supported';
//     }
// }

// // Generate random product verification code
// function generateVerificationCode(prefix) {
//     const length = Math.floor(Math.random() * 4) + 8; // 8 to 11 digits
//     let code = '';
    
//     for (let i = 0; i < length; i++) {
//         code += Math.floor(Math.random() * 10);
//     }
    
//     return prefix ? `${prefix}-${code}` : code;
// }

// // Show alert message
// function showAlert(alertElement) {
//     alertElement.classList.add('show');
//     setTimeout(() => {
//         alertElement.classList.remove('show');
//     }, 5000);
// }

// // Copy to clipboard
// function copyToClipboard(text) {
//     navigator.clipboard.writeText(text).then(() => {
//         // Show a brief confirmation (could be enhanced with a toast)
//         console.log('Text copied to clipboard');
//     }).catch(err => {
//         console.error('Failed to copy text: ', err);
//     });
// }

// // Event Listeners
// verifyBtn.addEventListener('click', () => {
//     const code = verificationInput.value.trim();
    
//     if (!code) {
//         verificationInput.focus();
//         return;
//     }
    
//     // Simulate verification process
//     // In a real implementation, this would check against a database
//     const isValid = Math.random() > 0.3; // 70% success rate for demo
    
//     if (isValid) {
//         showAlert(successAlert);
//         verificationInput.value = '';
//     } else {
//         showAlert(errorAlert);
//     }
// });

// generateBtn.addEventListener('click', () => {
//     const count = parseInt(document.getElementById('code-count').value) || 1;
//     const prefix = document.getElementById('prefix').value.trim();
//     const message = document.getElementById('message').value.trim();
    
//     if (count > 10) {
//         alert('Maximum 10 codes per day allowed');
//         return;
//     }
    
//     if (!prefix) {
//         alert('Please enter a product prefix');
//         return;
//     }
    
//     if (!message) {
//         alert('Please enter a verification message');
//         return;
//     }
    
//     // Generate codes
//     let codes = [];
//     for (let i = 0; i < count; i++) {
//         codes.push(generateVerificationCode(prefix));
//     }
    
//     // Display the first code (in a real app, you might show all)
//     generatedCodeValue.textContent = codes.join(', ');
//     generatedCode.classList.add('show');
    
//     // In a real implementation, you would save to a database here
//     console.log('Generated codes:', codes);
//     console.log('Verification message:', message);
    
//     // Scroll to the generated code
//     generatedCode.scrollIntoView({ behavior: 'smooth', block: 'center' });
// });

// copyCodeBtn.addEventListener('click', () => {
//     copyToClipboard(generatedCodeValue.textContent);
// });

// // Camera functionality
// verificationInput.addEventListener('focus', () => {
//     // In a real implementation, this would show a camera icon
//     // For this demo, we'll simulate it with a placeholder
// });

// captureBtn.addEventListener('click', () => {
//     // Simulate capturing a code
//     const simulatedCode = generateVerificationCode('Demo');
//     verificationInput.value = simulatedCode;
//     cameraModal.classList.remove('show');
// });

// // Close camera modal
// closeCamera.addEventListener('click', () => {
//     cameraModal.classList.remove('show');
// });

// cancelCamera.addEventListener('click', () => {
//     cameraModal.classList.remove('show');
// });





// // Copy buttons for info bar
// copyBtns.forEach(btn => {
//     btn.addEventListener('click', () => {
//         const dataType = btn.getAttribute('data-text');
//         let textToCopy = '';

//         switch(dataType) {
//             case 'date':
//                 textToCopy = document.getElementById('current-date').textContent;
//                 break;
//             case 'time':
//                 textToCopy = document.getElementById('current-time').textContent;
//                 break;
//             case 'location':
//                 textToCopy = document.getElementById('user-location').textContent;
//                 break;
//         }
        
//         copyToClipboard(textToCopy);
//     });
// });

// // Initialize
// updateDateTime();
// setInterval(updateDateTime, 1000);
// getUserLocation();









// // DOM Elements
// const hamburgerBtn = document.querySelector('.hamburger-btn');
// const hamburgerContent = document.querySelector('.hamburger-content');
// const generatorLink = document.getElementById('generator-link');
// const generatorSection = document.getElementById('generator-section');
// const verifyBtn = document.querySelector('.verify-btn');
// const verificationInput = document.querySelector('.verification-input');
// const generateBtn = document.querySelector('.generate-btn');
// const generatedCode = document.querySelector('.generated-code');
// const generatedCodeValue = document.getElementById('generated-code-value');
// const copyCodeBtn = document.querySelector('.copy-code-btn');
// const cameraModal = document.querySelector('.camera-modal');
// const closeCamera = document.querySelector('.close-camera');
// const cancelCamera = document.querySelector('.cancel-btn');
// const captureBtn = document.querySelector('.capture-btn');
// const copyBtns = document.querySelectorAll('.copy-btn');
// const successAlert = document.querySelector('.alert-success');
// const errorAlert = document.querySelector('.alert-error');

// // Toggle hamburger menu
// hamburgerBtn.addEventListener('click', () => {
//     hamburgerContent.classList.toggle('show');
// });

// // Show code generator section
// generatorLink.addEventListener('click', (e) => {
//     e.preventDefault();
//     generatorSection.style.display = 'block';
//     generatorSection.scrollIntoView({ behavior: 'smooth' });
//     hamburgerContent.classList.remove('show');
// });

// // Close hamburger menu when clicking outside
// document.addEventListener('click', (e) => {
//     if (!hamburgerBtn.contains(e.target) && !hamburgerContent.contains(e.target)) {
//         hamburgerContent.classList.remove('show');
//     }
// });

// // Update date and time
// function updateDateTime() {
//     const now = new Date();
//     const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
//     const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
    
//     document.getElementById('current-date').textContent = now.toLocaleDateString('en-US', dateOptions);
//     document.getElementById('current-time').textContent = now.toLocaleTimeString('en-US', timeOptions);
// }

// // Get user location
// function getUserLocation() {
//     if (navigator.geolocation) {
//         navigator.geolocation.getCurrentPosition(
//             position => {
//                 const lat = position.coords.latitude;
//                 const lng = position.coords.longitude;
                
//                 // Using OpenStreetMap Nominatim API for reverse geocoding
//                 fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`)
//                     .then(response => response.json())
//                     .then(data => {
//                         const address = data.display_name || 'Location detected';
//                         document.getElementById('user-location').textContent = address;
//                     })
//                     .catch(error => {
//                         document.getElementById('user-location').textContent = `Coordinates: ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
//                     });
//             },
//             error => {
//                 document.getElementById('user-location').textContent = 'Location access denied';
//             }
//         );
//     } else {
//         document.getElementById('user-location').textContent = 'Geolocation not supported';
//     }
// }

// // Generate random product verification code
// function generateVerificationCode(prefix) {
//     const length = Math.floor(Math.random() * 4) + 8; // 8 to 11 digits
//     let code = '';
    
//     for (let i = 0; i < length; i++) {
//         code += Math.floor(Math.random() * 10);
//     }
    
//     return prefix ? `${prefix}-${code}` : code;
// }

// // Show alert message
// function showAlert(alertElement, message = '') {
//     if (message) {
//         const messageElement = alertElement.querySelector('div');
//         messageElement.innerHTML = message;
//     }
    
//     alertElement.classList.add('show');
//     setTimeout(() => {
//         alertElement.classList.remove('show');
//     }, 5000);
// }

// // Copy to clipboard
// function copyToClipboard(text) {
//     navigator.clipboard.writeText(text).then(() => {
//         // Show a brief confirmation (could be enhanced with a toast)
//         console.log('Text copied to clipboard');
//     }).catch(err => {
//         console.error('Failed to copy text: ', err);
//     });
// }

// // Simulated database for demo purposes
// const simulatedDatabase = new Set();

// // Add some demo codes to the database
// simulatedDatabase.add("Mark's Chocolate Drinks-12345678901");
// simulatedDatabase.add("Mark's Chocolate Drinks-98765432109");
// simulatedDatabase.add("TechGadgets-55512345678");
// simulatedDatabase.add("PremiumWear-88877665544");

// // Event Listeners
// verifyBtn.addEventListener('click', () => {
//     const code = verificationInput.value.trim();
    
//     if (!code) {
//         verificationInput.focus();
//         showAlert(errorAlert, '<strong>Error!</strong> Please enter a product verification code.');
//         return;
//     }
    
//     // Check if code exists in database
//     if (simulatedDatabase.has(code)) {
//         // Remove code from database (one-time use)
//         simulatedDatabase.delete(code);
//         showAlert(successAlert, '<strong>Success!</strong> Product verified successfully. This product is authentic and has been verified by v.com.');
//     } else {
//         // Code not found in database
//         showAlert(errorAlert, '<strong>Product Not Verified!</strong> This product code was not found in our database or has already been used. Please check the code and try again.');
//     }
    
//     verificationInput.value = '';
// });

// // Allow Enter key to trigger verification
// verificationInput.addEventListener('keypress', (e) => {
//     if (e.key === 'Enter') {
//         verifyBtn.click();
//     }
// });

// generateBtn.addEventListener('click', () => {
//     const count = parseInt(document.getElementById('code-count').value) || 1;
//     const prefix = document.getElementById('prefix').value.trim();
//     const message = document.getElementById('message').value.trim();
    
//     if (count > 10) {
//         alert('Maximum 10 codes per day allowed');
//         return;
//     }
    
//     if (!prefix) {
//         alert('Please enter a product prefix');
//         return;
//     }
    
//     if (!message) {
//         alert('Please enter a verification message');
//         return;
//     }
    
//     // Generate codes
//     let codes = [];
//     for (let i = 0; i < count; i++) {
//         const newCode = generateVerificationCode(prefix);
//         codes.push(newCode);
//         // Add to simulated database
//         simulatedDatabase.add(newCode);
//     }
    
//     // Display the generated codes
//     generatedCodeValue.textContent = codes.join(', ');
//     generatedCode.classList.add('show');
    
//     // Store the verification message with the codes (in a real app, this would be in a database)
//     console.log('Generated codes:', codes);
//     console.log('Verification message:', message);
    
//     // Scroll to the generated code
//     generatedCode.scrollIntoView({ behavior: 'smooth', block: 'center' });
// });

// copyCodeBtn.addEventListener('click', () => {
//     copyToClipboard(generatedCodeValue.textContent);
// });

// // Camera functionality
// verificationInput.addEventListener('focus', () => {
//     // In a real implementation, this would show a camera icon
//     // For this demo, we'll simulate it with a placeholder
// });

// captureBtn.addEventListener('click', () => {
//     // Simulate capturing a code
//     const simulatedCode = generateVerificationCode('Demo');
//     verificationInput.value = simulatedCode;
//     cameraModal.classList.remove('show');
// });

// // Close camera modal
// closeCamera.addEventListener('click', () => {
//     cameraModal.classList.remove('show');
// });

// cancelCamera.addEventListener('click', () => {
//     cameraModal.classList.remove('show');
// });

// // Copy buttons for info bar
// copyBtns.forEach(btn => {
//     btn.addEventListener('click', () => {
//         const dataType = btn.getAttribute('data-text');
//         let textToCopy = '';
        
//         switch(dataType) {
//             case 'date':
//                 textToCopy = document.getElementById('current-date').textContent;
//                 break;
//             case 'time':
//                 textToCopy = document.getElementById('current-time').textContent;
//                 break;
//             case 'location':
//                 textToCopy = document.getElementById('user-location').textContent;
//                 break;
//         }
        
//         copyToClipboard(textToCopy);
//     });
// });

// // Initialize
// updateDateTime();
// setInterval(updateDateTime, 1000);
// getUserLocation();









// DOM Elements
const hamburgerBtn = document.querySelector('.hamburger-btn');
const hamburgerContent = document.querySelector('.hamburger-content');
const generatorLink = document.getElementById('generator-link');
const generatorSection = document.getElementById('generator-section');
const verifyBtn = document.querySelector('.verify-btn');
const verificationInput = document.querySelector('.verification-input');
const generateBtn = document.querySelector('.generate-btn');
const generatedCode = document.querySelector('.generated-code');
const generatedCodeValue = document.getElementById('generated-code-value');
const copyCodeBtn = document.querySelector('.copy-code-btn');
const cameraModal = document.querySelector('.camera-modal');
const closeCamera = document.querySelector('.close-camera');
const cancelCamera = document.querySelector('.cancel-btn');
const captureBtn = document.querySelector('.capture-btn');
const copyBtns = document.querySelectorAll('.copy-btn');
const successAlert = document.querySelector('.alert-success');
const errorAlert = document.querySelector('.alert-error');
const successAlertMessage = successAlert.querySelector('.alert-message');
const errorAlertMessage = errorAlert.querySelector('.alert-message');

// Toggle hamburger menu
hamburgerBtn.addEventListener('click', () => {
    hamburgerContent.classList.toggle('show');
});

// Show code generator section
generatorLink.addEventListener('click', (e) => {
    e.preventDefault();
    generatorSection.style.display = 'block';
    generatorSection.scrollIntoView({ behavior: 'smooth' });
    hamburgerContent.classList.remove('show');
});

// Close hamburger menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburgerBtn.contains(e.target) && !hamburgerContent.contains(e.target)) {
        hamburgerContent.classList.remove('show');
    }
});

// Update date and time
function updateDateTime() {
    const now = new Date();
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
    
    document.getElementById('current-date').textContent = now.toLocaleDateString('en-US', dateOptions);
    document.getElementById('current-time').textContent = now.toLocaleTimeString('en-US', timeOptions);
}

// Get user location
function getUserLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            position => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                
                // Using OpenStreetMap Nominatim API for reverse geocoding
                fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`)
                    .then(response => response.json())
                    .then(data => {
                        const address = data.display_name || 'Location detected';
                        document.getElementById('user-location').textContent = address;
                    })
                    .catch(error => {
                        document.getElementById('user-location').textContent = `Coordinates: ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
                    });
            },
            error => {
                document.getElementById('user-location').textContent = 'Location access denied';
            }
        );
    } else {
        document.getElementById('user-location').textContent = 'Geolocation not supported';
    }
}

// Generate random product verification code
function generateVerificationCode(prefix) {
    const length = Math.floor(Math.random() * 4) + 8; // 8 to 11 digits
    let code = '';
    
    for (let i = 0; i < length; i++) {
        code += Math.floor(Math.random() * 10);
    }
    
    return prefix ? `${prefix}-${code}` : code;
}

// Show alert message
function showAlert(alertElement, message = '') {
    if (message) {
        const messageElement = alertElement.querySelector('.alert-message');
        messageElement.innerHTML = message;
    }
    
    alertElement.classList.add('show');
    setTimeout(() => {
        alertElement.classList.remove('show');
    }, 5000);
}

// Copy to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Show a brief confirmation (could be enhanced with a toast)
        console.log('Text copied to clipboard');
    }).catch(err => {
        console.error('Failed to copy text: ', err);
    });
}

// Enhanced database simulation that stores both codes and messages
const verificationDatabase = new Map();

// Add demo codes with their verification messages
verificationDatabase.set("Mark's Chocolate Drinks-12345678901", {
    message: "This product is directly from Mark's Chocolate Drinks and is 100% authentic.",
    prefix: "Mark's Chocolate Drinks"
});

verificationDatabase.set("Mark's Chocolate Drinks-98765432109", {
    message: "This product is directly from Mark's Chocolate Drinks and is 100% authentic.",
    prefix: "Mark's Chocolate Drinks"
});

verificationDatabase.set("TechGadgets-55512345678", {
    message: "Genuine TechGadgets product with full manufacturer warranty.",
    prefix: "TechGadgets"
});

verificationDatabase.set("PremiumWear-88877665544", {
    message: "Authentic PremiumWear clothing item with quality guarantee.",
    prefix: "PremiumWear"
});

// Event Listeners
verifyBtn.addEventListener('click', () => {
    const code = verificationInput.value.trim();
    
    if (!code) {
        verificationInput.focus();
        showAlert(errorAlert, '<strong>Error!</strong> Please enter a product verification code.');
        return;
    }
    
    // Check if code exists in database
    if (verificationDatabase.has(code)) {
        // Get the verification message and product info
        const productInfo = verificationDatabase.get(code);
        const verificationMessage = productInfo.message;
        const productPrefix = productInfo.prefix;
        
        // Remove code from database (one-time use)
        verificationDatabase.delete(code);
        
        // Show success alert with the custom verification message
        showAlert(
            successAlert, 
            `<strong>✅ Product Verified Successfully!</strong><br>
            <strong>Product:</strong> ${productPrefix}<br>
            <strong>Verification:</strong> ${verificationMessage}`
        );
    } else {
        // Code not found in database
        showAlert(
            errorAlert, 
            '<strong>❌ Product Not Verified!</strong><br>This product code was not found in our database or has already been used.'
        );
    }
    
    verificationInput.value = '';
});

// Allow Enter key to trigger verification
verificationInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        verifyBtn.click();
    }
});

generateBtn.addEventListener('click', () => {
    const count = parseInt(document.getElementById('code-count').value) || 1;
    const prefix = document.getElementById('prefix').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (count > 10) {
        alert('Maximum 10 codes per day allowed');
        return;
    }
    
    if (!prefix) {
        alert('Please enter a product prefix');
        return;
    }
    
    if (!message) {
        alert('Please enter a verification message');
        return;
    }
    
    // Generate codes
    let codes = [];
    for (let i = 0; i < count; i++) {
        const newCode = generateVerificationCode(prefix);
        codes.push(newCode);
        
        // Add to database with the verification message
        verificationDatabase.set(newCode, {
            message: message,
            prefix: prefix
        });
    }
    
    // Display the generated codes
    generatedCodeValue.textContent = codes.join(', ');
    generatedCode.classList.add('show');
    
    console.log('Generated codes:', codes);
    console.log('Verification message stored:', message);
    
    // Scroll to the generated code
    generatedCode.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

copyCodeBtn.addEventListener('click', () => {
    copyToClipboard(generatedCodeValue.textContent);
});

// Camera functionality
verificationInput.addEventListener('focus', () => {
    // In a real implementation, this would show a camera icon
    // For this demo, we'll simulate it with a placeholder
});

captureBtn.addEventListener('click', () => {
    // Simulate capturing a code
    const simulatedCode = generateVerificationCode('Demo');
    verificationInput.value = simulatedCode;
    cameraModal.classList.remove('show');
});

// Close camera modal
closeCamera.addEventListener('click', () => {
    cameraModal.classList.remove('show');
});

cancelCamera.addEventListener('click', () => {
    cameraModal.classList.remove('show');
});

// Copy buttons for info bar
copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const dataType = btn.getAttribute('data-text');
        let textToCopy = '';
        
        switch(dataType) {
            case 'date':
                textToCopy = document.getElementById('current-date').textContent;
                break;
            case 'time':
                textToCopy = document.getElementById('current-time').textContent;
                break;
            case 'location':
                textToCopy = document.getElementById('user-location').textContent;
                break;
        }
        
        copyToClipboard(textToCopy);
    });
});

// Initialize
updateDateTime();
setInterval(updateDateTime, 1000);
getUserLocation();

// Debug: Log available codes
console.log('Available verification codes:', Array.from(verificationDatabase.entries()));