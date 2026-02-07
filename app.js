// Global user profile object
let userProfile = {
    name: '',
    phone: '',
    gender: '',
    age: 0,
    skinTone: '',
    bodyType: '',
    stylePreferences: [],
    currentEvent: '',
    budget: '',
    profileComplete: false
};

// Current page tracking
let currentPage = 'landing';
let currentStep = 0;
const totalSteps = 9;

// Store URL generator function
function getStoreURL(store) {
    const storeURLs = {
        'Myntra': 'https://www.myntra.com',
        'Amazon': 'https://www.amazon.in',
        'Flipkart': 'https://www.flipkart.com',
        'AJIO': 'https://www.ajio.com'
    };
    return storeURLs[store] || 'https://www.myntra.com';
}

// Shopping data
const shoppingData = {
    male: {
        tops: {
            'Very Fair': [
                { name: 'Navy Blue Formal Shirt', price: '₹1299', store: 'Myntra', link: 'https://www.myntra.com/navy-blue-formal-shirt' },
                { name: 'White Cotton T-Shirt', price: '₹599', store: 'Amazon', link: 'https://www.amazon.in/white-cotton-t-shirt/s?k=white+cotton+t+shirt' },
                { name: 'Black Polo Shirt', price: '₹899', store: 'Flipkart', link: 'https://www.flipkart.com/men/polo-shirts/pr?sid=2oq,c1,3&query=black%20polo' }
            ],
            'Fair': [
                { name: 'Light Blue Denim Shirt', price: '₹1499', store: 'AJIO', link: 'https://www.ajio.com/light-blue-denim-shirt/p/4328765' },
                { name: 'Grey Round Neck T-Shirt', price: '₹699', store: 'Myntra', link: 'https://www.myntra.com/grey-round-neck-t-shirt' },
                { name: 'Olive Green Casual Shirt', price: '₹1199', store: 'Myntra', link: 'https://www.myntra.com/olive-green-casual-shirt' }
            ],
            'Wheatish': [
                { name: 'Maroon Casual Shirt', price: '₹1399', store: 'Amazon', link: 'https://www.amazon.in/maroon-casual-shirt/s?k=maroon+casual+shirt' },
                { name: 'Beige Linen Shirt', price: '₹1699', store: 'Flipkart', link: 'https://www.flipkart.com/men/shirts/pr?sid=2oq,c1,3&query=beige%20shirt' },
                { name: 'Brown Polo T-Shirt', price: '₹999', store: 'Myntra', link: 'https://www.myntra.com/brown-polo-t-shirt' }
            ],
            'Medium': [
                { name: 'Black Printed T-Shirt', price: '₹799', store: 'AJIO', link: 'https://www.ajio.com/black-printed-t-shirt/p/4328766' },
                { name: 'Dark Grey Formal Shirt', price: '₹2999', store: 'Myntra', link: 'https://www.myntra.com/dark-grey-formal-shirt' },
                { name: 'Navy Blue Polo', price: '₹1099', store: 'Amazon', link: 'https://www.amazon.in/navy-blue-polo/s?k=navy+blue+polo' }
            ],
            'Deep': [
                { name: 'White Formal Shirt', price: '₹3299', store: 'Myntra', link: 'https://www.myntra.com/white-formal-shirt' },
                { name: 'Light Grey T-Shirt', price: '₹899', store: 'Flipkart', link: 'https://www.flipkart.com/men/t-shirts/pr?sid=2oq,c1,3&query=light%20grey' },
                { name: 'Cream Linen Shirt', price: '₹1899', store: 'AJIO', link: 'https://www.ajio.com/cream-linen-shirt/p/4328767' }
            ]
        },
        bottoms: {
            'Skinny': [
                { name: 'Slim Fit Chinos', price: '₹1599', store: 'Myntra', link: 'https://www.myntra.com/slim-fit-chinos' },
                { name: 'Skinny Fit Jeans', price: '₹2199', store: 'Amazon', link: 'https://www.amazon.in/skinny-fit-jeans/s?k=skinny+fit+jeans' },
                { name: 'Slim Trousers', price: '₹2499', store: 'Flipkart', link: 'https://www.flipkart.com/men/trousers/pr?sid=2oq,c1,3&query=slim%20trousers' }
            ],
            'Fit': [
                { name: 'Regular Fit Jeans', price: '₹1899', store: 'AJIO', link: 'https://www.ajio.com/regular-fit-jeans/p/4328768' },
                { name: 'Chino Pants', price: '₹1799', store: 'Myntra', link: 'https://www.myntra.com/chino-pants' },
                { name: 'Cotton Trousers', price: '₹2299', store: 'Myntra', link: 'https://www.myntra.com/cotton-trousers' }
            ],
            'Bulky': [
                { name: 'Relaxed Fit Jeans', price: '₹2099', store: 'Amazon', link: 'https://www.amazon.in/relaxed-fit-jeans/s?k=relaxed+fit+jeans' },
                { name: 'Cargo Pants', price: '₹2399', store: 'Flipkart', link: 'https://www.flipkart.com/men/cargo-pants/pr?sid=2oq,c1,3&query=cargo%20pants' },
                { name: 'Wide Leg Trousers', price: '₹2699', store: 'AJIO', link: 'https://www.ajio.com/wide-leg-trousers/p/4328769' }
            ]
        },
        accessories: {
            'Party': [
                { name: 'Leather Watch', price: '₹2999', store: 'Myntra', link: 'https://www.myntra.com/leather-watch' },
                { name: 'Silver Chain', price: '₹1599', store: 'Amazon', link: 'https://www.amazon.in/silver-chain/s?k=silver+chain' },
                { name: 'Perfume Set', price: '₹3499', store: 'Flipkart', link: 'https://www.flipkart.com/perfume-gift-sets/pr?sid=tgt,743&query=perfume%20set' }
            ],
            'Casual': [
                { name: 'Canvas Belt', price: '₹899', store: 'AJIO', link: 'https://www.ajio.com/canvas-belt/p/4328770' },
                { name: 'Sports Watch', price: '₹1999', store: 'Myntra', link: 'https://www.myntra.com/sports-watch' },
                { name: 'Canvas Backpack', price: '₹1299', store: 'Myntra', link: 'https://www.myntra.com/canvas-backpack' }
            ]
        },
        footwear: {
            'Party': [
                { name: 'Formal Leather Shoes', price: '₹3999', store: 'Myntra', link: 'https://www.myntra.com/formal-leather-shoes' },
                { name: 'Oxford Shoes', price: '₹4499', store: 'Amazon', link: 'https://www.amazon.in/oxford-shoes/s?k=oxford+shoes' },
                { name: 'Loafers', price: '₹2999', store: 'Flipkart', link: 'https://www.flipkart.com/men-footwear/pr?sid=osp,ilb,bei,l1r,13o&query=loafers' }
            ],
            'Casual': [
                { name: 'White Sneakers', price: '₹2499', store: 'AJIO', link: 'https://www.ajio.com/white-sneakers/p/4328778' },
                { name: 'Canvas Shoes', price: '₹1599', store: 'Myntra', link: 'https://www.myntra.com/canvas-shoes' },
                { name: 'Sports Shoes', price: '₹3299', store: 'Myntra', link: 'https://www.myntra.com/sports-shoes' }
            ]
        }
    },
    female: {
        tops: {
            'Very Fair': [
                { name: 'Pink Floral Top', price: '₹999', store: 'Myntra', link: 'https://www.myntra.com/pink-floral-top' },
                { name: 'White Peplum Top', price: '₹999', store: 'Amazon', link: 'https://www.amazon.in/white-peplum-top/s?k=white+peplum+top' },
                { name: 'Lavender Blouse', price: '₹1099', store: 'Flipkart', link: 'https://www.flipkart.com/women-blouses/pr?sid=2oq,s9,493&query=lavender%20blouse' }
            ],
            'Fair': [
                { name: 'Blue Kurti', price: '₹1399', store: 'AJIO', link: 'https://www.ajio.com/blue-kurti/p/4328771' },
                { name: 'Yellow Crop Top', price: '₹799', store: 'Myntra', link: 'https://www.myntra.com/yellow-crop-top' },
                { name: 'Green Tunic', price: '₹1199', store: 'Myntra', link: 'https://www.myntra.com/green-tunic' }
            ],
            'Wheatish': [
                { name: 'Red Top', price: '₹899', store: 'Amazon', link: 'https://www.amazon.in/red-top-women/s?k=red+top+women' },
                { name: 'Orange Kurti', price: '₹1499', store: 'Flipkart', link: 'https://www.flipkart.com/women-kurtis-tunics/pr?sid=2oq,c1,3&query=orange%20kurti' },
                { name: 'Maroon Blouse', price: '₹1299', store: 'AJIO', link: 'https://www.ajio.com/maroon-blouse/p/4328772' }
            ],
            'Medium': [
                { name: 'Black Top', price: '₹999', store: 'Myntra', link: 'https://www.myntra.com/black-top' },
                { name: 'Navy Blue Kurti', price: '₹1599', store: 'Myntra', link: 'https://www.myntra.com/navy-blue-kurti' },
                { name: 'Purple Blouse', price: '₹1399', store: 'Amazon', link: 'https://www.amazon.in/purple-blouse/s?k=purple+blouse' }
            ],
            'Deep': [
                { name: 'White Top', price: '₹1099', store: 'Flipkart', link: 'https://www.flipkart.com/women/tops/pr?sid=2oq,s9,493&query=white%20top' },
                { name: 'Cream Kurti', price: '₹1699', store: 'AJIO', link: 'https://www.ajio.com/cream-kurti/p/4328773' },
                { name: 'Beige Tunic', price: '₹1499', store: 'Myntra', link: 'https://www.myntra.com/beige-tunic' }
            ]
        },
        bottoms: {
            'Skinny': [
                { name: 'Slim Fit Jeans', price: '₹1899', store: 'Myntra', link: 'https://www.myntra.com/slim-fit-jeans-women' },
                { name: 'Leggings', price: '₹699', store: 'Amazon', link: 'https://www.amazon.in/leggings-women/s?k=leggings+women' },
                { name: 'Pencil Skirt', price: '₹1299', store: 'Flipkart', link: 'https://www.flipkart.com/women-skirts/pr?sid=2oq,s9,493&query=pencil%20skirt' }
            ],
            'Pear-shaped': [
                { name: 'A-line Skirt', price: '₹1199', store: 'AJIO', link: 'https://www.ajio.com/a-line-skirt/p/4328774' },
                { name: 'Palazzo Pants', price: '₹1399', store: 'Myntra', link: 'https://www.myntra.com/palazzo-pants' },
                { name: 'Flared Jeans', price: '₹2199', store: 'Myntra', link: 'https://www.myntra.com/flared-jeans-women' }
            ],
            'Rectangular': [
                { name: 'High Waist Jeans', price: '₹1999', store: 'Amazon', link: 'https://www.amazon.in/high-waist-jeans-women/s?k=high+waist+jeans+women' },
                { name: 'Culottes', price: '₹1599', store: 'Flipkart', link: 'https://www.flipkart.com/women-culottes/pr?sid=2oq,s9,493&query=culottes' },
                { name: 'Straight Pants', price: '₹1799', store: 'AJIO', link: 'https://www.ajio.com/straight-pants/p/4328775' }
            ],
            'Chubby': [
                { name: 'Plus Size Jeans', price: '₹2299', store: 'Myntra', link: 'https://www.myntra.com/plus-size-jeans' },
                { name: 'Maxi Skirt', price: '₹1499', store: 'Myntra', link: 'https://www.myntra.com/maxi-skirt' },
                { name: 'Wide Leg Pants', price: '₹1899', store: 'Amazon', link: 'https://www.amazon.in/wide-leg-pants-women/s?k=wide+leg+pants+women' }
            ]
        },
        accessories: {
            'Party': [
                { name: 'Earrings Set', price: '₹999', store: 'Myntra', link: 'https://www.myntra.com/earrings-set' },
                { name: 'Clutch Bag', price: '₹1499', store: 'Amazon', link: 'https://www.amazon.in/clutch-bag/s?k=clutch+bag' },
                { name: 'Necklace', price: '₹1999', store: 'Flipkart', link: 'https://www.flipkart.com/women-jewellery/pr?sid=2oq,s9,493&query=necklace' }
            ],
            'Casual': [
                { name: 'Tote Bag', price: '₹1199', store: 'AJIO', link: 'https://www.ajio.com/tote-bag/p/4328776' },
                { name: 'Watch', price: '₹2499', store: 'Myntra', link: 'https://www.myntra.com/womens-watch' },
                { name: 'Sunglasses', price: '₹899', store: 'Myntra', link: 'https://www.myntra.com/sunglasses-women' }
            ]
        },
        footwear: {
            'Party': [
                { name: 'Heels', price: '₹2999', store: 'Amazon', link: 'https://www.amazon.in/heels-women/s?k=heels+women' },
                { name: 'Wedges', price: '₹2499', store: 'Flipkart', link: 'https://www.flipkart.com/women-footwear/pr?sid=osp,ilb,bei,l1r,13o&query=wedges' },
                { name: 'Pumps', price: '₹1999', store: 'AJIO', link: 'https://www.ajio.com/pumps/p/4328777' }
            ],
            'Casual': [
                { name: 'Flats', price: '₹1299', store: 'Myntra', link: 'https://www.myntra.com/flats' },
                { name: 'Sneakers', price: '₹2799', store: 'Myntra', link: 'https://www.myntra.com/sneakers-women' },
                { name: 'Sandals', price: '₹999', store: 'Amazon', link: 'https://www.amazon.in/sandals-women/s?k=sandals+women' }
            ]
        }
    }
};

// Page navigation functions
function showPage(pageId) {
    // Prevent skipping steps - validate required data
    if (pageId === 'eventPage' && !userProfile.profileComplete) {
        alert('Please complete your profile first');
        return;
    }
    
    if (pageId === 'budgetPage' && !userProfile.currentEvent) {
        alert('Please select an event first');
        return;
    }
    
    if (pageId === 'outfitPage' && !userProfile.budget) {
        alert('Please select a budget first');
        return;
    }
    
    // Hide all pages
    const pages = ['landingPage', 'signInPage', 'genderPage', 'imagePage', 'stylePage', 'dashboardPage', 'eventPage', 'budgetPage', 'outfitPage', 'accessoriesPage'];
    pages.forEach(page => {
        const element = document.getElementById(page);
        if (element) element.classList.add('hidden');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.remove('hidden');
        currentPage = pageId.replace('Page', '');
    }
    
    // Reapply theme-specific styling after page change
    if (userProfile.gender === 'male') {
        applyMaleAgeInputStyling();
    }
    
    // Update progress
    updateProgress();
}

function updateProgress() {
    const progressMap = {
        'landing': 0,
        'signIn': 1,
        'gender': 2,
        'image': 3,
        'style': 4,
        'dashboard': 5,
        'event': 6,
        'budget': 7,
        'outfit': 8,
        'accessories': 9
    };
    
    currentStep = progressMap[currentPage] || 0;
    const progressPercent = (currentStep / totalSteps) * 100;
    
    const progressBar = document.getElementById('progressBar');
    const progressFill = document.getElementById('progressFill');
    
    if (progressBar && progressFill && currentPage !== 'landing') {
        progressBar.classList.remove('hidden');
        progressFill.style.width = `${progressPercent}%`;
    } else if (progressBar) {
        progressBar.classList.add('hidden');
    }
}

// Landing page functions
function showSignIn() {
    showPage('signInPage');
}

// Sign in functions
function handleSignIn(event) {
    event.preventDefault();
    
    const phone = document.getElementById('phoneNumber').value;
    const name = document.getElementById('userName').value;
    const otp = document.getElementById('otp').value;
    
    // Validate phone number (basic Indian phone validation)
    if (!phone || phone.length < 10 || !/^[6-9]\d{9}$/.test(phone.replace(/\D/g, ''))) {
        alert('Please enter a valid 10-digit phone number');
        return;
    }
    
    // Validate name
    if (!name || name.trim().length < 2) {
        alert('Please enter your name (minimum 2 characters)');
        return;
    }
    
    // Validate captcha
    if (otp !== '123456') {
        alert('Invalid captcha. Please enter 123456 for demo.');
        return;
    }
    
    // Store user data
    userProfile.name = name.trim();
    userProfile.phone = phone;
    
    // Update navigation
    const navigation = document.getElementById('navigation');
    const userNameDisplay = document.getElementById('userNameDisplay');
    if (navigation && userNameDisplay) {
        navigation.classList.remove('hidden');
        userNameDisplay.textContent = `Welcome, ${name}`;
    }
    
    showPage('genderPage');
}

// Gender selection functions
function selectGender(gender) {
    userProfile.gender = gender;
    
    // Apply theme immediately
    document.body.classList.remove('neutral-theme', 'masculine-theme', 'feminine-theme');
    
    if (gender === 'male') {
        document.body.classList.add('masculine-theme');
        // Apply masculine genz styling to elements
        const headings = document.querySelectorAll('h2, h3, h4');
        headings.forEach(heading => {
            heading.classList.add('masculine-genz-text');
        });
        
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            card.classList.add('masculine-genz-border');
        });
        
        const buttons = document.querySelectorAll('.btn-primary');
        buttons.forEach(button => {
            button.classList.add('masculine-genz-glow');
        });
        
        // Apply age input styling for male theme
        applyMaleAgeInputStyling();
    } else if (gender === 'female') {
        document.body.classList.add('feminine-theme');
        // Apply female theme text color
        applyFemaleTextStyling();
    }
    
    // Highlight selected option
    const options = document.querySelectorAll('#genderPage .style-option');
    options.forEach(option => option.classList.remove('selected'));
    
    // Find and highlight the clicked option
    const clickedOption = Array.from(options).find(option => 
        option.textContent.toLowerCase().includes(gender)
    );
    if (clickedOption) {
        clickedOption.classList.add('selected');
    }
    
    // Show continue button
    const continueBtn = document.getElementById('continueToPersonalDetails');
    if (continueBtn) continueBtn.classList.remove('hidden');
}

// Apply female theme text styling
function applyFemaleTextStyling() {
    // All text is already handled by CSS rules
}

// Apply male theme age input styling
function applyMaleAgeInputStyling() {
    const ageInput = document.getElementById('userAge');
    if (ageInput) {
        ageInput.style.color = '#000000';
    }
}

function showImageUpload() {
    showPage('imagePage');
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    
    // Error handling for no file
    if (!file) {
        alert('Please select an image to upload');
        return;
    }
    
    // Error handling for file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
        alert('Please upload a valid image file (JPG, PNG, or WebP)');
        return;
    }
    
    // Error handling for file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const imagePreview = document.getElementById('imagePreview');
        const uploadedImage = document.getElementById('uploadedImage');
        
        if (imagePreview && uploadedImage) {
            uploadedImage.src = e.target.result;
            imagePreview.classList.remove('hidden');
        }
    };
    
    reader.onerror = function() {
        alert('Error reading image file. Please try again.');
    };
    
    reader.readAsDataURL(file);
}

function analyzeImage() {
    // Mock AI analysis
    const skinTones = ['Very Fair', 'Fair', 'Wheatish', 'Medium', 'Deep'];
    const maleBodyTypes = ['Skinny', 'Fit', 'Bulky'];
    const femaleBodyTypes = ['Skinny', 'Pear-shaped', 'Rectangular', 'Chubby'];
    
    const randomSkinTone = skinTones[Math.floor(Math.random() * skinTones.length)];
    const bodyTypes = userProfile.gender === 'male' ? maleBodyTypes : femaleBodyTypes;
    const randomBodyType = bodyTypes[Math.floor(Math.random() * bodyTypes.length)];
    
    userProfile.skinTone = randomSkinTone;
    userProfile.bodyType = randomBodyType;
    
    // Show results
    const skinToneResult = document.getElementById('skinToneResult');
    const bodyTypeResult = document.getElementById('bodyTypeResult');
    const analysisResults = document.getElementById('analysisResults');
    
    if (skinToneResult) skinToneResult.textContent = randomSkinTone;
    if (bodyTypeResult) bodyTypeResult.textContent = randomBodyType;
    if (analysisResults) analysisResults.classList.remove('hidden');
}

function showStylePreferences() {
    showPage('stylePage');
    // Apply age input styling for male theme
    if (userProfile.gender === 'male') {
        applyMaleAgeInputStyling();
    }
}

// Style preferences functions
function handleStylePreferences(event) {
    event.preventDefault();
    
    const age = document.getElementById('userAge').value;
    
    // Validate age (numeric, realistic range 16-80)
    if (!age || isNaN(age) || age < 16 || age > 80) {
        alert('Please enter a valid age between 16 and 80');
        return;
    }
    
    userProfile.age = parseInt(age);
    
    // Get selected style preferences
    const checkboxes = document.querySelectorAll('.style-checkbox:checked');
    userProfile.stylePreferences = Array.from(checkboxes).map(cb => cb.value);
    
    // Require at least one style preference
    if (userProfile.stylePreferences.length === 0) {
        alert('Please select at least one style preference');
        return;
    }
    
    userProfile.profileComplete = true;
    showPage('dashboardPage');
    updateDashboard();
}

// Dashboard functions
function updateDashboard() {
    const profileSummary = document.getElementById('profileSummary');
    if (!profileSummary) return;
    
    // Show/hide Ghibli characters based on gender
    const femaleCharacter = document.getElementById('femaleCharacter');
    const maleCharacter = document.getElementById('maleCharacter');
    
    if (userProfile.gender === 'female') {
        if (femaleCharacter) femaleCharacter.classList.remove('hidden');
        if (maleCharacter) maleCharacter.classList.add('hidden');
    } else if (userProfile.gender === 'male') {
        if (maleCharacter) maleCharacter.classList.remove('hidden');
        if (femaleCharacter) femaleCharacter.classList.add('hidden');
    }
    
    profileSummary.innerHTML = `
        <div class="space-y-3">
            <div class="flex justify-between">
                <span class="opacity-80">Name:</span>
                <span class="font-medium ${userProfile.gender === 'male' ? 'masculine-genz-text' : 'genz-text'}">${userProfile.name}</span>
            </div>
            <div class="flex justify-between">
                <span class="opacity-80">Gender:</span>
                <span class="font-medium ${userProfile.gender === 'male' ? 'masculine-genz-text' : 'genz-text'}">${userProfile.gender}</span>
            </div>
            <div class="flex justify-between">
                <span class="opacity-80">Age:</span>
                <span class="font-medium ${userProfile.gender === 'male' ? 'masculine-genz-text' : 'genz-text'}">${userProfile.age}</span>
            </div>
            <div class="flex justify-between">
                <span class="opacity-80">Skin Tone:</span>
                <span class="font-medium ${userProfile.gender === 'male' ? 'masculine-genz-text' : 'genz-text'}">${userProfile.skinTone}</span>
            </div>
            <div class="flex justify-between">
                <span class="opacity-80">Body Type:</span>
                <span class="font-medium ${userProfile.gender === 'male' ? 'masculine-genz-text' : 'genz-text'}">${userProfile.bodyType}</span>
            </div>
            <div class="flex justify-between">
                <span class="opacity-80">Style:</span>
                <span class="font-medium text-sm ${userProfile.gender === 'male' ? 'masculine-genz-text' : 'genz-text'}">${userProfile.stylePreferences.join(', ')}</span>
            </div>
        </div>
    `;
}

function showEventSelection() {
    showPage('eventPage');
}

// Event selection functions
function selectEvent(eventName) {
    userProfile.currentEvent = eventName;
    
    // Highlight selected option
    const options = document.querySelectorAll('#eventPage .style-option');
    options.forEach(option => option.classList.remove('selected'));
    
    // Find and highlight the clicked option
    const clickedOption = Array.from(options).find(option => 
        option.textContent.includes(eventName)
    );
    if (clickedOption) {
        clickedOption.classList.add('selected');
    }
    
    // Validate that an event is selected
    if (!userProfile.currentEvent) {
        alert('Please select an event to continue');
        return;
    }
    
    // Show continue button
    const continueBtn = document.getElementById('continueToBudget');
    if (continueBtn) continueBtn.classList.remove('hidden');
}

function showBudgetSelection() {
    showPage('budgetPage');
}

// Budget selection functions
function selectBudget(budgetRange) {
    userProfile.budget = budgetRange;

    // Highlight selected option
    const options = document.querySelectorAll('#budgetPage .style-option');
    options.forEach(option => option.classList.remove('selected'));

    // Find and highlight the clicked option
    const clickedOption = Array.from(options).find(option =>
        option.textContent.includes(budgetRange)
    );
    if (clickedOption) {
        clickedOption.classList.add('selected');
    }

    // Validate that a budget is selected
    if (!userProfile.budget) {
        alert('Please select a budget range to continue');
        return;
    }

    // Show generate button
    const generateBtn = document.getElementById('generateOutfit');
    if (generateBtn) generateBtn.classList.remove('hidden');
}

// AI Outfit recommendation engine
function generateOutfitRecommendations() {
    showPage('outfitPage');

    // Test if user profile is complete
    if (!userProfile.gender || !userProfile.skinTone || !userProfile.bodyType || !userProfile.currentEvent || !userProfile.budget) {
        console.error('Incomplete user profile:', userProfile);
        alert('Please complete your profile first');
        return;
    }

    const recommendations = generateAdvancedOutfitLogic();
    console.log('Generated recommendations:', recommendations); // Debug log
    displayOutfitRecommendations(recommendations);
}

function generateAdvancedOutfitLogic() {
    console.log('User profile:', userProfile); // Debug log
    
    const gender = userProfile.gender;
    const age = userProfile.age;
    const skinTone = userProfile.skinTone;
    const bodyType = userProfile.bodyType;
    const event = userProfile.currentEvent;
    const budget = userProfile.budget;
    const style = userProfile.stylePreferences;
    
    console.log('Parameters:', { gender, age, skinTone, bodyType, event, budget, style }); // Debug log
    
    if (!gender || !shoppingData[gender]) {
        console.error('Invalid gender or missing shopping data');
        return null;
    }
    
    const genderData = shoppingData[gender];
    console.log('Gender data:', genderData); // Debug log
    
    const tops = genderData.tops[skinTone] || genderData.tops['Fair'];
    const bottoms = genderData.bottoms[bodyType] || genderData.bottoms['Fit'];
    
    console.log('Available tops:', tops); // Debug log
    console.log('Available bottoms:', bottoms); // Debug log
    
    // Filter by budget
    const budgetFilteredTops = filterByBudget(tops, budget);
    const budgetFilteredBottoms = filterByBudget(bottoms, budget);
    
    console.log('Budget filtered tops:', budgetFilteredTops); // Debug log
    console.log('Budget filtered bottoms:', budgetFilteredBottoms); // Debug log
    
    // Enhanced selection logic considering age and style preferences
    let selectedTop, selectedBottom;
    
    if (budgetFilteredTops.length > 0 && budgetFilteredBottoms.length > 0) {
        // Select based on style preferences and age appropriateness
        const ageAppropriateTops = budgetFilteredTops.filter(top => {
            // Age-based filtering logic
            if (age < 25) {
                return top.name.toLowerCase().includes('crop') || top.name.toLowerCase().includes('trendy');
            } else if (age >= 25 && age < 40) {
                return true; // All styles appropriate
            } else {
                return top.name.toLowerCase().includes('classic') || top.name.toLowerCase().includes('formal');
            }
        });
        
        const styleAppropriateTops = ageAppropriateTops.filter(top => {
            // Style preference matching
            return style.some(pref => {
                const topName = top.name.toLowerCase();
                switch(pref) {
                    case 'Casual': return topName.includes('casual') || topName.includes('t-shirt') || topName.includes('top');
                    case 'Formal': return topName.includes('formal') || topName.includes('blouse') || topName.includes('shirt');
                    case 'Trendy': return topName.includes('crop') || topName.includes('trendy') || topName.includes('fashion');
                    case 'Traditional': return topName.includes('kurti') || topName.includes('traditional');
                    default: return true;
                }
            });
        });
        
        selectedTop = styleAppropriateTops.length > 0 ? 
            styleAppropriateTops[Math.floor(Math.random() * styleAppropriateTops.length)] : 
            budgetFilteredTops[Math.floor(Math.random() * budgetFilteredTops.length)];
            
        // Similar logic for bottoms
        const styleAppropriateBottoms = budgetFilteredBottoms.filter(bottom => {
            const bottomName = bottom.name.toLowerCase();
            return style.some(pref => {
                switch(pref) {
                    case 'Casual': return bottomName.includes('jeans') || bottomName.includes('pants');
                    case 'Formal': return bottomName.includes('formal') || bottomName.includes('trousers');
                    case 'Trendy': return bottomName.includes('flared') || bottomName.includes('trendy');
                    case 'Traditional': return bottomName.includes('skirt') || bottomName.includes('traditional');
                    default: return true;
                }
            });
        });
        
        selectedBottom = styleAppropriateBottoms.length > 0 ? 
            styleAppropriateBottoms[Math.floor(Math.random() * styleAppropriateBottoms.length)] : 
            budgetFilteredBottoms[Math.floor(Math.random() * budgetFilteredBottoms.length)];
    } else {
        // Fallback to original arrays if filtered arrays are empty
        selectedTop = tops[Math.floor(Math.random() * tops.length)];
        selectedBottom = bottoms[Math.floor(Math.random() * bottoms.length)];
    }
    
    console.log('Selected top:', selectedTop); // Debug log
    console.log('Selected bottom:', selectedBottom); // Debug log
    
    // Generate explanation using all parameters
    const explanation = generateOutfitExplanation(skinTone, bodyType, event, style, age);
    
    const result = {
        top: selectedTop,
        bottom: selectedBottom,
        explanation: explanation,
        colorReasoning: generateColorReasoning(skinTone),
        fitReasoning: generateFitReasoning(bodyType),
        ageReasoning: generateAgeReasoning(age),
        styleReasoning: generateStyleReasoning(style)
    };
    
    console.log('Final result:', result); // Debug log
    return result;
}

function generateAgeReasoning(age) {
    if (age < 25) {
        return 'Youthful and trendy styles that match your vibrant energy and modern fashion sense.';
    } else if (age >= 25 && age < 40) {
        return 'Sophisticated yet contemporary styles that balance maturity with current trends.';
    } else {
        return 'Classic and elegant styles that emphasize timeless fashion wisdom.';
    }
}

function generateStyleReasoning(style) {
    const styleDescriptions = {
        'Casual': 'Comfortable and relaxed pieces that work for everyday wear while maintaining style.',
        'Formal': 'Professional and sophisticated items that command respect in formal settings.',
        'Trendy': 'Fashion-forward pieces that showcase your awareness of current trends.',
        'Traditional': 'Cultural and timeless designs that honor heritage while staying modern.'
    };
    
    if (style.length === 1) {
        return styleDescriptions[style[0]] || 'Styles that reflect your personal taste.';
    } else {
        return 'A versatile combination that blends ' + style.join(' and ') + ' for a unique personalized look.';
    }
}

function filterByBudget(items, budget) {
    return items.filter(item => {
        const price = parseInt(item.price.replace('₹', '').replace(',', ''));
        switch(budget) {
            case '1000-3000':
                return price >= 1000 && price <= 3000;
            case '3000+':
                return price > 3000;
            default: // 'below-1000'
                return price < 1000;
        }
    });
}

function generateOutfitExplanation(skinTone, bodyType, event, style, age) {
    const explanations = {
        'Party': 'This outfit combines elegance with comfort, perfect for making a statement at your party.',
        'Casual Day': 'A relaxed yet stylish look that keeps you comfortable throughout your day.',
        'Date': 'Romantic and charming, this outfit enhances your confidence for that special someone.',
        'Professional Meeting': 'Sharp and sophisticated, this professional look commands respect.',
        'College Fest': 'Trendy and youthful, perfect for expressing your personal style.',
        'Family Gathering': 'Elegant and modest, this outfit respects the occasion while keeping you stylish.'
    };
    
    return explanations[event] || 'A versatile outfit that works perfectly for your occasion.';
}

function generateColorReasoning(skinTone) {
    const colorReasons = {
        'Very Fair': 'Soft pastels and light colors complement your fair skin tone beautifully.',
        'Fair': 'Both light and medium shades work well, enhancing your natural complexion.',
        'Wheatish': 'Warm earthy tones and rich colors bring out the golden undertones in your skin.',
        'Medium': 'Deep jewel tones and warm colors create a beautiful contrast with your skin.',
        'Deep': 'Bright and bold colors pop against your rich skin tone, creating stunning contrast.'
    };
    
    return colorReasons[skinTone] || 'Colors that complement your natural skin tone.';
}

function generateFitReasoning(bodyType) {
    const fitReasons = {
        'Skinny': 'Slim fits create clean lines and add structure to your frame.',
        'Fit': 'Regular cuts highlight your natural proportions without being restrictive.',
        'Bulky': 'Relaxed fits provide comfort and movement while maintaining style.',
        'Pear-shaped': 'A-line cuts balance your proportions beautifully.',
        'Rectangular': 'Structured pieces create definition and enhance your natural shape.',
    };
    
    return fitReasons[bodyType] || 'Fits that complement your body type.';
}

function displayOutfitRecommendations(recommendations) {
    if (!recommendations) {
        console.error('Recommendations parameter is required');
        return;
    }

    const container = document.getElementById('outfitRecommendations');
    if (!container) {
        console.warn('Outfit recommendations container not found');
        return;
    }
    
    // Ensure we have valid recommendations
    if (!recommendations.top || !recommendations.bottom) {
        console.warn('Invalid recommendations data:', recommendations);
        container.innerHTML = `
            <div class="text-center p-8">
                <p class="text-white/80 text-lg">No outfit recommendations available. Please try again.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = `
        <div class="outfit-card card rounded-3xl p-8 border-2 border-white/10 relative overflow-hidden">
            <div class="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-500/5 to-pink-500/5"></div>
            <div class="relative z-10">
                <div class="flex items-center mb-6">
                    <div class="flex-1">
                        <h3 class="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                            <i class="fas fa-tshirt mr-3"></i>Complete Outfit
                        </h3>
                        <p class="text-white/80">Curated with AI precision, styled with your essence</p>
                    </div>
                </div>
                
                <div class="grid md:grid-cols-2 gap-6 mb-8">
                    <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:scale-105 transition-transform duration-300">
                        <div class="flex items-center justify-between mb-4">
                            <h4 class="text-xl font-bold text-white/95">
                                <i class="fas fa-tshirt mr-2 text-purple-400"></i>${recommendations.top.name}
                            </h4>
                            <div class="text-right">
                                <p class="text-2xl font-bold text-yellow-400 mb-1">${recommendations.top.price}</p>
                                <p class="text-sm text-white/70">${recommendations.top.store}</p>
                            </div>
                        </div>
                        <a href="${recommendations.top.link}" target="_blank" class="w-full btn-primary px-6 py-4 rounded-xl text-center font-bold text-white border-2 border-white/30 hover:scale-105 transform transition-all duration-300 shadow-xl hover:shadow-purple-500/50 relative overflow-hidden">
                            <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                            <span class="relative z-10">
                                <i class="fas fa-shopping-cart mr-2"></i> Shop This Look
                            </span>
                        </a>
                    </div>
                    
                    <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:scale-105 transition-transform duration-300">
                        <div class="flex items-center justify-between mb-4">
                            <h4 class="text-xl font-bold text-white/95">
                                <i class="fas fa-socks mr-2 text-pink-400"></i>${recommendations.bottom.name}
                            </h4>
                            <div class="text-right">
                                <p class="text-2xl font-bold text-yellow-400 mb-1">${recommendations.bottom.price}</p>
                                <p class="text-sm text-white/70">${recommendations.bottom.store}</p>
                            </div>
                        </div>
                        <a href="${recommendations.bottom.link}" target="_blank" class="w-full btn-primary px-6 py-4 rounded-xl text-center font-bold text-white border-2 border-white/30 hover:scale-105 transform transition-all duration-300 shadow-xl hover:shadow-purple-500/50 relative overflow-hidden">
                            <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                            <span class="relative z-10">
                                <i class="fas fa-shopping-cart mr-2"></i> Shop This Look
                            </span>
                        </a>
                    </div>
                </div>
                
                <div class="border-t-2 border-white/20 pt-8">
                    <h4 class="text-xl font-bold mb-4 text-white/90">
                        <i class="fas fa-lightbulb mr-2 text-yellow-400"></i>Why This Outfit Works
                    </h4>
                    <p class="text-lg text-white/85 mb-6 leading-relaxed">${recommendations.explanation}</p>
                    
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="bg-white/5 rounded-2xl border border-white/10 p-6">
                            <h5 class="font-bold text-white/90 mb-3">
                                <i class="fas fa-palette mr-2 text-purple-400"></i>Color Logic
                            </h5>
                            <p class="text-white/80 leading-relaxed">${recommendations.colorReasoning}</p>
                        </div>
                        <div class="bg-white/5 rounded-2xl border border-white/10 p-6">
                            <h5 class="font-bold text-white/90 mb-3">
                                <i class="fas fa-ruler mr-2 text-pink-400"></i>Fit Logic
                            </h5>
                            <p class="text-white/80 leading-relaxed">${recommendations.fitReasoning}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="card rounded-3xl p-8 border-2 border-white/10 relative overflow-hidden">
            <div class="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-pink-500/5 to-purple-500/5"></div>
            <div class="relative z-10">
                <h3 class="text-2xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    <i class="fas fa-star mr-3"></i>Style Intelligence
                </h3>
                <div class="space-y-4">
                    <div class="bg-white/5 rounded-2xl border border-white/10 p-6 hover:scale-105 transition-transform duration-300">
                        <div class="flex items-start">
                            <i class="fas fa-lightbulb text-yellow-400 mt-1 mr-4 text-xl"></i>
                            <div>
                                <p class="text-white/90 font-medium mb-2">Perfect Style Match</p>
                                <p class="text-white/80">This outfit speaks your ${userProfile.stylePreferences.join(' and ')} style language perfectly</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-white/5 rounded-2xl border border-white/10 p-6 hover:scale-105 transition-transform duration-300">
                        <div class="flex items-start">
                            <i class="fas fa-calendar-check text-green-400 mt-1 mr-4 text-xl"></i>
                            <div>
                                <p class="text-white/90 font-medium mb-2">Occasion Perfect</p>
                                <p class="text-white/80">Ideal for ${userProfile.currentEvent} - you'll feel confident and appropriate</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-white/5 rounded-2xl border border-white/10 p-6 hover:scale-105 transition-transform duration-300">
                        <div class="flex items-start">
                            <i class="fas fa-coins text-purple-400 mt-1 mr-4 text-xl"></i>
                            <div>
                                <p class="text-white/90 font-medium mb-2">Budget Smart</p>
                                <p class="text-white/80">Within your ${userProfile.budget} range - smart and stylish</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="text-center mt-10">
            <button onclick="showAccessoriesPrompt()" class="relative btn-primary px-12 py-6 rounded-full text-xl font-bold text-white border-2 border-white/30 hover:scale-105 transform transition-all duration-300 shadow-2xl hover:shadow-pink-500/50 overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                <span class="relative z-10">
                    <i class="fas fa-plus mr-3"></i>
                    Add Accessories & Footwear
                </span>
            </button>
        </div>
    `;
}

// Accessories prompt function
function showAccessoriesPrompt() {
    if (confirm('Would you like to see matching accessories and footwear for this outfit?')) {
        showAccessoriesOptions();
    }
}

// Accessories functions
function showAccessoriesOptions() {
    showPage('accessoriesPage');
    displayAccessoriesRecommendations();
}

function displayAccessoriesRecommendations() {
    const container = document.getElementById('accessoriesRecommendations');
    if (!container) return;
    
    const gender = userProfile.gender;
    const event = userProfile.currentEvent.includes('Party') || userProfile.currentEvent.includes('Date') ? 'Party' : 'Casual';
    
    const genderData = shoppingData[gender];
    const accessories = genderData.accessories[event] || genderData.accessories['Casual'];
    const footwear = genderData.footwear[event] || genderData.footwear['Casual'];
    
    container.innerHTML = `
        <div class="outfit-card card rounded-3xl p-8 border-2 border-white/10 relative overflow-hidden">
            <div class="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-500/5 to-pink-500/5"></div>
            <div class="relative z-10">
                <h3 class="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    <i class="fas fa-gem mr-3"></i>Perfect Accessories
                </h3>
                <div class="grid md:grid-cols-1 gap-6">
                    ${accessories.map(item => `
                        <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:scale-105 transition-transform duration-300">
                            <div class="flex items-center justify-between mb-4">
                                <h4 class="text-xl font-bold text-white/95">
                                    <i class="fas fa-ring mr-2 text-purple-400"></i>${item.name}
                                </h4>
                                <div class="text-right">
                                    <p class="text-2xl font-bold text-yellow-400 mb-1">${item.price}</p>
                                    <p class="text-sm text-white/70">${item.store}</p>
                                </div>
                            </div>
                            <a href="${item.link}" target="_blank" class="w-full btn-primary px-6 py-4 rounded-xl text-center font-bold text-white border-2 border-white/30 hover:scale-105 transform transition-all duration-300 shadow-xl hover:shadow-purple-500/50 relative overflow-hidden">
                                <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                                <span class="relative z-10">
                                    <i class="fas fa-shopping-cart mr-2"></i> Get This Look
                                </span>
                            </a>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
        
        <div class="outfit-card card rounded-3xl p-8 border-2 border-white/10 relative overflow-hidden">
            <div class="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-pink-500/5 to-purple-500/5"></div>
            <div class="relative z-10">
                <h3 class="text-2xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    <i class="fas fa-shoe-prints mr-3"></i>Perfect Footwear
                </h3>
                <div class="grid md:grid-cols-1 gap-6">
                    ${footwear.map(item => `
                        <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:scale-105 transition-transform duration-300">
                            <div class="flex items-center justify-between mb-4">
                                <h4 class="text-xl font-bold text-white/95">
                                    <i class="fas fa-shoe-prints mr-2 text-pink-400"></i>${item.name}
                                </h4>
                                <div class="text-right">
                                    <p class="text-2xl font-bold text-yellow-400 mb-1">${item.price}</p>
                                    <p class="text-sm text-white/70">${item.store}</p>
                                </div>
                            </div>
                            <a href="${item.link}" target="_blank" class="w-full btn-primary px-6 py-4 rounded-xl text-center font-bold text-white border-2 border-white/30 hover:scale-105 transform transition-all duration-300 shadow-xl hover:shadow-pink-500/50 relative overflow-hidden">
                                <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                                <span class="relative z-10">
                                    <i class="fas fa-shopping-cart mr-2"></i> Step Into Style
                                </span>
                            </a>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

// Navigation functions
function backToDashboard() {
    showPage('dashboardPage');
}

function resetApp() {
    if (confirm('Are you sure you want to reset your profile?')) {
        userProfile = {
            name: '',
            phone: '',
            gender: '',
            age: 0,
            skinTone: '',
            bodyType: '',
            stylePreferences: [],
            currentEvent: '',
            budget: '',
            profileComplete: false
        };
        
        // Reset theme
        document.body.classList.remove('masculine-theme', 'feminine-theme');
        document.body.classList.add('neutral-theme');
        
        // Hide navigation
        const navigation = document.getElementById('navigation');
        if (navigation) navigation.classList.add('hidden');
        
        // Reset forms
        const forms = document.querySelectorAll('form');
        forms.forEach(form => form.reset());
        
        // Go to landing
        showPage('landingPage');
    }
}

// Style option interactions
document.addEventListener('click', function(e) {
    if (e.target.closest('.style-option')) {
        const option = e.target.closest('.style-option');
        const checkbox = option.querySelector('.style-checkbox');
        
        if (checkbox) {
            checkbox.checked = !checkbox.checked;
            option.classList.toggle('selected', checkbox.checked);
        }
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    showPage('landingPage');
});