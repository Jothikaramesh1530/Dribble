// Filter shots by category tab
function filterCategory(category, element) {
    document.querySelectorAll('#categoryTabs li').forEach(li => li.classList.remove('active'));
    element.classList.add('active');

    document.querySelectorAll('.shot-card').forEach(card => {
        if (category === 'all' || card.dataset.cat === category) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

// Live search filtering on the home page
document.addEventListener('DOMContentLoaded', function () {
    const liveSearch = document.getElementById('liveSearch');
    if (liveSearch) {
        liveSearch.addEventListener('input', function (e) {
            const term = e.target.value.toLowerCase();
            document.querySelectorAll('.shot-card').forEach(card => {
                const match = card.innerText.toLowerCase().includes(term);
                card.style.display = match ? 'flex' : 'none';
            });
        });
    }

    // Interactive Like (♥) toggle button
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            let count = parseInt(this.dataset.likes);
            if (this.classList.contains('liked')) {
                this.classList.remove('liked');
                count--;
            } else {
                this.classList.add('liked');
                count++;
            }
            this.dataset.likes = count;
            this.innerHTML = '♥ ' + count;
        });
    });
});
