fetch('../json/ProfileStorage.json')
    .then(response => response.json())
    .then(profile => {
        const params = new URLSearchParams(window.location.search);
        const profileName = params.get('name').toLowerCase();
        const profileData = profile[profileName];

        if (profileData) {
            document.title = profileData.name;
            document.getElementById('profile-content').innerHTML = `
                <h1>${profileData.name}</h1>
                    
                <p>${profileData.description}</p>

                <br/>        
                <p class="back-link"><a href="index.html">Back to Home</a></p>
            `;
        } else {
            document.getElementById('profile-content').innerHTML = `
                <h1>profile Not Found</h1>
                <p>Sorry, this profile doesn't exist.</p>
                <p class="back-link"><a href="index.html">Back to Home</a></p>
            `;
        }
    })
    .catch(error => {
        console.error('Error loading profile data:', error);
        document.getElementById('profile-content').innerHTML = `
            <h1>Error</h1>
            <p>Failed to load profile data.</p>
            <p class="back-link"><a href="index.html">Back to Home</a></p>
        `;
    });