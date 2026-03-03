// Book Now Button Click - Handles booking confirmation
document.querySelectorAll('.book-now').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault(); // Prevent default link behavior
        
        Swal.fire({
            title: 'Booking Confirmation',
            text: 'You will be redirected to our scheduling system. Continue?',
            icon: 'info',
            showCancelButton: true,
            confirmButtonColor: '#9B7EB4',
            cancelButtonColor: '#F4A698',
            confirmButtonText: 'Yes, book now!'
        }).then((result) => {
            if (result.isConfirmed) {
                window.location.href = this.href; // Redirect to booking link
            }
        });
    });
});

// Cart Button Click - Adds product to cart and shows success message
let cartCount = 0;
document.querySelectorAll('.product-card .button').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault(); // Prevent default button action
        cartCount++; // Increment the cart count
        document.querySelector('.cart-count').textContent = cartCount; // Update cart count on the page
        
        Swal.fire({
            title: 'Added to Cart!',
            text: 'Continue shopping or checkout?',
            icon: 'success',
            showCancelButton: true,
            confirmButtonColor: '#9B7EB4',
            cancelButtonColor: '#F4A698',
            confirmButtonText: 'Checkout',
            cancelButtonText: 'Continue Shopping'
        }).then((result) => {
            if (result.isConfirmed) {
                window.location.href = 'https://store.youractualstoreurl.com/cart'; // Redirect to cart page
            }
        });
    });
});

function showPositiveParentingPopup() {
    Swal.fire({
        title: 'More Information',
        html: `
            <ul>
                <li>Higher Self-Esteem</li>
                <li>Better Emotional Regulation</li>
                <li>Stronger Social Skills</li>
            </ul>

            <p><strong>Effective Discipline: Teaching, Not Punishment</strong></p>
            <p>Positive parenting shifts from punitive measures to constructive strategies, including:</p>
            <ul>
                <li>Setting Clear Expectations</li>
                <li>Redirecting Behavior</li>
                <li>Offering Choices</li>
            </u>
            <p><strong>The Importance of Communication</strong></p>
            <p>Open dialogue fosters trust and encourages children to express themselves, strengthening the parent-child relationship.</p>

            <p><strong>Tailoring Your Approach</strong></p>
            <p>Positive parenting celebrates individuality and growth. By modeling desired traits, showing patience, and celebrating successes, we help children thrive as compassionate, capable adults.</p>

            <p><i>Ready to embrace positive parenting? Let’s explore how to create a nurturing environment that supports your child’s emotional and cognitive growth.</i></p>
        `,
        width: '80%',
        padding: '20px',
        customClass: {
            popup: 'scrollable-popup'
        },
        showCloseButton: true,
        confirmButtonText: 'Close'
    });
}


function showChallengingKidsPopup() {
    Swal.fire({
        title: 'More Information',
        html: `
            <p><strong>Program Highlights</strong></p>
            <p>Your child will:</p>
            <ul>
                <li>Gain emotional resilience through creative writing and self-expression.</li>
                <li>Develop self-awareness and problem-solving skills.</li>
                <li>Learn to manage impulsive behaviors in productive ways.</li>
            </ul>

            <p><i>Limited spots available! Join the waitlist today to secure your child’s opportunity for growth.</i></p>
            
            <h4>Secure Your Spot: Join the Waitlist</h4>
            <form class="signup-form" action="https://api.web3forms.com/submit" method="POST">

                <input type="hidden" name="access_key" value="209baf22-5818-4ce0-a1ff-703717d961c0">
                <label for="parent-name">Parent/Guardian Name:</label>
                <input type="text" id="parent-name" name="parent-name" required>

                <label for="child-name">Child’s Name:</label>
                <input type="text" id="child-name" name="child-name" required>

                <label for="child-age">Child’s Age:</label>
                <input type="number" id="child-age" name="child-age" min="1" required>

                <label for="email">Email Address:</label>
                <input type="email" id="email" name="email" required>

                <label for="phone">Phone Number:</label>
                <input type="tel" id="phone" name="phone" required>

                <label for="special-notes">Any Special Notes or Questions?</label>
                <textarea id="special-notes" name="special-notes" rows="4"></textarea>

                <button type="submit" class="submit-btn">Join the Waitlist</button>
            </form>
        `,
        width: '80%', // Adjust the width of the popup
        padding: '20px',
        customClass: {
            popup: 'scrollable-popup' // Custom class for scrollable content
        },
        showCloseButton: true, // Optional: to close the popup via a close button
        confirmButtonText: 'Close'
      
    });
}

function showCoParentingPopup() {
    Swal.fire({
        title: 'More Information',
        html: `
            <form class="waitlist-form" action="https://api.web3forms.com/submit" method="POST">
          <input type="hidden" name="access_key" value="209baf22-5818-4ce0-a1ff-703717d961c0">

                     <!-- Program Commitment -->
            <legend>Program Commitment</legend>
            <label for="sessions">How many sessions are you interested in?</label>
            <select id="sessions" name="sessions" required>
                <option value="6">6</option>
                <option value="9">9</option>
                <option value="unsure">Unsure</option>
            </select>

            <label>Will you pay upfront for the package to secure a 15% discount?</label>
            <div>
                <input type="radio" id="pay-yes" name="pay-upfront" value="yes" required>
                <label for="pay-yes">Yes</label>
                <input type="radio" id="pay-no" name="pay-upfront" value="no">
                <label for="pay-no">No</label>
            </div>

            <!-- Session Preferences -->
            <legend>Session Preferences</legend>
            <label>How would you prefer the sessions to be conducted?</label>
            <div>
                <input type="radio" id="joint-sessions" name="session-preference" value="joint" required>
                <label for="joint-sessions">Joint Sessions with Both Co-Parents</label>
                <input type="radio" id="separate-sessions" name="session-preference" value="separate">
                <label for="separate-sessions">Separate Sessions for Each Co-Parent</label>
                <input type="radio" id="unsure" name="session-preference" value="unsure">
                <label for="unsure">Unsure</label>
            </div>

            <label for="reason">If you prefer separate sessions, what are the primary reasons? (Optional):</label>
            <select id="reason" name="reason">
                <option value="communication">Difficulty Communicating Effectively</option>
                <option value="conflict">High Conflict in Co-Parenting Relationship</option>
                <option value="other">Other (Please Specify)</option>
            </select>

            <!-- Basic Information -->
            <legend>Basic Information</legend>
            <h3>Your Information</h3>
            <label for="full-name">Full Name:</label>
            <input type="text" id="full-name" name="full-name" required>
            <label for="email">Email Address:</label>
            <input type="email" id="email" name="email" required>
            <label for="phone">Phone Number:</label>
            <input type="tel" id="phone" name="phone" required>

            <h3>Co-Parent’s Information (if applicable):</h3>
            <label for="co-name">Co-Parent’s Full Name:</label>
            <input type="text" id="co-name" name="co-name">
            <label for="co-email">Co-Parent’s Email Address:</label>
            <input type="email" id="co-email" name="co-email">
            <label>Would you like us to contact your co-parent on your behalf?</label>
            <div>
                <input type="radio" id="contact-yes" name="contact-co-parent" value="yes">
                <label for="contact-yes">Yes</label>
                <input type="radio" id="contact-no" name="contact-co-parent" value="no">
                <label for="contact-no">No</label>
            </div>

            <!-- Availability -->
            <legend>Availability</legend>
            <label for="days-times">Preferred Days for Sessions:</label>
            <input type="date" id="days-times" name="days-times" required>
            <label for="time-zone">Time Zone:</label>
            <select id="time-zone" name="time-zone" required>
                <option value="UTC-12">UTC-12</option>
                <option value="UTC-11">UTC-11</option>
                <option value="UTC-10">UTC-10</option>
                <option value="UTC-9">UTC-9</option>
                <option value="UTC-8">UTC-8</option>
                <option value="UTC-7">UTC-7</option>
                <option value="UTC-6">UTC-6</option>
                <option value="UTC-5">UTC-5</option>
                <option value="UTC-4">UTC-4</option>
                <option value="UTC-3">UTC-3</option>
                <option value="UTC-2">UTC-2</option>
                <option value="UTC-1">UTC-1</option>
                <option value="UTC">UTC</option>
                <option value="UTC+1">UTC+1</option>
                <option value="UTC+2">UTC+2</option>
                <option value="UTC+3">UTC+3</option>
                <option value="UTC+4">UTC+4</option>
                <option value="UTC+5">UTC+5</option>
                <option value="UTC+6">UTC+6</option>
                <option value="UTC+7">UTC+7</option>
                <option value="UTC+8">UTC+8</option>
                <option value="UTC+9">UTC+9</option>
                <option value="UTC+10">UTC+10</option>
                <option value="UTC+11">UTC+11</option>
                <option value="UTC+12">UTC+12</option>
            </select>

            <!-- Goals and Expectations -->
            <legend>Goals and Expectations</legend>
            <label for="goals">What are your main goals for this co-parenting program?</label>
            <textarea id="goals" name="goals" rows="4" required></textarea>
            <label for="challenges">Are there any specific challenges you’d like to address?</label>
            <textarea id="challenges" name="challenges" rows="4"></textarea>

            <!-- Payment Agreement -->
            <legend>Payment Agreement</legend>
            <label>
                <input type="checkbox" name="payment-agreement" required>
                I understand that full payment is required to secure my spot in the program.
            </label>

            <!-- Additional Notes -->
            <legend>Additional Notes</legend>
            <label for="notes">Do you have any special requests or additional information you’d like to share?</label>
            <textarea id="notes" name="notes" rows="4"></textarea>

            <button type="submit">Submit</button>
        </form> 
        `,
        width: '80%',
        padding: '20px',
        customClass: {
            popup: 'scrollable-popup'
        },
        showCloseButton: true,
        confirmButtonText: 'Close'
    });
}
document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent form submission

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || subject === "" || message === "") {
        alert("Please fill out all fields before submitting.");
        return;
    }

    if (!validateEmail(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    alert("Thank you for your message! We'll get back to you soon.");
    this.reset(); 
});

function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

document.querySelector(".signup-form").addEventListener("submit", async function (event) {
    event.preventDefault(); 

    const form = event.target;
    const formData = new FormData(form);

    try {
        const response = await fetch(form.action, {
            method: form.method,
            body: formData,
            headers: {
                Accept: "application/json",
            },
        });

        if (response.ok) {

            Swal.fire({
                title: "Thank You!",
                text: "Your response has been recorded. We'll contact you soon!",
                icon: "success",
                confirmButtonText: "OK",
            });
            form.reset(); 
        } else {
            Swal.fire({
                title: "Oops!",
                text: "Something went wrong. Please try again later.",
                icon: "error",
                confirmButtonText: "OK",
            });
        }
    } catch (error) {
        Swal.fire({
            title: "Network Error!",
            text: "Please check your internet connection and try again.",
            icon: "warning",
            confirmButtonText: "OK",
        });
    }
});
