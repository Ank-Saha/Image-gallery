const images = {
    nature: ['Waterfall.jpg','Nature.jpg','Mountains.jpg'],
    animals: ['Panda.jpg','Dog.jpg','Peacock.jpg'],
    cities: ['New York City.jpg','Bankok city.jpg','Goa city.jpg']
};

function showCategory(category) {
    const gallery = document.getElementById('gallery');

    // Clear old images
    gallery.innerHTML = '';

    // Add new images
    images[category].forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        gallery.appendChild(img);

        // Fade-in effect
        setTimeout(() => {
            img.classList.add('show');
        }, 50);
    });
}

// Show default category once
showCategory('nature');
